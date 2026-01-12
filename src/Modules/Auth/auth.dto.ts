import { confirmEmailShema, loginSchema, SignupBodySchema } from './auth.validation';
import {z} from 'zod';
export type IsignupDTO = z.infer<typeof SignupBodySchema>;
export type IloginDTO = z.infer<typeof loginSchema>;
export type IconfirmEmailDTO=z.infer<typeof confirmEmailShema>;
