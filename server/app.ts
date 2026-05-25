import { clerkMiddleware } from "@clerk/express";
import cors from "cors";
import express from "express";

const app = express();
app.use(clerkMiddleware());
app.use(cors());
app.use(express.json());

export default app;