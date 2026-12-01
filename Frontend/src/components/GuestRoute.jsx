import { Navigate, Outlet } from "react-router-dom";
import { useGlobal } from "../hooks/UseContext";

function GuestRoute() {
    const { user1 } = useGlobal();

    if (user1) {
        return <Navigate to={`${user1.role}`} replace />;
    }

    return <Outlet />;
}

export default GuestRoute;