import express from "express";
import {
  register,
  login,
  profile,
  getAccessToken,
  logout,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
let UserRoute = express.Router();

UserRoute.post("/signup", register);
UserRoute.post("/login", login);
UserRoute.get("/profile", authMiddleware, profile);
UserRoute.get("/logout", authMiddleware, logout);
UserRoute.get("/refresh-token", getAccessToken);

export default UserRoute;
