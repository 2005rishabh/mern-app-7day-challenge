import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:3000";

function Home() {
  const [status, setStatus] = useState({
    message: "Attempting connection...",
    state: "Pending",
  });

  useEffect(() => {
    const testConnection = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/test`);
        console.log("Backend Test Success:", res.data);
        setStatus({
          message: `Success! Message: "${res.data.message}"`,
          state: "Connected 🟢",
        });
      } catch (error) {
        console.error("Backend Test Failed:", error.message);
        setStatus({
          message: "Failed to connect. Check server/CORS.",
          state: "Disconnected 🔴",
        });
      }
    };
    testConnection();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mini Product Listing App</h1>
      <div
        style={{ margin: "20px 0", padding: "10px", border: "1px solid #ccc" }}
      >
        <h2>Connection: {status.state}</h2>
        <p>{status.message}</p>
      </div>
      <nav>
        <Link to="/" style={{ marginRight: "15px" }}>
          Home
        </Link>
        <Link to="/login" style={{ marginRight: "15px" }}>
          Login
        </Link>
        <Link to="/register">Register</Link>
      </nav>
    </div>
  );
}

export default Home;
