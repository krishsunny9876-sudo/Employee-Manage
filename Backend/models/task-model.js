const mongoose = require("mongoose")

const taskModel = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    desc: {
        type: String
    },
    status: {
        type: String,
        enum: ["pending", "completed"],
        default: "pending"
    },
    target: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ["programmer", "designer", "animator"],
        default: "programmer"
    },
    comment: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "user",
                required: true
            },
            desc: {
                type: String,
                required: true
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("task", taskModel)