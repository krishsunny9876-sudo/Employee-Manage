const { registerSchema } = require("../utils/joiCheck")
const bcrypt = require("bcrypt")
const userModel = require("../models/user-model")
const requestModel = require("../models/request-model")
const { getToken } = require("../utils/generateToken")
const { path } = require("../routes/indexRoute")

const setAdmin = async (req, res) => {
    const { email, name, password, role } = req.body;

    let { error } = registerSchema.validate({ email, name, password })

    if (error) {
        res.status(400).json({
            "message": `error: ${error.message}`,
            "data": null
        })
        return;
    }

    try {
        const user = await userModel.findOne({ email })
        if (user) {
            res.status(400).json({
                "message": "email or password is invalid",
                "data": null
            })
            return;
        }
    } catch (err) {
        return res.status(500).json({
            "message": `error: ${err.message}`,
            "data": null
        })
    }

    bcrypt.genSalt(10, function (err, salt) {
        if (err) {
            res.status(500).json({
                "message": `error: ${err.message}`,
                "data": null
            })
            return;
        }

        bcrypt.hash(password, salt, async function (err, hash) {
            if (err) {
                res.status(500).json({
                    "message": `error: ${err.message}`,
                    "data": null
                })
                return;
            }

            try {

                const userCreated = await userModel.create({ email, name, password: hash, role })

                let token = getToken(userCreated)
                res.cookie("token", token, {
                    maxAge: 24 * 60 * 60 * 1000,
                    httpOnly: true,
                    // secure: process.env.NODE_ENV === "production",
                    sameSite: 'none',
                    path: '/'
                })
                res.status(201).json({
                    "message": "user created successfully",
                    "data": {
                        _id: userCreated._id,
                        name: userCreated.name,
                        email: userCreated.email,
                        role: userCreated.role,
                        request: []
                    }
                })
            } catch (err) {
                res.status(500).json({
                    "message": `error: ${err.message}`,
                    "data": null
                })
            }
        });
    });
}

const managerProfile = async (req, res) => {
    try {
        const { nameFilter, statusFilter } = req.query;
        const filter = {};
        if (statusFilter) {
            filter.status = statusFilter;
        }
        if (nameFilter) {
            filter.name = {
                $regex: nameFilter,
                $options: "i"
            };
        }

        const limit = req.query.limit || 3;
        const page = req.query.page || 1;
        const skip = (page - 1) * limit
        const totalPages = await requestModel.countDocuments(filter)
        const requests = await requestModel.find(filter).skip(skip).limit(limit).populate("employee", "name role")

        res.status(200).json({
            "message": "Requests fetched successfully",
            "data": requests,
            "total": Math.ceil(totalPages / limit)
        })
    } catch (err) {
        res.status(500).json({
            "message": "something went wrong!",
            "data": null
        })
    }
}

const setStatuses = async (req, res) => {
    try {
        const { status } = req.body

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            })
        }

        const updatedRequest = await requestModel.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        )

        res.status(200).json({
            "message": "Request updated successfully"
        })
    } catch (err) {
        res.status(500).json({
            "message": "something went wrong"
        })
    }
}

const adminProfile = async (req, res) => {
    try {
        const users = await userModel.find().select("name role request workRole score").populate("request", "status")

        res.status(200).json({
            "message": "Users fetched successfully!",
            "data": users
        })
    } catch (err) {
        res.status(500).json({
            "message": "Something Went Wrong",
            "data": null
        })
    }
}

module.exports = { setAdmin, setStatuses, managerProfile, adminProfile }