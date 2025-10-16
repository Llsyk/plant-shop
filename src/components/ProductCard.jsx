import { useDispatch, useSelector } from "react-redux";
import { addItem } from "@/features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector(s => Boolean(s.cart.items[product.id]));

  return (
    <div style={styles.card}>
      <img src={product.thumb} alt={product.name} style={styles.img} />
      <div style={styles.info}>
        <strong style={{ fontSize: "1.1rem" }}>{product.name}</strong>
        <span style={{ color: "#555" }}>${product.price}</span>
      </div>
      <button
        style={{ ...styles.btn, ...(inCart ? styles.btnDisabled : {}) }}
        onClick={() => dispatch(addItem(product))}
        disabled={inCart}
      >
        {inCart ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    transition: "transform 0.2s ease",
  },
  img: {
    width: "100%",
    height: 220,
    objectFit: "cover",
    borderRadius: 12,
  },
  info: {
    marginTop: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  btn: {
    marginTop: 10,
    padding: "10px 16px",
    borderRadius: 12,
    border: "none",
    background: "#0b5",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  btnDisabled: {
    background: "#ccc",
    color: "#666",
    cursor: "not-allowed",
  },
};
