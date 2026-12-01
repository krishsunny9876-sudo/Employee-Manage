const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    password: String,
    role: {
        type: String,
        enum: ["employee", "manager", "admin"],
        default: "employee"
    },
    workRole: {
        type: String,
        enum: ["programmer", "designer", "animator"],
        default: "programmer"
    },
    score: {
        tasks: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "task"
            }
        ]
        ,
        value: {
            type: Number,
            default: 0
        }
    }
    ,
    request: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "request"
        }
    ]
})


module.exports = mongoose.model("user", userSchema)