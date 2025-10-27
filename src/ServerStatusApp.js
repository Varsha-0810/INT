import React, { useState } from "react";

function ServerStatusApp() {
  const [response, setResponse] = useState("");

  const fetchInfo = async () => {
    try {
      const res = await fetch("http://localhost:5000/info");
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch {
      setResponse("Error connecting to server");
    }
  };

  const fetchStatus = async () => {
    try {
      const res = await fetch("http://localhost:5000/status");
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch {
      setResponse("Error connecting to server");
    }
  };

  const fetchInvalid = async () => {
    try {
      const res = await fetch("http://localhost:5000/unknown-route");
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch {
      setResponse("Error connecting to server");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Express Server Test</h2>

      <button onClick={fetchInfo}>Get Info</button>
      <button onClick={fetchStatus} style={{ marginLeft: "10px" }}>
        Get Status
      </button>
      <button onClick={fetchInvalid} style={{ marginLeft: "10px" }}>
        Test 404 Route
      </button>

      <pre style={{ background: "#f2f2f2", padding: "10px", marginTop: "20px" }}>
        {response || "Click a button to get server response"}
      </pre>
    </div>
  );
}

export default ServerStatusApp;
