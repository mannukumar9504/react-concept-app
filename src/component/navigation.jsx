import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Parent from "../component/parent";
import ExampleComponent from "../component/lifecycledemo";
import HooksInFunctional from "./hooksInFunctional";
function Navigation() {
  return (
    <Router>    
        <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>

            <Link to="/" style={{ margin: '0 10px' }}>Home</Link>

            <Link to="/parent" style={{ margin: '0 10px' }}>Parent Component</Link>
            <Link to="/lifecycle" style={{ margin: '0 10px' }}>Lifecycle Demo</Link>
            <Link to="/hooks" style={{ margin: '0 10px' }}>Hooks in Functional Component</Link>
        </nav>
        <Routes>
            <Route path="/" element={<h2>Welcome to the Home Page</h2>} />
            <Route path="/parent" element={<privateRoute><Parent /> </privateRoute>} />
            <Route path="/lifecycle" element={<ExampleComponent />} />  
            <Route path="/hooks" element={<HooksInFunctional />} />
        </Routes>
    </Router>
  );
}
export default Navigation;