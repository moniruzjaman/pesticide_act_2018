import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
export const authOptions: NextAuthOptions = {
 secret: process.env.NEXTAUTH_SECRET,
 session:{strategy:"jwt",maxAge:30*24*60*60},
 pages:{signIn:"/account"},
 providers:[CredentialsProvider({name:"Email and password",credentials:{email:{label:"Email",type:"email"},password:{label:"Password",type:"password"}},async authorize(credentials){
 const email=credentials?.email?.trim().toLowerCase(), password=credentials?.password;
 if(!email||!password||password.length>256)return null;
 const user=await db.user.findUnique({where:{email}});
 if(!user?.passwordHash||!(await verifyPassword(password,user.passwordHash)))return null;
 return {id:user.id,email:user.email,name:user.name};
 }})],
 callbacks:{
 async jwt({token,user}){if(user?.id)token.userId=user.id;return token;},
 async session({session,token}){if(session.user&&typeof token.userId==="string")session.user.id=token.userId;return session;}
 }
};