import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { subscriptionPlans,legacyPlans,allPlans,findSubscriptionPlan,findAnyPlan,planCovers,salePlanFor,examPlans,planMonth,addCalendarMonth,addCalendarMonths,formatBillingDate,chargedPrice,validSalePrice,saleEndFromDate,planHomeHref,planWorkshopFor,workshopPlansFor,PRO_OF,PLAN_TERMS,isPlanTerm,priceKey,parsePriceKey,defaultTermPrice,SEASON_PASSES,SEASON_TERM,isOrderLength,seasonPassFor,seasonOffer,monthsToReach,cheapestCover,priceTargets,findPriceTarget } from "../src/modules/subscriptions/plans.ts";
import { MOCK_PURCHASE_DAYS,MOCK_PURCHASE_MS,MOCK_PRICE_LABEL,MOCK_PRICE_MNT,MOCK_PRICE_TERM } from "../src/modules/exams/pricing.ts";
import { readPriceWas } from "../src/modules/subscriptions/price-was.ts";
import { DEFAULT_CREDIT_PACKS,validCreditPacks } from "../src/modules/credits/pricing.ts";
const text=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
test("one plan per exam (owner rule 2026-11-20): ЭЕШ, SAT, IELTS, TOEFL, JLPT, HSK, TOPIK, and Pro for SAT, IELTS, TOEFL; the family plans are retired",()=>{
  assert.deepEqual(subscriptionPlans.map(p=>[p.program,p.title,p.amountMnt,p.tier]),[["entrance","ЭЕШ",29900,"basic"],["sat_basic","SAT Basic",29900,"basic"],["sat_pro","SAT Pro",49900,"pro"],["ielts_basic","IELTS Basic",39900,"basic"],["ielts_pro","IELTS Pro",59900,"pro"],["toefl_basic","TOEFL Basic",39900,"basic"],["toefl_pro","TOEFL Pro",59900,"pro"],["jlpt_basic","JLPT",19900,"basic"],["hsk_basic","HSK",19900,"basic"],["topik_basic","TOPIK",29900,"basic"]]);
  // Only SAT, IELTS and TOEFL have a Pro for now.
  assert.deepEqual(subscriptionPlans.filter(p=>p.tier==="pro").map(p=>p.exams[0]),["sat","ielts","toefl"]);
  // What each plan includes: monthly AI credits (by exam since 2026-12-15: SAT Basic and TOPIK 1,200, IELTS and TOEFL Basic 1,500, the rest 800),
  // bank size, saved file exams.
  const basicCredits={sat_basic:1200,topik_basic:1200,ielts_basic:1500,toefl_basic:1500};
  for(const plan of subscriptionPlans){
    const want=plan.tier==="pro"?[3000,3000,15]:[basicCredits[plan.program]??800,plan.program==="entrance"?500:1500,5];
    assert.deepEqual([plan.aiCredits,plan.vocabularyWords,plan.savedExams],want,plan.program);
    assert.equal(plan.exams.length,1,plan.program+" covers one exam");
  }
  assert.equal(findSubscriptionPlan("all"),undefined);
  assert.equal(findSubscriptionPlan("../../language"),undefined);
  // Retired plans are not sold or renewed, but a subscription bought before the change is still recognised.
  const retired=["english_basic","english_pro","asian_basic","asian_pro","language_basic","language","ielts","sat"];
  for(const program of retired){assert.equal(findSubscriptionPlan(program),undefined,program);assert.equal(findAnyPlan(program)?.program,program);}
  assert.deepEqual(legacyPlans.map(p=>p.program),retired);
  // Every program a row may name is allowed by the latest CHECK constraint, and orders gain a "months" column.
  const migration=text("prisma/migrations/20261120200000_exam_plans_and_terms/migration.sql");
  for(const plan of allPlans)assert.match(migration,new RegExp(`'${plan.program}'.*'${plan.program}'`,"s"),plan.program);
  assert.match(migration,/ALTER TABLE "SubscriptionOrder" ADD COLUMN "months" INTEGER NOT NULL DEFAULT 1;/);
  assert.match(migration,/CHECK \("months" IN \(1, 3\)\)/);
  assert.doesNotMatch(migration,/DROP TABLE|DROP COLUMN|DELETE FROM|UPDATE "/,"additive only");
});
test("each exam's plan opens that exam's mocks and workshops only, with no monthly picks; retired family plans keep their three exams",()=>{
  const entrance=findSubscriptionPlan("entrance");
  assert.equal(entrance.mockPicks,null);assert.deepEqual(entrance.exams,["entrance"]);assert.equal(entrance.workshops,false);
  const all=["entrance","sat","ielts","toefl","jlpt","hsk","topik"];
  for(const plan of subscriptionPlans){
    const [exam]=plan.exams;
    assert.equal(plan.mockPicks,null,plan.program);
    assert.ok(planCovers(plan,exam),plan.program);
    for(const other of all.filter(item=>item!==exam)){assert.ok(!planCovers(plan,other),plan.program+" "+other);assert.ok(!planWorkshopFor(plan,other),plan.program+" "+other);}
    assert.equal(planHomeHref(plan.program),exam==="entrance"?"/programs/entrance":"/exams/"+exam);
  }
  // Workshops: IELTS and TOEFL labs, SAT labs and lessons (2026-11-20), JLPT/HSK/TOPIK decks; ЭЕШ's Workshop is open to all.
  for(const exam of ["ielts","toefl","sat","jlpt","hsk","topik"])assert.ok(workshopPlansFor(exam).length>0,exam);
  assert.deepEqual(workshopPlansFor("jlpt").map(p=>p.program),["jlpt_basic"]);
  assert.deepEqual(workshopPlansFor("toefl").map(p=>p.program),["toefl_basic","toefl_pro"]);
  assert.deepEqual(workshopPlansFor("sat").map(p=>p.program),["sat_basic","sat_pro"]);
  assert.deepEqual(workshopPlansFor("entrance"),[]);
  // The "or take the plan" link offers the exam's own Basic; examPlans lists Basic then Pro.
  for(const exam of ["sat","ielts","toefl","jlpt","hsk","topik"])assert.equal(salePlanFor(exam)?.program,exam+"_basic",exam);
  assert.deepEqual(examPlans("ielts").map(p=>p.program),["ielts_basic","ielts_pro"]);
  assert.deepEqual(examPlans("hsk").map(p=>p.program),["hsk_basic"]);
  // Retired family plans keep every mock and workshop of their family until they end; Гадаад хэл every exam but ЭЕШ.
  for(const [program,exams] of [["english_basic",["sat","ielts","toefl"]],["english_pro",["sat","ielts","toefl"]],["asian_basic",["jlpt","hsk","topik"]],["asian_pro",["jlpt","hsk","topik"]]]){
    assert.deepEqual(findAnyPlan(program).exams,exams,program);
    for(const exam of exams)assert.ok(planCovers(findAnyPlan(program),exam),program+" "+exam);
    assert.equal(planHomeHref(program),"/exams");
  }
  for(const program of ["language_basic","language"])for(const exam of ["sat","ielts","toefl","jlpt","hsk","topik"])assert.ok(planWorkshopFor(findAnyPlan(program),exam),program+" "+exam);
  assert.ok(planWorkshopFor(findAnyPlan("ielts"),"ielts"));assert.ok(!planWorkshopFor(findAnyPlan("ielts"),"toefl"));assert.ok(!planWorkshopFor(findAnyPlan("sat"),"sat"));
  assert.ok(!planWorkshopFor(undefined,"ielts"));
  assert.equal(planHomeHref("entrance"),"/programs/entrance");assert.equal(planHomeHref("language"),"/exams");assert.equal(planHomeHref("language_basic"),"/exams");
  assert.equal(salePlanFor("entrance")?.program,"entrance");
  assert.equal(salePlanFor("unknown"),undefined);
  // The retired IELTS and SAT plans keep their old rule: every mock of their own programme, no picks.
  assert.deepEqual([findAnyPlan("ielts").exams,findAnyPlan("ielts").mockPicks,findAnyPlan("ielts").workshops],[["ielts"],null,true]);
  assert.deepEqual([findAnyPlan("sat").exams,findAnyPlan("sat").mockPicks],[["sat"],null]);
});
test("every plan is sold for 1 or 3 billing months; the 3-month price is its own price row and adds three calendar steps",()=>{
  assert.deepEqual([...PLAN_TERMS],[1,3]);
  for(const ok of [1,3])assert.ok(isPlanTerm(ok));
  for(const bad of [0,2,4,12,"3",null,undefined,1.5])assert.ok(!isPlanTerm(bad),String(bad));
  // Default three-month prices: about 17% below three months (owner request 2026-12-15; was about 11%); every plan has one.
  const quarters={entrance:74900,jlpt_basic:49900,hsk_basic:49900,topik_basic:74900,sat_basic:74900,sat_pro:124900,ielts_basic:99900,toefl_basic:99900,ielts_pro:149900,toefl_pro:149900};
  for(const plan of subscriptionPlans){
    assert.equal(plan.quarterMnt,quarters[plan.program],plan.program);
    const saving=1-plan.quarterMnt/(plan.amountMnt*3);assert.ok(saving>0.16&&saving<0.17,plan.program);
    assert.ok(plan.quarterMnt<plan.amountMnt*3,plan.program);
    assert.equal(defaultTermPrice(plan,1),plan.amountMnt);assert.equal(defaultTermPrice(plan,3),plan.quarterMnt);
  }
  // Price keys: the one-month row keeps the plan's own key (rows admins already saved), three months add ":3m".
  assert.equal(priceKey("ielts_pro",1),"ielts_pro");assert.equal(priceKey("ielts_pro",3),"ielts_pro:3m");
  assert.deepEqual([parsePriceKey("ielts_pro:3m")?.plan.program,parsePriceKey("ielts_pro:3m")?.months],["ielts_pro",3]);
  assert.deepEqual([parsePriceKey("entrance")?.plan.program,parsePriceKey("entrance")?.months],["entrance",1]);
  for(const bad of ["ielts_pro:2m","ielts_pro:1m","ielts_pro:3","english_pro","english_pro:3m","language:3m","x:3m","",null,42,"a".repeat(50)])assert.equal(parsePriceKey(bad),undefined,String(bad));
  // Three months are three billing-calendar steps (the same steps plan months and credits count).
  const start=new Date("2026-01-30T02:00:00Z");
  assert.equal(addCalendarMonths(start,1).getTime(),addCalendarMonth(start).getTime());
  assert.equal(addCalendarMonths(start,3).getTime(),addCalendarMonth(addCalendarMonth(addCalendarMonth(start))).getTime());
  assert.equal(addCalendarMonths(start,3).toISOString(),"2026-04-28T02:00:00.000Z","30 January -> 28 February -> 28 March -> 28 April");
  // The order API takes { program } or { program, months }; the server prices the length and adds its months on payment.
  const route=text("src/app/api/subscriptions/orders/route.ts"),service=text("src/modules/subscriptions/service.ts");
  assert.match(route,/if\(keys\.some\(key=>key!=="program"&&key!=="months"&&key!=="shownMnt"\)\)throw new ApiError\(400/);
  assert.match(route,/if\(!isOrderLength\(months\)\)throw new ApiError\(400/);
  assert.match(service,/term=length===SEASON_TERM\?undefined:await pricedTerm\(program,length\);/);
  assert.match(service,/if\(!plan\|\|amountMnt===undefined\)throw new ApiError\(404/);
  assert.match(service,/const end=order\.until\?\?addCalendarMonths\(start,term!\.term\.months\);/);
  assert.match(service,/const openKey=\(userId:string,program:string,length:OrderLength\)=>userId\+":"\+program\+\(length===1\?"":length===SEASON_TERM\?":season":":"\+length\+"m"\);/);
  assert.match(text("prisma/schema.prisma"),/months Int @default\(1\)/);
});
test("a plan month is the subscription's billing month, renewals included, and ends with the plan",()=>{
  const at=text=>Date.parse(text);
  // Bought 2026-11-25 10:00 Ulaanbaatar for one month.
  const start=at("2026-11-25T02:00:00Z"),end=addCalendarMonth(new Date(start)).getTime();
  assert.deepEqual(planMonth(start,end,start),{start,end});
  assert.deepEqual(planMonth(start,end,at("2026-12-01T00:00:00Z")),{start,end},"the 1st of the month starts nothing");
  assert.equal(planMonth(start,end,end),null,"the plan has ended");
  assert.equal(planMonth(start,end,start-1),null,"not started yet");
  // Renewed before it ended: the next plan month starts where the first ended, with fresh picks.
  const renewed=addCalendarMonth(new Date(end)).getTime();
  assert.deepEqual(planMonth(start,renewed,end-1),{start,end});
  assert.deepEqual(planMonth(start,renewed,end),{start:end,end:renewed});
  // Short months follow the billing calendar (31 January -> 28 February -> 28 March).
  const jan31=at("2027-01-30T16:00:00Z"),feb28=addCalendarMonth(new Date(jan31)).getTime(),mar28=addCalendarMonth(new Date(feb28)).getTime();
  assert.deepEqual(planMonth(jan31,mar28,feb28+1),{start:feb28,end:mar28});
  // A plan ended early by an admin ends its month too.
  assert.deepEqual(planMonth(start,start+3600_000,start+60_000),{start,end:start+3600_000});
  assert.equal(planMonth(Number.NaN,end,start),null);
});
test("mock access is decided on the server: free, bought, an unlimited plan, or this plan month's pick",()=>{
  const access=text("src/modules/subscriptions/mock-access.ts");
  assert.match(access,/if \(isFreeMock\(slug\)\) return \{ kind: "free" \}/);
  // A purchase lapses 7 days after payment; an earlier permanent one (null expiry) stays open.
  assert.match(access,/mockPurchase\.findFirst\(\{ where: \{ userId, examSlug: slug, status: "PAID", OR: \[\{ expiresAt: null \}, \{ expiresAt: \{ gt: now \} \}\] \}/);
  assert.match(access,/if \(plan\.mockPicks === null\) return \{ kind: "plan", program: plan\.program \}/);
  // Picks for one subscription queue on its row lock and the month's count is read again under it.
  assert.match(access,/SELECT "id" FROM "Subscription" WHERE "id" = \$\{row\.id\} FOR UPDATE/);
  assert.match(access,/if \(state\.month\.used >= state\.month\.limit\) throw new PicksUsedUp/);
  assert.match(access,/if \(current\.kind !== "pickable" && current\.kind !== "full"\) return current;/,"an open mock never uses a pick");
  // Every sitting path and practice use the same rule; only plan and pick sittings may be finished after the plan or month ends.
  const exams=text("src/modules/exams/service.ts");
  assert.match(exams,/const access=await mockAccess\(userId,slug,definition\.program\);\n  if \(!opensMock\(access\)\) throw new MockAccessRequired\(slug\);/);
  assert.match(exams,/const subscriptionAccess=access\.kind==="plan"\|\|access\.kind==="picked"\|\|\(access\.kind==="purchase"&&access\.expiresAt!==null\);/);
  assert.equal((exams.match(/!row\.subscriptionAccess&&!await mayUseMock\(/g)??[]).length,3,"accessMock, skipMock and ownMock");
  assert.match(text("src/modules/exam-practice/service.ts"),/return mayUseMock\(userId, slug, definition\.program\);/);
  const route=text("src/app/api/mock-picks/route.ts");
  assert.ok(route.indexOf("checkOrigin(request)")<route.indexOf("apiUser(request)"));
  assert.match(route,/Object\.keys\(input\)\.length !== 1/);
  // Free mocks are never sold, and the workshops follow plans that include them.
  assert.match(text("src/modules/exams/payments.ts"),/if \(isFreeMock\(slug\)\) throw new ApiError\(409/);
  assert.match(text("src/app/workshops/[slug]/page.tsx"),/hasWorkshops\(session\.user\.id\)/);
  // A month is granted only on a plan on sale; a retired plan can still be ended.
  const admin=text("src/modules/admin/service.ts");
  assert.match(admin,/if\(action==="grant-month"&&!findSubscriptionPlan\(program\)\)/);
  assert.match(admin,/if\(action==="expire-plan"&&!findAnyPlan\(program\)\)/);
});
test("billing receipt dates use Ulaanbaatar time without browser locale fallback",()=>{
  assert.equal(formatBillingDate("2026-01-31T00:30:00Z"),"2026.01.31 · 08:30");
});
test("monthly billing clamps Ulaanbaatar month ends and preserves local clock time",()=>{
  assert.equal(addCalendarMonth(new Date("2026-01-31T12:34:56.123+08:00")).toISOString(),new Date("2026-02-28T12:34:56.123+08:00").toISOString());
  assert.equal(addCalendarMonth(new Date("2028-01-31T01:00:00+08:00")).toISOString(),new Date("2028-02-29T01:00:00+08:00").toISOString());
  assert.equal(addCalendarMonth(new Date("2026-12-23T21:20:00+08:00")).toISOString(),new Date("2027-01-23T21:20:00+08:00").toISOString());
  assert.equal(addCalendarMonth(new Date("2026-01-30T23:30:00Z")).toISOString(),new Date("2026-02-27T23:30:00Z").toISOString());
  assert.throws(()=>addCalendarMonth(new Date("invalid")),RangeError);
});
test("the database accepts every plan a subscription or an order can name",()=>{
  // Subscription and SubscriptionOrder carry CHECK constraints on "program"; the newest migration that sets them must
  // list every plan, on sale or retired (a missing "language" once made every Гадаад хэл order fail with a 503).
  const folders=readdirSync(new URL("../prisma/migrations/",import.meta.url),{withFileTypes:true}).filter(entry=>entry.isDirectory()).map(entry=>entry.name).sort();
  // The values inside the first `IN (...)` after a marker, or null when the marker is absent.
  const valuesAfter=(sql,marker,from=0)=>{
    const at=sql.indexOf(marker,from);if(at<0)return null;
    const open=sql.indexOf("IN (",at),close=sql.indexOf(")",open);
    return sql.slice(open+4,close).split(",").map(item=>item.trim().replace(/^'|'$/g,""));
  };
  for(const table of ["Subscription","SubscriptionOrder"]){
    let list=null;
    for(const folder of folders){
      const sql=text(`prisma/migrations/${folder}/migration.sql`);
      // A named constraint (added later), or the inline CHECK of the CREATE TABLE that first made it.
      const created=sql.indexOf(`CREATE TABLE "${table}" (`);
      const found=valuesAfter(sql,`ADD CONSTRAINT "${table}_program_check" CHECK ("program"`)??(created<0?null:valuesAfter(sql,`"program" TEXT NOT NULL CHECK ("program"`,created));
      if(found)list=found;
    }
    assert.ok(list,table);
    assert.deepEqual([...list].sort(),allPlans.map(plan=>plan.program).sort(),table);
  }
});
test("a one-time mock purchase lasts 7 days from payment and is bought again after that",()=>{
  assert.equal(MOCK_PURCHASE_DAYS,7);assert.equal(MOCK_PURCHASE_MS,7*24*3600_000);assert.equal(MOCK_PRICE_TERM,"₮10,000 / 7 хоног");
  const payments=text("src/modules/exams/payments.ts");
  // Payment sets the end; the create step reuses the one row per student and mock, and a lapsed purchase goes back to pending.
  assert.match(payments,/expiresAt=new Date\(paidAt\.getTime\(\)\+MOCK_PURCHASE_MS\)/);
  assert.match(payments,/data:decision==="success"\?\{status:"PAID",paidAt,expiresAt\}/);
  assert.match(payments,/if\(old&&purchaseActive\(old\)\)return old;/);
  assert.match(payments,/if\(old\.status==="PAID"\)return tx\.mockPurchase\.update\(\{where:\{id:old\.id\},data:\{status:"PENDING",paidAt:null,expiresAt:null/);
  assert.match(payments,/mockPaidNotice\(.*,id,expiresAt\)\)/);
  // The schema column is nullable (earlier purchases never expire) and added by the newest migration.
  assert.match(text("prisma/schema.prisma"),/expiresAt DateTime\?\r?\n  @@unique\(\[userId, examSlug\]\)/);
  assert.match(text("prisma/migrations/20261117100000_basic_plan_sales_and_pack_list/migration.sql"),/ALTER TABLE "MockPurchase" ADD COLUMN "expiresAt" TIMESTAMP\(3\);/);
});
test("a checkout left open is never charged a price it did not show",()=>{
  const service=text("src/modules/subscriptions/service.ts"),payments=text("src/modules/exams/payments.ts");
  // Both sides compare the page's price when the order is made and again when it is paid; it never becomes the amount.
  assert.equal(service.match(/checkShownPrice\(shownMnt,amountMnt\);/g)?.length,2);
  assert.equal(payments.match(/checkShownPrice\(shownMnt,MOCK_PRICE_MNT\);/g)?.length,2);
  for(const source of [service,payments])assert.doesNotMatch(source,/amountMnt:shownMnt/);
  // An already open purchase is returned before the price is compared, and an unpaid mock order follows the current price.
  assert.ok(payments.indexOf("if(old&&purchaseActive(old))return old;")<payments.indexOf("checkShownPrice("));
  assert.match(payments,/updateMany\(\{where:\{id:old\.id,status:\{not:"PAID"\}\},data:\{amountMnt:MOCK_PRICE_MNT\}\}\)/);
  assert.equal(MOCK_PRICE_LABEL,"₮"+MOCK_PRICE_MNT.toLocaleString("en-US"),"the label follows the price");
  for(const route of ["subscriptions/orders","subscriptions/orders/[id]/confirm","mock-payments","mock-payments/[id]/confirm"]){
    const source=text("src/app/api/"+route+"/route.ts");
    assert.match(source,/readShownPrice\(input\)/,route);assert.match(source,/return paymentFailure\(error\);/,route);
  }
  for(const client of ["src/modules/subscriptions/checkout-client.tsx","src/modules/exams/checkout-client.tsx"]){
    assert.equal(text(client).match(/shownMnt:amountMnt/g)?.length,2,client);
    assert.match(text(client),/startMove\(\(\)=>router\.replace\(changedPriceHref\(/,client);
    assert.match(text(client),/clearPriceWas\([^;]+,was\);router\.refresh\(\);/,client);
  }
  assert.equal(readPriceWas("19900"),19900);
  for(const bad of [undefined,"","-1","1.5","abc","9".repeat(10),["19900","1"]])assert.equal(readPriceWas(bad),undefined,String(bad));
});
test("a plan sale charges the lower price until it ends, and never raises a price",()=>{
  const day=24*3600_000,now=new Date("2026-11-20T00:00:00Z");
  assert.equal(chargedPrice(59900,null,now),59900);
  assert.equal(chargedPrice(59900,{saleAmountMnt:null,saleEndsAt:null},now),59900);
  assert.equal(chargedPrice(59900,{saleAmountMnt:39900,saleEndsAt:null},now),39900,"no end date: until an admin cancels");
  assert.equal(chargedPrice(59900,{saleAmountMnt:39900,saleEndsAt:new Date(now.getTime()+day)},now),39900);
  assert.equal(chargedPrice(59900,{saleAmountMnt:39900,saleEndsAt:new Date(now.getTime()-1)},now),59900,"an ended sale no longer applies");
  assert.equal(chargedPrice(59900,{saleAmountMnt:59900,saleEndsAt:null},now),59900);
  assert.equal(chargedPrice(29900,{saleAmountMnt:39900,saleEndsAt:null},now),29900,"a stale sale above the regular price is ignored");
  // An admin sale price stays in whole hundreds, within the price limits and below the regular price.
  assert.ok(validSalePrice(39900,59900));
  for(const bad of [59900,60000,39950,500,"39900",null,Number.NaN])assert.ok(!validSalePrice(bad,59900),String(bad));
  // The last sale day is the end of that day in Ulaanbaatar; a past day or a malformed date is refused.
  assert.equal(saleEndFromDate("2026-11-30",now)?.toISOString(),"2026-11-30T15:59:59.999Z");
  for(const bad of ["2026-11-19","2026-13-01","30.11.2026","",null,undefined,5])assert.equal(saleEndFromDate(bad,now),null,String(bad));
  // The server prices every order and checks it again when it is confirmed; the price a page sends is only compared.
  assert.match(text("src/modules/subscriptions/prices.ts"),/const amountMnt = chargedPrice\(regularMnt, row, now\);/);
  assert.match(text("src/modules/subscriptions/service.ts"),/if\(order\.amountMnt!==amountMnt\)throw new PriceChanged\(amountMnt\);/);
  const admin=text("src/modules/admin/service.ts");
  assert.match(admin,/"set-price","set-sale",/);
  assert.match(admin,/if\(amount!==null&&!validSalePrice\(amount,regular\)\)throw new ApiError\(400/);
  assert.match(admin,/dropSale/,"a regular price at or below the sale clears the sale");
});
test("ЭЕШ is sold as a pass until the summer 2027 exam: one price, a fixed last day, only while it beats the monthly prices",()=>{
  // Owner request 2026-12-15. The pass is a third length of the ЭЕШ plan with its own price row; no other plan has one.
  assert.deepEqual(SEASON_PASSES.map(pass=>[pass.program,pass.key,pass.amountMnt,pass.endsAt]),[["entrance","entrance:season",89000,"2027-07-31T23:59:59.999+08:00"]]);
  assert.equal(seasonPassFor("entrance"),SEASON_PASSES[0]);
  for(const none of ["topik_basic","ielts_pro","sat","",null,undefined])assert.equal(seasonPassFor(none),undefined,String(none));
  for(const ok of [1,3,SEASON_TERM])assert.ok(isOrderLength(ok));
  for(const bad of [0,2,"3","Season","year",null,undefined])assert.ok(!isOrderLength(bad),String(bad));
  // Billing months to the last day, and the least those months cost with the 1 and 3 month prices.
  const end=new Date(SEASON_PASSES[0].endsAt);
  assert.equal(monthsToReach(end,new Date("2026-12-15T04:00:00Z")),8);
  assert.equal(monthsToReach(end,new Date("2027-04-30T04:00:00Z")),4);
  assert.equal(monthsToReach(end,new Date("2027-05-01T04:00:00Z")),3);
  assert.equal(monthsToReach(end,new Date("2027-08-01T04:00:00Z")),0);
  assert.equal(cheapestCover(8,19900,49900),2*49900+2*19900);
  assert.equal(cheapestCover(4,29900,74900),74900+29900);
  assert.equal(cheapestCover(2,29900,74900),59800);
  assert.equal(cheapestCover(2,29900,49900),49900,"three months may cost less than two");
  assert.equal(cheapestCover(0,29900,74900),0);
  // In December, at the launch sale prices, the pass costs 89,000 against 139,600 month by month.
  const pass=SEASON_PASSES[0],december=new Date("2026-12-15T04:00:00Z");
  const offer=seasonOffer(pass,null,19900,49900,december);
  assert.deepEqual([offer.amountMnt,offer.regularMnt,offer.onSale,offer.insteadMnt,offer.endsAt.toISOString()],[89000,89000,false,139600,"2027-07-31T15:59:59.999Z"]);
  assert.ok(offer.monthsLeft>7.4&&offer.monthsLeft<7.6);
  // An admin price row and a sale on it are used as for any plan length.
  const sold=seasonOffer(pass,{amountMnt:99000,saleAmountMnt:79000,saleEndsAt:null},19900,49900,december);
  assert.deepEqual([sold.amountMnt,sold.regularMnt,sold.onSale],[79000,99000,true]);
  // It is never sold when the same time costs no more with the monthly prices: from May at list prices, or at once if an
  // admin prices it too high; and never after its last day.
  assert.ok(seasonOffer(pass,null,29900,74900,new Date("2027-04-30T04:00:00Z")),"four months left: 104,800 month by month");
  assert.equal(seasonOffer(pass,null,29900,74900,new Date("2027-05-01T04:00:00Z")),null,"three months left cost 74,900");
  assert.equal(seasonOffer(pass,{amountMnt:150000,saleAmountMnt:null,saleEndsAt:null},19900,49900,december),null);
  assert.equal(seasonOffer(pass,null,19900,49900,new Date("2027-08-01T04:00:00Z")),null);
  // The admin Prices and Sales tabs list it after the plan's 1 and 3 month rows, and accept its key.
  assert.deepEqual(priceTargets().slice(0,4).map(target=>[target.key,target.months,target.defaultMnt]),[["entrance",1,29900],["entrance:3m",3,74900],["entrance:season","season",89000],["sat_basic",1,29900]]);
  assert.equal(priceTargets().length,subscriptionPlans.length*2+1);
  assert.equal(findPriceTarget("entrance:season")?.title,"ЭЕШ · 2027 оны ЭЕШ дуустал");
  assert.equal(findPriceTarget("ielts_pro:3m")?.defaultMnt,149900);
  for(const bad of ["topik_basic:season","entrance:2m","english_pro","",null,42,"a".repeat(50)])assert.equal(findPriceTarget(bad),undefined,String(bad));
  // The order keeps the pass's last day; the server sets it, prices the order by the pass and refuses a pass that adds nothing.
  const service=text("src/modules/subscriptions/service.ts"),route=text("src/app/api/subscriptions/orders/route.ts");
  assert.match(text("prisma/schema.prisma"),/\n  until DateTime\?\n/);
  assert.match(text("prisma/migrations/20261215110000_eesh_season_pass/migration.sql"),/ALTER TABLE "SubscriptionOrder" ADD COLUMN "until" TIMESTAMP\(3\);/);
  assert.match(service,/create:\{userId,program:plan\.program,months:length===SEASON_TERM\?1:length,until,amountMnt,activeKey\}/);
  assert.match(service,/const season=order\.until\?await pricedSeason\(order\.program,tx\):undefined/);
  assert.match(service,/order\.until\.getTime\(\)!==season\?\.season\.endsAt\.getTime\(\)/);
  assert.equal(service.match(/passUseless\(await /g)?.length,2,"checked when the order is made and again when it is paid");
  assert.doesNotMatch(route,/until|endsAt|amountMnt/,"the page sends no last day, and the price it showed is only compared");
});
test("a Basic is not sold on top of an active Pro of its exam, or a retired family Pro that covers it",()=>{
  assert.deepEqual(PRO_OF,{sat_basic:["sat_pro","english_pro","language"],ielts_basic:["ielts_pro","english_pro","language"],toefl_basic:["toefl_pro","english_pro","language"]});
  assert.match(text("src/modules/subscriptions/service.ts"),/for\(const pro of PRO_OF\[plan\.program\]\?\?\[\]\)if\(await hasSubscription\(userId,pro\)\)throw new ApiError\(409/);
});
test("credit packs are a list of 1-12 different sizes with a default set",()=>{
  assert.deepEqual(DEFAULT_CREDIT_PACKS.map(pack=>pack.credits),[200,500,1000]);
  // Owner rule 2026-11-20: ₮15 a credit for 200, ₮12 for 500 and 1,000 (no discount for the larger pack).
  assert.deepEqual(DEFAULT_CREDIT_PACKS.map(pack=>pack.amountMnt),[3000,6000,12000]);
  assert.ok(validCreditPacks(DEFAULT_CREDIT_PACKS.map(pack=>({...pack}))));
  assert.ok(validCreditPacks([{credits:10,amountMnt:1000}]));
  assert.ok(validCreditPacks(Array.from({length:12},(_,index)=>({credits:100*(index+1),amountMnt:1000+100*index}))));
  assert.ok(!validCreditPacks([]),"an empty list is the reset, handled before validation");
  assert.ok(!validCreditPacks(Array.from({length:13},(_,index)=>({credits:100*(index+1),amountMnt:1000}))),"13 packs");
  assert.ok(!validCreditPacks([{credits:500,amountMnt:2500},{credits:500,amountMnt:3000}]),"duplicate credits");
  assert.ok(!validCreditPacks([{credits:5,amountMnt:2500}]));assert.ok(!validCreditPacks([{credits:500,amountMnt:2550}]));
  assert.ok(!validCreditPacks([{credits:500,amountMnt:2500,extra:1}]));assert.ok(!validCreditPacks("packs"));assert.ok(!validCreditPacks([null]));
});
