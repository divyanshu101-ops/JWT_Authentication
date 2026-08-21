import express from "express";
import * as authController from "../controllers/auth.controller.js";

const authRouter = express.Router();

/**
 * POST /api/auth/register
 */
authRouter.post("/register", authController.register);

export default authRouter;