const express = require("express");
const { isLoggedIn } = require("../middleware/isLoggedIn");
const taskModel = require("../models/task-model");
const userModel = require("../models/user-model");
const requestModel = require("../models/request-model");
const router = express.Router()

router.get("/profile", isLoggedIn, async (req, res) => {

    //Set More Data or Properties To DB
    // await requestModel.updateMany(
    //     {
    //         role: { $nin: ["admin", "manager"] }
    //     },
    //     {
    //         $set: {
    //             score: {
    //                 tasks: [],
    //                 value: 0
    //             }
    //         }
    //     }
    // );
    // let datas = { ...req.user._doc }
    // const { nameFilter, statusFilter } = req.query;

    // if (nameFilter) {
    //     let temp = datas.request.filter((reqObj) => (req))
    // }

    // const requests = await requestModel.find().populate("employee", "name");

    // const bulkOperations = requests.map((request) => ({
    //     updateOne: {
    //         filter: { _id: request._id },
    //         update: {
    //             $set: {
    //                 name: request.employee.name
    //             }
    //         }
    //     }
    // }));

    // await requestModel.bulkWrite(bulkOperations);

    res.status(200).json({
        "message": "User found successfully",
        "data": { ...req.user._doc }
    });
})

router.get("/getTasks", isLoggedIn, async (req, res) => {
    try {
        const tasks = await taskModel
            .find()
            .populate("comment.user", "name role workRole score");

        tasks.forEach(task => {
            task.comment.sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );
        });

        tasks.forEach((task) => {
            let adminData = task.comment.filter((comnt) => (comnt.user.role === 'manager' || comnt.user.role === 'admin'))
            let employeeData = task.comment.filter((comnt) => (comnt.user.role === 'employee'))

            task.comment = [...adminData, ...employeeData]
        })

        res.status(200).json({
            "message": `task fetched successfully!`,
            "data": tasks
        })
    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`,
            "data": null
        })
    }
})

router.patch("/addComment/:id", isLoggedIn, async (req, res) => {

    try {
        const { desc } = req.body;
        const taskId = req.params.id;

        const task = await taskModel.findByIdAndUpdate(
            taskId,
            {
                $push: {
                    comment: {
                        $each: [{
                            user: req.user._id,
                            desc
                        }],
                        $sort: { createdAt: -1 }
                    }
                }
            },
            { returnDocument: 'after', runValidators: true }
        ).populate("comment.user", "name role workRole score");

        //Sort comment
        let adminData = task.comment.filter((comnt) => (comnt.user.role === 'manager' || comnt.user.role === 'admin'))
        let employeeData = task.comment.filter((comnt) => (comnt.user.role === 'employee'))
        task.comment = [...adminData, ...employeeData]
        ///////////////

        if (!task) {
            return res.status(404).json({
                "message": "Task not found"
            });
        }
        res.status(200).json({
            "message": "Comment Added Successfully",
            "data": task
        })

    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`,
            "data": null
        })
    }
})

router.patch("/editComment", isLoggedIn, async (req, res) => {
    try {
        const { taskId, commentId, desc } = req.body;

        const task = await taskModel.findOneAndUpdate(
            {
                _id: taskId,
                comment: {
                    $elemMatch: {
                        _id: commentId,
                        user: req.user._id
                    }
                }
            },
            {
                $set: {
                    "comment.$.desc": desc
                }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        ).populate("comment.user", "name role workRole score");

        if (!task) {
            return res.status(404).json({
                message: "Task or authorized comment not found"
            });
        }

        // Sort comment
        task.comment.sort((a, b) => {
            const priorityA = ["admin", "manager"].includes(a.user?.role) ? 0 : 1;
            const priorityB = ["admin", "manager"].includes(b.user?.role) ? 0 : 1;

            if (priorityA !== priorityB) {
                return priorityA - priorityB;
            }

            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        return res.status(200).json({
            message: "Comment updated successfully",
            data: task
        });

    } catch (err) {
        return res.status(500).json({
            message: "Internal server error",
            data: null
        });
    }
});

router.delete("/deleteComment", isLoggedIn, async (req, res) => {
    try {
        const { taskId, commentId } = req.query;

        const task = await taskModel.findByIdAndUpdate(
            taskId,
            {
                $pull: {
                    comment: {
                        user: req.user._id,
                        _id: commentId
                    }
                }
            },
            { returnDocument: 'after', runValidators: true }
        ).populate("comment.user", "name role workRole score");

        //Sort comment
        let adminData = task.comment.filter((comnt) => (comnt.user.role === 'manager' || comnt.user.role === 'admin'))
        let employeeData = task.comment.filter((comnt) => (comnt.user.role === 'employee'))
        task.comment = [...adminData, ...employeeData]
        ///////////////

        if (!task) {
            return res.status(404).json({
                "message": "Task not found"
            });
        }
        res.status(200).json({
            "message": "Comment Deleted Successfully",
            "data": task
        })
    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`,
            "data": null
        })
    }
})

router.patch("/editWorkRole", isLoggedIn, async (req, res) => {
    try {
        const { workRole } = req.body
        if (!workRole) {
            return res.status(400).json({
                "message": `Internel server error`,
                "data": null
            })
        }

        const updatedUser = await userModel.findOneAndUpdate({ _id: req.user._id }, { workRole }, { returnDocument: 'after' }).select("-password").populate("request")

        if (!updatedUser) {
            return res.status(404).json({
                "message": "User not found"
            });
        }

        res.status(200).json({
            "message": `WorkRole updated Successfully`,
            "data": updatedUser
        })

    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`,
            "data": null
        })
    }
})

module.exports = router