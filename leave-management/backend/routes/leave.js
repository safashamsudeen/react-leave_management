const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");

// ✅ Apply Leave
router.post("/apply", async (req, res) => {
    const leave = new Leave(req.body);
    await leave.save();
    res.json("Leave Applied");
});

// ✅ Employee View Leaves
router.get("/my/:id", async (req, res) => {
    const leaves = await Leave.find({ employeeId: req.params.id });
    res.json(leaves);
});

// ✅ Admin View All
router.get("/all", async (req, res) => {
    const leaves = await Leave.find().populate("employeeId");
    res.json(leaves);
});

// ✅ Admin Approve / Reject + Remarks
router.put("/update/:id", async (req, res) => {
    const { status, remarks } = req.body;

    await Leave.findByIdAndUpdate(req.params.id, {
        status,
        remarks
    });

    res.json("Leave Updated");
});

module.exports = router;
