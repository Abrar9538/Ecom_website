export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="rounded-3xl bg-white px-6 py-10 shadow-lg shadow-slate-200/70">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">About us</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-900">
                Bangalore society shopping made simple
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                Society Bazaar Bangalore is your neighbourhood marketplace built for everyday shopping. Residents can discover products from neighbours, buy essentials, and support local sellers without leaving the apartment complex.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Fast access</p>
                  <p className="mt-3 text-slate-700">Find what you need from nearby listings in minutes.</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Local trust</p>
                  <p className="mt-3 text-slate-700">Buy from fellow society members and build community connections.</p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] bg-slate-100 shadow-inner">
              <img
                src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80"
                alt="Local marketplace shopping"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">What we offer</h2>
            <p className="mt-4 text-slate-600">
              A simple platform for society residents to list products, discover nearby deals, and shop from their community. Whether it's groceries, home essentials, gadgets, or fashion, our marketplace brings it closer to you.
            </p>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li>• Local product listings from Bangalore societies</li>
              <li>• Quick search and easy checkout</li>
              <li>• Buyer-seller connection inside your neighbourhood</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Why it works</h2>
            <p className="mt-4 text-slate-600">
              It's designed for convenience and trust. Residents can access nearby products, avoid long delivery times, and support sellers right within their society.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-lg font-semibold text-slate-900">Convenient</p>
                <p className="mt-2 text-slate-600">Shop without leaving your society.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-lg font-semibold text-slate-900">Connected</p>
                <p className="mt-2 text-slate-600">Buy directly from neighbours and local sellers.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white px-6 py-10 shadow-lg shadow-slate-200/70">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80"
                alt="Fresh groceries market"
                className="h-64 w-full rounded-3xl object-cover"
              />
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Fresh groceries</h3>
                <p className="mt-2 text-slate-600">Find fresh food and daily essentials from neighbours who are happy to share.</p>
              </div>
            </div>
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80"
                alt="Electronics shopping online"
                className="h-64 w-full rounded-3xl object-cover"
              />
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Home essentials</h3>
                <p className="mt-2 text-slate-600">From kitchen tools to accessories, discover everyday products nearby.</p>
              </div>
            </div>
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80"
                alt="Community shopping interaction"
                className="h-64 w-full rounded-3xl object-cover"
              />
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Community trust</h3>
                <p className="mt-2 text-slate-600">Buy with confidence from people in your own neighbourhood.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
