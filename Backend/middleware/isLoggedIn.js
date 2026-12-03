const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");

const isLoggedIn = async (req, res, next) => {
    console.log("\n--- AUTH DEBUG ---");
    console.log("URL:", req.originalUrl);
    console.log("Method:", req.method);
    console.log("Origin:", req.headers.origin);
    console.log("Cookie received:", !!req.cookies?.token);
    console.log("Browser:", req.headers["user-agent"]);

    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const data = jwt.verify(token, process.env.JWT_KEY);

        const user = await userModel.findOne({
            email: data.email
        })
            .select("-password")
            .populate("request");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.log("Auth error:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports.isLoggedIn = isLoggedIn;