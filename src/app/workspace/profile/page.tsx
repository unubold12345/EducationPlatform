import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { getDb } from "@/lib/db";
import { ProfileForm, PasswordForm } from "@/components/profile-form";
import { SignOut } from "@/components/sign-out";
import { findExam } from "@/modules/exams/definitions";
import { SubscriptionOverview } from "@/components/subscription-overview";
import { authFeatures, isDemoEmail } from "@/lib/auth-features";
import { ConnectGoogle } from "@/components/connect-google";
import { VerifyEmailButton } from "@/components/verify-email-button";
import { isAdmin } from "@/modules/admin/service";
import { ProfileEditRow } from "@/components/profile-edit-row";
import "./profile.css";

export const metadata: Metadata = { title: "Миний профайл" };

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "E";
}

// The profile moved from /profile into the Workspace on 2026-11-08; /profile redirects here.
// Layout since 2026-11-26 (owner picked "overview board" over a settings list and a member card): one screen, no tabs.
// A name strip with three counts on top, then plans and exam access on the left and the account rows on the right, each
// row opening its own form. Restore the tabbed page: artifacts/design-backups/design-backup-2026-11-26-profile/restore.ps1.
export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  const user = await requireUser("/workspace/profile");
  const administrator = await isAdmin(user.id);
  const features = authFeatures(process.env);
  const sharedDemo = features.hostedDemo && isDemoEmail(user.email);
  const now = new Date();
  const [exams, purchases, officialExams, googleAccount, activePlans] = await Promise.all([
    getDb().mockAttempt.count({ where: { userId: user.id, status: "SUBMITTED" } }),
    getDb().mockPurchase.findMany({where:{userId:user.id,status:"PAID"},orderBy:{createdAt:"desc"},select:{id:true,examSlug:true,provider:true,amountMnt:true,expiresAt:true}}),
    getDb().paperAttempt.count({where:{userId:user.id,status:"SUBMITTED"}}),
    features.google && !sharedDemo ? getDb().account.findFirst({ where: { userId: user.id, providerId: "google" }, select: { id: true } }) : Promise.resolve(null),
    getDb().subscription.count({ where: { userId: user.id, startsAt: { lte: now }, endsAt: { gt: now } } }),
  ]);
  const openAccess = purchases.filter(purchase => !purchase.expiresAt || purchase.expiresAt > now).length;
  const joined = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "long" }).format(user.createdAt);
  const until = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium", timeStyle: "short" });
  const emailPill = sharedDemo ? "" : user.emailVerified ? "ok" : "warn";
  const emailState = sharedDemo ? "Туршилт" : user.emailVerified ? "Баталгаажсан" : "Баталгаажаагүй";

  const emailValue = <>
    <strong>{user.email}</strong>
    <span className={"ws-pill " + emailPill}>{emailState}</span>
    {sharedDemo ? <p className="profile-setting-hint">Туршилтийн хаяг · бодит имэйл хүлээн авахгүй.</p> : null}
    {!sharedDemo && !user.emailVerified && features.email ? <div className="profile-verify"><VerifyEmailButton email={user.email} /></div> : null}
  </>;

  return <div className="container page-space ws profile-page">
    <h1 className="sr-only">Миний профайл</h1>
    <header className="ws-card profile-heading">
      <span className="profile-initials" aria-hidden="true">{initials(user.name)}</span>
      <div className="identity-body">
        <h2>{user.name}</h2>
        <p className="identity-email">{user.email}</p>
        <p className="identity-meta"><span className="identity-badge ws-pill info">{administrator ? "Education админ" : "Education суралцагч"}</span><span>Элссэн {joined}</span></p>
      </div>
      <div className="profile-heading-actions">
        {administrator && <Link className="button secondary small" href="/admin">Удирдлагын төв</Link>}
        <SignOut />
      </div>
      <dl className="profile-counts">
        <div><dt>Дууссан шалгалт</dt><dd>{exams + officialExams}</dd></div>
        <div><dt>Идэвхтэй багц</dt><dd>{activePlans}</dd></div>
        <div><dt>Шалгалтын эрх</dt><dd>{openAccess}</dd></div>
      </dl>
    </header>

    <div className="profile-board">
      <section className="ws-card profile-plans" aria-labelledby="profile-plans-title">
        <div className="ws-card-head"><h2 id="profile-plans-title">Багц ба эрх</h2><Link className="text-link" href="/workspace/plans">Бүх багц</Link></div>
        <SubscriptionOverview userId={user.id} />
        {purchases.length ? <div className="profile-access">
          <h3>Нэг шалгалтын эрх</h3>
          <div className="profile-rows">{purchases.map(purchase => {
            const exam = findExam(purchase.examSlug);
            const expired = !!purchase.expiresAt && purchase.expiresAt <= now;
            return <div className="purchase-row profile-row" key={purchase.id}>
              <div>{exam ? <Link href={"/exams/" + purchase.examSlug}>{exam.title}</Link> : <span>Хасагдсан албан материал · {purchase.examSlug}</span>}<p>{purchase.provider === "LEGACY" ? "Өмнөх шалгалтын эрх" : "Туршилтын төлбөр · ₮" + purchase.amountMnt.toLocaleString("en-US")}{purchase.expiresAt ? (expired ? " · Хугацаа дууссан" : " · " + until.format(purchase.expiresAt) + " хүртэл") : ""}</p></div>
              <Link className="text-link" href={"/checkout/" + purchase.examSlug}>{expired ? "Дахин авах" : "Баримт"}</Link>
            </div>;
          })}</div>
        </div> : null}
      </section>

      <section className="ws-card profile-account" aria-labelledby="profile-account-title">
        <h2 id="profile-account-title">Бүртгэл</h2>
        <div className="profile-settings">
          {sharedDemo
            ? <div className="profile-setting"><span className="profile-setting-label">Нэр</span><div className="profile-setting-value"><strong>{user.name}</strong><p className="profile-setting-hint">Нийтийн туршилтын бүртгэл: нэр, нууц үг өөрчлөхгүй. Хувийн мэдээлэл бүү оруулаарай.</p></div></div>
            : <ProfileEditRow label="Нэр" value={<strong>{user.name}</strong>} action="Засах"><ProfileForm name={user.name} /></ProfileEditRow>}
          <div className="profile-setting profile-email"><span className="profile-setting-label">Имэйл</span><div className="profile-setting-value">{emailValue}</div></div>
          {sharedDemo
            ? <div className="profile-setting"><span className="profile-setting-label">Нууц үг</span><div className="profile-setting-value"><span className="profile-setting-muted">Хамтын бүртгэл тул өөрчлөхгүй</span></div></div>
            : <ProfileEditRow label="Нууц үг" value={<span className="profile-setting-muted" aria-hidden="true">••••••••</span>} action="Солих"><PasswordForm /></ProfileEditRow>}
          {features.google && !sharedDemo ? <div className="profile-setting profile-google">
            <span className="profile-setting-label">Google</span>
            <div className="profile-setting-value"><span className={googleAccount ? "" : "profile-setting-muted"}>{googleAccount ? "Холбогдсон" : "Холбоогүй"}</span></div>
            <ConnectGoogle linked={!!googleAccount} />
            {query.error && <p role="alert" className="error-message profile-setting-note">Google холбогдсонгүй. Бүртгэлийнхээ имэйлтэй ижил, баталгаажсан Google хаяг сонгоод дахин оролдоорой.</p>}
          </div> : null}
        </div>
      </section>
    </div>
  </div>;
}
