const jwt = require("jsonwebtoken")

function getToken(user) {
    return jwt.sign({ email: user.email }, process.env.JWT_KEY, { expiresIn: "1d" })
}

module.exports.getToken = getToken