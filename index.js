import express from "express";
import env from "dotenv";
import db_connection from "./src/db/connection.js";
import BlogRoute from "./src/routes/blog.route.js";
import UserRoute from "./src/routes/user.route.js";
import cors from "cors";
import cookieParser from "cookie-parser";

env.config();

const corsOptions = {
  origin: ["http://localhost:5500"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));

await db_connection();

app.use("/blogs", BlogRoute);
app.use("/user", UserRoute);
app.use(express.static("public"));

app.listen(`${process.env.PORT}`, () => {
  console.log(`Server is running at http://localhost:${process.env.PORT}`);
});
