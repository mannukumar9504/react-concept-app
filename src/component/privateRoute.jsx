import {  Navigate } from "react-router-dom";

const privateRoute = ({ children }) => {
    const isAuthenticated = !! localStorage.getItem('authToken'); // Replace with actual authentication logic
    return isAuthenticated ? children : <Navigate to="/" />;
};

export default privateRoute;