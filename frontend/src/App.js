import React, { useState } from "react";
import axios from "axios";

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

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [journalHistory, setJournalHistory] = useState([]);

  const analyzeText = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/analyze",
        null,
        { params: { text: text } }
      );
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/history");
      setJournalHistory(response.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching history");
    }
  };

  // Chart Data
  const stressData = journalHistory.map(item => item.analysis.stress);
  const sadnessData = journalHistory.map(item => item.analysis.sadness);
  const anxietyData = journalHistory.map(item => item.analysis.anxiety);

  const labels = journalHistory.map((item, index) => `Entry ${index + 1}`);

  const chartData = {
    labels: labels,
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

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Emotional Trend Over Time",
      },
    },
  };

  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
  setDarkMode(!darkMode);
};

  return (
    <div style={{
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  padding: "40px",
  backgroundColor: darkMode ? "#121212" : "#f4f6f9",
  minHeight: "100vh",
  color: darkMode ? "white" : "black"
}}>
      <div style={{
  width: "900px",
  background: darkMode ? "#1e1e1e" : "white",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
}}>

        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          🧠 AI Mental Health Dashboard
        </h1>

        <button
  onClick={toggleTheme}
  style={{
    marginBottom: "20px",
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: darkMode ? "#333" : "#ddd"
  }}
>
  {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
</button>

        <textarea
          rows="4"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "14px"
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your thoughts here..."
        />

        <div style={{ marginTop: "15px" }}>
          <button
            onClick={analyzeText}
            style={{
              padding: "10px 18px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Analyze
          </button>

          <button
            onClick={fetchHistory}
            style={{
              padding: "10px 18px",
              backgroundColor: "#2196F3",
              color: "white",
              border: "none",
              borderRadius: "8px",
              marginLeft: "10px",
              cursor: "pointer"
            }}
          >
            Load History
          </button>
        </div>

        {result && (
          <div style={{
            marginTop: "25px",
            padding: "20px",
            borderRadius: "12px",
            backgroundColor: "#f9fafc",
            border: "1px solid #eee"
          }}>
            <h3>
              Risk Level:
              <span style={{
                marginLeft: "10px",
                padding: "5px 10px",
                borderRadius: "20px",
                color: "white",
                backgroundColor:
                  result.analysis.risk_level === "HIGH"
                    ? "#e53935"
                    : result.analysis.risk_level === "MEDIUM"
                    ? "#fb8c00"
                    : "#43a047"
              }}>
                {result.analysis.risk_level}
              </span>
            </h3>

            <p>🔥 Burnout Probability: {result.analysis.burnout_probability}%</p>
            <p>Stress: {result.analysis.stress.toFixed(2)}</p>
            <p>Sadness: {result.analysis.sadness.toFixed(2)}</p>
            <p>Anxiety: {result.analysis.anxiety.toFixed(2)}</p>

            <div style={{
              marginTop: "10px",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor:
                result.analysis.risk_level === "HIGH"
                  ? "#ffebee"
                  : "#e8f5e9"
            }}>
              🚨 {result.alert}
            </div>
          </div>
        )}

        {journalHistory.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h3>📊 Emotional Trend</h3>
            <Line data={chartData} options={chartOptions} />
          </div>
        )}

      </div>
    </div>
  );
}

export default App;