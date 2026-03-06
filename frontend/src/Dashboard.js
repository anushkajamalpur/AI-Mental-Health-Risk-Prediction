import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [journalHistory, setJournalHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🌙 Toggle Theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // 🧠 Analyze Text
  const analyzeText = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://127.0.0.1:8000/analyze",
        null,
        {
          params: { text: text },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  // 📜 Fetch History
  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://127.0.0.1:8000/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setJournalHistory(response.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching history");
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setResult(null);
    setJournalHistory([]);
    navigate("/login");
  };

  // 📊 Chart Data
  const stressData = journalHistory.map(item => item.analysis.stress);
  const sadnessData = journalHistory.map(item => item.analysis.sadness);
  const anxietyData = journalHistory.map(item => item.analysis.anxiety);

  const labels = journalHistory.map((item, index) => `Entry ${index + 1}`);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Stress",
        data: stressData,
        borderColor: "red",
        backgroundColor: "rgba(255,0,0,0.2)",
        tension: 0.3,
      },
      {
        label: "Sadness",
        data: sadnessData,
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
        tension: 0.3,
      },
      {
        label: "Anxiety",
        data: anxietyData,
        borderColor: "green",
        backgroundColor: "rgba(0,255,0,0.2)",
        tension: 0.3,
      },
    ],
  };

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        transition: "0.3s",
      }}
    >
      {/* Header Section */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>🧠 AI Mental Health Dashboard</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#ff4d4d",
            color: "white",
          }}
        >
          Logout
        </button>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        style={{
          padding: "6px 14px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* Journal Input */}
      <textarea
        rows="4"
        cols="50"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your thoughts..."
        style={{
          padding: "10px",
          borderRadius: "8px",
          width: "100%",
          maxWidth: "500px",
        }}
      />

      <br /><br />

      {/* Action Buttons */}
      <button
        onClick={analyzeText}
        style={{
          padding: "8px 16px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        Analyze
      </button>

      <button
        onClick={fetchHistory}
        style={{
          padding: "8px 16px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Load History
      </button>

      {/* Loading */}
      {loading && <p style={{ marginTop: "15px" }}>Analyzing emotions... ⏳</p>}

      {/* Result Section */}
      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Risk Level: {result.analysis.risk_level}</h3>
          <p>Burnout Probability: {result.analysis.burnout_probability}%</p>
          <p>Stress: {result.analysis.stress}</p>
          <p>Sadness: {result.analysis.sadness}</p>
          <p>Anxiety: {result.analysis.anxiety}</p>
          <p>Alert: {result.alert}</p>
        </div>
      )}

      {/* Chart Section */}
      {journalHistory.length > 0 && (
        <div style={{ marginTop: "30px", width: "600px" }}>
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}

export default Dashboard;