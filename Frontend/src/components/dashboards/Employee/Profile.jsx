import React from 'react'
import { useGlobal } from '../../../hooks/UseContext'
import Buttons from '../../Buttons'
import { useState } from 'react'
import { useEffect } from 'react'
import Loadings2 from '../../Loadings2'

export default function Profile() {
    const { user1, setUser1, editUserWorkRole } = useGlobal()
    const [openForm, setOpenForm] = useState()
    const [workRole, setWorkRole] = useState()
    const [loading, setLoading] = useState(false)

    async function editWorkRole() {
        try {
            setLoading(true)
            let updatedUser = await editUserWorkRole(workRole)
            setLoading(false)
            setUser1(updatedUser)
            setOpenForm(false)
        } catch (err) {
            setLoading(false)
            alert("Something went wrong!")
        }
    }

    return (
        <>
            <div className={`fixed -top-10 left-2 z-50 transition-all duration-500 ${loading && 'top-1'}`}>
                <Loadings2 />
            </div>
            <div className='p-5 border-0 border-b-2 border-blue-500'>
                {openForm && <div className="fixed top-0 left-0 bg-black/50 w-[100%] h-[100%] z-50">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="p-4 bg-blue-300 rounded-[10px] relative">
                            <div className='text-center w-[250px]'>
                                <h2 className="mb-1 border-0 border-b-[1px] border-black">Update WorkRole</h2>
                                <select className="w-fit text-center font-bold appearance-none bg-white px-3 py-1 my-2 border-2 border-gray-500 rounded-md text-black cursor-pointer"
                                    name="workRole" value={workRole} onChange={(e) => {
                                        setWorkRole(e.target.value)
                                    }}>
                                    <option value="programmer">Programmer</option>
                                    <option value="designer">Designer</option>
                                    <option value="animator">Animator</option>
                                </select>

                                <div className="w-full flex justify-around mt-3">
                                    <Buttons texts={"Update"} methods={() => {
                                        if (loading) return;
                                        editWorkRole()
                                    }} />
                                    <Buttons color={'red'} texts={'Cancel'} methods={() => {
                                        if (loading) return;
                                        setWorkRole(null)
                                        setOpenForm(false)
                                    }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>}

                <h2 className='text-[20px]'>Name: <span className='font-bold text-purple-900'>{user1.name[0].toUpperCase() + user1.name.slice(1)}</span></h2>
                <h3 className='mb-3'>Working as: <span className='font-bold text-purple-900'>{user1.workRole[0].toUpperCase() + user1.workRole.slice(1)}</span></h3>
                <Buttons texts={"Edit Work-Role"} color={'yellow'} methods={() => {
                    setWorkRole(user1.workRole);
                    setOpenForm(true)
                }} />
            </div>
        </>
    )
}
