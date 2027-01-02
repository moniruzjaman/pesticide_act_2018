import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
 const body=await request.json();
 const name=typeof body.name==="string"?body.name.trim().slice(0,80):"";
 const email=typeof body.email==="string"?body.email.trim().toLowerCase():"";
 const password=typeof body.password==="string"?body.password:"";
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return NextResponse.json({error:"সঠিক ইমেইল ঠিকানা দিন।"},{status:400});
 if(password.length<10||password.length>128)return NextResponse.json({error:"পাসওয়ার্ড কমপক্ষে ১০ অক্ষরের হতে হবে।"},{status:400});
 if(await db.user.findUnique({where:{email},select:{id:true}}))return NextResponse.json({error:"এই ইমেইলে অ্যাকাউন্ট রয়েছে। সাইন ইন করুন।"},{status:409});
 const user=await db.user.create({data:{email,name:name||null,passwordHash:await hashPassword(password)},select:{id:true,email:true,name:true}});
 return NextResponse.json({user},{status:201});
 }catch{return NextResponse.json({error:"অ্যাকাউন্ট তৈরি করা যায়নি। আবার চেষ্টা করুন।"},{status:500});}
}