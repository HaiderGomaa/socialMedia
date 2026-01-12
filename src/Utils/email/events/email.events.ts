import { EventEmitter } from "node:events";
import Mail from 'nodemailer/lib/mailer';
import { sendEmail } from "../verifyEmail.template";
export const emailEventEmitter=new EventEmitter();


emailEventEmitter.on("confirmEmail",async(data:Mail.Options)=>{

    try {
        console.log("Sending confirmation email..."); 
        data.subject="Please confirm your email";
        data.html=`<h1>Welcome to RoueAcademy</h1>
        <p>Thank you for signing up. Please confirm your email by clicking the link below:</p>
        <a href="${data.html}">Confirm Email</a>
        <p>If you did not sign up for this account, please ignore this email.</p>
        `;
        await sendEmail(data);
        console.log("Confirmation email sent.");
    } catch (error) {
        console.log("Error in sending email",error);
    }

   
})

