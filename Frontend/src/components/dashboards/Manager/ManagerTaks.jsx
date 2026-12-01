import React from 'react'
import TaskPage from '../../TaskPage'
import { useGlobal } from '../../../hooks/UseContext'

export default function ManagerTaks() {
    const { user1 } = useGlobal()
    return (
        <div>
            <TaskPage role={user1.role} />
        </div>
    )
}
