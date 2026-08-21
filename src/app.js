import express from "express";
import morgan from "morgan";
import pool from "../config/db.js";
import authRouter from "../routes/auth.routes.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRouter);

export default app;
