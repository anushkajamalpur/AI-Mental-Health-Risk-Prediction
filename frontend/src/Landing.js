import React from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1abc9c, #2ecc71)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 40px",
          backgroundColor: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#16a085" }}>Mental Health Risk AI</h2>

        <div>
          <button
            onClick={() => navigate("/login")}
            style={{
              marginRight: "15px",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            Login
          </button>

          <button
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#16a085",
              color: "white",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "40px",
          color: "white",
        }}
      >
        <div>
          <h1 style={{ fontSize: "42px", marginBottom: "20px" }}>
            AI-Powered Mental Health Monitoring
          </h1>

          <p style={{ fontSize: "18px", marginBottom: "30px" }}>
            Track emotions, detect burnout, and monitor stress patterns using AI.
          </p>

          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "12px 24px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "white",
              color: "#16a085",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;