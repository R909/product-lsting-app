import { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const normalizeProducts = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.products)) return payload.products;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data?.data)) return payload.data.data;
  return [];
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const data = await fetchProducts();
        setProducts(normalizeProducts(data));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6">
        <div className="glass-panel max-w-lg rounded-3xl p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Unable to load products
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900">
            The catalog service returned an error.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {error}
          </p>
        </div>
      </div>
    );

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="glass-panel overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">
             Your online store
            </span>
            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Discover products that feel premium, clean, and easy to browse.
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center sm:gap-4">
            <div className="rounded-2xl bg-white/80 px-4 py-4 shadow-sm ring-1 ring-slate-200/70">
              <div className="text-2xl font-bold text-slate-900">{products.length}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">
                Items
              </div>
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-4 shadow-sm ring-1 ring-slate-200/70">
              <div className="text-2xl font-bold text-slate-900">4.8</div>
              <div className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">
                Rating
              </div>
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-4 shadow-sm ring-1 ring-slate-200/70">
              <div className="text-2xl font-bold text-slate-900">24h</div>
              <div className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">
                Open
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mt-8">
        {products.length === 0 ? (
          <div className="glass-panel rounded-3xl px-6 py-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              No products found
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">
              Try refreshing the page.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              The API responded successfully, but there were no items to display.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product?.id ?? index} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
