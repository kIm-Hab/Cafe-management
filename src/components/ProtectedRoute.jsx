import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../services/auth";

function ProtectedRoute({ children }) {

    console.log("AUTH CHECK:", localStorage.getItem("user"));

    if (!isAuthenticated()) {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;