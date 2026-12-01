const express = require("express")
const { loginUser, registerUser } = require("../controller/authController")
const { isLoggedIn } = require("../middleware/isLoggedIn")
const router = express()

router.post("/register", registerUser)

router.post("/login", loginUser)

router.get("/logout", (req, res) => {
    res.clearCookie("token")
    res.status(200).json({
        "message": "logout successFully",
        data: null
    })
})

module.exports = router