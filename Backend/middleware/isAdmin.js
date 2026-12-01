const isAdmin = (req, res, next) => {
    if (req.user.role === "admin") {
        next()
    }
    else {
        res.status(401).json({
            "message": "You are not eligible to visit this page"
        })
    }
}

const isManager = (req, res, next) => {
    if (req.user.role === "manager") {
        next()
    }
    else {
        res.status(401).json({
            "message": "You are not eligible to visit this page"
        })
    }
}

module.exports = { isAdmin, isManager }