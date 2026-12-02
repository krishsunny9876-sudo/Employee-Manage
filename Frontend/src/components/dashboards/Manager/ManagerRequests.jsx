import { useEffect, useState } from "react"
import { useGlobal } from "../../../hooks/UseContext"
import Loadings from "../../Loadings"
import PageFooter from "../../PageFooter"
import { useRef } from "react"
import { EllipsisVertical, X } from "lucide-react";
import Loadings2 from "../../Loadings2"

export default function ManagerRequest() {
    const { managerLoading, getManagerData, setStatus } = useGlobal()

    const [mainData, setMainData] = useState(null)
    const [openOption, setOpenOption] = useState(null)
    const [filterRequest, setFilterRequest] = useState({
        nameFilter: undefined,
        statusFilter: undefined
    })
    const [loading, setLoading] = useState(false)

    const [pageNo, setPageNo] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    const limit = 4;

    const increasePage = () => {
        if (pageNo >= totalPage) return;
        setPageNo((prev) => (prev + 1))
    }

    function setSpecificPage(num) {
        setPageNo(num)
    }

    const decreasePage = () => {
        if (pageNo <= 1) return;
        setPageNo((prev) => (prev - 1))
    }

    async function apiCall() {
        let data;
        try {
            setLoading(true)
            setMainData(null)
            data = await getManagerData(pageNo, limit, filterRequest.nameFilter, filterRequest.statusFilter)
            setMainData(data.data)
            setTotalPage(data.total)
            setLoading(false)
        } catch (err) {
            setLoading(false)
            setMainData([])
        }
    }

    const interval = useRef()

    function debounce() {
        if (interval.current) {
            clearTimeout(interval.current)
        }
        interval.current = setTimeout(() => {
            setPageNo(1)
            apiCall()
        }, 500);
    }

    useEffect(() => {
        apiCall()
    }, [pageNo, filterRequest.statusFilter])

    useEffect(() => {
        debounce()
    }, [filterRequest.nameFilter])

    async function setResponse(id, data) {
        try {
            setLoading(true)
            await setStatus(id, data)

            //for instant changement
            let temp = mainData.map((obj) => {
                if (obj._id === id) {
                    return (
                        {
                            ...obj,
                            status: data
                        }
                    )
                } else {
                    return obj
                }
            })
            setLoading(false)
            setMainData(temp)
        } catch (err) {
            setLoading(false)
            alert("Soemthing Went Wrong!-Request not updated")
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
                            <div className="font-bold bg-gray-200 p-2 rounded-b-md text-[18px]">
                                {openOption.status !== 'accepted' && <button className="cursor-pointer bg-cyan-300 pl-1 pr-1 rounded-[5px]"
                                    onClick={() => {
                                        setResponse(openOption._id, 'accepted');
                                        setOpenOption(null);
                                    }}>Accept</button>}

                                {openOption.status !== 'rejected' &&
                                    <div className={`${openOption.status === 'pending' ? 'mt-2' : ''}`}>
                                        <button className="cursor-pointer bg-red-400 pl-1 pr-1 rounded-[5px]"
                                            onClick={() => {
                                                setResponse(openOption._id, 'rejected');
                                                setOpenOption(null);
                                            }}>Decline</button>
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            }

            <div className="ml-[50%] translate-x-[-50%] mt-[10px] bg-pink-200 w-[50%] p-5 border-1 border-black flex justify-around items-center flex-wrap max-[1000px]:w-[80%] max-[700px]:w-[90%] max-[550px]:w-[100%]">
                <input type="text" placeholder="Search Name.." className="pl-1 border-2 rounded-md border-gray-700 h-[35px] w-[250px] bg-white" onChange={(e) => {
                    setFilterRequest(prev => ({
                        ...prev,
                        nameFilter: e.target.value
                    }))
                }} value={filterRequest.nameFilter} />
                <div>
                    <h2 className="font-bold text-center text-gray-700 border-0 border-b-2 border-gray-700 mb-2">Status</h2>
                    <select className="w-fit text-center font-bold appearance-none bg-white px-3 py-1 border-2 border-gray-500 rounded-md text-black cursor-pointer"
                        name="workRole" defaultValue={undefined} onChange={(e) => {
                            setFilterRequest(prev => ({
                                ...prev,
                                statusFilter: e.target.value === 'All' ? undefined : e.target.value
                            }))
                            setPageNo(1)
                        }}>
                        <option value={undefined}>All</option>
                        <option value="pending">Pending</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
            </div>
            {mainData ? <div className="ml-[50%] translate-x-[-50%] mt-[10px] bg-pink-200 w-[50%] p-5 border-1 border-black max-[1000px]:w-[80%] max-[700px]:w-[90%] max-[550px]:w-[100%] max-[500px]:p-2">
                <h2 className="font-bold text-[20px] border-b-2 border-black w-fit mb-3">Employees Requests : </h2>

                <div className="w-[100%] mb-5">
                    {(!managerLoading) ? (mainData?.length > 0 ?
                        mainData?.map((obj) => {
                            return (
                                <div key={obj._id}>
                                    <div className="mt-2 font-bold">
                                        {obj.employee.name[0].toUpperCase() + obj.employee.name.slice(1)}'s Request
                                    </div>
                                    <div className={`w-full h-fit p-1 flex justify-around items-center bg-pink-100 border-2 border-blue-600 mt-2 ${obj.status === 'rejected' && 'border-red-600'} ${obj.status === 'accepted' && 'border-green-700 border-3'}`}>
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
                                        <div className="max-[500px]:hidden">
                                            {obj.status !== 'accepted' && <button className="cursor-pointer bg-cyan-300 pl-1 pr-1 rounded-[5px]"
                                                onClick={() => {
                                                    setResponse(obj._id, 'accepted')
                                                }}>Accept</button>}

                                            {obj.status !== 'rejected' &&
                                                <div className={`${obj.status === 'pending' ? 'mt-2' : ''}`}>
                                                    <button className="cursor-pointer bg-red-400 pl-1 pr-1 rounded-[5px]"
                                                        onClick={() => {
                                                            setResponse(obj._id, 'rejected')
                                                        }}>Decline</button>
                                                </div>
                                            }
                                        </div>
                                        <div className="relative min-[500px]:hidden">
                                            <EllipsisVertical onClick={() => {
                                                setOpenOption({
                                                    status: obj.status,
                                                    _id: obj._id
                                                })
                                            }} className="bg-gray-500 h-[30px] border-1 border-black rounded-md text-white " />
                                        </div>
                                    </div>
                                </div>
                            )
                        }) :
                        <div className="font-bold">
                            No Requests Yet!
                        </div>) : <Loadings />}
                </div>
                <PageFooter increasePage={increasePage} decreasePage={decreasePage} pageNo={pageNo} totalPage={totalPage} setSpecificPage={setSpecificPage} />
            </div> : <Loadings />}
        </>
    )
}