import express from "express";
import upload from "../middleware/blog.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  destroy,
  get,
  store,
  update,
  detail,
} from "../controllers/blog.controller.js";

const BlogRoute = express.Router();

//-----------------------------------------------------------

BlogRoute.get("/", authMiddleware, get);

//-----------------------------------------------------------
BlogRoute.post("/store", upload.single("image"), store);

//-----------------------------------------------------------
BlogRoute.delete("/:id", destroy);

///-----------------------------------------------------------
BlogRoute.get("/:slug", detail);

//-----------------------------------------------------------
BlogRoute.put("/:id", upload.single("image"), update);

export default BlogRoute;
