// src/Calculator.js
import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `http://localhost:5000/api/calc/${operation}?num1=${num1}&num2=${num2}`
      );
      const data = await response.json();

      if (response.ok) {
        setResult(data.result);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Something went wrong!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>🧮 Simple Calculator</h2>
      <form onSubmit={handleCalculate}>
        <input
          type="number"
          placeholder="Enter num1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          required
          style={{ margin: "8px", padding: "6px" }}
        />
        <input
          type="number"
          placeholder="Enter num2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          required
          style={{ margin: "8px", padding: "6px" }}
        />
        <br />
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          style={{ margin: "8px", padding: "6px" }}
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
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
          Calculate
        </button>
      </form>

      {result !== null && (
        <p style={{ color: "blue", marginTop: "10px" }}>Result: {result}</p>
      )}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
}

export default Calculator;
