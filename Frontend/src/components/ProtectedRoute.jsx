import { Navigate, Outlet } from "react-router-dom";
import { useGlobal } from "../hooks/UseContext";
import Navbar from "./Navbar";

export default function ProtectedRoute() {
  const { user1 } = useGlobal()

  if (user1) {
    return (
      <>
        <Navbar />
        <Outlet />
      </>
    )
  }
  else {
    return <Navigate to='/login' replace />
  }
}
