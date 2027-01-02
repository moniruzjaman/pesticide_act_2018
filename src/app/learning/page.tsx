"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, BookOpen, CheckCircle2, ChevronRight, GraduationCap,
  Leaf, RotateCcw, ShieldCheck, Sprout, Store, Users,
  Volume2, VolumeX,
} from "lucide-react";

type PathwayId = "dealer" | "farmer" | "extension" | "learner";

const pathways: { id: PathwayId; title: string; subtitle: string; icon: typeof Store; focus: string }[] = [
  { id: "dealer", title: "ডিলার ও খুচরা বিক্রেতা", subtitle: "দোকান, পণ্য ও কৃষকের প্রশ্ন", icon: Store, focus: "লেবেল বোঝা, দায়িত্বশীল বিক্রয়, মজুত ও নিরাপত্তা" },
  { id: "farmer", title: "কৃষক ও কৃষক দল", subtitle: "ফসলের সমস্যা ও নিরাপদ ব্যবস্থাপনা", icon: Sprout, focus: "সমস্যা চেনা, IPM, নিরাপদ ব্যবহার ও বিকল্প ব্যবস্থা" },
  { id: "extension", title: "সম্প্রসারণকর্মী ও মাঠ সহায়ক", subtitle: "কৃষকের সঙ্গে মাঠপর্যায়ের কাজ", icon: Users, focus: "প্রাথমিক যাচাই, ঝুঁকি যোগাযোগ ও সঠিক রেফারাল" },
  { id: "learner", title: "শিক্ষার্থী ও অন্যান্য আগ্রহী", subtitle: "কৃষি, পরিবেশ ও জনস্বাস্থ্য", icon: GraduationCap, focus: "বালাইনাশক, আইন, পরিবেশ ও দায়িত্বশীল ব্যবহারের ভিত্তি" },
];

const modules = [
  { id: "basics", title: "বালাইনাশকের প্রাথমিক ধারণা", time: "৮ মিনিট", tags: ["সবাই"], description: "সক্রিয় উপাদান, ফর্মুলেশন, পণ্যের পরিচিতি ও নিবন্ধনের ধারণা।", lesson: ["বালাইনাশক হলো বালাই নিয়ন্ত্রণে ব্যবহৃত পদার্থ বা জীবভিত্তিক উপাদান; সব পণ্য একই ধরনের নয়।","পণ্যের নাম, সক্রিয় উপাদান, ফর্মুলেশন ও নিবন্ধন-তথ্য আলাদা করে চিনুন।","কোনো পণ্যকে শুধু ব্র্যান্ডের নাম দেখে বিচার করবেন না; অনুমোদিত লেবেল ও নির্ভরযোগ্য উৎস মিলিয়ে দেখুন।","কীটনাশক, ছত্রাকনাশক, আগাছানাশক ও অন্যান্য বালাইনাশক ভিন্ন লক্ষ্যবস্তুর জন্য তৈরি; শ্রেণি না বুঝে ব্যবহার নির্বাচন করবেন না।","নিবন্ধিত পণ্য মানেই সব ফসল বা সব পরিস্থিতিতে ব্যবহারযোগ্য নয়—লেবেলের অনুমোদিত ব্যবহারই বিবেচ্য।"] },
  { id: "label", title: "পণ্যের লেবেল পড়া ও বোঝা", time: "১০ মিনিট", tags: ["ডিলার", "কৃষক"], description: "ফসল, লক্ষ্যবস্তু, নির্দেশনা, সতর্কতা ও লেবেলের সীমাবদ্ধতা চিনুন।", lesson: ["লেবেলে পণ্যের নাম, সক্রিয় উপাদান, ফর্মুলেশন, নিবন্ধন নম্বর ও প্রস্তুতকারকের তথ্য খুঁজুন।","অনুমোদিত ফসল ও লক্ষ্যবস্তু, প্রয়োগবিধি, সতর্কতা, PPE, PHI ও REI থাকলে সেগুলো বুঝুন।","লেবেলে নেই এমন ফসল, বালাই, মিশ্রণ বা মাত্রা অনুমান করে সুপারিশ করবেন না।","লেবেলের সতর্কতা চিহ্ন, সংকেত শব্দ, প্রাথমিক চিকিৎসা, সংরক্ষণ ও নিষ্পত্তির তথ্যও পড়ুন।","লেবেল অস্পষ্ট, ছেঁড়া বা অনুপস্থিত হলে পণ্য সম্পর্কে অনুমান না করে সরবরাহকারী বা সংশ্লিষ্ট কর্তৃপক্ষের সহায়তা নিন।"] },
  { id: "diagnosis", title: "সমস্যা যাচাই: রোগ, পোকা নাকি অন্য কারণ?", time: "১২ মিনিট", tags: ["মাঠ অনুশীলন"], description: "লক্ষণ, ফসলের পর্যায়, মাঠের অবস্থা ও আগের ব্যবস্থাপনা সম্পর্কে প্রশ্ন করুন।", lesson: ["লক্ষণ কোথায়, কতটা ছড়িয়েছে এবং কোন বয়সের গাছে দেখা যাচ্ছে তা পর্যবেক্ষণ করুন।","ফসলের পর্যায়, আবহাওয়া/মাঠের অবস্থা, আগের প্রয়োগ এবং একই জমির অন্য লক্ষণ সম্পর্কে জিজ্ঞাসা করুন।","শুধু একটি ছবি বা অস্পষ্ট লক্ষণ দেখে রোগ নিশ্চিত করবেন না; প্রয়োজন হলে নমুনা/ছবি নিয়ে সম্প্রসারণ সহায়তা নিন।","পাতার ওপর-নিচ, কাণ্ড, শিকড়, নতুন ও পুরোনো পাতায় লক্ষণের পার্থক্য পর্যবেক্ষণ করুন।","ছবি তুললে একই গাছের সামগ্রিক অবস্থা ও লক্ষণের কাছের দৃশ্য রাখুন; তারিখ ও জমির তথ্য লিখুন।"] },
  { id: "ipm", title: "সমন্বিত বালাই ব্যবস্থাপনা (IPM)", time: "১০ মিনিট", tags: ["সবাই"], description: "পর্যবেক্ষণ, প্রতিরোধ, অ-রাসায়নিক উপায় ও প্রয়োজনভিত্তিক সিদ্ধান্ত।", lesson: ["নিয়মিত মাঠ পর্যবেক্ষণ ও বালাইয়ের মাত্রা বুঝে সিদ্ধান্ত নিন।","পরিচ্ছন্নতা, ফসল পর্যায়ভিত্তিক ব্যবস্থাপনা, সহনশীল জাত, যান্ত্রিক ও জৈবিক উপায় বিবেচনা করুন।","রাসায়নিক নিয়ন্ত্রণ প্রয়োজন হলে অনুমোদিত পণ্য ও লেবেল-নির্দেশনা অনুসরণ করুন; অপ্রয়োজনীয় স্প্রে এড়িয়ে চলুন।","ক্ষেত্র পরিচ্ছন্নতা, সুষম সার ও পানি ব্যবস্থাপনা এবং ফসল পর্যায়ভিত্তিক প্রতিরোধের ভূমিকা বিবেচনা করুন।","রাসায়নিক ব্যবস্থা প্রয়োজন কি না তা স্থানীয়ভাবে যাচাইকৃত পরামর্শ ও প্রযোজ্য নির্দেশনা অনুযায়ী ঠিক করুন।"] },
  { id: "safe-use", title: "নিরাপদ ব্যবহার ও ব্যক্তিগত সুরক্ষা", time: "১০ মিনিট", tags: ["নিরাপত্তা"], description: "লেবেল-নির্দেশিত সতর্কতা, PPE, প্রবেশ ও ফসল সংগ্রহের বিরতি।", lesson: ["ব্যবহারের আগে লেবেল পড়ুন এবং নির্দেশিত PPE ও সতর্কতা অনুসরণ করুন।","প্রয়োগের সময় শিশু, গবাদিপশু, খাদ্য, পানির উৎস ও অননুমোদিত ব্যক্তিকে দূরে রাখুন।","লেবেলে উল্লেখিত PHI/REI ও পুনঃপ্রবেশ নির্দেশনা মানুন; এক্সপোজার হলে দ্রুত চিকিৎসা সহায়তা নিন এবং পণ্যের লেবেল সঙ্গে রাখুন।","লেবেলে নির্দেশিত মাপ, প্রয়োগ সরঞ্জাম ও আবহাওয়াগত সতর্কতা অনুসরণ করুন; বাতাসে ভেসে যাওয়ার ঝুঁকি এড়ান।","ব্যবহারের পর হাত-মুখ ধোয়া, পোশাক আলাদা পরিষ্কার এবং সরঞ্জাম নিরাপদে রাখার নির্দেশনা মানুন।"] },
  { id: "storage", title: "দোকান ও খামারে নিরাপদ সংরক্ষণ", time: "৮ মিনিট", tags: ["ডিলার", "কৃষক"], description: "আলাদা সংরক্ষণ, অক্ষত প্যাক, মেয়াদ, শিশু ও খাদ্য থেকে দূরে রাখা।", lesson: ["বালাইনাশক মূল, অক্ষত ও লেবেলযুক্ত প্যাকেটে তালাবদ্ধ, শুকনো ও বায়ু চলাচলযুক্ত স্থানে রাখুন।","খাদ্য, পশুখাদ্য, বীজ, ওষুধ, শিশু ও আগুনের উৎস থেকে আলাদা রাখুন।","মেয়াদ, প্যাকেটের অখণ্ডতা ও মজুত নিয়মিত পরীক্ষা করুন; ফুটো বা সন্দেহজনক পণ্য আলাদা করে নিরাপদ ব্যবস্থাপনার পরামর্শ নিন।","বিভিন্ন পণ্য একত্রে ঢেলে বা মূল প্যাকেট থেকে অন্য পাত্রে স্থানান্তর করবেন না।","সংরক্ষণ স্থানে প্রবেশ নিয়ন্ত্রণ, সতর্কতামূলক চিহ্ন ও জরুরি যোগাযোগের ব্যবস্থা রাখুন।"] },
  { id: "resistance", title: "প্রতিরোধ ব্যবস্থাপনা ও MoA", time: "৯ মিনিট", tags: ["উন্নত পাঠ"], description: "IRAC, FRAC ও HRAC শ্রেণি বোঝা; একই কার্যপদ্ধতির ওপর অতিনির্ভরতা কমানো।", lesson: ["IRAC, FRAC ও HRAC শ্রেণি যথাক্রমে কীটনাশক, ছত্রাকনাশক ও আগাছানাশকের কার্যপদ্ধতি বোঝাতে সহায়তা করে।","একই কার্যপদ্ধতির পণ্য বারবার ব্যবহার করলে প্রতিরোধের ঝুঁকি বাড়তে পারে।","লেবেল, অনুমোদিত নির্দেশনা ও স্থানীয় বিশেষজ্ঞের পরামর্শ অনুযায়ী ভিন্ন কার্যপদ্ধতি এবং IPM একত্রে বিবেচনা করুন।","কার্যপদ্ধতি গ্রুপ নম্বর বা তথ্য না থাকলে ব্র্যান্ড নাম দেখে গ্রুপ অনুমান করবেন না।","ফসলের বালাই ব্যবস্থাপনায় পর্যবেক্ষণ, অ-রাসায়নিক ব্যবস্থা ও প্রয়োজনভিত্তিক প্রয়োগ একসঙ্গে বিবেচনা করুন।"] },
  { id: "environment", title: "স্বাস্থ্য, পরিবেশ ও জরুরি করণীয়", time: "৯ মিনিট", tags: ["নিরাপত্তা"], description: "এক্সপোজার ঝুঁকি, জরুরি চিকিৎসা সহায়তা, পানি ও পরিবেশ সুরক্ষা।", lesson: ["পানির উৎস, মাছ, মৌমাছি, উপকারী পোকা ও আশপাশের সংবেদনশীল এলাকা রক্ষায় লেবেলের পরিবেশগত সতর্কতা মানুন।","প্যাকেট/অবশিষ্টাংশ পুকুর, খাল, ড্রেন বা খোলা স্থানে ফেলবেন না; স্থানীয় অনুমোদিত সংগ্রহ/নিষ্পত্তি নির্দেশনা অনুসরণ করুন।","বিষক্রিয়া বা এক্সপোজারের সন্দেহ হলে কাজ বন্ধ করে দ্রুত চিকিৎসা সহায়তা নিন; নিজে থেকে বমি করানোর মতো পদক্ষেপ নেবেন না।","স্প্রে ড্রিফট ও রানঅফের ঝুঁকি বিবেচনা করে লেবেলে বর্ণিত বাফার ও আবহাওয়াগত সতর্কতা মানুন।","খালি প্যাকেট পুনর্ব্যবহার, ঘরোয়া কাজে ব্যবহার বা খাবার/পানির পাত্র হিসেবে ব্যবহার করবেন না।"] },
  { id: "law", title: "বাংলাদেশের আইন ও দায়িত্ব সম্পর্কে ধারণা", time: "১০ মিনিট", tags: ["বাংলাদেশ"], description: "বালাইনাশক আইন, ২০১৮ এবং প্রযোজ্য বিধি সম্পর্কে প্রাথমিক পরিচিতি।", lesson: ["বালাইনাশক আইন, ২০১৮ এবং প্রযোজ্য বিধি বাংলাদেশের বালাইনাশক নিবন্ধন, নিয়ন্ত্রণ ও সংশ্লিষ্ট দায়িত্বের কাঠামো নির্ধারণ করে।","পণ্য, লাইসেন্স, লেবেল, সংরক্ষণ ও বিক্রয়ের ক্ষেত্রে সর্বশেষ কার্যকর সরকারি নির্দেশনা যাচাই করুন।","এই পাঠ আইনের প্রাথমিক পরিচিতি; জটিল বা পরিবর্তনশীল বিষয়ে মূল গেজেট/সরকারি উৎসই চূড়ান্ত।","লাইসেন্স, নিবন্ধন, বিক্রয় বা জরিমানার নির্দিষ্ট শর্ত পরিবর্তিত হতে পারে; পুরোনো স্লাইড বা অনলাইন পোস্টের ওপর নির্ভর করবেন না।","এই অ্যাপের পাঠে কোনো আইনি দ্বন্দ্ব থাকলে কার্যকর আইন, গেজেট ও সংশ্লিষ্ট সরকারি কর্তৃপক্ষের নির্দেশনাই প্রাধান্য পাবে।"] },
  { id: "records", title: "দায়িত্বশীল বিক্রয় ও নথি রাখা", time: "৮ মিনিট", tags: ["ডিলার"], description: "পণ্যের উৎস, মজুত, মেয়াদ ও গ্রাহককে সঠিক তথ্য দেওয়ার অভ্যাস।", lesson: ["পণ্য কেনার উৎস, ব্যাচ/লট, মেয়াদ ও মজুতের তথ্য নিয়মিত নথিভুক্ত রাখুন।","ক্ষতিগ্রস্ত, মেয়াদোত্তীর্ণ বা সন্দেহজনক পণ্য বিক্রির জন্য রাখবেন না; আলাদা করে উপযুক্ত কর্তৃপক্ষ/সরবরাহকারীর নির্দেশনা নিন।","কৃষকের প্রশ্নে অনুমানভিত্তিক পণ্য না দিয়ে লেবেল-সম্মত তথ্য দিন এবং অজানা সমস্যায় সম্প্রসারণ সহায়তায় পাঠান।","স্টক রেজিস্টার নিয়মিত মিলিয়ে দেখুন; পুরোনো স্টক আগে বিক্রির সাধারণ নীতি প্রয়োগের আগে পণ্যের মেয়াদ ও লেবেল যাচাই করুন।","কোনো পণ্য প্রত্যাহার বা নিরাপত্তা সতর্কতা প্রকাশিত হলে সরবরাহকারী ও কর্তৃপক্ষের নির্দেশনা অনুসরণ করুন।"] },
];


const quizBank: Record<string, { question: string; options: string[]; correct: number; explanation: string }> = {
  basics: { question: "কোন তথ্যটি পণ্যের পরিচয় বুঝতে সবচেয়ে নির্ভরযোগ্য?", options: ["শুধু ব্র্যান্ডের নাম", "অনুমোদিত লেবেলের সক্রিয় উপাদান, ফর্মুলেশন ও নিবন্ধন তথ্য", "দোকানের মৌখিক দাবি"], correct: 1, explanation: "লেবেল ও যাচাইকৃত নিবন্ধন তথ্য পণ্যের পরিচয় যাচাইয়ের ভিত্তি; শুধু ব্র্যান্ডের নাম যথেষ্ট নয়।" },
  label: { question: "লেবেলে নির্দিষ্ট ফসল বা বালাই উল্লেখ নেই। কী করবেন?", options: ["নিজের অভিজ্ঞতায় মাত্রা অনুমান", "অন্য ফসলের নির্দেশনা প্রয়োগ", "ওই ব্যবহারের পরামর্শ না দিয়ে নির্ভরযোগ্য নির্দেশনা যাচাই"], correct: 2, explanation: "লেবেলে অনুমোদিত নয় এমন ফসল, বালাই বা ব্যবহার অনুমান করে সুপারিশ করা উচিত নয়।" },
  diagnosis: { question: "ধানের পাতায় দাগ দেখেই কি রোগ নিশ্চিত করা যায়?", options: ["না; আরও লক্ষণ, মাঠের অবস্থা ও ইতিহাস যাচাই দরকার", "হ্যাঁ; দাগ মানেই ছত্রাক", "হ্যাঁ; সঙ্গে সঙ্গে কীটনাশক দিতে হবে"], correct: 0, explanation: "একই ধরনের দাগের পেছনে একাধিক কারণ থাকতে পারে। পর্যবেক্ষণ ও প্রয়োজনমতো বিশেষজ্ঞ সহায়তা নিন।" },
  ipm: { question: "IPM-এর ভালো প্রথম ধাপ কোনটি?", options: ["প্রতি সপ্তাহে ক্যালেন্ডার মেনে স্প্রে", "মাঠ পর্যবেক্ষণ করে বালাই ও ঝুঁকি যাচাই", "সবসময় সবচেয়ে শক্তিশালী পণ্য বেছে নেওয়া"], correct: 1, explanation: "IPM-এ পর্যবেক্ষণ, প্রতিরোধ এবং প্রয়োজনভিত্তিক সিদ্ধান্ত গুরুত্বপূর্ণ।" },
  "safe-use": { question: "ব্যবহারের আগে কোন নির্দেশনা অগ্রাধিকার পাবে?", options: ["পাশের দোকানের পরামর্শ", "সামাজিক যোগাযোগমাধ্যমের পোস্ট", "সংশ্লিষ্ট পণ্যের অনুমোদিত লেবেল ও নিরাপত্তা নির্দেশনা"], correct: 2, explanation: "PPE, প্রয়োগ সতর্কতা, PHI ও REI-সহ লেবেলের নির্দেশনা অনুসরণ করতে হবে।" },
  storage: { question: "বালাইনাশক কোথায় রাখা উচিত?", options: ["খাদ্য ও পশুখাদ্যের পাশে", "মূল লেবেলযুক্ত প্যাকেটে তালাবদ্ধ, শুকনো ও আলাদা স্থানে", "পানির উৎসের পাশে খোলা জায়গায়"], correct: 1, explanation: "শিশু, খাদ্য, পশুখাদ্য ও পানির উৎস থেকে আলাদা নিরাপদ সংরক্ষণ জরুরি।" },
  resistance: { question: "IRAC, FRAC ও HRAC কী কাজে লাগে?", options: ["কার্যপদ্ধতি শ্রেণিবিন্যাস বুঝতে", "পণ্যের দাম নির্ধারণে", "মেয়াদ বাড়াতে"], correct: 0, explanation: "এগুলো যথাক্রমে কীটনাশক, ছত্রাকনাশক ও আগাছানাশকের কার্যপদ্ধতি শ্রেণিবিন্যাসে সহায়তা করে।" },
  environment: { question: "বালাইনাশকের অবশিষ্টাংশ বা প্যাকেট কোথায় ফেলা উচিত?", options: ["পুকুর বা খালে", "ড্রেনে", "স্থানীয় অনুমোদিত সংগ্রহ ও নিষ্পত্তি নির্দেশনা অনুযায়ী"], correct: 2, explanation: "পানি ও পরিবেশ দূষণ এড়াতে খোলা জায়গা, জলাশয় বা ড্রেনে ফেলা যাবে না।" },
  law: { question: "এই অ্যাপের আইন-সম্পর্কিত পাঠ কী হিসেবে বিবেচ্য?", options: ["সরকারি আইনি পরামর্শ ও লাইসেন্স", "প্রাথমিক সচেতনতা; সর্বশেষ সরকারি আইন/গেজেট যাচাইয়ের বিকল্প নয়", "DAE-এর আনুষ্ঠানিক সনদ"], correct: 1, explanation: "এটি সাধারণ শিক্ষামূলক পরিচিতি; কার্যকর আইন ও সরকারি নির্দেশনার জন্য মূল সরকারি প্রকাশনা দেখুন।" },
  records: { question: "মেয়াদোত্তীর্ণ বা ক্ষতিগ্রস্ত পণ্য পাওয়া গেলে কী করবেন?", options: ["দ্রুত বিক্রি করে দিন", "নতুন লেবেল লাগিয়ে রাখুন", "বিক্রির জন্য সরিয়ে আলাদা করুন এবং সরবরাহকারী/উপযুক্ত কর্তৃপক্ষের নির্দেশনা নিন"], correct: 2, explanation: "সন্দেহজনক বা মেয়াদোত্তীর্ণ পণ্য বিক্রি করবেন না; নিরাপদ ব্যবস্থাপনার নির্দেশনা নিন।" },
};


const practiceTasks: Record<string, string> = {
  basics: "একটি পণ্যের লেবেল হাতে নিয়ে ব্র্যান্ড নাম, সক্রিয় উপাদান, ফর্মুলেশন ও নিবন্ধন তথ্য আলাদা করে চিহ্নিত করুন।",
  label: "একটি লেবেল থেকে অনুমোদিত ফসল, লক্ষ্যবস্তু, সতর্কতা, PPE এবং PHI/REI থাকলে তা নোট করুন।",
  diagnosis: "একটি আক্রান্ত জমি পর্যবেক্ষণ করে ফসলের পর্যায়, লক্ষণের বিস্তার, মাঠের অবস্থা ও আগের ব্যবস্থাপনা লিখে রাখুন।",
  ipm: "নিজের পরিচিত একটি ফসলের জন্য অন্তত তিনটি অ-রাসায়নিক প্রতিরোধ বা ব্যবস্থাপনা পদ্ধতি তালিকাভুক্ত করুন।",
  "safe-use": "একটি বাস্তব কাজের আগে লেবেল দেখে প্রয়োজনীয় PPE ও আশপাশের মানুষ/পশু/পানির উৎস সুরক্ষার ব্যবস্থা চিহ্নিত করুন।",
  storage: "একটি দোকান বা খামারের সংরক্ষণ স্থান পর্যবেক্ষণ করে খাদ্য, শিশু, পানি, তাপ ও প্যাকেটের অখণ্ডতার ঝুঁকি খুঁজুন।",
  resistance: "দুটি পণ্যের লেবেলে কার্যপদ্ধতি/IRAC-FRAC-HRAC তথ্য থাকলে তুলনা করুন; নিশ্চিত না হলে অনুমান করবেন না।",
  environment: "একটি খামারের পানির উৎস, মৌমাছি/উপকারী পোকা ও বর্জ্য ব্যবস্থাপনার সম্ভাব্য ঝুঁকি চিহ্নিত করুন।",
  law: "আইন-সংক্রান্ত কোনো প্রশ্ন এলে মূল সরকারি আইন/গেজেট বা DAE-এর হালনাগাদ প্রকাশনায় কোন তথ্য যাচাই করবেন তা লিখুন।",
  records: "একটি নমুনা স্টক রেজিস্টারে পণ্যের নাম, ব্যাচ/লট, মেয়াদ, প্রাপ্তির উৎস ও মজুতের অবস্থা নথিভুক্ত করুন।",
};

const roleFirst: Record<PathwayId, string[]> = {
  dealer: ["label", "storage", "records", "diagnosis", "safe-use"],
  farmer: ["diagnosis", "ipm", "label", "safe-use", "environment"],
  extension: ["diagnosis", "ipm", "safe-use", "resistance", "law"],
  learner: ["basics", "law", "ipm", "environment", "resistance"],
};

const scenarioChoices = [
  { id: "spray", label: "সঙ্গে সঙ্গে একটি শক্তিশালী বালাইনাশক বিক্রি করা", correct: false, feedback: "এতে ভুল ব্যবস্থাপনা ও অপ্রয়োজনীয় প্রয়োগের ঝুঁকি থাকে। শুধু অস্পষ্ট লক্ষণ দেখে পণ্য সুপারিশ করবেন না।" },
  { id: "ask", label: "ফসলের পর্যায়, লক্ষণ, মাঠের অবস্থা ও আগের প্রয়োগ সম্পর্কে জেনে প্রয়োজন হলে কৃষি সম্প্রসারণকর্মীর সহায়তা নেওয়া", correct: true, feedback: "সঠিক সিদ্ধান্ত। আগে তথ্য সংগ্রহ ও সমস্যা যাচাই করুন। নিশ্চিত না হলে অনুমানভিত্তিক পণ্য সুপারিশ না করে উপযুক্ত পরামর্শের জন্য রেফার করুন।" },
  { id: "mix", label: "দুটি পণ্য মিশিয়ে ব্যবহার করতে বলা", correct: false, feedback: "লেবেল ও নির্ভরযোগ্য নির্দেশনা ছাড়া পণ্য মেশানোর পরামর্শ দেবেন না। অসামঞ্জস্য, ফসলের ক্ষতি ও স্বাস্থ্যঝুঁকি হতে পারে।" },
];

export default function LearningHubPage() {
  const [pathway, setPathway] = useState<PathwayId>("dealer");
  const [completed, setCompleted] = useState<string[]>([]);
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [scenarioAnswer, setScenarioAnswer] = useState<string | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [audioOn, setAudioOn] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedPathway = localStorage.getItem("pesticide-learning-pathway") as PathwayId | null;
        const savedCompleted = JSON.parse(localStorage.getItem("pesticide-learning-completed") || "[]");
        if (savedPathway && pathways.some((item) => item.id === savedPathway)) setPathway(savedPathway);
        if (Array.isArray(savedCompleted)) setCompleted(savedCompleted.filter((id): id is string => typeof id === "string"));
      } catch {
        // Learning remains usable when browser storage is unavailable.
      }
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("pesticide-learning-pathway", pathway);
      localStorage.setItem("pesticide-learning-completed", JSON.stringify(completed));
    } catch {
      // Private browsing or storage restrictions should not block learning.
    }
  }, [pathway, completed]);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const orderedModules = useMemo(() => {
    const priority = roleFirst[pathway];
    return [...modules].sort((a, b) => {
      const ai = priority.indexOf(a.id);
      const bi = priority.indexOf(b.id);
      return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
    });
  }, [pathway]);

  const selectedModule = modules.find((item) => item.id === activeModule);
  const selectedQuiz = activeModule ? quizBank[activeModule] : undefined;
  const progress = Math.round((completed.length / modules.length) * 100);

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "bn-BD";
    utterance.rate = 0.9;
    utterance.onend = () => setAudioOn(false);
    utterance.onerror = () => setAudioOn(false);
    setAudioOn(true);
    window.speechSynthesis.speak(utterance);
  }

  function stopAudio() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setAudioOn(false);
  }

  function markComplete(id: string) {
    setCompleted((current) => current.includes(id) ? current : [...current, id]);
    setActiveModule(null);
  }

  return (
    <main className="min-h-screen bg-[#f7fdf9] text-[#173d30]">
      <div className="h-1.5 bg-gradient-to-r from-[#006a4e] via-[#c9a227] to-[#f42a41]" />
      <header className="border-b border-[#d5e8dc] bg-white/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#006a4e] hover:underline"><ArrowLeft className="h-4 w-4" /> মূল ফিল্ড গাইড</a>
          <span className="rounded-full border border-[#d5e8dc] px-3 py-1 text-xs text-[#557467]">স্বাধীন শিক্ষামূলক উদ্যোগ</span>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:pt-14">
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e5f2eb] px-3 py-1.5 text-xs font-semibold text-[#006a4e]"><Leaf className="h-3.5 w-3.5" /> বাংলাদেশ-কেন্দ্রিক · বিনামূল্যে · স্বেচ্ছামূলক</p>
          <h1 className="font-serif-bn text-3xl font-bold leading-tight text-[#064b38] sm:text-5xl">বালাইনাশক জ্ঞান ও দক্ষতা কেন্দ্র</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#49665a] sm:text-lg">জানুন, বুঝুন, নিরাপদ ব্যবহারে সহায়তা করুন। নিজের ভূমিকা অনুযায়ী শিখুন, বাস্তব পরিস্থিতিতে অনুশীলন করুন এবং প্রয়োজন হলে নির্ভরযোগ্য কৃষি পরামর্শ নিন।</p>
        </div>

        <div className="mt-7 rounded-2xl border border-[#e7d8ad] bg-[#fffaf0] p-4 text-sm leading-7 text-[#68552a]">
          <strong>গুরুত্বপূর্ণ পরিচিতি:</strong> এটি একটি স্বাধীন, স্বেচ্ছামূলক শিক্ষামূলক রিসোর্স। এটি সরকারি অ্যাপ, DAE-এর আনুষ্ঠানিক প্রশিক্ষণ, লাইসেন্সিং ব্যবস্থা বা সরকারি স্বীকৃত সনদ নয়। এখানে শেখা বা অগ্রগতি সম্পন্ন করা কোনো সরকারি যোগ্যতা বা অনুমোদন প্রদান করে না।
        </div>

        <a href="/learning/dealer-simulator" className="mt-7 flex flex-col gap-3 rounded-2xl border border-[#c7dfcf] bg-white p-5 shadow-sm transition hover:border-[#006a4e] sm:flex-row sm:items-center sm:justify-between"><div><span className="inline-flex items-center gap-2 text-xs font-bold text-[#b08425]"><Store className="h-4 w-4" /> নতুন ব্যবহারিক অনুশীলন</span><h2 className="mt-1 text-xl font-bold text-[#064b38]">ডিলার-শপ সিমুলেটর</h2><p className="mt-1 text-sm leading-6 text-[#587266]">লেবেল, মজুত, মেয়াদ ও কৃষকের সঙ্গে যোগাযোগ নিয়ে চারটি পরিস্থিতিতে সিদ্ধান্ত অনুশীলন করুন।</p></div><span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#006a4e] px-4 py-2.5 text-sm font-bold text-white">অনুশীলন শুরু করুন ↗</span></a>

        <section className="mt-10" aria-labelledby="pathway-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-bold uppercase tracking-wider text-[#b08425]">আপনার শেখার পথ</p><h2 id="pathway-heading" className="mt-1 text-2xl font-bold text-[#064b38]">আপনি কোন ভূমিকায় শিখছেন?</h2></div>
            <p className="text-xs text-[#668074]">যেকোনো সময় পথ পরিবর্তন করতে পারবেন</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pathways.map(({ id, title, subtitle, icon: Icon, focus }) => (
              <button key={id} type="button" onClick={() => { setPathway(id); setActiveModule(null); }} aria-pressed={pathway === id} className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${pathway === id ? "border-[#006a4e] bg-[#e8f4ed] ring-2 ring-[#006a4e]/15" : "border-[#d8e8de] bg-white"}`}>
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#e5f2eb] text-[#006a4e]"><Icon className="h-5 w-5" /></span>
                <span className="block font-bold text-[#164b38]">{title}</span>
                <span className="mt-1 block text-xs text-[#678174]">{subtitle}</span>
                <span className="mt-3 block text-xs leading-5 text-[#49665a]">{focus}</span>
                <span className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${pathway === id ? "text-[#006a4e]" : "text-[#71877c]"}`}>{pathway === id ? "নির্বাচিত পথ" : "এই পথ বেছে নিন"} <ChevronRight className="h-3.5 w-3.5" /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-[1fr_260px]">
          <div className="rounded-2xl bg-[#073d30] p-5 text-white sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-xs font-semibold text-[#f5d98b]">আপনার শেখার অগ্রগতি</p><h2 className="mt-1 text-xl font-bold">{pathways.find((item) => item.id === pathway)?.title}</h2></div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm">{completed.length}/{modules.length} পাঠ সম্পন্ন</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-[#f5d98b] transition-all" style={{ width: `${progress}%` }} /></div>
            <p className="mt-2 text-xs text-emerald-50/75">অগ্রগতি এই ব্রাউজারের ডিভাইসেই সংরক্ষিত হয়; কোনো অ্যাকাউন্ট বা ব্যক্তিগত তথ্য প্রয়োজন নেই।</p>
          </div>
          <div className="rounded-2xl border border-[#d8e8de] bg-white p-5">
            <div className="flex items-center gap-2 text-[#006a4e]"><ShieldCheck className="h-5 w-5" /><span className="font-bold">শেখার নীতি</span></div>
            <p className="mt-2 text-sm leading-6 text-[#587266]">লেবেল ও যাচাইকৃত নির্দেশনাকে অগ্রাধিকার দিন। সন্দেহ হলে অনুমান না করে উপযুক্ত বিশেষজ্ঞ বা সম্প্রসারণ সহায়তা নিন।</p>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="module-heading">
          <div className="mb-4"><p className="text-xs font-bold uppercase tracking-wider text-[#b08425]">ছোট ছোট পাঠ</p><h2 id="module-heading" className="mt-1 text-2xl font-bold text-[#064b38]">আপনার জন্য সাজানো শেখার বিষয়</h2><p className="mt-2 text-sm text-[#668074]">সব পাঠ সবার জন্য উন্মুক্ত; আপনার নির্বাচিত ভূমিকার সঙ্গে প্রাসঙ্গিক পাঠগুলো আগে দেখানো হচ্ছে।</p></div>
          <div className="grid gap-3 md:grid-cols-2">
            {orderedModules.map((item, index) => (
              <article key={item.id} className="flex flex-col rounded-2xl border border-[#d8e8de] bg-white p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3"><span className="rounded-lg bg-[#edf5ef] px-2.5 py-1 text-xs font-bold text-[#006a4e]">পাঠ {String(index + 1).padStart(2, "0")}</span>{completed.includes(item.id) && <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443]"><CheckCircle2 className="h-4 w-4" /> সম্পন্ন</span>}</div>
                <h3 className="mt-3 text-lg font-bold text-[#164b38]">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#587266]">{item.description}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><span className="text-xs text-[#71877c]">{item.time} · {item.tags.join(" · ")}</span><button onClick={() => { setActiveModule(item.id); setQuizAnswer(null); }} className="inline-flex items-center gap-1 rounded-lg bg-[#006a4e] px-3 py-2 text-sm font-semibold text-white hover:bg-[#004d38]">{completed.includes(item.id) ? "আবার দেখুন" : "পাঠ শুরু করুন"} <ChevronRight className="h-4 w-4" /></button></div>
              </article>
            ))}
          </div>
        </section>

        {selectedModule && (
          <section className="mt-8 rounded-2xl border border-[#c8dfd1] bg-white p-5 shadow-sm sm:p-7" aria-live="polite">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold text-[#b08425]">শেখার পাঠ</p><h2 className="mt-1 text-2xl font-bold text-[#064b38]">{selectedModule.title}</h2></div><button onClick={() => setActiveModule(null)} className="rounded-lg border border-[#d8e8de] px-3 py-1.5 text-sm text-[#557467]">বন্ধ করুন</button></div>
            <p className="mt-4 text-sm leading-7 text-[#49665a]">{selectedModule.description} যেকোনো পণ্য ব্যবহারের ক্ষেত্রে সংশ্লিষ্ট পণ্যের অনুমোদিত লেবেল ও প্রযোজ্য নির্দেশনা অনুসরণ করুন। এই পাঠ সাধারণ সচেতনতার জন্য; নির্দিষ্ট পণ্য বা মাত্রা নির্ধারণের বিকল্প নয়।</p>
            <div className="mt-5 rounded-xl bg-[#f1f7f3] p-4"><h3 className="font-bold text-[#164b38]">এই পাঠে যা শিখবেন</h3><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[#49665a]">{selectedModule.lesson.map((point, index) => <li key={index}>{point}</li>)}</ul></div>
<div className="mt-5 rounded-xl border border-[#e7d8ad] bg-[#fffaf0] p-4"><p className="text-xs font-bold text-[#98711f]">বাস্তব অনুশীলন</p><p className="mt-2 text-sm leading-7 text-[#68552a]">{practiceTasks[selectedModule.id]}</p></div>
            {selectedQuiz && <div className="mt-5 rounded-xl border border-[#d8e8de] p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#b08425]">নিজেকে যাচাই করুন</p><h3 className="mt-2 font-bold text-[#164b38]">{selectedQuiz.question}</h3><div className="mt-3 grid gap-2">{selectedQuiz.options.map((option, index) => <button key={option} onClick={() => setQuizAnswer(index)} aria-pressed={quizAnswer === index} className={`rounded-lg border p-3 text-left text-sm leading-6 ${quizAnswer === index ? "border-[#006a4e] bg-[#eaf5ee]" : "border-[#d8e8de] hover:bg-[#f5faf6]"}`}>{["ক", "খ", "গ"][index]}. {option}</button>)}</div>{quizAnswer !== null && <p className={`mt-3 rounded-lg p-3 text-sm leading-6 ${quizAnswer === selectedQuiz.correct ? "bg-[#e8f5ed] text-[#175c3b]" : "bg-[#fff5e8] text-[#79511c]"}`}><strong>{quizAnswer === selectedQuiz.correct ? "সঠিক উত্তর।" : "এটি সঠিক নয়।"}</strong> {selectedQuiz.explanation}</p>}</div>}
            <div className="mt-4 flex flex-wrap gap-2"><button onClick={() => audioOn ? stopAudio() : speak(`${selectedModule.title}। ${selectedModule.description} প্রথমে তথ্য যাচাই করুন। পণ্যের লেবেল ও নির্ভরযোগ্য উৎসের নির্দেশনা অনুসরণ করুন।`)} className="inline-flex items-center gap-2 rounded-lg border border-[#c8dfd1] px-4 py-2 text-sm font-semibold text-[#006a4e]">{audioOn ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />} {audioOn ? "অডিও বন্ধ" : "শুনুন"}</button><button disabled={selectedQuiz ? quizAnswer !== selectedQuiz.correct : false} onClick={() => markComplete(selectedModule.id)} className="inline-flex items-center gap-2 rounded-lg bg-[#006a4e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004d38] disabled:cursor-not-allowed disabled:opacity-40"><CheckCircle2 className="h-4 w-4" /> পাঠ সম্পন্ন হিসেবে চিহ্নিত করুন</button></div>
            <p className="mt-3 text-xs text-[#71877c]">অডিওর জন্য আপনার ব্রাউজারের বাংলা টেক্সট-টু-স্পিচ সুবিধা ব্যবহার করা হয়; কণ্ঠের প্রাপ্যতা ডিভাইসভেদে ভিন্ন হতে পারে।</p>
          </section>
        )}

        <section className="mt-12 rounded-2xl border border-[#d8e8de] bg-white p-5 sm:p-7">
          <div className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-[#006a4e]" /><p className="text-xs font-bold uppercase tracking-wider text-[#b08425]">বাস্তব পরিস্থিতিতে অনুশীলন</p></div>
          <h2 className="mt-2 text-2xl font-bold text-[#064b38]">কৃষক ধানের পাতায় বাদামি দাগ দেখিয়ে পরামর্শ চাইছেন</h2>
          <p className="mt-3 text-sm leading-7 text-[#587266]">আপনি ডিলার, কৃষক বা মাঠ সহায়ক—যে ভূমিকাতেই থাকুন, প্রথম পদক্ষেপ কী হওয়া উচিত?</p>
          <div className="mt-4 grid gap-2">
            {scenarioChoices.map((choice) => <button key={choice.id} onClick={() => setScenarioAnswer(choice.id)} aria-pressed={scenarioAnswer === choice.id} className={`rounded-xl border p-3 text-left text-sm leading-6 transition ${scenarioAnswer === choice.id ? "border-[#006a4e] bg-[#eaf5ee] ring-2 ring-[#006a4e]/10" : "border-[#d8e8de] hover:bg-[#f5faf6]"}`}>{choice.label}</button>)}
          </div>
          {scenarioAnswer && <div className={`mt-4 rounded-xl p-4 text-sm leading-7 ${scenarioChoices.find((choice) => choice.id === scenarioAnswer)?.correct ? "bg-[#e8f5ed] text-[#175c3b]" : "bg-[#fff5e8] text-[#79511c]"}`}><strong>{scenarioChoices.find((choice) => choice.id === scenarioAnswer)?.correct ? "ভালো সিদ্ধান্ত!" : "আরেকবার ভাবুন।"}</strong> {scenarioChoices.find((choice) => choice.id === scenarioAnswer)?.feedback}<button onClick={() => setScenarioAnswer(null)} className="ml-2 inline-flex items-center gap-1 font-semibold underline"><RotateCcw className="h-3 w-3" /> আবার চেষ্টা</button></div>}
        </section>

        <section className="mt-10" aria-labelledby="download-heading">
          <div className="mb-4"><p className="text-xs font-bold uppercase tracking-wider text-[#b08425]">ডাউনলোড করে ব্যবহার করুন</p><h2 id="download-heading" className="mt-1 text-2xl font-bold text-[#064b38]">মাঠ ও দোকানের ব্যবহারিক চেকলিস্ট</h2><p className="mt-2 text-sm text-[#668074]">প্রিন্ট বা অফলাইনে রাখার জন্য বিনামূল্যের বাংলা রিসোর্স।</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href="/learning/dealer-shop-checklist-bn.txt" download className="rounded-2xl border border-[#d8e8de] bg-white p-5 transition hover:border-[#006a4e] hover:shadow-sm"><div className="flex items-center gap-2 font-bold text-[#164b38]"><BookOpen className="h-5 w-5 text-[#006a4e]" /> ডিলার দোকান ব্যবস্থাপনা চেকলিস্ট</div><p className="mt-2 text-sm leading-6 text-[#587266]">পণ্য গ্রহণ, সংরক্ষণ, কৃষকের সঙ্গে কথা বলা, নথি ও জরুরি নিরাপত্তা।</p><span className="mt-3 inline-block text-sm font-semibold text-[#006a4e]">বাংলা TXT ডাউনলোড ↓</span></a>
            <a href="/learning/field-safety-checklist-bn.txt" download className="rounded-2xl border border-[#d8e8de] bg-white p-5 transition hover:border-[#006a4e] hover:shadow-sm"><div className="flex items-center gap-2 font-bold text-[#164b38]"><ShieldCheck className="h-5 w-5 text-[#006a4e]" /> মাঠপর্যায়ের নিরাপদ ব্যবহার চেকলিস্ট</div><p className="mt-2 text-sm leading-6 text-[#587266]">সমস্যা যাচাই, IPM, লেবেল, PPE, PHI/REI ও পরিবেশ সুরক্ষা।</p><span className="mt-3 inline-block text-sm font-semibold text-[#006a4e]">বাংলা TXT ডাউনলোড ↓</span></a>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <a href="https://prism.dae.gov.bd/" target="_blank" rel="noreferrer" className="rounded-2xl border border-[#d8e8de] bg-white p-5 hover:border-[#006a4e]"><div className="flex items-center gap-2 font-bold text-[#164b38]"><ShieldCheck className="h-5 w-5 text-[#006a4e]" /> DAE PRISM পোর্টাল</div><p className="mt-2 text-sm leading-6 text-[#587266]">লাইসেন্স-সংক্রান্ত সরকারি তথ্য ও সেবা দেখতে মূল পোর্টালে যান।</p><span className="mt-3 inline-block text-sm font-semibold text-[#006a4e]">পোর্টাল খুলুন ↗</span></a>
          <a href="/" className="rounded-2xl border border-[#d8e8de] bg-white p-5 hover:border-[#006a4e]"><div className="flex items-center gap-2 font-bold text-[#164b38]"><BookOpen className="h-5 w-5 text-[#006a4e]" /> আইন ও ফিল্ড গাইড</div><p className="mt-2 text-sm leading-6 text-[#587266]">বিদ্যমান আইন, স্লাইড, ডাউনলোড ও অন্যান্য রিসোর্সে ফিরে যান।</p><span className="mt-3 inline-block text-sm font-semibold text-[#006a4e]">ফিল্ড গাইড দেখুন ↗</span></a>
        </section>

        <section className="mt-8 rounded-2xl border border-[#d8e8de] bg-[#f0f7f2] p-5">
          <h2 className="font-bold text-[#164b38]">আরও যাচাইযোগ্য তথ্যসূত্র</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#587266]">
            <li><a className="font-semibold text-[#006a4e] underline" href="https://dae.gov.bd/" target="_blank" rel="noreferrer">কৃষি সম্প্রসারণ অধিদপ্তর (DAE)</a> — সরকারি প্রকাশনা ও হালনাগাদ তথ্য।</li>
            <li><a className="font-semibold text-[#006a4e] underline" href="https://prism.dae.gov.bd/" target="_blank" rel="noreferrer">DAE PRISM</a> — সরকারি লাইসেন্স-সংক্রান্ত পোর্টাল।</li>
            <li><a className="font-semibold text-[#006a4e] underline" href="https://blog.plantwise.org/2026/01/22/plantwiseplus-develops-agro-input-dealer-training-scheme-with-bangladesh-government/" target="_blank" rel="noreferrer">CABI PlantwisePlus: Bangladesh agro-input dealer training</a> — প্রশিক্ষণ-উদ্যোগ সম্পর্কে প্রেক্ষাপট।</li>
          </ul>
          <p className="mt-3 text-xs leading-5 text-[#71877c]">এই রিসোর্সগুলো শেখার সহায়ক; এগুলো কোনো পণ্যের অনুমোদন, সরকারি নির্দেশনা বা আইনি পরামর্শের বিকল্প নয়।</p>
        </section>

        <footer className="mt-12 border-t border-[#d8e8de] py-6 text-center text-xs leading-6 text-[#71877c]">
          স্বাধীন শিক্ষামূলক রিসোর্স · DAE-এর সরকারি অ্যাপ বা আনুষ্ঠানিক প্রশিক্ষণ নয় · শেখার অগ্রগতি কেবল এই ডিভাইসে সংরক্ষিত।
          <br />আইন ও বিধির ক্ষেত্রে সর্বশেষ কার্যকর সরকারি প্রকাশনা যাচাই করুন।
        </footer>
      </section>
    </main>
  );
}
