import userModel from "../models/userModel.js"; 
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { enqueueEmail } from "../services/emailOutboxService.js";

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
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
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

        // Queue the welcome email in the outbox; registration does not depend on SMTP.
        if (user.emailNotifications) {
            try {
                await enqueueEmail({
                    type: 'welcome',
                    to: user.email,
                    dedupeKey: `welcome:${user._id}`,
                    payload: { name: user.name }
                });
            } catch (emailError) {
                console.error("Failed to queue welcome email:", emailError);
            }
        }

        // Generating JWT Token
        const token = createToken(user._id);
        res.status(200).json({
            success: true,
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    
    } catch(error) {
        console.error("Register Error:", error);
        
        // Handle Mongoose validation errors explicitly
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ 
                success: false, 
                message: `Validation failed: ${messages.join(', ')}` 
            });
        }
        
        res.status(500).json({ 
            success: false, 
            message: error.message || "Internal server error" 
        });
    }
}

// Forgot Password - Generate reset token and send email
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            // Don't reveal if email exists or not for security
            return res.status(200).json({
                success: true,
                message: "If an account exists with this email, a password reset link has been sent."
            });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

        user.resetToken = resetToken;
        user.resetTokenExpiry = resetTokenExpiry;
        await user.save();

        // Queue the security email. The worker retries a transient SMTP failure.
        const tokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
        try {
            await enqueueEmail({
                type: 'password_reset',
                to: user.email,
                dedupeKey: `password-reset:${user._id}:${tokenHash}`,
                payload: { token: resetToken, name: user.name },
                maxAttempts: 3
            });
        } catch (emailError) {
            console.error("Failed to queue password reset email:", emailError);
            user.resetToken = undefined;
            user.resetTokenExpiry = undefined;
            await user.save();
            return res.status(500).json({
                success: false,
                message: "Failed to send reset email. Please try again later."
            });
        }

        return res.status(200).json({
            success: true,
            message: "If an account exists with this email, a password reset link has been sent."
        });
    } catch (error) {
        console.error("Forgot password error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred. Please try again later."
        });
    }
};

// Reset Password - Validate token and update password
const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Token and new password are required"
            });
        }

        // Validate password strength
        if (!validator.isStrongPassword(newPassword)) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
            });
        }

        const user = await userModel.findOne({
            resetToken: token,
            resetTokenExpiry: { $gt: new Date() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired reset token"
            });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        user.password = hashedPassword;
        user.resetToken = undefined;
        user.resetTokenExpiry = undefined;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Password reset successfully"
        });
    } catch (error) {
        console.error("Reset password error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred. Please try again later."
        });
    }
};

// Get User Profile
const getProfile = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId).select('-password -resetToken -resetTokenExpiry');
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.error("Get profile error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred while fetching profile"
        });
    }
};

// Update User Profile
const updateProfile = async (req, res) => {
    try {
        const { name, phone, dob, emailNotifications } = req.body;
        
        const updateData = {};
        if (name) updateData.name = name;
        if (phone) updateData.phone = phone;
        if (dob !== undefined) updateData.dob = dob;
        if (emailNotifications !== undefined) updateData.emailNotifications = emailNotifications;

        const user = await userModel.findByIdAndUpdate(
            req.userId,
            updateData,
            { new: true, runValidators: true }
        ).select('-password -resetToken -resetTokenExpiry');

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user
        });
    } catch (error) {
        console.error("Update profile error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred while updating profile"
        });
    }
};

// Add Address
const addAddress = async (req, res) => {
    try {
        const addressData = req.body;
        
        if (!addressData.name || !addressData.phone || !addressData.addressLine1 || !addressData.city || !addressData.pincode) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required address fields"
            });
        }

        const user = await userModel.findById(req.userId);
        
        // If this is set as default, remove default from other addresses
        if (addressData.isDefault) {
            user.address.forEach(addr => addr.isDefault = false);
        }
        
        user.address.push(addressData);
        await user.save();

        res.status(200).json({
            success: true,
            message: "Address added successfully",
            address: user.address[user.address.length - 1]
        });
    } catch (error) {
        console.error("Add address error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred while adding address"
        });
    }
};

// Update Address
const updateAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        const addressData = req.body;
        
        const user = await userModel.findById(req.userId);
        const addressIndex = user.address.findIndex(addr => addr._id.toString() === addressId);
        
        if (addressIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Address not found"
            });
        }

        // If setting as default, remove default from others
        if (addressData.isDefault) {
            user.address.forEach(addr => addr.isDefault = false);
        }

        user.address[addressIndex] = { ...user.address[addressIndex], ...addressData };
        await user.save();

        res.status(200).json({
            success: true,
            message: "Address updated successfully",
            address: user.address[addressIndex]
        });
    } catch (error) {
        console.error("Update address error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred while updating address"
        });
    }
};

// Delete Address
const deleteAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        
        const user = await userModel.findById(req.userId);
        user.address = user.address.filter(addr => addr._id.toString() !== addressId);
        await user.save();

        res.status(200).json({
            success: true,
            message: "Address deleted successfully"
        });
    } catch (error) {
        console.error("Delete address error:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred while deleting address"
        });
    }
};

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
                const token = jwt.sign(
                    { id: user._id, email: user.email, role: 'admin' },
                    process.env.JWT_SECRET,
                    { expiresIn: '3d' }
                );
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

export { loginUser, registerUser, adminLogin, forgotPassword, resetPassword, getProfile, updateProfile, addAddress, updateAddress, deleteAddress }