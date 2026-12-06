import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { safeReturnPath } from "@/lib/return-path";
import { AuthForm } from "@/components/auth-form";
import { authFeatures } from "@/lib/auth-features";
export const metadata: Metadata = { title: "Бүртгүүлэх" };
export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const nextPath = safeReturnPath((await searchParams).next);
  if (await getSession()) redirect(nextPath);
  const features = authFeatures(process.env);
  return <div className="container auth-page"><div className="auth-intro"><p className="eyebrow">Миний бэлтгэл</p><h1>Алхам бүрээ<br /><span>хадгалаарай.</span></h1><p>Edulab-ийн тусдаа бүртгэл. Lexlab-ийн бүртгэл, эрх энд үйлчлэхгүй.</p><ul className="auth-benefits"><li>Нэг бүртгэлээр SAT, IELTS, TOEFL, ЭЕШ, JLPT, HSK, TOPIK.</li><li>Имэйлээр баталгаажуулж, эрхээ хамгаална.</li><li>Ажлын явц, үр дүн таных.</li></ul></div><section className="auth-card"><h2>Бүртгүүлэх</h2><p className="fine-print">{features.email ? "Өөрийн Gmail эсвэл бусад имэйл хаягаа ашиглана уу. Ирсэн холбоосоор хаягаа баталгаажуулна." : "Туршилтын бүртгэл. Имэйлээр баталгаажуулах болон сэргээх үйлчилгээ хараахан идэвхжээгүй."}</p><AuthForm register nextPath={nextPath} googleEnabled={features.google} verificationRequired={features.requireVerification} /></section></div>;
}
