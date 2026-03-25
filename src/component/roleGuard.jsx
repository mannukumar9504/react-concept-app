import React from "react";
import { Navigate } from "react-router-dom";

const RoleGuard = ({ children, role }) => {
    const userRole = localStorage.getItem('userRole'); // Replace with actual role retrieval logic  
    if (role.includes(userRole)) {
        return children;
    } else {
        return <Navigate to="/unauthorized" />; // Redirect to home or an unauthorized page
    }
};

export default RoleGuard;