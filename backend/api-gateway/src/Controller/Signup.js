
const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const { addEmail, mightExist } = require("../Utils/emailbloom");

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check Bloom Filter
        if (mightExist(normalizedEmail)) {
            const existingUser = await User.findOne({
                email: normalizedEmail
            });

            if (existingUser) {
                return res.status(409).json({
                    success: false,
                    message: "Email already registered"
                });
            }
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        // Add email to Bloom Filter
        addEmail(normalizedEmail);

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            userId: newUser._id,
            name: newUser.name,
            email: newUser.email
        });

    } catch (err) {
        console.error("Signup Error:", err);

        if (err.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = { signup };
