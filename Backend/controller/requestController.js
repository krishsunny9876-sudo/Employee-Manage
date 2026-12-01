const requestModel = require("../models/request-model")
const userModel = require("../models/user-model")
const { requestSchema } = require("../utils/joiCheck")

const addRequest = async (req, res) => {
    const { error } = requestSchema.validate(req.body)

    if (error) {
        return res.status(400).json({
            "message": "invalid request",
            "data": null
        })
    }

    try {
        const user = await userModel.findOne({ email: req.user.email })
        const requestCreated = await requestModel.create({
            ...req.body,
            employee: req.user._id
        })
        user.request.push(requestCreated._id)
        await user.save()
        res.status(200).json({
            "message": "Requested Created Successfully!",
            "data": requestCreated
        })
    } catch (err) {
        res.status(500).json({
            "message": "invalid request",
            "data": null
        })
    }
}

const editRequest = async (req, res) => {
    try {
        const requestData = req.body
        const requestGet = await requestModel.findOneAndUpdate({ _id: requestData._id, employee: req.user._id }, req.body, { runValidators: true })

        if (!requestGet) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Request updated successfully",
            data: requestGet
        });
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            data: null
        });
    }
}

const deleteRequest = async (req, res) => {
    try {
        const requestData = req.query._id
        const requestGet = await requestModel.findOneAndDelete({ _id: requestData, employee: req.user._id })

        if (!requestGet) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        //Remove the request id from usermodel too
        await userModel.findOneAndUpdate({ email: req.user.email }, { $pull: { request: requestData } });

        res.status(200).json({
            message: "Request deleted succescfully",
            data: requestGet
        });
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            "data": null
        });
    }
}

module.exports = { addRequest, editRequest, deleteRequest }