import { useGlobal } from "../hooks/UseContext"
import { useEffect, useState } from "react"
import Buttons from "./Buttons"
import { useNavigate } from "react-router-dom"
import Loadings2 from "./Loadings2"

export default function Logins() {

    const { userGet, setUser1 } = useGlobal()
    const [tempData, setTempData] = useState({
        name: '',
        password: '',
        email: '',
        role: ''
    })

    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        if (!(tempData.name.trim().length) > 2) {
            alert("Username shoule have atleast 3 charcters")
            return;
        }
        else if (!(tempData.password.trim().length >= 6)) {
            alert("Password should be have atleast 6 chracters")
            return;
        }
        else {
            setLoading(true)
            let userData = await userGet(tempData)
            setLoading(false)
            if (userData) {
                alert('Yes User is There')
                setUser1({
                    ...userData
                })
            }
            else {
                alert('Sorry uer is not there')
                return
            }
        }

        setTempData({
            name: '',
            password: '',
            email: '',
            role: ''
        })
    }

    return (
        <>
            <div className={`fixed -top-10 left-2 transition-all duration-500 ${loading && 'top-1'}`}>
                <Loadings2 />
            </div>
            <div className="w-full h-full flex flex-col justify-center items-center gap-5">
                <div className=" bg-cyan-200 p-5 w-fit border-20 border-green-200 rounded-md">
                    <h2 className="text-zinc-700 font-bold text-[20px] text-center mb-3">Login Account</h2>
                    <form onSubmit={(!loading) && handleSubmit} className="flex flex-col justify-center items-center gap-4">
                        <input type="text" placeholder='Username...'
                            onChange={(e) => {
                                setTempData(prev => ({
                                    ...prev,
                                    name: e.target.value.toLowerCase()
                                }))
                            }}
                            value={tempData.name}
                            required
                            className='border-2 border-gray-500 bg-white rounded-[10px] p-0.5 pl-2' />

                        <input type="password" placeholder='Password...'
                            onChange={(e) => {
                                setTempData(prev => ({
                                    ...prev,
                                    password: e.target.value
                                }))
                            }}
                            value={tempData.password}
                            required
                            className='border-2 border-gray-500 bg-white rounded-[10px] p-0.5 pl-2' />
                        <Buttons texts={'Login'} />
                    </form>
                    <div className="text-center mt-3">
                        <Buttons texts={"Home"} methods={() => {
                            navigate('/')
                        }} color={'purple'} />
                    </div>
                    <h2 className="mt-3 text-[17px] underline text-blue-800">New User? <span className="text-purple-700 cursor-pointer"
                        onClick={() => { navigate('/register') }}>Create Account</span></h2>
                </div>
            </div>
        </>
    )
}
