"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, ClipboardList, PackageCheck, ShieldCheck, Store } from "lucide-react";

type Choice = { id: string; label: string; correct: boolean; feedback: string };
const stock = [
  { name: "নমুনা পণ্য A", batch: "DEMO-A01", expiry: "2027-03-31", status: "sealed" },
  { name: "নমুনা পণ্য B", batch: "DEMO-B02", expiry: "2026-11-30", status: "expired" },
  { name: "নমুনা পণ্য C", batch: "DEMO-C03", expiry: "2027-08-15", status: "damaged" },
] as const;

const stages = [
  { title: "১. লেবেল যাচাই", intro: "একজন কৃষক ধানের জমির জন্য একটি পণ্য জানতে চাইলেন। প্যাকেটে ফসল, লক্ষ্যবস্তু ও সতর্কতার তথ্য আছে কি না—আগে কী করবেন?", choices: [
    { id: "read", label: "মূল প্যাকেটের সম্পূর্ণ অনুমোদিত লেবেল পড়ব; ফসল, লক্ষ্যবস্তু, নিবন্ধন ও সতর্কতা মিলিয়ে দেখব।", correct: true, feedback: "সঠিক। পণ্যের নাম বা পরিচিতি নয়—লেবেলে অনুমোদিত ব্যবহার ও সতর্কতা যাচাইয়ের ভিত্তিতেই আলোচনা করতে হবে।" },
    { id: "brand", label: "পরিচিত ব্র্যান্ড হলে লেবেল না পড়েই বলব।", correct: false, feedback: "ব্র্যান্ড পরিচিত হলেও প্রতিটি পণ্যের অনুমোদিত ফসল, লক্ষ্যবস্তু ও সতর্কতা আলাদা হতে পারে।" },
    { id: "guess", label: "অন্য ফসলে ব্যবহারের অভিজ্ঞতা থেকে অনুমান করব।", correct: false, feedback: "এক ফসলের ব্যবহার অন্য ফসলে প্রযোজ্য ধরে নেওয়া নিরাপদ নয়।" },
  ]},
  { title: "২. মজুত ও মেয়াদ", intro: "স্টক রেজিস্টারে একটি মেয়াদোত্তীর্ণ ও একটি ক্ষতিগ্রস্ত প্যাকেট পাওয়া গেল। আপনার করণীয় কী?", choices: [
    { id: "isolate", label: "দুটিকে বিক্রয়যোগ্য মজুত থেকে আলাদা করে চিহ্নিত করব এবং প্রযোজ্য কর্তৃপক্ষ/সরবরাহকারীর নির্দেশনা নেব।", correct: true, feedback: "সঠিক। সন্দেহজনক, ক্ষতিগ্রস্ত বা মেয়াদোত্তীর্ণ পণ্য বিক্রির জন্য রাখা উচিত নয়; নিরাপদ ব্যবস্থাপনার নির্দেশনা যাচাই করুন।" },
    { id: "discount", label: "দ্রুত বিক্রির জন্য ছাড় দেব।", correct: false, feedback: "ছাড় দিয়ে বিক্রি করলে পণ্যের নিরাপত্তা বা মেয়াদের সমস্যা দূর হয় না।" },
    { id: "relabel", label: "নতুন তারিখ লিখে প্যাকেট ঠিক করে দেব।", correct: false, feedback: "লেবেল বা মেয়াদের তথ্য পরিবর্তন করা যাবে না।" },
  ]},
  { title: "৩. কৃষকের সঙ্গে দায়িত্বশীল যোগাযোগ", intro: "কৃষক একটি পাতার দাগের ছবি দেখিয়ে সঙ্গে সঙ্গে স্প্রে চাইলেন। সবচেয়ে দায়িত্বশীল উত্তর কোনটি?", choices: [
    { id: "ask", label: "ফসলের পর্যায়, লক্ষণের বিস্তার, সময়, মাঠের অবস্থা ও আগের ব্যবস্থাপনা জেনে প্রয়োজনে সম্প্রসারণ সহায়তায় পাঠাব।", correct: true, feedback: "সঠিক। একটি ছবি বা লক্ষণ দেখে রোগ নিশ্চিত করা যায় না; আগে পর্যবেক্ষণ ও যাচাই জরুরি।" },
    { id: "sell", label: "সবচেয়ে বেশি বিক্রি হয় এমন পণ্য দেব।", correct: false, feedback: "বিক্রির জনপ্রিয়তা রোগ নির্ণয় বা পণ্য নির্বাচনের বৈজ্ঞানিক ভিত্তি নয়।" },
    { id: "mix", label: "দুটি পণ্য মিশিয়ে ব্যবহার করতে বলব।", correct: false, feedback: "অনুমোদিত লেবেল ও নির্ভরযোগ্য নির্দেশনা ছাড়া মিশ্রণ পরামর্শ দেওয়া যাবে না।" },
  ]},
  { title: "৪. নথি ও নৈতিক বিক্রয়", intro: "একটি পণ্যের ব্যাচ নম্বর ও মেয়াদ নথিতে নেই। কীভাবে এগোবেন?", choices: [
    { id: "record", label: "প্যাকেটের তথ্য যাচাই করে ব্যাচ/লট, মেয়াদ ও সরবরাহের তথ্য নথিভুক্ত করব; অমিল থাকলে বিক্রি স্থগিত রেখে যাচাই করব।", correct: true, feedback: "সঠিক। নির্ভুল নথি অনুসরণযোগ্যতা ও দায়িত্বশীল দোকান ব্যবস্থাপনায় সহায়তা করে।" },
    { id: "ignore", label: "নথি ছাড়াই বিক্রি চালিয়ে যাব।", correct: false, feedback: "নথি না থাকলে পরে পণ্যের উৎস বা ব্যাচ শনাক্ত করা কঠিন হয়।" },
    { id: "invent", label: "অনুমান করে ব্যাচ নম্বর লিখব।", correct: false, feedback: "নথিতে অনুমানভিত্তিক তথ্য যোগ করা যাবে না; মূল প্যাকেট/চালান থেকে যাচাই করুন।" },
  ]},
] satisfies { title: string; intro: string; choices: Choice[] }[];

export default function DealerSimulatorPage() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const score = useMemo(() => stages.reduce((sum, stage, index) => sum + (stage.choices.find((c) => c.id === answers[index])?.correct ? 1 : 0), 0), [answers]);
  const finished = Object.keys(answers).length === stages.length;
  return <main className="min-h-screen bg-[#f7fdf9] text-[#173d30]">
    <header className="border-b border-[#d5e8dc] bg-white"><div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4"><a href="/learning" className="inline-flex items-center gap-2 text-sm font-semibold text-[#006a4e]"><ArrowLeft className="h-4 w-4" /> শেখার কেন্দ্র</a><span className="text-xs text-[#668074]">স্বাধীন অনুশীলন</span></div></header>
    <div className="mx-auto max-w-5xl px-4 py-9">
      <div className="rounded-3xl bg-[#073d30] p-6 text-white sm:p-9"><div className="flex items-center gap-2 text-sm font-semibold text-[#f5d98b]"><Store className="h-5 w-5" /> হাতে-কলমে দোকান ব্যবস্থাপনা</div><h1 className="mt-3 text-3xl font-bold sm:text-4xl">ডিলার-শপ সিমুলেটর</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-white/85">লেবেল যাচাই, মজুত ও মেয়াদ, কৃষকের সঙ্গে যোগাযোগ এবং নৈতিক নথি ব্যবস্থাপনা—চারটি বাস্তবধর্মী পরিস্থিতিতে সিদ্ধান্ত অনুশীলন করুন।</p><p className="mt-4 text-xs leading-6 text-[#f5d98b]">এটি কাল্পনিক নমুনা-ভিত্তিক শেখার অনুশীলন; বাস্তব পণ্যের অনুমোদন, মাত্রা, লাইসেন্স বা সরকারি পরামর্শ নয়।</p></div>
      <section className="mt-7 rounded-2xl border border-[#d8e8de] bg-white p-5 sm:p-6"><div className="flex items-center gap-2 font-bold text-[#164b38]"><PackageCheck className="h-5 w-5 text-[#006a4e]" /> নমুনা স্টক কার্ড</div><p className="mt-2 text-sm text-[#668074]">নিচের সব পণ্য কাল্পনিক; এগুলো কোনো বাস্তব ব্র্যান্ড বা বাজারজাত পণ্য নয়।</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{stock.map((item) => <article key={item.batch} className="rounded-xl border border-[#d8e8de] bg-[#fbfdfb] p-4"><p className="font-bold">{item.name}</p><p className="mt-1 text-xs text-[#668074]">ব্যাচ: {item.batch}</p><p className="mt-1 text-xs text-[#668074]">নমুনা মেয়াদ: {item.expiry}</p><span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === "sealed" ? "bg-[#e7f4eb] text-[#17603d]" : "bg-[#fff0e8] text-[#9a4b25]"}`}>{item.status === "sealed" ? "অক্ষত নমুনা" : item.status === "expired" ? "মেয়াদোত্তীর্ণ নমুনা" : "ক্ষতিগ্রস্ত নমুনা"}</span></article>)}</div><p className="mt-4 text-xs leading-6 text-[#71877c]">মজুত ঘোরানোর নীতি স্থানীয় বিধি, সরবরাহকারীর শর্ত ও পণ্যের লেবেলের সঙ্গে সামঞ্জস্য রেখে নির্ধারণ করুন; এখানে কোনো আইনগত বাধ্যবাধকতা দাবি করা হচ্ছে না।</p></section>
      <section className="mt-8 space-y-5">{stages.map((stage, index) => { const chosen = stage.choices.find((c) => c.id === answers[index]); return <article key={stage.title} className="rounded-2xl border border-[#d8e8de] bg-white p-5 sm:p-6"><div className="flex items-center gap-2 text-xs font-bold text-[#b08425]"><ClipboardList className="h-4 w-4" /> পরিস্থিতি {index + 1} / {stages.length}</div><h2 className="mt-2 text-xl font-bold text-[#164b38]">{stage.title}</h2><p className="mt-2 text-sm leading-7 text-[#587266]">{stage.intro}</p><div className="mt-4 grid gap-2">{stage.choices.map((choice) => <button key={choice.id} type="button" onClick={() => setAnswers((current) => ({ ...current, [index]: choice.id }))} aria-pressed={answers[index] === choice.id} className={`rounded-xl border p-3 text-left text-sm leading-6 transition ${answers[index] === choice.id ? "border-[#006a4e] bg-[#eaf5ee] ring-2 ring-[#006a4e]/10" : "border-[#d8e8de] hover:bg-[#f5faf6]"}`}>{choice.label}</button>)}</div>{chosen && <div className={`mt-4 rounded-xl p-4 text-sm leading-7 ${chosen.correct ? "bg-[#e8f5ed] text-[#175c3b]" : "bg-[#fff5e8] text-[#79511c]"}`}><strong>{chosen.correct ? "সঠিক সিদ্ধান্ত" : "আরও একবার ভাবুন"}</strong> — {chosen.feedback}</div>}</article>; })}</section>
      <section className="mt-8 rounded-2xl border border-[#c7dfcf] bg-[#edf6f0] p-5"><div className="flex items-center gap-2 font-bold text-[#164b38]"><CheckCircle2 className="h-5 w-5" /> আপনার অনুশীলনের ফল</div><p className="mt-2 text-2xl font-bold text-[#006a4e]">{finished ? `${score} / ${stages.length}` : `${Object.keys(answers).length} / ${stages.length} সম্পন্ন`}</p><p className="mt-2 text-sm leading-7 text-[#587266]">{finished ? score === stages.length ? "চমৎকার! সব পরিস্থিতিতে দায়িত্বশীল সিদ্ধান্ত বেছে নিয়েছেন।" : "ভুল উত্তরগুলোর ব্যাখ্যা পড়ুন এবং আবার চেষ্টা করুন।" : "সব পরিস্থিতির উত্তর দিলে আপনার অনুশীলনের সারাংশ এখানে দেখা যাবে।"}</p><button type="button" onClick={() => setAnswers({})} className="mt-4 rounded-lg border border-[#a9cbb6] bg-white px-4 py-2 text-sm font-semibold text-[#006a4e]">আবার শুরু করুন</button></section>
      <footer className="mt-9 border-t border-[#d8e8de] py-5 text-center text-xs leading-6 text-[#71877c]"><ShieldCheck className="mx-auto mb-2 h-5 w-5" />স্বাধীন শিক্ষামূলক অনুশীলন—সরকারি প্রশিক্ষণ, লাইসেন্সিং বা স্বীকৃত সনদ নয়। বাস্তব ব্যবহারে সর্বশেষ অনুমোদিত লেবেল ও সরকারি নির্দেশনা যাচাই করুন।</footer>
    </div>
  </main>;
}
