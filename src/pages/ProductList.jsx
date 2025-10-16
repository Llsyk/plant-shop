import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { products, CATEGORIES } from "@/data/products";
import { useMemo } from "react";

export default function ProductList() {
  const grouped = useMemo(() => {
    const map = {};
    Object.values(CATEGORIES).forEach(c => (map[c] = []));
    products.forEach(p => map[p.category].push(p));
    return map;
  }, []);

  return (
    <>
      <Header />
      <main style={styles.main}>
        {Object.entries(grouped).map(([cat, items]) => (
          <section key={cat} style={styles.section}>
            <h2 style={styles.h2}>{cat}</h2>
            <div style={styles.grid}>
              {items.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        ))}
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
  section: { marginBottom: 40 },
  h2: {
    color: "#fff",
    margin: "12px 0 20px 0",
    fontSize: "1.8rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 24,
  },
};
