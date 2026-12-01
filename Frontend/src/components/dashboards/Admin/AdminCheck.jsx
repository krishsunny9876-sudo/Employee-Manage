import { Navigate, Outlet } from "react-router-dom";
import { useGlobal } from "../../../hooks/UseContext";
import Loadings from "../../Loadings";

function AdminCheck() {
    const { adminCheck } = useGlobal();

    if (adminCheck === null) {
        return <Loadings />
    }

    if (adminCheck === false) {
        return <Navigate to="/unauth" replace />;
    }

    return <Outlet />;
}

export default AdminCheck;