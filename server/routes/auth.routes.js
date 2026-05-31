import express from "express";
import { googleauth, logout } from "../controllers/user.auth.js";
const authrouter = express.Router();
authrouter.post("/google", googleauth);
authrouter.get("/logout", logout);
export default authrouter;
