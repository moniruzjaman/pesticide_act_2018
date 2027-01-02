import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
export const runtime="nodejs";
const KEY="dealer-shop-simulator";
async function userId(){const session=await getServerSession(authOptions);return session?.user?.id??null;}
export async function GET(){
 const id=await userId();if(!id)return NextResponse.json({error:"সাইন ইন প্রয়োজন।"},{status:401});
 const progress=await db.learningProgress.findUnique({where:{userId_key:{userId:id,key:KEY}},select:{data:true,updatedAt:true}});
 return NextResponse.json({progress});
}
export async function PUT(request:Request){
 const id=await userId();if(!id)return NextResponse.json({error:"সাইন ইন প্রয়োজন।"},{status:401});
 try{
 const body=await request.json(),data=body?.data;
 if(!data||typeof data!=="object"||Array.isArray(data)||JSON.stringify(data).length>50000)return NextResponse.json({error:"অগ্রগতির তথ্য গ্রহণযোগ্য নয়।"},{status:400});
 const saved=await db.learningProgress.upsert({where:{userId_key:{userId:id,key:KEY}},create:{userId:id,key:KEY,data},update:{data},select:{updatedAt:true}});
 return NextResponse.json({saved:true,updatedAt:saved.updatedAt});
 }catch{return NextResponse.json({error:"অগ্রগতি সংরক্ষণ করা যায়নি।"},{status:500});}
}