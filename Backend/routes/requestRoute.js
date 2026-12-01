const express = require("express")
const { isLoggedIn } = require("../middleware/isLoggedIn")
const { addRequest, editRequest, deleteRequest } = require("../controller/requestController")
const router = express.Router()

router.post("/add", isLoggedIn, addRequest)

router.put("/edit", isLoggedIn, editRequest)

router.delete("/delete", isLoggedIn, deleteRequest)

module.exports = router