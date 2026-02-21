import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  employeeName: String,
  reason: String,
  status: { type: String, default: "Pending" }, // Pending, Approved, Rejected
  remarks: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Leave", leaveSchema);
