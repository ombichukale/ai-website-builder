import express from "express";
import dotenv from "dotenv";
dotenv.config();

import connectdb from "./config/db.js";
import cors from "cors";
import authrouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authrouter);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log("server started");
  connectdb();
});