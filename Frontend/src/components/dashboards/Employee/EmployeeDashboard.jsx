import { NavLink, Outlet } from 'react-router-dom'
import Profile from './Profile'
import { useGlobal } from '../../../hooks/UseContext'
import Loadings from '../../Loadings';
import { useEffect } from 'react';

export default function EmployeeDashboard() {
    const { user1 } = useGlobal();

    return (
        <>
            {user1 ? <div>
                <Profile />
                <div className='w-full flex items-center justify-center'>
                    <div className='bg-blue-300 w-[50%] flex items-center rounded-bl-md rounded-br-md'>
                        <NavLink className={({ isActive }) => `w-[50%] ${isActive ? 'bg-blue-500 text-white' : ''} font-bold text-center p-2 cursor-pointer rounded-bl-md rounded-br-md`} to={''} end>
                            Requests
                        </NavLink>

                        <NavLink className={({ isActive }) => `w-[50%] ${isActive ? 'bg-blue-500 text-white' : ''} font-bold text-center p-2 cursor-pointer rounded-bl-md rounded-br-md`} to="tasks">
                            Tasks
                        </NavLink>
                    </div>
                </div>
                <Outlet />
            </div> : <Loadings />}
        </>
    )
}
