import { useEffect, useState } from "react";
import { useGlobal } from "../../../hooks/UseContext"
import Loadings from "../../Loadings";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function Dashboard() {
    const { managerLoading, getAdminData, allTaskGet } = useGlobal()
    const [taskData, setTaskData] = useState({
        pending: 0,
        complete: 0,
        total: 0,
        percentage: 0
    })
    const [users, setUsers] = useState(null)

    async function getTaskData() {
        try {
            let data = await allTaskGet()
            if (data.length > 0) {
                let pendingTasks = data.filter((ele) => (ele.status === 'pending'))
                let completedTasks = data.filter((ele) => (ele.status === 'completed'))
                let percentage = Math.floor((completedTasks.length / data.length) * 100);
                setTaskData({
                    pending: pendingTasks.length,
                    complete: completedTasks.length,
                    total: data.length,
                    percentage
                })
            }
        } catch (err) {
            alert("Something went wrong! Tasks were not fetched!")
        }
    }

    useEffect(() => {
        async function getData() {
            try {
                let data = await getAdminData()
                await getTaskData()
                setUsers(data)
            } catch (err) {
                alert("something went wrong!-data not fetched")
            }
        }
        getData()
    }, [])

    function getRequests(type) {
        if (!users) return;

        let num = 0;
        if (type === 'all') {
            users.forEach(obj => {
                if (obj.request.length > 0) {
                    num += obj.request.length;
                }
            });
        }
        else {
            users.forEach(obj => {
                if (obj.request.length > 0) {
                    obj.request.forEach((req => {
                        if (req.status === type) {
                            num += 1;
                        }
                    }))
                }
            });
        }

        return num
    }

    function employees(topSorted = false, role = undefined) {
        if (users) {
            let temp = users.filter((obj) => (obj.role === "employee"))
            if (topSorted) {
                return temp.sort((a, b) => (b.score.value - a.score.value)).slice(0, 5);
            } else if (role) {
                return temp.filter((obj) => (obj.workRole === role))
            } else {
                return temp
            }
        }
        else {
            return []
        }
    }

    function managers() {
        if (users) {
            let temp = users.filter((obj) => (obj.role === "manager"))
            return temp
        }
        else {
            return []
        }
    }

    return (
        <>
            {managerLoading ? <Loadings /> :
                <div className="w-[100vw] mt-5 flex flex-col justify-center items-center">
                    <div className="Top-Data flex flex-wrap justify-around bg-blue-200 py-2 rounded-md w-[96%]">
                        <div className="p-2 bg-amber-200 rounded-md border-0 border-b-2 border-gray-400 max-[500px]:text-[16px] w-[160px]">
                            <h2 className="border-b-2 border-gray-700 text-gray-700 font-bold w-fit">Total Requests</h2>
                            <h2 className="font-bold">{getRequests('all')}</h2>
                        </div>
                        <div className="p-2 bg-amber-200 rounded-md border-0 border-b-2 border-gray-400 max-[500px]:text-[16px] w-[160px]">
                            <h2 className="border-b-2 border-gray-700 text-gray-700 font-bold w-fit">Pending Requests</h2>
                            <h2 className="font-bold">{getRequests('pending')}</h2>
                        </div>
                        <div className="p-2 bg-amber-200 rounded-md border-0 border-b-2 border-gray-400 max-[500px]:w-[160px] text-[16px]">
                            <h2 className="border-b-2 border-gray-700 text-gray-700 font-bold w-fit">Accepted Requests</h2>
                            <h2 className="font-bold">{getRequests('accepted')}</h2>
                        </div>
                        <div className="p-2 bg-amber-200 rounded-md border-0 border-b-2 border-gray-400 max-[500px]:w-[160px] text-[16px]">
                            <h2 className="border-b-2 border-gray-700 text-gray-700 font-bold w-fit">Rejected Requests</h2>
                            <h2 className="font-bold">{getRequests('rejected')}</h2>
                        </div>
                    </div>
                    <div className="Mid-Data flex  justify-around mt-3 bg-blue-200 py-2 rounded-md w-[96%] border-1 border-blue-400 flex-wrap max-[500px]:gap-3">
                        <div className="Task-OverView text-center bg-amber-100 rounded-md border-0 border-b-2 border-gray-400 p-2">
                            <h2 className="text-[22px] font-bold text-gray-700 border-0 border-b-2 border-gray-700">Task-Overview</h2>
                            <div className="flex justify-between items-center translate-x-[8%]">
                                <ul className="w-[150px] text-left text-[18px] text-gray-700 font-bold list-disc">
                                    <li>Total: {taskData.total}</li>
                                    <li>Pending: {taskData.pending}</li>
                                    <li>Complete: {taskData.complete}</li>
                                </ul>
                                <CircularProgressbar className="progressBar scale-[0.6]" strokeWidth={8} value={taskData.percentage} text={`${taskData.percentage}%`}
                                    styles={{
                                        path: {
                                            stroke: "#3d9e00",
                                            transition: "stroke-dashoffset 2s ease"
                                        },
                                        text: {
                                            fill: "#3d9e00",
                                            fontSize: "20px",
                                            fontWeight: "bold"
                                        }
                                    }} />
                            </div>
                        </div>
                        <div className="bg-amber-200 p-3 rounded-md border-0 border-b-2 border-gray-400 h-fit max-[500px]:p-1">
                            <h2 className="text-cyan-900 font-bold text-[20px] max-[500px]:text-[18px]">Top 5 Ranking</h2>
                            <div className="flex text-[18px] mt-1 border-0 border-b-2 border-gray-700 max-[500px]:text-[15px]">
                                <h2 className="w-[200px] font-bold max-[500px]:w-[170px]">Name</h2>
                                <h2 className="w-[120px] font-bold">Designation</h2>
                                <h2 className="w-[70px] text-center font-bold max-[500px]:w-[50px]">Score</h2>
                            </div>
                            {employees(true).map((user) => (
                                <div key={user.name} className="flex text-[18px] mt-1 max-[500px]:text-[15px]">
                                    <h2 className="w-[200px] max-[500px]:w-[170px]">{user.name[0].toUpperCase() + user.name.slice(1)}</h2>
                                    <h2 className="w-[120px]">{user.workRole}</h2>
                                    <h2 className="w-[70px] text-center max-[500px]:w-[50px]">{user.score.value}</h2>
                                </div>
                            ))}
                        </div>
                        <div className="bg-amber-200 p-3 rounded-md border-0 border-b-2 border-gray-400 h-fit text-[18px]">
                            <h2 className="border-b-2 border-gray-700 text-gray-700 font-bold text-[20px]">Emplyee Data</h2>
                            <div className="flex justify-between mt-1">
                                <h2 className="w-[200px]">Total Employee:</h2>
                                <h2>{employees().length}</h2>
                            </div>
                            <div className="flex justify-between mt-1">
                                <h2 className="w-[200px]">Total Programmers:</h2>
                                <h2>{employees(false, 'programmer').length}</h2>
                            </div>
                            <div className="flex justify-between mt-1">
                                <h2 className="w-[200px]">Total Designers:</h2>
                                <h2>{employees(false, 'designer').length}</h2>
                            </div>
                            <div className="flex justify-between mt-1">
                                <h2 className="w-[200px]">Total Animators</h2>
                                <h2>{employees(false, 'animator').length}</h2>
                            </div>
                        </div>
                    </div>
                    <div className="Mid-2-Data flex justify-center items-center mt-3 bg-blue-200 py-2 rounded-md w-[96%]">
                        <div className="w-fit text-center p-2 bg-amber-200 rounded-md border-0 border-b-2 border-gray-400 text-[18px] text-center">
                            <h2 className="border-b-2 border-gray-700 text-gray-700 font-bold">Total Managers : {managers().length}</h2>
                            {managers().map((user) => (
                                <h2 className="font-bold" key={user.name}>{user.name[0].toUpperCase() + user.name.slice(1)}</h2>
                            ))}
                        </div>
                    </div>
                </div>
            }
        </>
    )
}