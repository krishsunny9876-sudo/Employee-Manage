const userModel = require("../models/user-model");
const { getToken } = require("../utils/generateToken");
const { loginSchema, registerSchema } = require("../utils/joiCheck");
const bcrypt = require("bcrypt")

const loginUser = async (req, res) => {

    const { name, password } = req.body;

    let { error } = loginSchema.validate({ name, password })

    if (error) {
        res.status(400).json({
            "message": `error: ${error.message}`,
            "data": null
        })
        return;
    }

    try {
        const user = await userModel.findOne({ name }).populate("request")

        if (!user) {
            res.status(400).json({
                "message": "username or password is invalid",
                "data": null
            })
            return;
        }

        let passRight = await bcrypt.compare(password, user.password)

        if (!passRight) {
            res.status(400).json({
                "message": "username or password is invalid",
                "data": null
            })
            return;
        }


        let token = getToken(user)
        res.cookie("token", token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            // secure: process.env.NODE_ENV === "production",
            sameSite: 'none',
            path: '/'
        })
        res.status(202).json({
            "message": "user logged-in successfully",
            "data": {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                request: user.request,
                workRole: user.workRole,
                score: user.score
            }
        })
    } catch (err) {
        res.status(500).json({
            "message": `error: ${err.message}`,
            "data": null
        })
        return;
    }
}

const registerUser = async (req, res) => {
    const { email, name, password, workRole } = req.body;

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
                const userCreated = await userModel.create({ email, name, password: hash, workRole, score: 0 })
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
                        request: [],
                        workRole: userCreated.workRole,
                        score: userCreated.score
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

module.exports = { loginUser, registerUser }