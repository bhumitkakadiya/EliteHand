// src/controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

exports.register = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        const existingUser = await User.findOne({
            $or: [{ email }, { phone }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email or Phone already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            role
        });

        res.status(201).json({
            message: "Register Success",
            token: generateToken(user._id),
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.login = async (req, res) => {
    try {
        const { loginId, password } = req.body;

        const user = await User.findOne({
            $or: [
                { email: loginId },
                { phone: loginId }
            ]
        });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        res.json({
            message: "Login Success",
            token: generateToken(user._id),
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getProfile = async (req, res) => {
    res.json(req.user);
};