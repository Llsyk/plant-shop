import Header from "@/components/Header";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems, selectCartCount, selectCartTotal,
  increment, decrement, removeItem, clear
} from "@/features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const items = useSelector(selectCartItems);
  const totalCount = useSelector(selectCartCount);
  const totalCost = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <main style={styles.main}>
        <h1>Your Cart</h1>
        <div style={styles.summary}>
          <div><strong>Total items:</strong> {totalCount}</div>
          <div><strong>Total cost:</strong> ${totalCost.toFixed(2)}</div>
        </div>

        {items.length === 0 && <p>Your cart is empty.</p>}

        <ul style={styles.list}>
          {items.map(it => (
            <li key={it.id} style={styles.item}>
              <img src={it.thumb} alt={it.name} style={styles.thumb} />
              <div style={{ flex: 1 }}>
                <div style={styles.name}>{it.name}</div>
                <div>Unit price: ${it.price}</div>
              </div>

              <div style={styles.controls}>
                <button onClick={() => dispatch(decrement(it.id))} style={styles.smallBtn}>-</button>
                <span style={{ minWidth: 24, textAlign: "center" }}>{it.qty}</span>
                <button onClick={() => dispatch(increment(it.id))} style={styles.smallBtn}>+</button>
              </div>

              <button onClick={() => dispatch(removeItem(it.id))} style={styles.deleteBtn}>Delete</button>
            </li>
          ))}
        </ul>

        <div style={styles.footerRow}>
          <Link to="/products" style={styles.linkBtn}>Continue Shopping</Link>
          <button onClick={() => alert("Checkout: Coming Soon 🧾")} style={styles.primaryBtn}>Checkout</button>
          <button onClick={() => dispatch(clear())} style={styles.mutedBtn}>Clear Cart</button>
        </div>
      </main>
    </>
  );
}

const styles = {
 main: {
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#222",
    padding: "40px 5vw",
    boxSizing: "border-box",
  },
  summary: { display: "flex", gap: 24, margin: "12px 0 16px" },
  list: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 },
  item: { display: "flex", gap: 12, alignItems: "center", border: "1px solid #eee", padding: 12, borderRadius: 10, background: "#191818ff" },
  thumb: { width: 64, height: 64, objectFit: "cover", borderRadius: 8 },
  name: { fontWeight: 600 },
  controls: { display: "flex", alignItems: "center", gap: 8, marginRight: 12 },
  smallBtn: { width: 28, height: 28 },
  deleteBtn: { padding: "6px 10px", background: "#f44336", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" },
  footerRow: { display: "flex", gap: 12, marginTop: 16, justifyContent: "flex-end" },
  linkBtn: { textDecoration: "none", padding: "8px 12px", background: "#eee", borderRadius: 8, color: "#333" },
  primaryBtn: { padding: "8px 12px", background: "#0b5", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" },
  mutedBtn: { padding: "8px 12px", background: "#0b5", border: "none", borderRadius: 8, cursor: "pointer" },
};
