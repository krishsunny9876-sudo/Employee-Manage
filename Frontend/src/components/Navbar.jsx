import { Navigate, useNavigate } from "react-router-dom"
import { useGlobal } from "../hooks/UseContext"
import Buttons from "./Buttons"
import { api } from "../api"
import { EllipsisVertical, X } from "lucide-react";
import { useState } from "react";
import Loadings2 from "./Loadings2";

export default function Navbar() {
    const { user1, setUser1 } = useGlobal()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [openOption, setOpenOption] = useState(false)

    async function logOut() {
        try {
            setLoading(true)
            const response = await api.get(
                "/logout"
            );
            setUser1(null)
            setLoading(false)
            navigate('/login')
        } catch (error) {
            setLoading(false)
        }
    }

    if (user1?.role) {
        return (
            <div className="w-full h-[50px] bg-purple-300 border-b-2 border-blue-900
        flex justify-around items-center">
                <div className={`fixed -top-10 left-2 transition-all duration-500 ${loading && 'top-1'}`}>
                    <Loadings2 />
                </div>
                <h1 className='text-blue-800 font-bold w-fit text-2xl max-[600px]:text-[18px]'
                >Company-Campus</h1>
                <div className="text-center w-[180px]">
                    <div className="text-cyan-900">
                        {user1.role[0].toUpperCase() + user1?.role.slice(1)}
                    </div>
                    <div className="text-cyan-900">
                        Profile
                    </div>
                </div>
                <div className="flex justify-between items-center gap-4 max-[600px]:hidden">
                    {user1.role === 'employee' && <h2 className="text-[16px] text-gray-700 font-bold bg-green-600 text-white px-2 pb-0.5 rounded-md">Score: {user1?.score?.value}</h2>}
                    <Buttons texts={"LogOut"} methods={logOut} />
                </div>
                <div className="relative min-[600px]:hidden">
                    <EllipsisVertical onClick={() => { setOpenOption(true) }} className="bg-gray-700 h-[35px] border-1 border-black rounded-md text-white " />
                    {openOption &&
                        <div className="bg-black/80 p-5 flex flex-col gap-5 absolute top-0 right-1 rounded-md z-20">
                            <X className="translate-x-[-60%] translate-y-[-50%] text-white" onClick={() => { setOpenOption(false) }} />
                            {user1.role === 'employee' && <h2 className="text-[16px] text-gray-700 font-bold bg-green-600 text-white px-2 pb-0.5 rounded-md">Score: {user1?.score?.value}</h2>}
                            <Buttons texts={"LogOut"} methods={logOut} />
                        </div>
                    }
                </div>
            </div>
        )
    }
}