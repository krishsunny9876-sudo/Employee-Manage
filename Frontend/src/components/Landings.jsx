import { Navigate, useNavigate } from "react-router-dom"
import Buttons from "./Buttons"
import { useGlobal } from "../hooks/UseContext"

export default function Landings() {
  const navigate = useNavigate()

  const { user1 } = useGlobal()

  function register() {
    navigate('/register')
  }

  function login() {
    navigate('/login')
  }

  if (user1?.role) {
    return (
      <Navigate to={`${user1.role}`} replace />
    )
  }
  else {
    return (
      <div className="w-full h-full relative">
        <div className="p-2 flex flex-col justify-center items-center gap-3">
          <h1 className="text-[28px] font-bold text-zinc-700">Welcome to Company-Campus</h1>
          <Buttons texts={'Register new user'} methods={register} />
          <Buttons texts={'Login'} methods={login} />
        </div>
      </div>
    )
  }
}
