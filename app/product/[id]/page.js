"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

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

export default function ProductPage() {
  const params = useParams();
  const id = params?.id;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/Product/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    const cart = loadCart();
    const existing = cart.find((item) => item._id === product._id);

    const updatedCart = existing
      ? cart.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        )
      : [...cart, { ...product, qty: 1 }];

    saveCart(updatedCart);
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-lg">
          <p className="text-lg text-slate-600">Loading product details…</p>
        </div>
      </main>
    );
  }

  if (!product?._id) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-lg">
          <h1 className="text-2xl font-semibold text-slate-900">Product not found</h1>
          <p className="mt-3 text-slate-600">This product may no longer exist.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
            Back to marketplace
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/70">
        <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:items-start">
          <img
            src={product.image}
            alt={product.title}
            className="h-96 w-full rounded-3xl object-cover shadow-inner lg:w-1/2"
          />
          <div className="space-y-6 lg:w-1/2">
            <div>
              <h1 className="text-4xl font-semibold text-slate-900">{product.title}</h1>
              <p className="mt-3 text-lg text-slate-600">{product.description}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Price</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">₹{product.price?.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Category</p>
                  <p className="mt-2 text-base text-slate-700">{product.category || "General"}</p>
                </div>
              </div>
              <button
                onClick={addToCart}
                className="mt-8 w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Add to cart
              </button>
              {added && <p className="mt-3 text-sm text-green-600">Added to cart!</p>}
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/cart" className="inline-flex w-full justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                View Cart
              </Link>
              <Link href="/" className="inline-flex w-full justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">
                Back to marketplace
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
