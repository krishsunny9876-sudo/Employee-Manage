const express = require("express")
const { connectDb } = require("./config/db-connect")
const app = express()
const userRoute = require("./routes/userRoute")
const indexRoute = require("./routes/indexRoute")
const requestRoute = require("./routes/requestRoute")
const adminRoute = require("./routes/adminRoute")
const cors = require('cors')
const cookieParser = require('cookie-parser')
require("dotenv").config()

app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://employee-manage-frontend.onrender.com"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/", indexRoute)
app.use("/users", userRoute)
app.use("/request", requestRoute)
app.use("/admin", adminRoute)

const startServer = async () => {
    try {
        await connectDb()
        app.listen(process.env.PORT, () => {
            console.log(`server listening at ${process.env.PORT}`);
        })
    } catch (err) {
        console.log(err.message);
        process.exit(1)
    }
}

startServer()