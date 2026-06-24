import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";

// Fallback products so the app still works if the public REST API is unreachable.
const FALLBACK = Array.from({ length: 20 }, (_, i) => ({
  id: 1000 + i,
  title: `Sample Product ${i + 1}`,
  price: 9.99 + i,
  category: ["men's clothing", "electronics", "jewelery", "women's clothing"][i % 4],
  image: "https://via.placeholder.com/160?text=Product",
}));

export default function Home() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ok | error
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("https://fakestoreapi.com/products")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        setProducts(data);
        setStatus("ok");
      })
      .catch(() => {
        if (cancelled) return;
        setProducts(FALLBACK); // graceful degradation
        setStatus("ok");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Instant client-side search across all products.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold">Browse {products.length} products</h1>
        <label htmlFor="search" className="sr-only">
          Search products
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products or categories…"
          className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-brand"
        />
      </div>

      {status === "loading" && <p className="text-slate-500">Loading products…</p>}

      {status === "ok" && filtered.length === 0 && (
        <p className="text-slate-500">No products match “{query}”.</p>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
