// src/ProductApp.js
import React, { useState } from "react";

function ProductApp() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [product, setProduct] = useState(null);
  const [searchId, setSearchId] = useState("");

  // Add a new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage("");
    setProduct(null);

    try {
      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: parseInt(id),
          name,
          category,
          price: parseFloat(price),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(`✅ Product added: ${data.name}`);
        setId("");
        setName("");
        setCategory("");
        setPrice("");
      } else {
        setMessage(`❌ ${data.error}`);
      }
    } catch {
      setMessage("❌ Unable to connect to server.");
    }
  };

  // Fetch product by ID
  const handleFetchProduct = async (e) => {
    e.preventDefault();
    setMessage("");
    setProduct(null);

    try {
      const res = await fetch(`http://localhost:5000/products/${searchId}`);
      const data = await res.json();

      if (res.ok) {
        setProduct(data);
      } else {
        setMessage(`❌ ${data.error}`);
      }
    } catch {
      setMessage("❌ Unable to connect to server.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🛒 Product Catalogue</h2>

      {/* Add Product Section */}
      <form onSubmit={handleAddProduct} style={{ marginBottom: "30px" }}>
        <h3>Add Product</h3>
        <input
          type="number"
          placeholder="ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          style={{ margin: "6px", padding: "5px" }}
          required
        />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ margin: "6px", padding: "5px" }}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ margin: "6px", padding: "5px" }}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ margin: "6px", padding: "5px" }}
          required
        />
        <br />
        <button
          type="submit"
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "6px 14px",
            border: "none",
            borderRadius: "4px",
            marginTop: "8px",
          }}
        >
          Add Product
        </button>
      </form>

      {/* Fetch Product Section */}
      <form onSubmit={handleFetchProduct}>
        <h3>Find Product by ID</h3>
        <input
          type="number"
          placeholder="Enter Product ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{ margin: "6px", padding: "5px" }}
          required
        />
        <button
          type="submit"
          style={{
            backgroundColor: "blue",
            color: "white",
            padding: "6px 14px",
            border: "none",
            borderRadius: "4px",
            marginLeft: "5px",
          }}
        >
          Search
        </button>
      </form>

      {/* Display Results */}
      {message && <p style={{ color: "red", marginTop: "15px" }}>{message}</p>}
      {product && (
        <div
          style={{
            marginTop: "20px",
            border: "1px solid gray",
            display: "inline-block",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <h4>📦 Product Details</h4>
          <p>ID: {product.id}</p>
          <p>Name: {product.name}</p>
          <p>Category: {product.category}</p>
          <p>Price: ${product.price}</p>
        </div>
      )}
    </div>
  );
}

export default ProductApp;
