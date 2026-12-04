// TOEFL iBT Build a Sentence practice for the TOEFL Essay Studio (owner request 2026-11-19). Original items written for the
// studio (none is taken from the nine TOEFL mocks), checked in the browser with no AI: the placed boxes either rebuild the
// reply or they do not. Pure and dependency-free: Node's test runner imports this file directly.
import {buildSlots} from "../exams/toefl/slots.ts";

export type BuildFocus="statement"|"negation"|"yes_no_question"|"wh_question"|"embedded_question"|"perfect"|"passive"|"relative_clause"|"comparative"|"conditional"|"request"|"suggestion"|"advice"|"reported_speech"|"superlative";
/**
 * One item. `chips` are the reply's boxes in the right order; `prefix` and `suffix` are printed around the boxes; `extra` is one
 * box that does not belong. `answer` is the whole reply, which the chips, prefix and suffix must rebuild exactly.
 */
export type BuildItem={id:string;context:string;answer:string;chips:string[];prefix?:string;suffix?:string;extra?:string;focus:BuildFocus};
export type BuildSet={id:string;title:string;items:BuildItem[]};

/** What to look at when an item is wrong, in Mongolian. */
export const BUILD_FOCUS:Record<BuildFocus,string>={
 statement:"Хүүрнэх өгүүлбэр: өгүүлэгдэхүүн → үйл үг → тусагдахуун → нэмэлт.",
 negation:"Үгүйсгэл: туслах үйл үг + not (didn't, doesn't) үндсэн үйл үгийн өмнө.",
 yes_no_question:"Тийм/үгүй асуулт: туслах үйл үг өгүүлэгдэхүүний өмнө (Did you…? Was it…?).",
 wh_question:"Асуух үгтэй асуулт: асуух үг → туслах үйл үг → өгүүлэгдэхүүн → үйл үг.",
 embedded_question:"Шууд бус асуулт: if/when-ийн дараа энгийн дараалал (…if it will happen, …if they are included).",
 perfect:"Төгс цаг: have/has + been эсвэл үйл үгийн III хэлбэр.",
 passive:"Үйлдэгдэх хэв: be + үйл үгийн III хэлбэр (was moved, are being repaired).",
 relative_clause:"Тодотгол өгүүлбэр: that/whose хэсэг тодотгож буй нэрийнхээ дараа, үндсэн үйл үг сүүлд.",
 comparative:"Харьцуулалт: харьцуулах зэрэг + than + харьцуулж буй зүйл.",
 conditional:"Нөхцөл: If хэсэг нөхцөлийг, үндсэн хэсэг (will/would) үр дүнг хэлнэ.",
 request:"Хүсэлт: Could you / Do you want me to + үйл үгийн үндсэн хэлбэр.",
 suggestion:"Санал: How about + нэр үг.",
 advice:"Зөвлөгөө: You should + үйл үгийн үндсэн хэлбэр.",
 reported_speech:"Дам яриа: said (that) + өгүүлэгдэхүүн + өнгөрсөн цагийн үйл үг.",
 superlative:"Онцлох зэрэг: the best + нэр үг + тодотгол хэсэг.",
};


// A fixed shuffle per item (a hash of its id), so the server and the browser print the same order.
function seeded(id:string){let h=2166136261;for(const c of id){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296;};}
/** The boxes in the order the student sees them: the chips and the extra box, shuffled, never already in order. */
export function buildDisplay(item:BuildItem):string[] {
 const boxes=[...item.chips,...(item.extra?[item.extra]:[])],random=seeded(item.id);
 for(let i=boxes.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[boxes[i],boxes[j]]=[boxes[j],boxes[i]];}
 if(boxes.slice(0,item.chips.length).every((chip,at)=>chip===item.chips[at]))boxes.push(boxes.shift()!);
 return boxes;
}
/** The item as the mock's Build a Sentence view prints it (`exams/toefl/view.tsx`). */
export function buildTask(item:BuildItem) {
 return {context:item.context,prefix:item.prefix,suffix:item.suffix,end:item.answer.slice(-1),chips:buildDisplay(item),slots:item.chips.length};
}
/** The boxes the student placed, in order (a saved reply is the placed boxes joined by spaces). */
export const placedBoxes=(item:BuildItem,value:string)=>buildSlots(value,buildDisplay(item));
/** Right only when every box is placed, in the reply's order. */
export function buildCorrect(item:BuildItem,value:string) {
 const placed=placedBoxes(item,value);
 return placed.length===item.chips.length&&placed.every((chip,at)=>chip.toLocaleLowerCase("en")===item.chips[at].toLocaleLowerCase("en"));
}
/** The reply the chips, prefix and suffix make, capitalised and punctuated as `answer` must be. */
export function rebuiltAnswer(item:BuildItem) {
 const text=[item.prefix,...item.chips,item.suffix].filter(Boolean).join(" ");
 return text.charAt(0).toLocaleUpperCase("en")+text.slice(1)+item.answer.slice(-1);
}
