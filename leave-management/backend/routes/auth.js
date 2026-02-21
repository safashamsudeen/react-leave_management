const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// ✅ Register (Create User)
router.post("/register", async (req, res) => {
    try {
        const user = new Employee(req.body);
        await user.save();
        res.json("User Registered");
    } catch (err) {
        res.status(500).json(err);
    }
});

// ✅ Login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await Employee.findOne({ email, password });

    if (!user) return res.status(400).json("Invalid Credentials");

    res.json(user);
});

// ✅ Forgot Password
router.post("/forgot", async (req, res) => {
    const { email, password } = req.body;

    const user = await Employee.findOne({ email });

    if (!user) return res.status(404).json("User not found");

    user.password = password;
    await user.save();

    res.json("Password Updated");
});

module.exports = router;
