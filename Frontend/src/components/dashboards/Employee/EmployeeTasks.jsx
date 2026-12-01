import TaskPage from '../../TaskPage'
import { useGlobal } from '../../../hooks/UseContext'

export default function EmployeeTasks() {
    const { user1 } = useGlobal()
    return (
        <div>
            <TaskPage role={user1.role} />
        </div>
    )
}