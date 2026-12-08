import jwt from "jsonwebtoken";
import env from "dotenv";

env.config();

export async function generateAccessToken(payload) {
  payload.type = "access";
  return await jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "20m" });
}

export async function generateRefreshToken(payload) {
  payload.type = "refresh";
  return await jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "30d" });
}
