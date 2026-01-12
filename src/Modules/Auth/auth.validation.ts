import { generalField } from './../../Middlewares/validation.middleware';
import { z } from "zod";

export const SignupBodySchema = z
  .strictObject({
    username: generalField.username,
    email: generalField.email,
    password: generalField.password,
    confirmPassword: generalField.confirmPassword,
  })
  .superRefine((data, ctx) => {
    /* 1️⃣ password === confirmPassword */
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        path: ["confirmPassword"],
        message: "Passwords do not match",
        code: z.ZodIssueCode.custom,
      });
    }

    /* 2️⃣ password strength */
    if (!/[A-Z]/.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: "Password must contain at least one uppercase letter",
        code: z.ZodIssueCode.custom,
      });
    }

    if (!/[0-9]/.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: "Password must contain at least one number",
        code: z.ZodIssueCode.custom,
      });
    }

    /* 3️⃣ username !== password */
    if (data.username === data.password) {
      ctx.addIssue({
        path: ["username"],
        message: "Username cannot be the same as password",
        code: z.ZodIssueCode.custom,
      });
    }

    /* 4️⃣ no spaces in username */
    if (/\s/.test(data.username)) {
      ctx.addIssue({
        path: ["username"],
        message: "Username must not contain spaces",
        code: z.ZodIssueCode.custom,
      });
    }
  });
export const loginSchema=z.object({
    email:generalField.email,
    password:generalField.password
})
export const confirmEmailShema=z.object({
    email:generalField.email,
    otp:generalField.otp
})