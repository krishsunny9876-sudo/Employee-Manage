const mongoose = require("mongoose")

const requestModel = new mongoose.Schema({
    from: String,
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    },
    to: String,
    type: String,
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    name: {
        type: String
    }
})

module.exports = mongoose.model("request", requestModel)