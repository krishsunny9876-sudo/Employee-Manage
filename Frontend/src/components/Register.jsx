import { useState } from "react"
import { useGlobal } from "../hooks/UseContext"
import Buttons from "./Buttons"
import { useNavigate } from "react-router-dom"
import { addTransitionType } from "react"
import Loadings2 from "./Loadings2"

export default function Register() {
  const { addData, setUser1, userGet } = useGlobal()
  const [tempData, setTempData] = useState({
    name: '',
    password: '',
    email: '',
    workRole: 'programmer'
  })
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      setLoading(true)
      await addData({
        ...tempData,
        name: tempData.name.toLowerCase()
      })

      let userData = await userGet(tempData)
      if (userData) {
        setUser1({
          ...userData
        })
      }
      else {
        setLoading(false)
        alert('Sorry Something Went Wrong!')
        return
      }
      setLoading(false)
      alert("User registered successfully!")
    } catch (err) {
      setLoading(false)
      alert("something went wrong")
      return
    }

    setTempData({
      name: '',
      password: '',
      email: '',
      workRole: ''
    })

    navigate('/')
  }

  return (
    <>
      <div className={`fixed -top-10 left-2 transition-all duration-500 ${loading && 'top-1'}`}>
        <Loadings2 />
      </div>
      <div className="w-full h-full flex flex-col justify-center items-center gap-5">
        <div className=" bg-cyan-200 p-4 w-fit border-20 border-green-200 rounded-md">
          <h2 className="text-zinc-700 font-bold text-[20px] text-center mb-3">Create Account</h2>
          <form onSubmit={(!loading) && handleSubmit} className="flex flex-col justify-center items-center gap-4">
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
              name="workRole" defaultValue="programmer" value={tempData.workRole} onChange={(e) => {
                setTempData(prev => ({
                  ...prev,
                  workRole: e.target.value
                }))
              }}>
              <option value="programmer">Programmer</option>
              <option value="designer">Designer</option>
              <option value="animator">Animator</option>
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
    </>
  )
}
