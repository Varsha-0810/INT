import React, { useState, useEffect } from "react";

function RegisterForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState([]);

  // Function to fetch all users
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/users");
      const data = await res.json();
      setUsers(data.users);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // Load users when page loads
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      setMessage(data.message);
      setUsername("");
      setPassword("");

      // Refresh users list
      fetchUsers();
    } catch (error) {
      console.error("Error:", error);
      setMessage("Something went wrong!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ margin: "10px", padding: "8px" }}
        />
        <br />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ margin: "10px", padding: "8px" }}
        />
        <br />
        <button
          type="submit"
          style={{ padding: "8px 16px", backgroundColor: "green", color: "white" }}
        >
          Register
        </button>
      </form>

      {message && <p style={{ color: "blue" }}>{message}</p>}

      <h3>Registered Users</h3>
      {users.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {users.map((user, index) => (
            <li key={index}>
              {index + 1}. {user.username}
            </li>
          ))}
        </ul>
      ) : (
        <p>No users registered yet.</p>
      )}
    </div>
  );
}

export default RegisterForm;
