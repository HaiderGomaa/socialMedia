import { Router } from "express";
import authService from "./auth.service";
import { validationMiddleware } from "../../Middlewares/validation.middleware";
import { SignupBodySchema } from "./auth.validation";
const router:Router=Router()
router.post("/signup",validationMiddleware({body:SignupBodySchema}),authService.signup)
router.get("/login",authService.login)

export default router