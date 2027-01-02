"use client";

import { useEffect, useMemo, useState } from "react";
import { signOut } from "next-auth/react";
import {
  ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, ClipboardList,
  FileText, Leaf, Package, PackageCheck, RotateCcw, ShieldCheck,
  ShoppingBag, Store, UserRound, Warehouse, AlertTriangle, Eye,
  ChevronRight, ScanSearch, BadgeCheck, Clock3, MessageCircle, Activity,
} from "lucide-react";

type Choice = { id: string; label: string; correct: boolean; feedback: string };
type Stage = { title: string; short: string; intro: string; scene: string; task: string; choices: Choice[] };

const stock = [
  { name: "নমুনা পণ্য A", batch: "DEMO-A01", expiry: "2027-03-31", status: "sealed", note: "সিল অক্ষত · লেবেল পাঠযোগ্য" },
  { name: "নমুনা পণ্য B", batch: "DEMO-B02", expiry: "2026-11-30", status: "expired", note: "নমুনা মেয়াদ অতিক্রান্ত" },
  { name: "নমুনা পণ্য C", batch: "DEMO-C03", expiry: "2027-08-15", status: "damaged", note: "প্যাকেট ক্ষতিগ্রস্ত · বিক্রয় স্থগিত" },
] as const;

const stages: Stage[] = [
  { title: "লেবেল যাচাই", short: "লেবেল", scene: "একজন কৃষক ধানের জমির জন্য একটি পণ্য জানতে চাইলেন। কাউন্টারে একটি সিল করা নমুনা প্যাকেট রাখা আছে।", intro: "প্যাকেটের ফসল, লক্ষ্যবস্তু, নিবন্ধন ও সতর্কতার তথ্য যাচাই না করে সিদ্ধান্ত নেবেন না।", task: "প্যাকেটটি পরীক্ষা করুন। কোন পদক্ষেপটি আগে নেওয়া উচিত?", choices: [
    { id: "read", label: "মূল প্যাকেটের সম্পূর্ণ অনুমোদিত লেবেল পড়ব; ফসল, লক্ষ্যবস্তু, নিবন্ধন ও সতর্কতা মিলিয়ে দেখব।", correct: true, feedback: "সঠিক। পণ্যের পরিচিতি নয়—লেবেলে অনুমোদিত ব্যবহার ও সতর্কতা যাচাইয়ের ভিত্তিতেই আলোচনা করতে হবে।" },
    { id: "brand", label: "পরিচিত ব্র্যান্ড হলে লেবেল না পড়েই বলব।", correct: false, feedback: "ব্র্যান্ড পরিচিত হলেও প্রতিটি পণ্যের অনুমোদিত ব্যবহার ও সতর্কতা আলাদা হতে পারে।" },
    { id: "guess", label: "অন্য ফসলে ব্যবহারের অভিজ্ঞতা থেকে অনুমান করব।", correct: false, feedback: "এক ফসলের ব্যবহার অন্য ফসলে প্রযোজ্য ধরে নেওয়া নিরাপদ নয়।" },
  ]},
  { title: "মজুত ও মেয়াদ", short: "মজুত", scene: "দোকানের তাক পরিদর্শনে তিনটি নমুনা প্যাকেট দেখা গেল। একটি অক্ষত, একটি মেয়াদোত্তীর্ণ এবং একটি ক্ষতিগ্রস্ত।", intro: "প্রতিটি প্যাকেটের অবস্থা, ব্যাচ ও মেয়াদ আলাদাভাবে যাচাই করুন।", task: "মেয়াদোত্তীর্ণ ও ক্ষতিগ্রস্ত প্যাকেটের ক্ষেত্রে কী করবেন?", choices: [
    { id: "isolate", label: "দুটিকে বিক্রয়যোগ্য মজুত থেকে আলাদা করে চিহ্নিত করব এবং প্রযোজ্য কর্তৃপক্ষ/সরবরাহকারীর নির্দেশনা নেব।", correct: true, feedback: "সঠিক। সন্দেহজনক, ক্ষতিগ্রস্ত বা মেয়াদোত্তীর্ণ পণ্য বিক্রির জন্য রাখা উচিত নয়।" },
    { id: "discount", label: "দ্রুত বিক্রির জন্য ছাড় দেব।", correct: false, feedback: "ছাড় দিয়ে বিক্রি করলে পণ্যের নিরাপত্তা বা মেয়াদের সমস্যা দূর হয় না।" },
    { id: "relabel", label: "নতুন তারিখ লিখে প্যাকেট ঠিক করে দেব।", correct: false, feedback: "লেবেল বা মেয়াদের তথ্য পরিবর্তন করা যাবে না।" },
  ]},
  { title: "কৃষকের সঙ্গে দায়িত্বশীল যোগাযোগ", short: "কৃষক", scene: "একজন কৃষক পাতার দাগের ছবি দেখিয়ে দ্রুত স্প্রে করার পরামর্শ চাইছেন।", intro: "একটি ছবি বা একটি লক্ষণ দেখে রোগ নিশ্চিত করা যায় না। আগে প্রেক্ষাপট বুঝুন।", task: "কৃষককে আপনার প্রথম উত্তর কী হবে?", choices: [
    { id: "ask", label: "ফসলের পর্যায়, লক্ষণের বিস্তার, সময়, মাঠের অবস্থা ও আগের ব্যবস্থাপনা জেনে প্রয়োজনে সম্প্রসারণ সহায়তায় পাঠাব।", correct: true, feedback: "সঠিক। পর্যবেক্ষণ ও যাচাই ছাড়া পণ্য বেছে দেওয়া উচিত নয়।" },
    { id: "sell", label: "সবচেয়ে বেশি বিক্রি হয় এমন পণ্য দেব।", correct: false, feedback: "জনপ্রিয়তা রোগ নির্ণয় বা পণ্য নির্বাচনের বৈজ্ঞানিক ভিত্তি নয়।" },
    { id: "mix", label: "দুটি পণ্য মিশিয়ে ব্যবহার করতে বলব।", correct: false, feedback: "অনুমোদিত লেবেল ও নির্ভরযোগ্য নির্দেশনা ছাড়া মিশ্রণ পরামর্শ দেওয়া যাবে না।" },
  ]},
  { title: "নথি ও নৈতিক বিক্রয়", short: "নথি", scene: "বিক্রয়ের আগে রেজিস্টারে ব্যাচ নম্বর ও মেয়াদের ঘর ফাঁকা দেখা গেল।", intro: "অনুসরণযোগ্যতার জন্য সঠিক নথি জরুরি। অনুমান করে কোনো তথ্য পূরণ করবেন না।", task: "নথি অসম্পূর্ণ থাকলে কীভাবে এগোবেন?", choices: [
    { id: "record", label: "প্যাকেটের তথ্য যাচাই করে ব্যাচ/লট, মেয়াদ ও সরবরাহের তথ্য নথিভুক্ত করব; অমিল থাকলে বিক্রি স্থগিত রেখে যাচাই করব।", correct: true, feedback: "সঠিক। মূল প্যাকেট ও সরবরাহ নথি মিলিয়ে নির্ভুল তথ্য সংরক্ষণ করুন।" },
    { id: "ignore", label: "নথি ছাড়াই বিক্রি চালিয়ে যাব।", correct: false, feedback: "নথি না থাকলে পরে পণ্যের উৎস বা ব্যাচ শনাক্ত করা কঠিন হয়।" },
    { id: "invent", label: "অনুমান করে ব্যাচ নম্বর লিখব।", correct: false, feedback: "নথিতে অনুমানভিত্তিক তথ্য যোগ করা যাবে না।" },
  ]},
];

const stations = [
  { icon: ScanSearch, label: "লেবেল ডেস্ক", hint: "প্যাকেট পরীক্ষা" },
  { icon: Warehouse, label: "স্টক রুম", hint: "মজুত ও মেয়াদ" },
  { icon: UserRound, label: "কৃষক কাউন্টার", hint: "কথোপকথন" },
  { icon: ClipboardList, label: "রেকর্ড ডেস্ক", hint: "নথি যাচাই" },
];

export default function DealerSimulatorPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [inspected, setInspected] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [guidedMode, setGuidedMode] = useState(true);
  const [selectedBatch, setSelectedBatch] = useState<string>("DEMO-A01");
  const [stockStatus, setStockStatus] = useState<Record<string, "saleable" | "quarantine" | "simulated-sold">>({
    "DEMO-A01": "saleable", "DEMO-B02": "saleable", "DEMO-C03": "saleable",
  });
  const [labelVerified, setLabelVerified] = useState(false);
  const [ledger, setLedger] = useState<string[]>(["দোকান খোলা হয়েছে · প্রশিক্ষণ সেশন শুরু"]);
  const [receivedSamples, setReceivedSamples] = useState(0);
  const [sceneMinute, setSceneMinute] = useState(9 * 60);
  const [customerReply, setCustomerReply] = useState("আমার ধানের জমিতে পাতায় দাগ দেখা যাচ্ছে। কী তথ্য আগে জানাব?");
  const [customerMood, setCustomerMood] = useState<"waiting" | "listening" | "guided">("waiting");
  const [progressMode, setProgressMode] = useState<"loading" | "account" | "local">("loading");
  const [progressSavedAt, setProgressSavedAt] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    fetch("/api/learning-progress", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          if (active) setProgressMode("local");
          return null;
        }
        return response.json();
      })
      .then((result) => {
        if (!active || !result) return;
        const data = result?.progress?.data;
        if (data && typeof data === "object") {
          if (Number.isInteger(data.step)) setStep(Math.max(0, Math.min(3, data.step)));
          if (data.answers && typeof data.answers === "object") setAnswers(data.answers);
          if (typeof data.showGuide === "boolean") setShowGuide(data.showGuide);
          if (typeof data.guidedMode === "boolean") setGuidedMode(data.guidedMode);
          if (typeof data.selectedBatch === "string" && stock.some((item) => item.batch === data.selectedBatch)) setSelectedBatch(data.selectedBatch);
          if (data.stockStatus && typeof data.stockStatus === "object") setStockStatus(data.stockStatus);
          if (typeof data.labelVerified === "boolean") setLabelVerified(data.labelVerified);
          if (Array.isArray(data.ledger)) setLedger(data.ledger.filter((item: unknown) => typeof item === "string").slice(-100));
          if (Number.isInteger(data.receivedSamples)) setReceivedSamples(Math.max(0, Math.min(999, data.receivedSamples)));
        }
        setProgressSavedAt(result?.progress?.updatedAt ?? null);
        setProgressMode("account");
      })
      .catch(() => { if (active) setProgressMode("local"); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (progressMode !== "account") return;
    const timer = window.setTimeout(() => {
      fetch("/api/learning-progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: { step, answers, showGuide, guidedMode, selectedBatch, stockStatus, labelVerified, ledger: ledger.slice(-100), receivedSamples } }),
      }).then((response) => {
        if (response.ok) setProgressSavedAt(new Date().toISOString());
      }).catch(() => undefined);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [progressMode, step, answers, showGuide, guidedMode, selectedBatch, stockStatus, labelVerified, ledger, receivedSamples]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneMinute((value) => (value + 1) % (24 * 60));
    }, 12000);
    return () => window.clearInterval(timer);
  }, []);
  const clockLabel = `${String(Math.floor(sceneMinute / 60)).padStart(2, "0")}:${String(sceneMinute % 60).padStart(2, "0")}`;
  const respondToCustomer = (reply: string, mood: "listening" | "guided") => {
    setCustomerReply(reply);
    setCustomerMood(mood);
    setLedger((current) => [...current, `কৃষক কাউন্টার · ${reply}`]);
  };
  const selectedStock = stock.find((item) => item.batch === selectedBatch) ?? stock[0];
  const selectedStatus = stockStatus[selectedBatch];
  const stage = stages[step];
  const chosen = stage.choices.find((choice) => choice.id === answers[step]);
  const score = useMemo(() => stages.reduce((sum, item, index) => sum + (item.choices.find((choice) => choice.id === answers[index])?.correct ? 1 : 0), 0), [answers]);
  const finished = stages.every((_, index) => Boolean(answers[index]));
  const goNext = () => { if (step < stages.length - 1) { setStep((value) => value + 1); setInspected(false); } };
  const restart = () => {
    setStep(0); setAnswers({}); setInspected(false); setShowGuide(false); setGuidedMode(true);
    setSelectedBatch("DEMO-A01");
    setStockStatus({ "DEMO-A01": "saleable", "DEMO-B02": "saleable", "DEMO-C03": "saleable" });
    setLabelVerified(false); setLedger(["দোকান খোলা হয়েছে · প্রশিক্ষণ সেশন শুরু"]); setReceivedSamples(0);
  };
  const quarantineSelected = () => {
    if (selectedStock.status === "sealed" && selectedStatus !== "simulated-sold") return;
    setStockStatus((current) => ({ ...current, [selectedBatch]: "quarantine" }));
    setLedger((current) => [...current, `${selectedStock.name} (${selectedBatch}) · কোয়ারেন্টাইনে স্থানান্তর`]);
  };
  const completeSampleTransaction = () => {
    if (selectedStock.status !== "sealed" || !labelVerified || selectedStatus !== "saleable") return;
    setStockStatus((current) => ({ ...current, [selectedBatch]: "simulated-sold" }));
    setLedger((current) => [...current, `${selectedStock.name} · কাল্পনিক প্রশিক্ষণ লেনদেন সম্পন্ন`]);
  };
  const receiveSample = () => {
    setReceivedSamples((value) => value + 1);
    setLedger((current) => [...current, "একটি কাল্পনিক ডেমো ডেলিভারি গ্রহণ ও নথিভুক্ত"]);
  };

  return <main className="min-h-screen bg-[#edf3ee] text-[#173d30]">
    <header className="sticky top-0 z-20 border-b border-[#d4e2d7] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/learning" className="inline-flex items-center gap-2 text-sm font-semibold text-[#006a4e]"><ArrowLeft className="h-4 w-4" /> শেখার কেন্দ্র</a>
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#668074]"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> LIVE SIMULATION</span><span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {clockLabel}</span><span>কাল্পনিক দোকান</span>{progressMode === "account" ? <button type="button" onClick={() => signOut({ callbackUrl: "/account" })} className="rounded-lg border border-[#bdd2c3] px-3 py-2 font-bold text-[#006a4e]">সংরক্ষিত · সাইন আউট</button> : <a href="/account" className="rounded-lg border border-[#bdd2c3] px-3 py-2 font-bold text-[#006a4e]">সাইন ইন / অ্যাকাউন্ট</a>}</div>
      </div>
    </header>

    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-9">
      <section className="relative overflow-hidden rounded-[2rem] bg-[#073d30] p-6 text-white shadow-xl sm:p-9">
        <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-white/5" />
        <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl"><div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#f5d98b]"><Store className="h-4 w-4" /> হাতে-কলমে দোকান পরিচালনা</div><h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">ডিলার-শপ সিমুলেটর</h1><p className="mt-3 max-w-xl text-sm leading-7 text-white/80">শুধু প্রশ্নোত্তর নয়—একটি ভার্চুয়াল দোকানে ঘুরে দেখুন, নমুনা পণ্য পরীক্ষা করুন, কৃষকের সঙ্গে কথা বলুন এবং সিদ্ধান্ত নিন।</p></div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 md:min-w-48"><p className="text-xs text-white/65">আপনার অগ্রগতি</p><p className="mt-1 text-3xl font-black">{Object.keys(answers).length}<span className="text-base text-white/60"> / 4</span></p><div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-[#f5d98b] transition-all" style={{ width: `${Object.keys(answers).length * 25}%` }} /></div></div>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-[#c7dfcf] bg-white p-4 shadow-sm sm:p-5" aria-label="ধাপে ধাপে নির্দেশনা">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs font-extrabold text-[#a17b2c]">শুরু করার নির্দেশনা</p><h2 className="mt-1 text-lg font-black text-[#164b38]">গাইডেড শপ-ওয়াক</h2></div><button type="button" onClick={() => setGuidedMode((value) => !value)} className="rounded-lg border border-[#bdd2c3] px-3 py-2 text-xs font-bold text-[#17603d]">{guidedMode ? "গাইড বন্ধ" : "গাইড চালু"}</button></div>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {["নমুনা প্যাকেট নির্বাচন করুন","লেবেল ও মেয়াদ পরীক্ষা করুন","ত্রুটিপূর্ণ পণ্য আলাদা করুন","নথি ও কার্যক্রম খাতা পর্যালোচনা করুন"].map((instruction,index)=><div key={instruction} className={`rounded-xl p-3 ${guidedMode ? "bg-[#eaf5ed]" : "bg-[#f3f7f4]"}`}><span className="text-[10px] font-black text-[#a17b2c]">ধাপ ০{index+1}</span><p className="mt-1 text-xs font-bold leading-5 text-[#315c42]">{instruction}</p></div>)}
        </div>
        <p className="mt-3 text-xs leading-5 text-[#587266]">{guidedMode ? "গাইড চালু আছে: প্রতিটি স্টেশনে দৃশ্যের বস্তু নির্বাচন করুন, কাজটি সম্পন্ন করুন এবং ডান পাশের সিদ্ধান্ত-কার্ডে অনুশীলন করুন।" : "গাইড চালু করলে ধাপগুলো অনুসরণ করুন; চাইলে সরাসরি অনুশীলনও করতে পারেন।"}</p>
      </section>

      <section className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="সিমুলেশন স্টেশন">
        {stations.map((station, index) => { const Icon = station.icon; return <button key={station.label} type="button" onClick={() => { setStep(index); setInspected(false); }} className={`rounded-2xl border p-3 text-left transition sm:p-4 ${step === index ? "border-[#006a4e] bg-[#dceee2] shadow-sm ring-2 ring-[#006a4e]/10" : "border-[#d7e3d9] bg-white hover:border-[#9bbba6]"}`} aria-current={step === index ? "step" : undefined}><span className="flex items-center justify-between"><Icon className="h-5 w-5 text-[#006a4e]" />{answers[index] && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}</span><span className="mt-3 block text-sm font-bold">{station.label}</span><span className="mt-1 block text-[11px] text-[#708579]">{station.hint}</span></button>; })}
      </section>

      <section className="mt-5 grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-[1.75rem] border border-[#d5e1d7] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#e4ece6] px-5 py-4"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#a17b2c]">Virtual shop floor</p><h2 className="mt-1 text-lg font-extrabold">আপনার দোকান · {stations[step].label}</h2></div><span className="rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#39704f]">ইন্টারঅ্যাকটিভ সিমুলেশন</span></div>
          <div className="relative min-h-[390px] overflow-hidden bg-[#dce8df] p-3 sm:p-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,#fff9e8_0,transparent_32%),linear-gradient(180deg,#dce8df_0%,#c8d9cc_100%)]" />
            <div className="relative overflow-hidden rounded-2xl border-[5px] border-[#8a6544] bg-[#f4ead6] shadow-[0_12px_30px_rgba(36,62,43,.18)]">
              <svg viewBox="0 0 900 470" role="img" aria-label="কৃষি উপকরণের দোকানের দৃশ্য: তাক, নমুনা প্যাকেট, কাউন্টার, কৃষক ও কর্মী" className="block h-auto w-full">
                <defs>
                  <linearGradient id="shopWall" x2="0" y2="1"><stop stopColor="#fff8e8"/><stop offset="1" stopColor="#e8d9bd"/></linearGradient>
                  <linearGradient id="counterWood" x2="0" y2="1"><stop stopColor="#b9824f"/><stop offset="1" stopColor="#70452e"/></linearGradient>
                  <linearGradient id="shopFloor" x2="0" y2="1"><stop stopColor="#d6c4a5"/><stop offset="1" stopColor="#a88b69"/></linearGradient>
                </defs>
                <rect width="900" height="470" fill="url(#shopWall)"/>
                <rect x="0" y="0" width="900" height="48" fill="#164b38"/>
                <text x="30" y="31" fill="#fff8e8" fontSize="19" fontWeight="800">কৃষি উপকরণ কেন্দ্র · PRACTICE SHOP</text>
                <rect x="38" y="72" width="250" height="155" rx="8" fill="#b9d5c2" stroke="#78573c" strokeWidth="10"/>
                <rect x="50" y="84" width="226" height="130" rx="3" fill="#d8ebdb"/>
                <path d="M50 180 Q115 120 165 172 T276 154 V214 H50Z" fill="#72a77b"/>
                <path d="M50 194 Q140 150 200 195 T276 180 V214 H50Z" fill="#387b54"/>
                <path d="M164 84V214M50 149H276" stroke="#fff8e8" strokeWidth="7"/>
                <rect x="330" y="76" width="330" height="175" rx="8" fill="#8b6240"/>
                <rect x="342" y="88" width="306" height="150" rx="4" fill="#ead9b9"/>
                <path d="M342 138H648M342 188H648" stroke="#795337" strokeWidth="9"/>
                <g stroke="#704a31" strokeWidth="3">
                  <rect x="360" y="99" width="48" height="35" rx="5" fill="#f3f0df"/><rect x="423" y="99" width="48" height="35" rx="5" fill="#d6e8d8"/><rect x="486" y="99" width="48" height="35" rx="5" fill="#f0d59a"/><rect x="549" y="99" width="48" height="35" rx="5" fill="#d8e6ed"/>
                  <rect x="360" y="149" width="48" height="35" rx="5" fill="#d8e6ed"/><rect x="423" y="149" width="48" height="35" rx="5" fill="#f3f0df"/><rect x="486" y="149" width="48" height="35" rx="5" fill="#d6e8d8"/><rect x="549" y="149" width="48" height="35" rx="5" fill="#f0d59a"/>
                </g>
                <g transform="translate(685 82)" role="button" tabIndex={0} aria-label="দোকান কর্মীর সঙ্গে কথা বলুন" onClick={() => respondToCustomer("দোকান কর্মী বলছেন: প্যাকেটের সিল, ব্যাচ, মেয়াদ ও অনুমোদিত লেবেল মিলিয়ে তারপর নথি রাখুন।", "guided")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") respondToCustomer("দোকান কর্মী বলছেন: প্যাকেটের সিল, ব্যাচ, মেয়াদ ও অনুমোদিত লেবেল মিলিয়ে তারপর নথি রাখুন।", "guided"); }} style={{ cursor: "pointer" }}>
                  <circle cx="68" cy="42" r="28" fill="#9b6245"/><path d="M39 39Q42 3 69 12Q96 9 98 40Z" fill="#315c42"/><path d="M25 151Q22 83 68 78Q114 83 111 151Z" fill="#397b56"/><path d="M41 94L4 137M95 94L132 137" stroke="#9b6245" strokeWidth="15" strokeLinecap="round"/><path d="M48 151L40 204M88 151L98 204" stroke="#354c3d" strokeWidth="19" strokeLinecap="round"/>
                  <rect x="102" y="108" width="48" height="40" rx="5" fill="#fff8e8" stroke="#8a6544" strokeWidth="3"/><path d="M112 121H140M112 131H137" stroke="#397b56" strokeWidth="4"/>
                </g>
                <rect x="0" y="275" width="900" height="195" fill="url(#shopFloor)"/>
                <path d="M0 285H900" stroke="#896a4b" strokeWidth="8"/>
                <rect x="90" y="290" width="620" height="105" rx="10" fill="url(#counterWood)" stroke="#68452f" strokeWidth="8"/>
                <rect x="110" y="305" width="580" height="14" rx="5" fill="#d9aa72"/>
                <rect x="150" y="330" width="140" height="52" rx="6" fill="#f6f0df" stroke="#725239" strokeWidth="3"/>
                <text x="166" y="352" fill="#315c42" fontSize="15" fontWeight="800">রেজিস্টার</text><path d="M166 363H273M166 372H252" stroke="#9caa9d" strokeWidth="3"/>
                <g transform="translate(335 317)">
                  <path d="M8 18Q8 0 27 0H65Q84 0 84 18V66H8Z" fill="#f4f0d9" stroke="#3b6c4a" strokeWidth="4"/><rect x="18" y="20" width="56" height="25" rx="3" fill="#3b8056"/><text x="46" y="38" fill="white" textAnchor="middle" fontSize="11" fontWeight="800">SAMPLE</text><path d="M27 53H65" stroke="#9b6e3d" strokeWidth="4"/>
                </g>
                <g transform="translate(455 320)">
                  <path d="M8 18Q8 0 27 0H65Q84 0 84 18V66H8Z" fill="#f7e7c9" stroke="#b06b36" strokeWidth="4"/><rect x="18" y="20" width="56" height="25" rx="3" fill="#b06b36"/><text x="46" y="38" fill="white" textAnchor="middle" fontSize="11" fontWeight="800">DEMO</text><path d="M27 53H65" stroke="#9b6e3d" strokeWidth="4"/>
                </g>
                <g transform="translate(575 320)">
                  <path d="M8 18Q8 0 27 0H65Q84 0 84 18V66H8Z" fill="#f0d9d1" stroke="#a65a4e" strokeWidth="4"/><path d="M16 17L74 63M74 17L16 63" stroke="#a65a4e" strokeWidth="4"/><text x="46" y="84" fill="#fff8e8" textAnchor="middle" fontSize="11" fontWeight="800">CHECK</text>
                </g>
                <g transform="translate(40 330)" role="button" tabIndex={0} aria-label="কৃষকের সঙ্গে কথা বলুন" onClick={() => respondToCustomer("কৃষক বলছেন: পাতায় দাগ বাড়ছে কি না, কবে শুরু হয়েছে এবং জমির কোন অংশে দেখা যাচ্ছে—এসব জানতে চান।", "listening")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") respondToCustomer("কৃষক বলছেন: পাতায় দাগ বাড়ছে কি না, কবে শুরু হয়েছে এবং জমির কোন অংশে দেখা যাচ্ছে—এসব জানতে চান।", "listening"); }} style={{ cursor: "pointer" }}>
                  <circle cx="40" cy="25" r="23" fill="#9b6245"/><path d="M17 22Q18 -3 43 2Q62 7 63 25Z" fill="#315c42"/><path d="M5 115Q3 58 40 56Q77 58 75 115Z" fill="#326b9a"/><path d="M25 112L20 145M55 112L61 145" stroke="#354c3d" strokeWidth="14" strokeLinecap="round"/>
                </g>
                <rect x="735" y="290" width="135" height="130" rx="8" fill="#e6d6b7" stroke="#8a6544" strokeWidth="5"/><text x="802" y="320" fill="#315c42" fontSize="14" textAnchor="middle" fontWeight="800">নিরাপত্তা</text><path d="M758 340H846M758 354H846M758 368H832" stroke="#8a6544" strokeWidth="4"/>
              </svg>
            </div>
            <div className="mt-3 rounded-xl border border-[#b8d2c0] bg-white/95 p-3 shadow-sm" aria-live="polite">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="inline-flex items-center gap-2 text-xs font-black text-[#164b38]"><MessageCircle className="h-4 w-4" /> কৃষক কাউন্টার · সরাসরি কথোপকথন</span><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${customerMood === "guided" ? "bg-[#e5f3e9] text-[#17603d]" : customerMood === "listening" ? "bg-[#fff2dc] text-[#8b5b19]" : "bg-[#edf2ee] text-[#60796a]"}`}>{customerMood === "guided" ? "পরবর্তী ধাপ বোঝানো হয়েছে" : customerMood === "listening" ? "তথ্য সংগ্রহ চলছে" : "কৃষক অপেক্ষায়"}</span></div>
              <p className="mt-2 text-sm font-semibold leading-6 text-[#315c42]">{customerReply}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <button type="button" onClick={() => respondToCustomer("ফসলের বয়স, লক্ষণ প্রথম কবে দেখা গেছে, কত গাছে ছড়িয়েছে এবং মাঠের ছবি দিন—আগে প্রেক্ষাপট বুঝি।", "listening")} className="rounded-lg border border-[#cbded0] bg-[#f5faf6] px-3 py-2 text-left text-[11px] font-bold leading-5 text-[#315c42] hover:bg-[#eaf5ed]">১ · মাঠের তথ্য জানতে চাই</button>
                <button type="button" onClick={() => respondToCustomer("পণ্য নিয়ে আলোচনার আগে মূল প্যাকেটের অনুমোদিত লেবেল, নিবন্ধন, মেয়াদ ও সতর্কতা মিলিয়ে দেখছি।", "guided")} className="rounded-lg border border-[#cbded0] bg-[#f5faf6] px-3 py-2 text-left text-[11px] font-bold leading-5 text-[#315c42] hover:bg-[#eaf5ed]">২ · লেবেল যাচাই করি</button>
                <button type="button" onClick={() => respondToCustomer("শুধু ছবি দেখে রোগ নিশ্চিত নয়। প্রয়োজনীয় তথ্যসহ স্থানীয় কৃষি সম্প্রসারণ সহায়তা নিন; অনুমান করে স্প্রে করবেন না।", "guided")} className="rounded-lg border border-[#cbded0] bg-[#f5faf6] px-3 py-2 text-left text-[11px] font-bold leading-5 text-[#315c42] hover:bg-[#eaf5ed]">৩ · নিরাপদ পরবর্তী পদক্ষেপ</button>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-[#71877c]" aria-live="polite">{progressMode === "loading" ? "অগ্রগতি যাচাই হচ্ছে…" : progressMode === "account" ? `অ্যাকাউন্টে স্বয়ংক্রিয়ভাবে সংরক্ষিত${progressSavedAt ? ` · সর্বশেষ ${new Date(progressSavedAt).toLocaleTimeString()}` : ""}` : "অতিথি হিসেবে অনুশীলন চলছে। অন্য ডিভাইসে অগ্রগতি নিতে সাইন ইন করুন।"}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
              {stock.map((item) => <button key={item.batch} type="button" onClick={() => { setSelectedBatch(item.batch); setInspected(true); }} aria-pressed={selectedBatch === item.batch} className={`rounded-xl border-2 p-2 text-left transition hover:-translate-y-0.5 hover:shadow-md ${selectedBatch === item.batch ? "ring-2 ring-[#006a4e]" : ""} ${item.status === "sealed" ? "border-[#8bb99a] bg-[#edf7ef]" : "border-[#d5aa7e] bg-[#fff4e8]"}`}><span className="flex items-center justify-between gap-1 text-[10px] font-black"><Package className="h-4 w-4 shrink-0" /> নমুনা {item.name.slice(-1)}</span><span className="mt-1 block text-[10px] font-semibold text-[#557160]">{stockStatus[item.batch] === "quarantine" ? "কোয়ারেন্টাইন" : stockStatus[item.batch] === "simulated-sold" ? "নমুনা লেনদেন সম্পন্ন" : item.status === "sealed" ? "সিল অক্ষত" : item.status === "expired" ? "মেয়াদ পেরিয়েছে" : "প্যাকেট ক্ষতিগ্রস্ত"}</span></button>)}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#b6c9ba] bg-white/85 px-3 py-2 text-xs"><span className="inline-flex items-center gap-2 font-bold text-[#315c42]"><Activity className="h-4 w-4 text-[#006a4e]" /> দোকানের দৃশ্য · {stations[step].label}</span><span className="inline-flex items-center gap-1 text-[#668074]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> সিমুলেশন সময় {clockLabel} · বাস্তব লেনদেন নয়</span></div>
          </div>
          <div className="border-t border-[#e4ece6] bg-[#fbfdfb] p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold text-[#a17b2c]">দৃশ্যের পরিস্থিতি</p><p className="mt-1 text-sm font-semibold text-[#244e38]">{stage.scene}</p></div><button type="button" onClick={() => setInspected((value) => !value)} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#bdd2c3] bg-white px-3 py-2 text-xs font-bold text-[#17603d]"><Eye className="h-4 w-4" /> {inspected ? "তথ্য লুকান" : "বিস্তারিত পরীক্ষা"}</button></div>
            {inspected && <div className="mt-3 grid gap-2 rounded-xl border border-[#d7e6da] bg-[#f0f7f2] p-3 sm:grid-cols-3">{stock.map((item) => <div key={item.batch} className="text-xs"><strong className="block">{item.name}</strong><span className="mt-1 block text-[#60796a]">{item.batch} · {item.expiry}</span><span className="mt-1 block text-[#39704f]">{item.note}</span></div>)}</div>}
          </div>
          <section className="border-t border-[#e4ece6] bg-[#f7faf7] p-4 sm:p-5" aria-label="ইন্টারঅ্যাকটিভ দোকান পরিচালনা">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div><p className="text-xs font-extrabold text-[#a17b2c]">ইন্টারঅ্যাকটিভ কাজের জায়গা</p><h3 className="mt-1 text-lg font-black text-[#164b38]">নমুনা পণ্য পরিচালনা</h3></div>
              <span className="rounded-full bg-[#e4f1e8] px-3 py-1 text-xs font-bold text-[#286444]">সব তথ্য কাল্পনিক</span>
            </div>
            <div className="mt-3 rounded-xl border border-[#d8e8de] bg-white p-3">
              <p className="text-sm font-extrabold text-[#164b38]">{selectedStock.name} · {selectedStock.batch}</p>
              <p className="mt-1 text-xs leading-5 text-[#587266]">মেয়াদ: {selectedStock.expiry} · {selectedStock.note}</p>
              <p className="mt-2 text-xs font-bold text-[#006a4e]">বর্তমান অবস্থা: {selectedStatus === "quarantine" ? "বিক্রয় থেকে আলাদা / কোয়ারেন্টাইন" : selectedStatus === "simulated-sold" ? "কাল্পনিক অনুশীলনী লেনদেন সম্পন্ন" : "নমুনা স্টক"}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedStock.status !== "sealed" && selectedStatus !== "quarantine" && <button type="button" onClick={quarantineSelected} className="rounded-lg bg-[#9b542e] px-3 py-2 text-xs font-bold text-white">কোয়ারেন্টাইনে নিন</button>}
              {selectedStock.status === "sealed" && <button type="button" onClick={() => { setLabelVerified(true); setLedger((current) => [...current, "নমুনা A-এর লেবেল যাচাই অনুশীলন সম্পন্ন"]); }} className="rounded-lg border border-[#a9cbb3] bg-[#eaf5ed] px-3 py-2 text-xs font-bold text-[#17603d]">{labelVerified ? "লেবেল যাচাই সম্পন্ন" : "লেবেল যাচাই সম্পন্ন করুন"}</button>}
              {selectedStock.status === "sealed" && <button type="button" disabled={!labelVerified || selectedStatus !== "saleable"} onClick={completeSampleTransaction} className="rounded-lg bg-[#006a4e] px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">নমুনা লেনদেন সম্পন্ন</button>}
              <button type="button" onClick={receiveSample} className="rounded-lg border border-[#cdddcf] bg-white px-3 py-2 text-xs font-bold text-[#42634d]">ডেমো ডেলিভারি গ্রহণ</button>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#71877c]">কোনো বাস্তব পণ্য বিক্রি বা সুপারিশ হয় না। “লেনদেন” কেবল শেখার জন্য কাল্পনিক রেকর্ড তৈরি করে।</p>
            <div className="mt-4 rounded-xl border border-[#d8e8de] bg-white p-3">
              <div className="flex items-center justify-between gap-2"><strong className="text-xs text-[#164b38]">দোকানের কার্যক্রম খাতা</strong><span className="text-[10px] text-[#71877c]">{ledger.length}টি রেকর্ড · {receivedSamples}টি ডেমো ডেলিভারি</span></div>
              <ol className="mt-2 max-h-32 space-y-1 overflow-y-auto text-xs leading-5 text-[#587266]">{ledger.slice().reverse().map((entry, index) => <li key={`${entry}-${index}`} className="border-b border-[#eef3ef] pb-1">{entry}</li>)}</ol>
            </div>
          </section>
        </div>

        <div className="rounded-[1.75rem] border border-[#d5e1d7] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#a17b2c]"><ClipboardCheck className="h-4 w-4" /> সিদ্ধান্তের জায়গা</span><span className="text-xs font-bold text-[#71877c]">০{step + 1} / ০৪</span></div>
          <h2 className="mt-3 text-2xl font-black text-[#164b38]">{stage.title}</h2><p className="mt-3 text-sm leading-7 text-[#587266]">{stage.intro}</p>
          <div className="mt-5 rounded-xl bg-[#edf5ef] p-4"><p className="text-[10px] font-extrabold uppercase tracking-wider text-[#39704f]">আপনার কাজ</p><p className="mt-1 text-sm font-bold leading-6 text-[#244e38]">{stage.task}</p></div>
          <div className="mt-5 space-y-2">{stage.choices.map((choice, index) => <button key={choice.id} type="button" onClick={() => setAnswers((current) => ({ ...current, [step]: choice.id }))} aria-pressed={answers[step] === choice.id} className={`w-full rounded-xl border p-3 text-left text-sm leading-6 transition ${answers[step] === choice.id ? "border-[#006a4e] bg-[#e8f4ed] ring-2 ring-[#006a4e]/10" : "border-[#dbe6dd] hover:border-[#9abda5] hover:bg-[#f8fbf8]"}`}><span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#edf4ef] text-[11px] font-black text-[#39704f]">{String.fromCharCode(65 + index)}</span>{choice.label}</button>)}</div>
          {chosen && <div aria-live="polite" className={`mt-4 rounded-xl p-4 text-sm leading-7 ${chosen.correct ? "bg-[#e8f5ed] text-[#175c3b]" : "bg-[#fff3e6] text-[#80511f]"}`}><div className="flex items-center gap-2 font-extrabold">{chosen.correct ? <BadgeCheck className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}{chosen.correct ? "দায়িত্বশীল সিদ্ধান্ত" : "আবার বিবেচনা করুন"}</div><p className="mt-1">{chosen.feedback}</p></div>}
          <div className="mt-5 flex flex-wrap gap-2">{step > 0 && <button type="button" onClick={() => { setStep((value) => value - 1); setInspected(false); }} className="rounded-lg border border-[#cdddcf] px-4 py-2.5 text-sm font-bold text-[#42634d]">আগের স্টেশন</button>}{step < 3 ? <button type="button" disabled={!chosen} onClick={goNext} className="inline-flex items-center gap-2 rounded-lg bg-[#006a4e] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#004d38] disabled:cursor-not-allowed disabled:opacity-40">পরের স্টেশন <ChevronRight className="h-4 w-4" /></button> : <button type="button" disabled={!finished} onClick={() => setShowGuide(true)} className="inline-flex items-center gap-2 rounded-lg bg-[#006a4e] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-40">সিমুলেশন শেষ করুন <CheckCircle2 className="h-4 w-4" /></button>}</div>
        </div>
      </section>

      {showGuide && <section className="mt-5 rounded-2xl border border-[#b9d5c1] bg-white p-5 shadow-sm sm:p-7" aria-live="polite"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-extrabold text-[#a17b2c]">আপনার অনুশীলনের ফল</p><h2 className="mt-1 text-3xl font-black text-[#006a4e]">{score} / 4</h2></div><button type="button" onClick={restart} className="inline-flex items-center gap-2 rounded-lg border border-[#bdd2c3] px-4 py-2 text-sm font-bold text-[#17603d]"><RotateCcw className="h-4 w-4" /> আবার শুরু</button></div><p className="mt-3 text-sm leading-7 text-[#587266]">{score === 4 ? "চমৎকার! চারটি পরিস্থিতিতেই দায়িত্বশীল সিদ্ধান্ত নিয়েছেন।" : "প্রতিটি সিদ্ধান্তের ব্যাখ্যা আবার দেখুন। ভুলগুলো থেকে শিখে পুনরায় অনুশীলন করুন।"}</p><div className="mt-4 grid gap-2 sm:grid-cols-4">{stages.map((item, index) => <div key={item.short} className="rounded-xl bg-[#f0f7f2] p-3"><p className="text-xs font-bold">{item.short}</p><p className={`mt-1 text-xs font-semibold ${item.choices.find((choice) => choice.id === answers[index])?.correct ? "text-emerald-700" : "text-amber-700"}`}>{item.choices.find((choice) => choice.id === answers[index])?.correct ? "সঠিক সিদ্ধান্ত" : "পুনরালোচনা প্রয়োজন"}</p></div>)}</div></section>}

      <footer className="mt-7 rounded-2xl border border-[#d5e1d7] bg-white p-4 text-center text-xs leading-6 text-[#71877c]"><ShieldCheck className="mx-auto mb-2 h-5 w-5 text-[#39704f]" />এটি কাল্পনিক নমুনা-ভিত্তিক স্বাধীন শিক্ষামূলক সিমুলেশন—সরকারি প্রশিক্ষণ, লাইসেন্সিং বা স্বীকৃত সনদ নয়। কোনো বাস্তব পণ্য বা মাত্রা সুপারিশ করা হয় না। বাস্তব ব্যবহারে সর্বশেষ অনুমোদিত লেবেল ও সরকারি নির্দেশনা যাচাই করুন।</footer>
    </div>
  </main>;
}
