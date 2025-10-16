import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/features/cart/cartSlice";

export default function Header() {
  const count = useSelector(selectCartCount);
  const { pathname } = useLocation();
  const show = pathname === "/products" || pathname === "/cart";
  if (!show) return null;

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <Link to="/products" style={styles.link}>Products</Link>
        <Link to="/cart" style={styles.link}>
          🛒 <span style={styles.badge}>{count}</span>
        </Link>
      </nav>
    </header>
  );
}

const styles = {
  header: { padding: "12px 20px", borderBottom: "1px solid #eee", background: "#fff", position: "sticky", top: 0, zIndex: 10 },
  nav: { display: "flex", gap: 16, alignItems: "center", justifyContent: "space-between", maxWidth: 960, margin: "0 auto" },
  link: { textDecoration: "none", color: "#0b5" },
  badge: { marginLeft: 6, padding: "2px 8px", borderRadius: 12, background: "#0b5", color: "#fff" },
};
