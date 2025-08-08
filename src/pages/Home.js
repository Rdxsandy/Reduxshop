import React, { useEffect, useState } from "react";
import { Product } from "../componets/Product";

export const Home = () => {
  const API_URL = "https://fakestoreapi.com/products";
  const [post, setPost] = useState([]);

  async function fetchProductData() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPost(data);
    } catch (error) {
      console.log("Failed to fetch products");
      setPost([]);
    }
  }

  useEffect(() => {
    fetchProductData();
  }, []);

  const styles = {
    container: {
      padding: "2rem",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      fontSize: "2rem",
      marginBottom: "1.5rem",
    },
    loading: {
      fontSize: "1.2rem",
      color: "#333",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: "1.5rem",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Products</h1>

      {post.length === 0 ? (
        <p style={styles.loading}>Loading products...</p>
      ) : (
        <div style={styles.grid}>
          {post.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
