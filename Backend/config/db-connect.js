const mongoose = require("mongoose")
const config = require("config")

const connectDb = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/EmployeeManage`)
        console.log("Mongo Connection successfull!");
    } catch (err) {
        console.log("Mongo-Connection Failed!");
        throw err;
    }
}

module.exports.connectDb = connectDb