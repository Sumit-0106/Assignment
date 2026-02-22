const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, index: true },
        description: String,
        status: {
            type: String,
            enum: ["pending", "completed"],
            default: "pending",
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);