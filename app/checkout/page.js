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

function clearCart() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(CART_KEY);
}

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [society, setSociety] = useState("");
  const [block, setBlock] = useState("");
  const [flat, setFlat] = useState("");
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setCartItems(loadCart());
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePlaceOrder = async () => {
    setErrorMessage("");
    if (!customerName || !society || !flat || !contact || cartItems.length === 0) {
      setErrorMessage("Please complete all fields and add items to your cart.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          society,
          block,
          flat,
          contact,
          items: cartItems,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Unable to place order. Try again.");
      } else {
        setSuccessMessage("Thank you! Your order has been placed.");
        clearCart();
        setCartItems([]);
        setCustomerName("");
        setSociety("");
        setBlock("");
        setFlat("");
        setContact("");
      }
    } catch (error) {
      setErrorMessage("Unable to place order. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white px-6 py-10 shadow-lg shadow-slate-200/70">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-slate-900">Checkout</h1>
            <p className="mt-4 text-slate-600">
              Complete your purchase and place your order into the Bangalore society database.
            </p>
          </div>
          <Link href="/" className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            Back to marketplace
          </Link>
        </div>

        {successMessage && (
          <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-5 text-green-900">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 rounded-3xl border border-red-200 bg-red-50 p-5 text-red-900">
            {errorMessage}
          </div>
        )}

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Delivery details</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Full name</span>
                <input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Society</span>
                <input
                  value={society}
                  onChange={(e) => setSociety(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Society name"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Block / Tower</span>
                <input
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Block or tower"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Flat / House No.</span>
                <input
                  value={flat}
                  onChange={(e) => setFlat(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Flat number"
                />
              </label>
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Contact</span>
                <input
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Phone or WhatsApp number"
                />
              </label>
            </div>
            <button
              disabled={submitting}
              onClick={handlePlaceOrder}
              className="mt-8 w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </section>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">Cart summary</h2>
              <p className="mt-2 text-slate-600">Review what you are ordering from your society marketplace.</p>
            </div>
            {cartItems.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
                Your cart is empty. Add products from the marketplace to place an order.
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.title} className="h-20 w-20 rounded-3xl object-cover" />
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">Qty: {item.qty}</p>
                      </div>
                      <p className="text-right text-sm font-semibold text-slate-900">₹{(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Order total</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">₹{total.toFixed(2)}</p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
