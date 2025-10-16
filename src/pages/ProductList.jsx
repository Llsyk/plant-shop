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
            <h2 style={styles.h2}>{cat}</h2> {/* at least three categories */}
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
  main: { maxWidth: 1000, margin: "24px auto", padding: "0 16px" },
  section: { marginBottom: 28 },
  h2: { margin: "12px 0" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 },
};
