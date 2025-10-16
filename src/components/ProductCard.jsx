import { useDispatch, useSelector } from "react-redux";
import { addItem } from "@/features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector(s => Boolean(s.cart.items[product.id]));

  return (
    <div style={styles.card}>
      <img src={product.thumb} alt={product.name} style={styles.img} />
      <div style={styles.row}>
        <strong>{product.name}</strong>
        <span>${product.price}</span>
      </div>
      <button
        style={{ ...styles.btn, ...(inCart ? styles.btnDisabled : {}) }}
        onClick={() => dispatch(addItem(product))}
        disabled={inCart}   // becomes disabled after selecting it
        title={inCart ? "Already added" : "Add to Cart"}
      >
        {inCart ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

const styles = {
  card: { background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 12, display: "flex", flexDirection: "column", gap: 8 },
  img: { width: "100%", height: 140, objectFit: "cover", borderRadius: 10 },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  btn: { padding: "8px 12px", borderRadius: 10, border: "none", background: "#0b5", color: "#fff", cursor: "pointer" },
  btnDisabled: { background: "#9cccaa", cursor: "not-allowed" },
};
