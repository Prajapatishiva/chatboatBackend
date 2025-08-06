const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register= async (req, res) => {
    try{
            const { email, password, role } = req.body;
           
                   // 🔍 Check if user already exists
                   const existingUser = await User.findOne({ email });
                   if (existingUser) {
                       return res.status(400).json({ message: "User already exists" });
                   }
           
                   // 🔐 Hash the password
                   const hashedPassword = await bcrypt.hash(password, 10);
           
                   // 💾 Save new user
                   const newUser = new User({
                       email,
                       password: hashedPassword,
                       role: role || "user",
                   });
           
                   await newUser.save();
                   res.status(201).json({ message: "User registered successfully" });
    }
    catch(error){
        res.status(500).json({ error: error.message });
    }
}


const login = async (req, res) => {
    try{
          const { email, password } = req.body;

        // 🔍 Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // 🔐 Check password match
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // 🪪 Create JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // ✅ Return token and role
        res.json({ token, role: user.role });
    }
    catch(error){
         res.status(500).json({ error: error.message });
    }
}

module.exports = {register,login}