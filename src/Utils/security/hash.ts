import { hash,compare } from "bcrypt";
export const generateHash=async(plainText:string,saltRounds:number=Number(process.env.SALT)):Promise<string>=>{
    const hashedPassword=await hash(plainText,saltRounds);
    return hashedPassword;
}
export const compareHash=async(plainText:string,hashedPassword:string):Promise<boolean>=>{
    return await compare(plainText,hashedPassword);
}