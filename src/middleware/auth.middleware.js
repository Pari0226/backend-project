import jwt from "jsonwebtoken";
import env from "dotenv";

env.config();

export const authMiddleware = async (req, res, next) => {
  try {
    let token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({
        status: false,
        message: "token not provided !",
      });
    }

    let accessToken = token.split(" ")[1];
    //console.log(accessToken);

    let decode = await jwt.verify(accessToken, process.env.JWT_SECRET);
    //console.log(decode);
    req.user = decode;
    next();
  } catch (err) {
    if (err.name == "TokenExpiredError") {
      return res.status(401).json({
        status: false,
        message: "token expired !",
      });
    }

    if (err.name == "JsonWebTokenError") {
      return res.status(401).json({
        status: false,
        message: "invalid token !",
      });
    }

    return res.status(500).json({
      status: false,
      message: "internal authentication error",
    });
  }
};
