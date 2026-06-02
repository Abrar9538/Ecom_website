"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/Product");
        const data = await res.json();
        const items = Array.isArray(data) ? data : data.value || [];
        setProducts(items);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSearch = async() => {
    const res = fetch("/api/ai-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })
    const data = res.json();
    console.log(data);
    setProducts(data);
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Products</h1>
        <input onChange={(e) => setQuery(e.target.value)} value={query} type="text" placeholder="Search products..." className="w-full mb-6 p-3 border border-gray-300 text-black rounded focus:outline-none focus:ring-2 focus:ring-blue-500" /> 
        <button className="mb-6 bg-gray-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-gray-700" onClick={handleSearch}>
          Search
        </button>

        {loading ? (
          <p className="text-gray-600">Loading products…</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <article key={p._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-48 object-cover cursor-pointer"
                />
                <div className="p-4">
                  <h2 className="text-lg font-medium mb-1">{p.title}</h2>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-3">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">${p.price?.toFixed(2)}</span>
                    <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm">View</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
