import { NextFunction, Request, Response } from "express";
import z, { ZodType } from "zod";

type RequestKeys = "body" | "query" | "params" | "headers";
type SchemaType = Partial<Record<RequestKeys, ZodType>>;

export const validationMiddleware = (schema: SchemaType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const validationErrors: any[] = [];

    for (const key of Object.keys(schema) as RequestKeys[]) {
      const zodSchema = schema[key];
      if (!zodSchema) continue;

      const result = zodSchema.safeParse(req[key]);

      if (!result.success) {
        validationErrors.push({
          key,
          errors: result.error,
        });
      }
    }

    if (validationErrors.length > 0) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validationErrors,
      });
    }

    return next() as unknown as NextFunction;
  };
};
export const generalField = {
  email: z.string().email("Invalid email address"),
  
      password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(32, "Password must be at most 32 characters"),
  
      confirmPassword: z.string(),
  
      username: z
        .string()
        .min(3, "Username must be at least 3 characters")
        .max(32, "Username must be at most 32 characters"),
        otp: z.string().regex(/^\d{6}$/, "OTP must contain 6 digits"),
};