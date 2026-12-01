import { useState } from 'react'
import { api } from '../api'

export default function UseUsers() {
    const [user1, setUser1] = useState(null)
    const [loading, setLoading] = useState(false)
    const [adminCheck, setAdminCheck] = useState(null)
    const [managerLoading, setManagerLoading] = useState(false)

    async function addData(newUser) {
        try {
            const response = await api.post(
                "/register",
                newUser
            );
        } catch (error) {
            console.log(error.response?.data || error.message);
            throw error
        }
    }

    async function addAdmin(newUser) {
        try {
            const response = await api.post(
                "/admin/setadmin",
                newUser
            );
        } catch (error) {
            console.log(error.response?.data || error.message);
            throw error
        }
    }

    async function userGet(newUser) {
        try {
            const response = await api.post(
                "/login",
                newUser
            );
            return response.data.data;
        } catch (error) {
            console.log(error.response?.data || error.message);
            return null;
        }
    }

    async function userRequestAdd(newRequest) {
        try {
            const response = await api.post(
                "/request/add",
                newRequest
            );
            return response.data.data;
        } catch (error) {
            throw error
        }
    }

    async function commentAdd(taskId, desc) {
        try {
            const response = await api.patch(
                `/users/addComment/${taskId}`,
                { desc }
            );
            return response.data.data;
        } catch (error) {
            throw error
        }
    }

    async function commentDelete(taskId, commentId) {
        try {
            const response = await api.delete(
                `/users/deleteComment`,
                {
                    params: { "taskId": taskId, "commentId": commentId }
                }
            );
            return response.data.data;
        } catch (error) {
            throw error
        }
    }

    async function commentEdit(taskId, commentId, desc) {
        try {
            const response = await api.patch(
                `/users/editComment`,
                { "taskId": taskId, "commentId": commentId, "desc": desc }
            );
            return response.data.data;
        } catch (error) {
            throw error
        }
    }

    async function managerTaskAdd(newtask) {
        try {
            const response = await api.post(
                "/admin/createTask",
                newtask
            );
        } catch (error) {
            throw error
        }
    }

    async function managerTaskEdit(editTask) {
        try {
            const response = await api.patch(
                "/admin/editTask",
                editTask
            );
            return response.data.data
        } catch (error) {
            throw error
        }
    }

    async function managerTaskDelete(taskId) {
        try {
            const response = await api.delete(
                "/admin/deleteTask",
                {
                    params: {
                        taskId
                    }
                }
            );
            return response.data.data
        } catch (error) {
            throw error
        }
    }

    async function allTaskGet() {
        try {
            const response = await api.get(
                "/users/getTasks"
            );
            return response.data.data;
        } catch (error) {
            throw error
        }
    }

    async function editUserWorkRole(workRole) {
        try {
            const response = await api.patch(
                "/users/editWorkRole",
                { workRole }
            );
            return response.data.data
        } catch (error) {
            throw error
        }
    }

    async function editUserScore(id, taskId, score) {
        try {
            const response = await api.patch(
                `/admin/editScore/${id}`,
                { taskId, score }
            );
            return response.data.data
        } catch (error) {
            throw error
        }
    }

    async function userRequestUpdate(editData) {
        try {
            const response = await api.put(
                "/request/edit",
                editData
            );

            return response.data.data;
        } catch (error) {
            throw error
        }
    }

    async function userRequestDelete(deleteId) {
        try {
            const response = await api.delete(
                "/request/delete",
                {
                    params: { _id: deleteId }
                }
            );

            return response.data.data;
        } catch (error) {
            console.log(error.response?.data || error.message);
            return null;
        }
    }

    async function getProfile() {
        try {
            setLoading(true)
            const response = await api.get(
                "/users/profile"

            );
            setUser1({ ...response.data.data })
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log(error.response?.data || error.message);
        }
    }

    async function checkAdmin() {
        try {
            setLoading(true)
            const response = await api.get(
                "/admin"
            );
            if (response.data.message === "auth") {
                setAdminCheck(true)
            } else {
                setAdminCheck(false)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            setAdminCheck(false)
            console.log(error.response?.data || error.message);
        }
    }

    async function getManagerData(page, limit, nameFilter, statusFilter) {
        try {
            setManagerLoading(true)
            const response = await api.get(
                "/admin/managerProfile",
                {
                    params: {
                        page,
                        limit,
                        nameFilter,
                        statusFilter
                    }
                }
            );
            setManagerLoading(false)
            return { data: response.data.data, total: response.data.total }
        } catch (error) {
            setManagerLoading(false)
            throw error
        }
    }

    async function setStatus(id, data) {
        try {
            const response = await api.patch(
                `/admin/setStatus/${id}`,
                {
                    status: data
                }
            );
        } catch (error) {
            throw error;
        }
    }

    async function getAdminData() {
        try {
            setManagerLoading(true)
            const response = await api.get(
                "/admin/adminProfile"
            );
            setManagerLoading(false)
            return response.data.data
        } catch (error) {
            setManagerLoading(false)
            throw error
        }
    }

    return (
        {
            addData,
            userGet,
            getProfile,
            loading,
            user1,
            setUser1,
            userRequestAdd,
            userRequestUpdate,
            userRequestDelete,
            adminCheck,
            checkAdmin,
            addAdmin,
            getManagerData,
            managerLoading,
            setStatus,
            getAdminData,
            managerTaskAdd,
            managerTaskEdit,
            managerTaskDelete,
            allTaskGet,
            commentAdd,
            commentDelete,
            commentEdit,
            editUserWorkRole,
            editUserScore
        }
    )
}