const express = require("express")
const { isLoggedIn } = require("../middleware/isLoggedIn")
const { isManager, isAdmin } = require("../middleware/isAdmin")
const { setAdmin, managerProfile, setStatuses, adminProfile } = require("../controller/adminController")
const taskModel = require("../models/task-model")
const { taskSchema } = require("../utils/joiCheck")
const userModel = require("../models/user-model")
const router = express()

if (process.env.NODE_ENV === "development") {
    router.get("/", (req, res) => {
        res.status(200).json({
            message: "auth"
        })
    })

    router.post("/setadmin", setAdmin)

} else {
    router.get("/", (req, res) => {
        res.status(401).json({
            message: "unauth"
        })
    })
}

router.get("/managerProfile", isLoggedIn, isManager, managerProfile)

router.patch("/setStatus/:id", isLoggedIn, isManager, setStatuses)

router.get("/adminProfile", isLoggedIn, isAdmin, adminProfile)

router.post("/createTask", isLoggedIn, isManager, async (req, res) => {
    try {
        const { target, type, title, desc } = req.body
        let { error } = taskSchema.validate({ target, type, title })
        if (error) {
            res.status(400).json({
                "message": `error: ${error.message}`,
                "data": null
            })
            return;
        }

        const createdTask = await taskModel.create({ target, type, title, desc })

        res.status(200).json({
            "message": `task created successfully!`,
            "data": createdTask
        })
    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`
        })
    }
})

router.patch("/editTask", isLoggedIn, isManager, async (req, res) => {
    try {
        const { target, type, title, desc, _id, status } = req.body
        let { error } = taskSchema.validate({ target, type, title })
        if (error) {
            res.status(400).json({
                "message": `error: ${error.message}`,
                "data": null
            })
            return;
        }

        const updatedTask = await taskModel.findOneAndUpdate({ _id }, { target, type, title, desc, status }, { returnDocument: "after", runValidators: true })

        if (!updatedTask) {
            res.status(404).json({
                "message": `error: ${error.message}`,
                "data": null
            })
            return;
        }

        res.status(200).json({
            "message": `task updated successfully!`,
            "data": updatedTask
        })
    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`
        })
    }
})

router.delete("/deleteTask", isLoggedIn, isManager, async (req, res) => {
    try {
        const { taskId } = req.query

        const updatedTask = await taskModel.findOneAndDelete({ _id: taskId }, { returnDocument: "after", runValidators: true })

        if (!updatedTask) {
            res.status(404).json({
                "message": `error: ${error.message}`,
                "data": null
            })
            return;
        }

        res.status(200).json({
            "message": `task deleted successfully!`,
            "data": updatedTask
        })
    } catch (err) {
        res.status(500).json({
            "message": `Internel server error`
        })
    }
})

router.patch("/editScore/:id", isLoggedIn, isManager, async (req, res) => {
    try {
        const { id } = req.params
        const { score, taskId } = req.body
        const user = await userModel.findById({ _id: id })
        const task = await taskModel.findById({ _id: taskId })

        if (!user || !task) {
            return res.status(404).json({
                "message": "User or task not found"
            });
        }

        if (score === 1 && !(user.score.tasks.includes(taskId))) {
            user.score.tasks.push(taskId)
            user.score.value = user.score.value + 1
        } else if (score === -1 && user.score.value > 0) {
            let tempData = user.score.tasks.filter((ele) => (ele != taskId))
            user.score.tasks = tempData;
            user.score.value = user.score.value - 1
        } else {
            return res.status(400).json({
                "message": "Something went wrong!"
            });
        }

        await user.save()

        let updatedTask = await taskModel.findById({ _id: taskId }).populate("comment.user", "name role workRole score");

        updatedTask.comment.sort((a, b) => {
            const priorityA = ["admin", "manager"].includes(a.user?.role) ? 0 : 1;
            const priorityB = ["admin", "manager"].includes(b.user?.role) ? 0 : 1;

            if (priorityA !== priorityB) {
                return priorityA - priorityB;
            }

            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        res.status(200).json({
            "message": `Score updated Successfully`,
            "data": updatedTask
        })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            "message": `Internel server error`,
            "data": null
        })
    }
})

module.exports = router