import env from "dotenv";
env.config();

export const REFRESH_TOKEN_MAX_AGE = 30 * 24 * 60 * 60 * 1000; // 30 days in ms

export let COOKIE_OPTION = {
  secure: process.env.NODE_ENV == "staging" ? false : true,
  httpOnly: true,
  sameSite: "lax", // localhost:5500 -> localhost:9000 is same-site, lax is enough
  path: "/", // must cover /user/refresh-token, otherwise the browser never sends it
  maxAge: REFRESH_TOKEN_MAX_AGE,
};
