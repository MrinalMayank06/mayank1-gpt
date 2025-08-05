import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs";
import config from "../routes/config.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    const user = await User.findOne({ email: email });
    if (user) {
      return res.status(401).json({ errors: "user already Exist : pahle se hai toh" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newuser = new User({
      firstName,
      lastName,
      email,
      password: hashPassword,
    });
    await newuser.save();
    return res.status(201).json({ message: "user signup successfully" });

  } catch (error) {
    console.log("error in signup: ", error);
    return res.status(500).json({ errors: "Error in signup" });
  }
};




export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(402).json({ errors: "invalid credential" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(402).json({ errors: "invalid credential" });
    }

    const token = jwt.sign({ id: user._id }, config.JWT_USER_PASSWORD, {
      expiresIn: "1d",
    });
    const cookieOptions = {
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV == "production",
      sameSite: "Strict"

    }
    res.cookie("jwt", token, cookieOptions);

    return res.status(201).json({ message: "user logged in successfully", user, token });

  } catch (error) {
    console.log("error in login: ", error);
    return res.status(500).json({ errors: "Error in login" });
  }
};




export const logout = (req, res) => {
  try {
    res.clearCookie("jwt")
    return res.status(200).json({ message: "logout successfully" })
  } catch (error) {
    console.log("error in logout: ", error);
    return res.status(500).json({ errors: "Error in logout" });
  }
};


