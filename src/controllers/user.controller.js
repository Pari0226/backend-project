import User from "../model/user.model.js";
import SignUpValidation from "../validations/signup.validation.js";
import LoginValidation from "../validations/login.validation.js";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utilities/token.utilities.js";
import { COOKIE_OPTION } from "../utilities/cookie.utilities.js";
import env from "dotenv";
env.config();
import jwt from "jsonwebtoken";

// Sign up functionality

export const register = async (req, res) => {
  try {
    // Applying validations
    console.log(req.body, "req.body");
    let CheckValidation = SignUpValidation.safeParse(req.body);
    if (!CheckValidation.success) {
      let errors = CheckValidation.error.issues;
      return res.status(400).json({
        status: false,
        message: "Validation error",
        error: errors.map((e) => ({
          field: e.path[0],
          message: e.message,
        })),
      });
    }

    // Extract validated data
    let { name, email, password } = CheckValidation.data;

    // Check whether email already exists
    let EmailExist = await User.findOne({ email });

    if (EmailExist) {
      return res.status(409).json({
        status: false,
        message: "Email already exists",
      });
    }

    //password hashing

    let HashedPassword = await bcrypt.hash(password, 10);

    //creating a user
    let user = await User.create({
      name,
      email,
      password: HashedPassword,
    });

    let payload = {
      id: user._id,
      name: user.name,
    };

    let accesstoken = await generateAccessToken(payload);

    //refresh token generation
    let refreshtoken = await generateRefreshToken(payload);
    let futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);

    let expiresAt = futureDate.toISOString();

    user.refreshToken = refreshtoken;
    user.refreshTokenExpiresAt = expiresAt;
    await user.save();

    //save cookie
    res.cookie("refreshToken", refreshtoken, COOKIE_OPTION);

    console.log(res.cookies);

    return res.status(201).json({
      status: true,
      message: "User created sucessfully !",
      data: { name: user.name, email: user.email },
      accesstoken: accesstoken,
    });
  } catch (err) {
    console.log("error is", err);
    return res.status(500).json({
      status: false,
      err: err?.message,
      message: "Something went wrong",
    });
  }
};

//------------login---------------

export async function login(req, res) {
  try {
    let validate = LoginValidation.safeParse(req.body);
    if (!validate.success) {
      let errors = validate.error.issues;

      return res.status(400).json({
        status: false,
        message: "Validation failed !",
        error: errors.map((ele) => ({
          field: ele.path[0],
          error_message: ele.message,
        })),
      });
    }

    //get req body

    let { email, password } = req.body;

    let checkEmail = await User.findOne({ email: email }).select("+password");
    if (!checkEmail) {
      return res.status(404).json({
        status: false,
        message: "Invalid Credentials",
      });
    }

    let checkPassword = await bcrypt.compare(password, checkEmail.password);
    if (!checkPassword) {
      return res.status(404).json({
        status: false,
        message: "Invalid Credentials",
      });
    }

    let payload = {
      id: checkEmail._id,
      name: checkEmail.name,
    };

    let accessToken = await generateAccessToken(payload);
    let refreshToken = await generateRefreshToken(payload);

    let expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    checkEmail.refreshToken = refreshToken;
    checkEmail.refreshTokenExpiresAt = expiresAt.toISOString();

    //adding to cookie
    res.cookie("refreshToken", refreshToken, COOKIE_OPTION);

    await checkEmail.save();
    return res.status(200).json({
      status: true,
      message: "User logged in successfully",
      accessToken: accessToken,
      data: {
        name: checkEmail.name,
      },
    });
  } catch (err) {
    console.log(err, "err");
    return res.status(500).json({
      status: false,
      message: "something went wrong",
    });
  }
}

//---------profile--------------

export async function profile(req, res) {
  try {
    let user = req.user;
    console.log(user);

    let userInfo = await User.findById(user.id);
    return res.status(200).json({ status: true, user: userInfo });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "something went wrong",
    });
  }
}

//----- Getting access token-------

/* 1. function
2. cookie kya usme refresh token ? 
3. refresh token verify
4. check refresh token type refresh 
 */

export async function getAccessToken(req, res) {
  try {
    let refreshToken = req.cookies?.refreshToken;
    console.log(refreshToken, "refreshToken");

    if (!refreshToken) {
      return res.status(401).json({
        status: false,
        message: "Refresh token does not exist",
      });
    }

    let decode;
    console.log(refreshToken, "refreshhhhhhhhhhhhhhhhhhhhh");
    try {
      decode = await jwt.verify(refreshToken, process.env.JWT_SECRET);
      //console.log(decode);
    } catch (e) {
      return res.status(401).json({
        status: false,
        message: "invalid refresh token or expired",
        error: e.message,
      });
    }

    if (decode.type !== "refresh") {
      return res.status(401).json({
        status: false,
        message: "Invalid token type",
      });
    }

    let user = await User.findById(decode.id).select("+refreshToken");
    console.log(user, "user");
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({
        status: false,
        message: "token revoked",
      });
    }

    let accessToken = await generateAccessToken({
      id: decode.id,
      name: user.name,
    });

    return res.status(200).json({
      status: true,
      accessToken: accessToken,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Something went wrong !",
    });
  }
}

//--------------logout-------------------------

export async function logout(req, res) {
  try {
    await res.clearCookie("refreshToken");
    console.log(req.cookie?.refreshToken, "refreshToken");
    return res.status(200).json({
      status: true,
      message: "User logged out successfully !",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      status: false,
      message: "something went wrong",
      error: err,
    });
  }
}
