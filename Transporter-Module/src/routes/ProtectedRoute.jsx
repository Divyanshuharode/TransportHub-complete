import { Navigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import transporterStore from "../store/transporter.store";

function ProtectedRoute({ children }) {
    const { isAuthenticated, transporter } = transporterStore();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    if (
        transporter[0]?.profile_status !== "APPROVED"
        // location.pathname !== "/transporter/profile"
    ) {
        Swal.fire({
            icon: "warning",
            title: "Complete Your Profile",
            text: "Please complete your profile and KYC verification to access this page.",
            background: "#0a0f1c",
            color: "#fff",
            confirmButtonColor: "#14b8a6",
            customClass: {
                popup: "border border-white/10 rounded-2xl shadow-2xl",
            },
        });

        return <Navigate to="/transporter/profile" replace />;
    }

    return children;
}


export default ProtectedRoute;