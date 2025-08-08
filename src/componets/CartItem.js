import React from "react";
import { useDispatch } from "react-redux";
import { remove } from "../redux/slieces/CartSlice"
import { toast } from "react-hot-toast";

export const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.error("Item removed from cart");
  };

  const styles = {
    container: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem",
      border: "1px solid #ccc",
      borderRadius: "8px",
      marginBottom: "1rem",
    },
    image: {
      width: "80px",
      height: "80px",
      objectFit: "contain",
      marginRight: "1rem",
    },
    details: {
      flex: 1,
    },
    title: {
      fontSize: "1rem",
      fontWeight: "bold",
      marginBottom: "0.5rem",
    },
    price: {
      color: "#2563eb",
      fontWeight: "bold",
    },
    button: {
      backgroundColor: "#dc2626",
      color: "#fff",
      border: "none",
      padding: "0.5rem 1rem",
      borderRadius: "4px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <img src={item.image} alt={item.title} style={styles.image} />

      <div style={styles.details}>
        <div style={styles.title}>{item.title}</div>
        <div style={styles.price}>${item.price}</div>
      </div>

      <button style={styles.button} onClick={removeFromCart}>
        Remove
      </button>
    </div>
  );
};
