import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/slieces/CartSlice"
import { toast } from "react-hot-toast";

export const Product = ({ product }) => {
  const { cart } = useSelector((state) => state.cart); // fixed: state.cart
  const dispatch = useDispatch();

  const inCart = cart.some((p) => p.id === product.id);

  const addtocart = () => {
    dispatch(add(product));
    toast.success("Item added successfully");
  };

  const removefromcart = () => {
    dispatch(remove(product.id)); // pass id only
    toast.success("Item removed successfully");
  };

  if (!product || !product.image) {
    return (
      <div style={{ padding: "1rem", border: "1px solid red" }}>
        Invalid product data
      </div>
    );
  }

  const styles = {
    card: {
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "1rem",
      backgroundColor: "#fff",
      textAlign: "center",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    image: {
      width: "120px",
      height: "120px",
      objectFit: "contain",
      marginBottom: "1rem",
    },
    title: {
      fontSize: "1rem",
      fontWeight: "bold",
      margin: "0.5rem 0",
      color: "#333",
    },
    description: {
      fontSize: "0.9rem",
      color: "#555",
      marginBottom: "0.5rem",
      height: "3.6em",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    price: {
      fontSize: "1.1rem",
      fontWeight: "bold",
      color: "#2563eb",
      marginBottom: "0.8rem",
    },
    button: {
      padding: "0.5rem 1rem",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontWeight: "bold",
      color: "#fff",
      backgroundColor: inCart ? "#dc2626" : "#16a34a",
    },
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "none";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <img src={product.image} alt={product.title} style={styles.image} />
      <h3 style={styles.title}>{product.title}</h3>
      <p style={styles.description}>{product.description}</p>
      <p style={styles.price}>${product.price}</p>

      {inCart ? (
        <button style={styles.button} onClick={removefromcart}>
          Remove from cart
        </button>
      ) : (
        <button style={styles.button} onClick={addtocart}>
          Add to cart
        </button>
      )}
    </div>
  );
};
