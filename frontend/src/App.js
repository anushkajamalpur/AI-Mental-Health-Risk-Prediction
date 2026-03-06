import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Landing from "./Landing";
import Login from "./Login";
import Dashboard from "./Dashboard";
import PrivateRoute from "./PrivateRoute";
import Register from "./Register";


function App() {
  // ✅ Store token in state (initially from localStorage)
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Login Page (pass setToken) */}
        <Route path="/login" element={<Login setToken={setToken} />} />
        
        <Route path="/register" element={<Register />} />


        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute token={token}>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;