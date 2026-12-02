import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGlobal } from '../hooks/UseContext'
import Loadings from './Loadings'
import Buttons from './Buttons'
import Loadings2 from './Loadings2'

export default function TaskPage({ role = 'employee' }) {

    const { managerTaskAdd, allTaskGet, setTaskCurrent, managerTaskEdit, managerTaskDelete } = useGlobal()
    const [openForm, setOpenForm] = useState(false)
    const [mainData, setMainData] = useState(null)
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const [task, setTask] = useState({
        type: 'programmer',
        target: '',
        status: '',
        title: '',
        desc: '',
        _id: null
    })

    async function getData() {
        try {
            setLoading(true)
            let data = await allTaskGet()
            if (data.length > 0) {
                setMainData(data)
            } else {
                setMainData([])
            }
            setLoading(false)
        } catch (err) {
            setLoading(false)
            alert("Something went wrong! Tasks were not fetched!")
            setMainData([])
        }
    }

    useEffect(() => {
        getData()
    }, [])

    function editTask(editTask) {
        if (editTask) {
            setTask({
                type: editTask.type,
                target: editTask.target,
                status: editTask.status,
                title: editTask.title,
                desc: editTask.desc,
                _id: editTask._id
            })
            setOpenForm(true)
        } else {
            alert("plss select valid task!")
        }
    }

    async function setStatus(task, status) {
        try {
            setLoading(true)
            await managerTaskEdit({ ...task, status })
            await getData()
            setLoading(false)
        } catch (err) {
            setLoading(false)
            alert("Something went wrong! try again later!")
        }
    }

    async function deleteTask(taskId) {
        try {
            setLoading(true)
            await managerTaskDelete(taskId)
            await getData()
            setLoading(false)
        } catch (err) {
            setLoading(false)
            alert("something went wrong!")
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (task._id == null) {
            if (task.target && task.title) {
                try {
                    setLoading(true)
                    await managerTaskAdd(task)
                    alert("Task added successFully!")
                    setOpenForm(false)
                    await getData()
                    setTask({
                        type: 'programmer',
                        target: '',
                        status: '',
                        title: '',
                        desc: '',
                        _id: null
                    })
                    setLoading(false)
                } catch (err) {
                    setLoading(false)
                    alert("Something went wrong! try again later!")
                }
            }
            else {
                alert("please provide valid details!")
            }
        } else {
            try {
                setLoading(true)
                await managerTaskEdit(task)
                alert("Task updated successFully!")
                setOpenForm(false)
                await getData()
                setTask({
                    type: 'programmer',
                    target: '',
                    status: '',
                    title: '',
                    desc: '',
                    _id: null
                })
                setLoading(false)
            } catch (err) {
                setLoading(false)
                alert("Something went wrong! try again later!")
            }
        }
    }

    return (
        <div>
            <div className={`fixed -top-10 left-2 transition-all duration-500 ${loading && 'top-1'}`}>
                <Loadings2 />
            </div>
            {role === 'manager' && <div className="mt-3 ml-3">
                <Buttons texts={'+Add Task'} methods={() => {
                    setOpenForm(true)
                }} />
            </div>}
            <h2 className='m-3 font-bold text-[20px] text-gray-700'>Tasks({mainData?.length}):</h2>
            {mainData !== null ?
                mainData.length > 0 ? (
                    <div className='m-3 flex flex-wrap gap-5'>
                        {mainData.map((obj) => (
                            <div key={obj._id}>
                                <div className='rounded-md p-2 w-[300px] h-fit border-2 border-gray-800 outline-2 outline-gray-300 bg-gray-200'>
                                    <h2>{obj.createdAt.slice(0, 10)}</h2>
                                    <h2 className='font-bold text-[18px]'>{obj.title.slice(0, 25)}{obj.title.length > 25 ? '...' : ''}</h2>
                                    <h2 className='h-[50px]'>{obj.desc.slice(0, 40)}{obj.desc.length > 40 ? '...' : ''}{obj.desc.length === 0 ? '...' : ''}</h2>
                                    <div className='my-2'>
                                        <span className='font-bold text-gray-700'>Assigned To: </span>
                                        <span >{obj.type}s</span>
                                    </div>
                                    <div className='my-2'>
                                        <span className='font-bold text-gray-700'>Status: </span>
                                        <span className={`${obj.status === 'pending' ? 'text-red-500' : 'text-white bg-green-600 rounded-md font-bold px-1 pb-0.5'}`}>{obj.status}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <h2 className={`font-bold ${obj.status === 'pending' ? 'text-red-500' : 'text-green-600'}`}>{obj.target}</h2>
                                        <h2 className='bg-blue-500 w-fit px-2 cursor-pointer text-white rounded-md font-bold' onClick={() => {
                                            setTaskCurrent(obj)
                                            navigate('/comments')
                                        }}>Comment({obj.comment.length})</h2>
                                    </div>

                                </div>
                                {role === 'manager' && <div className='w-[300px] bg-gray-200 py-1 rounded-b-md flex justify-around'>
                                    {obj.status === 'pending' ? <h2 className='bg-green-600 text-white w-fit px-2 cursor-pointer rounded-md font-bold' onClick={() => { setStatus(obj, 'completed') }}>Done</h2> :
                                        <h2 className='bg-pink-600 text-white w-fit px-2 cursor-pointer rounded-md font-bold' onClick={() => { setStatus(obj, 'pending') }}>UnDone</h2>}
                                    <h2 className='bg-yellow-400 w-fit px-2 cursor-pointer rounded-md font-bold' onClick={() => { editTask(obj) }}>Edit</h2>
                                    <h2 className='bg-red-500 w-fit px-1 cursor-pointer text-white font-bold rounded-md' onClick={() => { deleteTask(obj._id) }}>Delete</h2>
                                </div>}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='m-4 font-bold text-gray-700'>
                        No Tasks yet!
                    </div>
                )
                : <Loadings />}

            {openForm && <div className="fixed top-0 left-0 bg-black/50 w-[100%] h-[100%] z-50">
                <div className="w-full h-full flex justify-center items-center">
                    <div className="p-4 pt-13 bg-blue-300 rounded-[10px] relative">
                        <div className="absolute top-1 right-1">
                            <Buttons color={'red'} texts={'Close'} methods={() => {
                                setTask({
                                    type: 'programmer',
                                    target: '',
                                    status: '',
                                    comment: '',
                                    title: '',
                                    desc: ''
                                })
                                setOpenForm(false)
                            }} />
                        </div>
                        <form onSubmit={(!loading) && handleSubmit} className='text-center'>
                            <div className="flex gap-2 mt-2">
                                <input type="text" placeholder='Title...'
                                    defaultValue={task.title ?? ""}
                                    onChange={(e) => {
                                        setTask((prev) => ({
                                            ...prev,
                                            title: e.target.value
                                        }))
                                    }}
                                    required
                                    className="border-2 border-gray-800 rounded-[5px] p-1 w-[250px] h-[30px] bg-white pl-1" />
                            </div>
                            <div className="flex gap-2 mt-2">
                                <textarea type="text" placeholder='Description...'
                                    onChange={(e) => {
                                        setTask((prev) => ({
                                            ...prev,
                                            desc: e.target.value
                                        }))
                                    }}
                                    className="border-2 border-gray-800 rounded-[5px] p-1 bg-white pl-1 resize-none h-[70px] w-[250px]" defaultValue={task.desc}></textarea>
                            </div>
                            <h2 htmlFor="type" className="mr-5 font-bold">Asign to:</h2>
                            <select id="type"
                                value={task.type}
                                onChange={(e) => {
                                    setTask((prev) => ({
                                        ...prev,
                                        type: e.target.value
                                    }))
                                }}
                                className="border-2 border-gray-800 rounded-[5px] bg-white">
                                <option value="programmer">Programmer</option>
                                <option value="designer">Designer</option>
                                <option value="animator">Animator</option>
                            </select>
                            <div className="mt-2">
                                <h2 className="mr-5 font-bold">Target Date : </h2>
                                <input type="date"
                                    defaultValue={task.target ?? ""}
                                    onChange={(e) => {
                                        setTask((prev) => ({
                                            ...prev,
                                            target: e.target.value
                                        }))
                                    }}
                                    required
                                    className="border-2 border-gray-800 rounded-[5px] w-[140px] h-[25px] bg-white pl-1" />
                            </div>
                            <div className="w-full flex justify-center mt-3">
                                <Buttons texts={"Submit"} />
                            </div>
                        </form>
                    </div>
                </div>
            </div>}
        </div>
    )
}
