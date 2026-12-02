import { Navigate, useNavigate } from "react-router-dom"
import { useGlobal } from "../hooks/UseContext"
import Buttons from "./Buttons"
import { useState } from "react"
import { EllipsisVertical, X } from "lucide-react";
import Loadings2 from "./Loadings2";

export default function CommentSection() {
    const { user1, taskCurrent, editUserScore, setTaskCurrent, commentEdit, commentAdd, commentDelete } = useGlobal()
    const navigate = useNavigate()
    const [commentText, setCommentText] = useState(null)
    const [openForm, setOpenForm] = useState(false)
    const [loading, setLoading] = useState(false)
    const [editData, setEditData] = useState({
        desc: '',
        _id: ''
    })
    const [openOption, setOpenOption] = useState(null)
    const [commentLoad, setCommentLoad] = useState(0)

    async function giveScore(id, taskId, score) {
        try {
            setCommentLoad(id)
            setLoading(true)
            let updatedTask = await editUserScore(id, taskId, score)
            setTaskCurrent(updatedTask)
            setCommentLoad(0)
            setLoading(false)
        } catch (err) {
            setLoading(false)
            setCommentLoad(0)
            alert("Something went wrong!")
        }
    }

    async function deleteComment(commentId) {
        try {
            setLoading(true)
            let task = await commentDelete(taskCurrent._id, commentId)
            setTaskCurrent(task)
            setLoading(false)
        } catch (err) {
            setLoading(false)
            alert("Something went wrong!")
        }
    }

    function setEdit(desc, _id) {
        setEditData({
            desc,
            _id
        })
        setOpenForm(true)
    }

    async function editComment(commentId, desc) {
        try {
            setLoading(true)
            let task = await commentEdit(taskCurrent._id, commentId, desc)
            setTaskCurrent(task)
            setOpenForm(false)
            setLoading(false)
        } catch (err) {
            setLoading(false)
            alert("Something went wrong!")
        }
    }

    function getDateTime(raw) {
        const date = new Date(raw);

        const formattedDate = date.toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata"
        });

        const formattedTime = date.toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        return `${formattedTime} ${formattedDate}`
    }

    async function addComment() {
        if (loading) return;
        if (commentText?.trim()) {
            try {
                setLoading(true)
                let task = await commentAdd(taskCurrent._id, commentText)
                setLoading(false)
                setTaskCurrent(task)
                setCommentText(null)
            } catch (err) {
                setLoading(false)
                alert("Something went wrong!")
            }
        } else {
            alert("Please provide valid data!")
        }
    }

    return (
        <div>
            <div className={`fixed -top-10 left-2 transition-all duration-500 ${loading && 'top-1'}`}>
                <Loadings2 />
            </div>
            {openForm && <div className="fixed top-0 left-0 bg-black/50 w-[100%] h-[100%] z-50">
                <div className="w-full h-full flex justify-center items-center">
                    <div className="p-4 bg-blue-300 rounded-[10px] relative">
                        <div className='text-center'>
                            <h2 className="mb-1 border-0 border-b-[1px] border-black">Update Comment</h2>
                            <textarea placeholder='Comment...'
                                defaultValue={editData.desc ?? ""}
                                onChange={(e) => {
                                    setEditData((prev) => ({
                                        ...prev,
                                        desc: e.target.value
                                    }))
                                }}
                                required
                                className="border-2 border-gray-800 rounded-[5px] p-1 w-[250px] h-[60px] bg-white pl-1 resize-none"></textarea>

                            <div className="w-full flex justify-around mt-3">
                                <Buttons texts={"Update"} methods={() => {
                                    editComment(editData._id, editData.desc)
                                }} />
                                <Buttons color={'red'} texts={'Cancel'} methods={() => {
                                    setEditData({
                                        desc: '',
                                        _id: ''
                                    })
                                    setOpenForm(false)
                                }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>}

            {openOption &&
                <div className="fixed top-0 left-0 bg-black/50 w-[100%] h-[100%] z-50">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="p-4 bg-black/80 rounded-[10px]">
                            <div>
                                <X className="translate-x-[-60%] translate-y-[-50%] text-white" onClick={() => { setOpenOption(null) }} />
                                <h2 className="font-bold bg-gray-200 p-2 rounded-t-md text-[18px]">{openOption.name}-<span className="text-gray-700 text-[16px]">{openOption.workRole}</span></h2>
                                <h2 className={`font-bold text-center bg-gray-200 p-2 rounded-b-md ${openOption.scored ? 'text-green-700' : 'text-blue-600'}`}>{openOption.scored ? 'Scored' : 'Unscored'}</h2>
                                {user1.role === 'manager' &&
                                    <>
                                        {commentLoad === openOption._id ? <h2 className="bg-yellow-600 font-bold text-white rounded-md px-1">Updating...</h2> :
                                            <>
                                                {openOption.scored ? (
                                                    <h2 className="bg-blue-500 w-fit font-bold cursor-pointer text-white rounded-md px-1" onClick={() => { giveScore(openOption._id, taskCurrent._id, -1); setOpenOption(false) }}>Unscore</h2>) :
                                                    (
                                                        <h2 className="bg-green-500 w-fit font-bold cursor-pointer text-white rounded-md px-1" onClick={() => { giveScore(openOption._id, taskCurrent._id, 1); setOpenOption(false) }}>Score</h2>
                                                    )}
                                            </>
                                        }
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            }

            {taskCurrent !== null ? (
                <div className="m-3">
                    <Buttons texts="Back" color={'purple'} methods={() => { navigate(`/${user1.role}/tasks`) }} />
                    <div className="mt-5 bg-gray-200 p-1 rounded-md">
                        <h2 className="font-bold text-[18px]">{taskCurrent.title}</h2>
                        <div className="mt-5">
                            <h2 className="font-bold text-gray-700">Description:</h2>
                            <h2 className="text-[17px] bg-gray-300 rounded-md p-2">{taskCurrent.desc.length === 0 ? 'No Description' : taskCurrent.desc}</h2>
                        </div>
                        <div className="flex gap-2 my-3">
                            <h2 className="font-bold text-gray-700">Assinged To:</h2>
                            <h2>{taskCurrent.type}s</h2>
                        </div>
                        <div className="flex gap-2 mb-3">
                            <h2 className="font-bold text-gray-700">Posted Date:</h2>
                            <h2>{taskCurrent.createdAt.slice(0, 10)}</h2>
                        </div>
                        <div className="flex gap-2 mb-3">
                            <h2 className="font-bold text-gray-700">Completion Date:</h2>
                            <h2>{taskCurrent.target}</h2>
                        </div>
                        <div className="flex gap-2">
                            <h2 className="font-bold text-gray-700">Current Status:</h2>
                            <h2>{taskCurrent.status}</h2>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-[17px] mt-4 text-gray-700 font-bold">Comments({taskCurrent.comment.length}):</h2>
                        <div className="flex">
                            <textarea type="text" placeholder="Add Comment..."
                                className="bg-gray-100 w-full p-2 border-b-2 outline-none resize-none h-[40px] overflow-hidden overflow-y-auto"
                                onChange={(e) => (setCommentText(e.target.value))} value={commentText || ''} >
                            </textarea>
                            <Buttons texts="Comment" color={'yellow'} methods={addComment} />
                        </div>
                        <div className="mt-4 flex flex-col gap-3">
                            {
                                taskCurrent.comment.map((obj) => (
                                    <div key={obj._id}>
                                        <div className="p-2 bg-red-200 rounded-md w-[600px] max-[600px]:w-[100%]">
                                            <div className="flex justify-between">
                                                <div className="flex">
                                                    <EllipsisVertical onClick={() => {
                                                        setOpenOption({
                                                            name: obj.user.name,
                                                            workRole: obj.user.workRole[0].toUpperCase() + obj.user.workRole.slice(1),
                                                            scored: obj.user.score.tasks.includes(taskCurrent._id),
                                                            _id: obj.user._id
                                                        })
                                                    }} className={`bg-gray-600 h-[25px] border-1 border-gray-900 rounded-md text-white mr-1 ${(obj.user.role === 'manager' || obj.user.role === 'admin') && 'hidden'} min-[600px]:hidden`} />

                                                    <h2 className={`px-1 w-fit text-white font-bold rounded-md ${(obj.user.role === 'manager' || obj.user.role === 'admin') ? 'bg-blue-400' : 'bg-pink-400'} ${obj.user.score.tasks.includes(taskCurrent._id) && 'border-3 border-green-600'}`}>{obj.user.name}</h2>
                                                    {(obj.user.role !== 'manager' && obj.user.role !== 'admin') && <h2 className="font-bold text-gray-600 max-[600px]:hidden">-{obj.user.workRole[0].toUpperCase() + obj.user.workRole.slice(1)}</h2>}
                                                </div>
                                                {(obj.user.role !== 'manager' && obj.user.role !== 'admin') &&
                                                    <div className="max-[600px]:hidden">
                                                        {obj.user.score.tasks.includes(taskCurrent._id) ? (
                                                            <h2 className="text-green-600  font-bold">Scored</h2>) : (
                                                            <h2 className="text-blue-500  font-bold">Unscored</h2>
                                                        )}
                                                    </div>
                                                }
                                                {user1.role === 'manager' && (obj.user.role !== 'manager' && obj.user.role !== 'admin') &&
                                                    <>
                                                        {commentLoad === obj.user._id ? <h2 className="bg-yellow-600 font-bold text-white rounded-md px-1 max-[600px]:hidden">Updating...</h2> :
                                                            <>
                                                                {obj.user.score.tasks.includes(taskCurrent._id) ? (
                                                                    <h2 className="bg-blue-500 font-bold cursor-pointer text-white rounded-md px-1 max-[600px]:hidden" onClick={() => { giveScore(obj.user._id, taskCurrent._id, -1) }}>Unscore</h2>) :
                                                                    (
                                                                        <h2 className="bg-green-500 font-bold cursor-pointer text-white rounded-md px-1 max-[600px]:hidden" onClick={() => { giveScore(obj.user._id, taskCurrent._id, 1) }}>Score</h2>
                                                                    )}
                                                            </>
                                                        }
                                                    </>
                                                }

                                                <h2 className="text-gray-700 text-[14px] max-[350px]:text-[12px]">{getDateTime(obj.createdAt)}</h2>
                                            </div>
                                            <h2 className="mt-1">{obj.desc}</h2>

                                        </div>
                                        {
                                            obj.user._id === user1._id && (
                                                <div className="flex gap-5 bg-red-100 w-[600px] max-[600px]:w-[100%]">
                                                    <div className="rounded-md h-fit cursor-pointer px-1 font-bold text-white bg-yellow-500 w-fit" onClick={() => { setEdit(obj.desc, obj._id) }}>
                                                        Edit
                                                    </div>
                                                    <div className="rounded-md h-fit cursor-pointer px-1 font-bold text-white bg-red-500 w-fit" onClick={() => { deleteComment(obj._id) }}>
                                                        Delete
                                                    </div>
                                                </div>
                                            )
                                        }
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            ) : (
                <Navigate to={`/${user1.role}/tasks`} replace />
            )}
        </div>
    )
}
