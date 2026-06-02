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

export default function CartPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(loadCart());
  }, []);

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    const updated = items.map((item) =>
      item._id === id ? { ...item, qty } : item
    );
    setItems(updated);
    saveCart(updated);
  };

  const removeItem = (id) => {
    const updated = items.filter((item) => item._id !== id);
    setItems(updated);
    saveCart(updated);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/70">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-slate-900">Your Cart</h1>
            <p className="mt-2 text-slate-600">Review the items you want to purchase from your society marketplace.</p>
          </div>
          <Link href="/" className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">
            <p className="text-xl font-medium text-slate-900">Your cart is empty.</p>
            <p className="mt-3">Add a few products from the marketplace to see them here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item._id} className="grid gap-4 rounded-3xl border border-slate-200 p-6 sm:grid-cols-[120px_1fr_180px]">
                <img src={item.image} alt={item.title} className="h-28 w-full rounded-3xl object-cover" />
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-slate-600">{item.description}</p>
                </div>
                <div className="space-y-4 rounded-3xl bg-slate-50 p-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Price</p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">₹{item.price?.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item._id, item.qty - 1)}
                      className="rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center text-slate-900">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item._id, item.qty + 1)}
                      className="rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item._id)}
                    className="w-full rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-right">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Order total</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">₹{total.toFixed(2)}</p>
              <Link href="/checkout" className="mt-5 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
