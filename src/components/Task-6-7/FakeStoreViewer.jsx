import { useEffect, useState } from "react";

export default function FakeStoreViewer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        if (!cancelled) {
          setProducts(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message ?? "Something went wrong");
          setLoading(false);
        }
      }
    }

    fetchProducts();
    return () => (cancelled = true); // cleanup on unmount
  }, []);

  if (loading) return <p className="p-4">Loading products…</p>;
  if (error) return <p className="p-4 text-red-600">Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="border rounded-lg p-4 shadow hover:shadow-lg transition"
        >
          <img
            src={p.image}
            alt={p.title}
            className="h-40 object-contain mx-auto mb-3"
          />
          <h3 className="text-sm font-semibold mb-1 line-clamp-2">{p.title}</h3>
          <p className="text-xs text-gray-600 mb-2">${p.price.toFixed(2)}</p>
          <p className="text-xs text-gray-500 line-clamp-3">{p.description}</p>
        </div>
      ))}
    </div>
  );
}
