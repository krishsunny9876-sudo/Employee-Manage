import { useGlobal } from '../../../hooks/UseContext'
import TaskPage from '../../TaskPage'

export default function AdminTasks() {
    const { user1 } = useGlobal()

    return (
        <div>
            <TaskPage role={user1.role} />
        </div>
    )
}
