import { NavLink, Outlet } from "react-router-dom"

export default function AdminDashboard() {
    return (
        <>
            <div className='w-full flex items-center justify-center'>
                <div className='bg-blue-300 w-[50%] flex items-center rounded-bl-md rounded-br-md max-[500px]:w-[80%]'>
                    <NavLink className={({ isActive }) => `w-[50%] ${isActive ? 'bg-blue-500 text-white' : ''} font-bold text-center p-2 cursor-pointer rounded-bl-md rounded-br-md`} to={''} end>
                        Dashboard
                    </NavLink>

                    <NavLink className={({ isActive }) => `w-[50%] ${isActive ? 'bg-blue-500 text-white' : ''} font-bold text-center p-2 cursor-pointer rounded-bl-md rounded-br-md`} to="tasks">
                        Tasks
                    </NavLink>
                </div>
            </div>
            <Outlet />
        </>
    )
}
