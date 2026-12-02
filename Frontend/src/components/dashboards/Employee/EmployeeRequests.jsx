import { useRef, useState } from "react"
import { useGlobal } from "../../../hooks/UseContext"
import Buttons from "../../Buttons"
import { EllipsisVertical, X } from "lucide-react";
import Loadings2 from "../../Loadings2";

export default function EmployeeRequests() {
    const { user1, userRequestAdd, getProfile,
        userRequestUpdate, userRequestDelete } = useGlobal()
    const [openOption, setOpenOption] = useState(null)
    const id_ref = useRef()
    const [from, setFrom] = useState(null)
    const [to, setTo] = useState(null)
    const [type, setType] = useState('sick')
    const [openForm, setOpenForm] = useState(false)
    const [loading, setLoading] = useState(false)

    function edits(id) {
        let getData = user1.request.filter((obj) => (obj._id === id))
        setFrom(getData[0].from)
        setTo(getData[0].to)
        setType(getData[0].type)
        id_ref.current = id
        setOpenForm(true)
    }

    async function deletes(id) {
        setLoading(true)
        await userRequestDelete(id)
        await getProfile();
        setLoading(false)
    }


    async function handleSubmit(e) {
        e.preventDefault()
        if (from && to) {

            if (from > to) {
                alert("'From' date cannot be greater than 'To' date!");
                return;
            }

            setOpenForm(false)

            if (id_ref?.current && user1.request.some((obj) => (obj._id === id_ref.current))) {
                let request;

                user1.request.forEach((obj) => {
                    if (obj._id === id_ref.current) {
                        request = {
                            ...obj,
                            type,
                            from: from,
                            to: to,
                            status: 'pending'
                        }
                    }
                })
                try {
                    setLoading(true)
                    await userRequestUpdate(request)
                    await getProfile()
                    setLoading(false)
                    alert("Request Updated Successfully!")
                } catch (err) {
                    setLoading(false)
                    alert("something went wrong! try again later!")
                }
            }
            else {
                let newRequest = {
                    type,
                    from: from,
                    to: to,
                    status: 'pending',
                    name: user1.name
                }
                try {
                    setLoading(true)
                    await userRequestAdd(newRequest)
                    await getProfile()
                    setLoading(false)
                    alert("Request Submitted Successfully!")
                } catch (err) {
                    setLoading(false)
                    alert("something Went Wrong! Try Again Later")
                }
            }

            //make everything default again
            setType('sick')
            setFrom(null)
            setTo(null)
        }
        else {
            alert("Date and Month Should be Correct!")
        }
    }

    return (
        <>
            <div className={`fixed -top-10 left-2 transition-all duration-500 ${loading && 'top-1'}`}>
                <Loadings2 />
            </div>
            {openOption &&
                <div className="fixed top-0 left-0 bg-black/50 w-[100%] h-[100%] z-50">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="p-4 bg-black/80 rounded-[10px]">
                            <X className="translate-x-[-60%] translate-y-[-50%] text-white" onClick={() => { setOpenOption(null) }} />
                            <div className="font-bold bg-gray-200 p-2 rounded-t-md text-[18px] text-center flex gap-1">
                                <h2>Status: </h2>
                                <h2 className={`${openOption.status === 'rejected' ? 'text-red-800' : (openOption.status === 'pending' ? 'text-blue-700' : 'text-green-600')}`}>{openOption.status}</h2>
                            </div>
                            {openOption.status === 'pending' &&
                                <div className="font-bold bg-gray-200 p-2 rounded-b-md text-[18px] text-center flex gap-1">
                                    <div className="w-[7%] text-center">
                                        <button className="cursor-pointer bg-cyan-300 pl-1 pr-1 rounded-[5px]" onClick={() => {
                                            edits(openOption._id);
                                            setOpenOption(null)
                                        }}>Edit</button>
                                        <br />
                                        <button className="cursor-pointer bg-red-400 pl-1 pr-1 rounded-[5px] mt-1" onClick={() => {
                                            deletes(openOption._id);
                                            setOpenOption(null)
                                        }}>Delete</button>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            }

            <div className="mt-3 ml-3">
                <Buttons texts={'+Add Request'} methods={() => {
                    setOpenForm(true)
                }} />
            </div>
            {
                <div key={user1.name} className="ml-2 font-extrabold">
                    My Requests ({user1.request.length})
                </div>
            }

            {(user1.request.length > 0) &&
                <div className="w-[50%] h-fit p-2 max-[1000px]:w-[80%] max-[700px]:w-[90%] max-[550px]:w-[100%] max-[500px]:p-2">
                    {user1.request.map((obj) => (
                        <div key={obj._id} className={`w-full h-fit p-1 flex flex-wrap justify-around items-center bg-pink-100 border-2  border-blue-600 mt-2 ${obj.status === 'rejected' && 'border-red-600'} ${obj.status === 'accepted' && 'border-green-700 border-3'}`}>
                            <div className="w-[20%]">
                                <h2 className="font-bold">Type</h2>
                                <h2>{obj.type}</h2>
                            </div>
                            <div className="w-[20%]">
                                <h2 className="font-bold">From</h2>
                                <h2>{obj.from}</h2>
                            </div>
                            <div className="w-[20%]">
                                <h2 className="font-bold">To</h2>
                                <h2>{obj.to}</h2>
                            </div>
                            <div className="w-[20%] max-[500px]:hidden">
                                <h2 className="font-bold">Status</h2>
                                <h2 className={`${obj.status === 'rejected' ? 'text-red-800' : (obj.status === 'pending' ? 'text-blue-700' : 'text-green-500')}`}>{obj.status}</h2>
                            </div>
                            {obj.status === 'pending' &&
                                <div className="w-fit text-center max-[500px]:hidden">
                                    <button className="cursor-pointer bg-cyan-300 pl-1 pr-1 rounded-[5px]" onClick={() => {
                                        edits(obj._id)
                                    }}>Edit</button>
                                    <br />
                                    <button className="cursor-pointer bg-red-400 pl-1 pr-1 rounded-[5px] mt-1" onClick={() => {
                                        deletes(obj._id)
                                    }}>Delete</button>
                                </div>
                            }
                            <div className="min-[500px]:hidden">
                                <EllipsisVertical onClick={() => {
                                    setOpenOption({
                                        status: obj.status,
                                        _id: obj._id
                                    })
                                }} className="bg-gray-500 h-[30px] border-1 border-black rounded-md text-white " />
                            </div>
                        </div>
                    ))}
                </div>}

            {openForm && <div className="fixed top-0 left-0 bg-black/50 w-[100%] h-[100%] z-50">
                <div className="w-full h-full flex justify-center items-center">
                    <div className="p-4 pt-13 bg-blue-300 rounded-[10px] relative">
                        <div className="absolute top-1 right-1">
                            <Buttons color={'red'} texts={'Close'} methods={() => {
                                setType('sick')
                                setFrom(null)
                                setTo(null)
                                setOpenForm(false)
                            }} />
                        </div>
                        <form onSubmit={(!loading) && handleSubmit}>
                            <label htmlFor="type" className="mr-5 font-bold">Type</label>
                            <select id="type"
                                value={type}
                                onChange={(e) => {
                                    setType(e.target.value)
                                }}
                                className="border-2 border-gray-800 rounded-[5px] bg-white">
                                <option value="sick">Sick</option>
                                <option value="casual">Casual</option>
                                <option value="vacation">Vacation</option>
                            </select>
                            <div className="flex gap-2 mt-2">
                                <h2 className="font-bold">From : </h2>
                                <input type="date"
                                    defaultValue={from ?? ""}
                                    onChange={(e) => {
                                        setFrom(e.target.value)
                                    }}
                                    required
                                    className="border-2 border-gray-800 rounded-[5px] w-[140px] h-[25px] bg-white pl-1" />
                            </div>
                            <div className="flex gap-2 mt-2">
                                <h2 className="mr-5 font-bold">To : </h2>
                                <input type="date"
                                    defaultValue={to ?? ""}
                                    onChange={(e) => {
                                        setTo(e.target.value)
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
        </>
    )
}