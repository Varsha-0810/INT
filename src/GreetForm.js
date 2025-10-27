// src/GreetForm.js
import React, { useState } from "react";

function GreetForm() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [greeting, setGreeting] = useState("");
  const [error, setError] = useState("");

  const handleGreet = async (e) => {
    e.preventDefault();
    setError("");
    setGreeting("");

    if (!name.trim()) {
      setError("Please enter a name!");
      return;
    }

    try {
      // Build URL dynamically
      const url = title
        ? `http://localhost:5000/greet/${name}?title=${title}`
        : `http://localhost:5000/greet/${name}`;

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setGreeting(data.greeting);
      } else {
        setError("Something went wrong!");
      }
    } catch (err) {
      setError("Unable to connect to server!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>👋 Personalized Greeting</h2>
      <form onSubmit={handleGreet}>
        <input
          type="text"
          placeholder="Enter name (e.g., John)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ margin: "8px", padding: "6px" }}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Enter title (optional, e.g., Dr)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ margin: "8px", padding: "6px" }}
        />
        <br />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Greet
        </button>
      </form>

      {greeting && <p style={{ color: "blue", marginTop: "10px" }}>{greeting}</p>}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
}

export default GreetForm;
