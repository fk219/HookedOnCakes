import userModel from "../models/userModel.js"; 
import validator from "validator";
import bcrypt from "bcrypt";  
import jwt from "jsonwebtoken";

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {expiresIn: '3d'})
} 

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body
        
        const user = await userModel.findOne({ email });
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User Does Not Exist"
            })
        }
        
        // Comparing Password with hased password in DB
        const isMatch = await bcrypt.compare(password, user.password)
        
        if(isMatch){
            // Generating JWT Token
            const token = createToken(user._id);
            res.status(200).json({
                success: true,
                message: "User logged in successfully",
                token
            })
        }else{
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            })
        }

    } catch(error) {
        console.log(error);
        res.status(500).json({ 
            success: false,
            message: "An error occurred during Login" 
        });
    }
}

const registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;

        // Checking for incomplete fields
        if(!name || !email || !password){
            return res.status(400).json({
                success: false,
                message: "Please Enter all fields"
            })
        }

        // Checking for existing user
        const existingUser = await userModel.findOne({ email });
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "User with this email already exists!"
            })
        }

        // Checking Email Format & Password Complexity
        if(!validator.isEmail(email)){
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            })
        }

        if(!validator.isStrongPassword(password)){
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
            })
        }

        // Hashing Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Creating New User
        const newUser = new userModel({
            name, 
            email,
            password: hashedPassword
        })

        // Save the new user to the database
        const user = await newUser.save();

        // Generating JWT Token
        const token = createToken(user._id);
        res.status(200).json({
            success: true,
            message: "User registered successfully",
            token
        })
    
    } catch(error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

const adminLogin = async (req, res) => {
    try{
        const { email, password } = req.body;
        
        // Check against env vars first
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            const token = jwt.sign(
                {
                    email: email,
                    role: 'admin'
                }, 
                process.env.JWT_SECRET, 
                { expiresIn: '3d' }
            );
            return res.status(200).json({
                success: true,
                message: 'Admin Logged In Successfully',
                token
            });
        } 

        // Check against database
        const user = await userModel.findOne({ email });
        if (user && user.role === 'admin') {
            const isMatch = await bcrypt.compare(password, user.password);
            if (isMatch) {
                const token = createToken(user._id);
                return res.status(200).json({
                    success: true,
                    message: 'Admin Logged In Successfully',
                    token
                });
            }
        }

        res.status(401).json({
            success: false,
            message: 'Invalid Admin Credentials'
        });
    } catch(error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Error in Admin Login',
            error: error.message
        });
    }
}

export { loginUser, registerUser, adminLogin }