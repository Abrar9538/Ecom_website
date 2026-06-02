"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const CART_KEY = "society-cart";

function loadCart() {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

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
    setCartCount(loadCart().reduce((sum, item) => sum + item.qty, 0));
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      const items = Array.isArray(data) ? data : data.value || [];
      setProducts(items);
    } catch (err) {
      console.error("Error searching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const cart = loadCart();
    const existing = cart.find((item) => item._id === product._id);
    const updated = existing
      ? cart.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        )
      : [...cart, { ...product, qty: 1 }];

    saveCart(updated);
    setCartCount(updated.reduce((sum, item) => sum + item.qty, 0));
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Marketplace for Your Bangalore Society</h1>
            <p className="mt-2 text-slate-600">Buy your favorite products here.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              Cart: {cartCount} item{cartCount === 1 ? "" : "s"}
            </div>
            <Link href="/cart" className="inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
              Go to cart
            </Link>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <input
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            type="text"
            placeholder="Search products..."
            className="w-full rounded border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:w-80"
          />
          <button
            className="inline-flex items-center justify-center rounded bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {loading ? (
          <p className="text-slate-600">Loading products…</p>
        ) : products.length === 0 ? (
          <p className="text-slate-600">No products found. Try a different search term.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <article key={p._id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <img src={p.image} alt={p.title} className="h-52 w-full object-cover" />
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-slate-900">{p.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{p.description}</p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-lg font-semibold text-slate-900">₹{p.price?.toFixed(2)}</span>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <Link
                        href={`/product/${p._id}`}
                        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => addToCart(p)}
                        className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        Add to cart
                      </button>
                    </div>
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
