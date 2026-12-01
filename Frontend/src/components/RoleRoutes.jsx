import { Navigate, Outlet } from "react-router-dom";
import { useGlobal } from "../hooks/UseContext";

export default function RoleRoutes({ role }) {
    const { user1 } = useGlobal()

    if (user1.role) {
        if (role === user1.role) {
            return (
                <Outlet />
            )
        }
        else {
            return <Navigate to="/unauth" replace />
        }
    }
    else {
        return <Navigate to="/login" replace />
    }
}
