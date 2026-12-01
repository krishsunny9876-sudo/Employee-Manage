import { useState } from "react"
import { useGlobal } from "../../../hooks/UseContext"
import Buttons from "../../Buttons"
import { useNavigate } from "react-router-dom"

export default function AdminRegis() {
    const { addAdmin } = useGlobal()
    const [tempData, setTempData] = useState({
        name: '',
        password: '',
        email: '',
        role: 'admin'
    })
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            await addAdmin({
                ...tempData,
                name: tempData.name.toLowerCase()
            })

            console.log(tempData)
            alert("User registered successfully!")
        } catch (err) {
            alert("something went wrong")
            return
        }

        const newEmployee = [{
            name: tempData.name.toLowerCase()
        }]

        setTempData({
            name: '',
            password: '',
            email: ''
        })

        navigate('/')
    }

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-5">
            <div className=" bg-cyan-200 p-4 w-fit border-20 border-green-200 rounded-md">
                <h2 className="text-zinc-700 font-bold text-[20px] text-center mb-3">Create Admin's Account</h2>
                <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-4">
                    <input type="text" placeholder='Username...'
                        onChange={(e) => {
                            setTempData(prev => ({
                                ...prev,
                                name: e.target.value
                            }))
                        }}
                        value={tempData.name}
                        required
                        className='border-2 border-gray-500 bg-white rounded-[10px] p-0.5 pl-2' />
                    <input type="email" placeholder='Email...'
                        onChange={(e) => {
                            setTempData(prev => ({
                                ...prev,
                                email: e.target.value
                            }))
                        }}
                        value={tempData.email}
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
                    <select className="w-fit text-center font-bold appearance-none bg-white px-3 py-1 border-2 border-gray-500 rounded-md text-black cursor-pointer"
                        name="role" defaultValue="admin" value={tempData.role} onChange={(e) => {
                            setTempData(prev => ({
                                ...prev,
                                role: e.target.value
                            }))
                        }}>
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                    </select>

                    <Buttons texts={'Register'} />
                </form>
                <div className="text-center mt-3">
                    <Buttons texts={"Home"} methods={() => {
                        navigate('/')
                    }} color={'purple'} />
                </div>
                <h2 className="mt-3 text-[17px] underline text-blue-800">Have a account? <span className="text-purple-700 cursor-pointer" onClick={() => { navigate('/login') }}>Login Account</span></h2>
            </div>
        </div>
    )
}
