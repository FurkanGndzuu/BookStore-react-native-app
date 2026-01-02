import express from  "express"
import jwt from "jsonwebtoken"
import { User } from "../model/User.js";

const router = express.Router()

const generateToken = (userId) => {

    return jwt.sign({ id: userId } ,  process.env.JWT_SECRET , { expiresIn: "15d" })

}

router.post("/register" , async (req , res) => {

    const { username , email , password } = req.body;

     if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password should be at least 6 characters long" });
    }

    if (username.length < 3) {
      return res.status(400).json({ message: "Username should be at least 3 characters long" });
    }

    const existingUser = await User.findOne({ $or: [ { email }, { username } ] }); 
    if (existingUser) {
      return res.status(400).json({ message: "User with this email or username already exists" });
    }

    const profileImageUrl = `https://api.dicebear.com/6.x/initials/svg?seed=${username}`;

    const newUser = new User({ username , email , password , imageUrl: profileImageUrl });
    await newUser.save();

    const token = generateToken(newUser._id);

    res.status(201).json({ 
        message: "User registered successfully",
        token,
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            imageUrl: newUser.imageUrl
        }
     });

})
router.post("/login" , async (req , res) => {

  try {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ message: "All fields are required" });

    // check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // check if password is correct
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user._id);

    res.status(200).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.log("Error in login route", error);
    res.status(500).json({ message: "Internal server error" });
  }

})

export default router;