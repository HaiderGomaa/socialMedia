import { Request ,Response} from 'express';
import { IconfirmEmailDTO, IsignupDTO} from './auth.dto';
import User from '../../DB/Models/user.model';
import { DatabaseRepository } from '../../DB/Models/repository/database.repository';
import { BadRequestException, ConflictException } from '../../Utils/response/error.response';
import { generateHash } from '../../Utils/security/hash';
import { generateOtp } from '../../Utils/generateOtp';
import { emailEventEmitter } from '../../Utils/email/events/email.events';
import { compare } from 'bcrypt';
class AuthenticationService{
  private _userModel=new DatabaseRepository(User)
    constructor(){}
  // private _userModel:Model<IUser>=User
  signup=async (req: Request, res:Response):Promise<Response>=>{
    const {email,password,username}:IsignupDTO=req.body

    const checkUser=await this._userModel.findOne({filter:{email},select:"email"})
    const otp=generateOtp()
    if(checkUser){
      throw new ConflictException("Email already exists")
    }
      const user= await this._userModel.create({data:[{email,
        password:await generateHash(password),
        username,
        confirmEmailOtp: await generateHash(otp)}],
      options:{validateBeforeSave:true}})
      emailEventEmitter.emit("confirmEmail", {
      to: email,
      username,
      otp
    })


   return res.status(201).json({message:"hello signup",user})
  }
    login =(req: Request, res:Response):Response =>{
      const {email,password}=req.body
      console.log({email,password})

      
    return res.status(200).json({message:"hello login"})
  } 
  confirmEmail=async(req: Request, res:Response):Promise<Response>=>{
    const {email,otp}:IconfirmEmailDTO=req.body

    const user=await this._userModel.findOne({filter:{email,confirmEmailOtp:{$exists:true},
    confirmedAt:{$exists:false}},})
    if(!user){
      throw new BadRequestException("user not found or already confirmed")
  }
  if(!compare(otp,user?.confirmEmailOtp)){ 
    throw new ConflictException("Invalid OTP")
  }
  await this._userModel.updateOne({filter:{email},update:{confirmedAt:new Date(),$unset:{confirmEmailOtp:true}}})
  return res.status(200).json({message:"Email confirmed successfully"})
}
}
export default new AuthenticationService()