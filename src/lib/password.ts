import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const scrypt = promisify(scryptCallback);
export async function hashPassword(password: string) {
 const salt=randomBytes(16).toString("hex");
 const key=await scrypt(password,salt,64) as Buffer;
 return salt+":"+key.toString("hex");
}
export async function verifyPassword(password: string, stored: string) {
 const [salt,hex]=stored.split(":");
 if(!salt||!hex||!/^[a-f0-9]{32}$/i.test(salt)||!/^[a-f0-9]{128}$/i.test(hex)) return false;
 const expected=Buffer.from(hex,"hex"), actual=await scrypt(password,salt,64) as Buffer;
 return expected.length===actual.length&&timingSafeEqual(expected,actual);
}