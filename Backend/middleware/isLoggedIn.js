const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");

const isLoggedIn = async (req, res, next) => {
    const token = req.cookies?.token;

    if (token) {
        try {
            const data = jwt.verify(token, process.env.JWT_KEY);

            const user = await userModel.findOne({ email: data.email }).select("-password").populate("request")
            req.user = user;
            next()
        } catch (error) {
            return res.status(401).json({
                message: "Invalid or expired token",
                data: null
            });
        }
    } else {
        res.status(401).json({
            message: "Invalid or expired token",
            data: null
        });
    }
}

module.exports.isLoggedIn = isLoggedIn