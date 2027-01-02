"use client";
import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
export default function AccountPage(){
 const router=useRouter();
 const [mode,setMode]=useState<"signin"|"register">("signin"),[name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 async function submit(event:FormEvent){
 event.preventDefault();setBusy(true);setMessage("");
 try{
 if(mode==="register"){
 const response=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,password})});
 const data=await response.json();if(!response.ok)throw new Error(data.error||"অ্যাকাউন্ট তৈরি করা যায়নি।");
 }
 const result=await signIn("credentials",{email,password,redirect:false,callbackUrl:(typeof window!=="undefined"?new URLSearchParams(window.location.search).get("callbackUrl"):null)||"/learning/dealer-simulator"});
 if(result?.error)throw new Error("ইমেইল বা পাসওয়ার্ড সঠিক নয়।");
 router.push(result?.url||"/learning/dealer-simulator");router.refresh();
 }catch(error){setMessage(error instanceof Error?error.message:"আবার চেষ্টা করুন।");}finally{setBusy(false);}
 }
 return <main className="flex min-h-screen items-center justify-center bg-[#edf3ee] px-4 py-10 text-[#173d30]"><section className="w-full max-w-md rounded-3xl border border-[#d5e1d7] bg-white p-6 shadow-xl sm:p-8">
 <a href="/learning" className="text-sm font-semibold text-[#006a4e]">← শেখার কেন্দ্রে ফিরুন</a>
 <p className="mt-6 text-xs font-bold tracking-wide text-[#a17b2c]">LEARNER ACCOUNT</p><h1 className="mt-2 text-2xl font-black">{mode==="signin"?"আপনার অ্যাকাউন্টে প্রবেশ করুন":"নতুন শিক্ষার্থী অ্যাকাউন্ট"}</h1>
 <p className="mt-2 text-sm leading-6 text-[#668074]">সাইন ইন করলে ডিলার-শপ সিমুলেটরের অগ্রগতি অ্যাকাউন্টে সংরক্ষিত হবে এবং অন্য ডিভাইস থেকেও ফিরে পাবেন।</p>
 <div className="mt-5 grid grid-cols-2 rounded-xl bg-[#edf5ef] p-1 text-sm font-bold"><button type="button" onClick={()=>{setMode("signin");setMessage("");}} className={mode==="signin"?"rounded-lg bg-white px-3 py-2 text-[#006a4e] shadow-sm":"px-3 py-2 text-[#668074]"}>সাইন ইন</button><button type="button" onClick={()=>{setMode("register");setMessage("");}} className={mode==="register"?"rounded-lg bg-white px-3 py-2 text-[#006a4e] shadow-sm":"px-3 py-2 text-[#668074]"}>অ্যাকাউন্ট খুলুন</button></div>
 <form onSubmit={submit} className="mt-5 space-y-4">
 {mode==="register"&&<label className="block text-sm font-semibold">নাম (ঐচ্ছিক)<input value={name} onChange={e=>setName(e.target.value)} maxLength={80} autoComplete="name" className="mt-1 w-full rounded-xl border border-[#cbdccf] px-3 py-3"/></label>}
 <label className="block text-sm font-semibold">ইমেইল<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" className="mt-1 w-full rounded-xl border border-[#cbdccf] px-3 py-3"/></label>
 <label className="block text-sm font-semibold">পাসওয়ার্ড<input type="password" required minLength={mode==="register"?10:1} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="register"?"new-password":"current-password"} className="mt-1 w-full rounded-xl border border-[#cbdccf] px-3 py-3"/>{mode==="register"&&<span className="mt-1 block text-xs font-normal text-[#71877c]">কমপক্ষে ১০ অক্ষর।</span>}</label>
 {message&&<p role="alert" className="rounded-lg bg-[#fff1ec] p-3 text-sm text-[#9b3e2d]">{message}</p>}
 <button disabled={busy} className="w-full rounded-xl bg-[#006a4e] px-4 py-3 font-bold text-white disabled:opacity-50">{busy?"অপেক্ষা করুন…":mode==="signin"?"সাইন ইন করুন":"অ্যাকাউন্ট তৈরি করুন"}</button></form>
 <p className="mt-5 text-xs leading-5 text-[#71877c]">পাসওয়ার্ড নিরাপদ hash আকারে সংরক্ষিত হয়। এই অ্যাকাউন্ট স্বাধীন শিক্ষামূলক রিসোর্সের জন্য; এটি কোনো সরকারি পরিচয় বা লাইসেন্স নয়।</p>
 </section></main>;
}