const ProductCard = ({ product }) => {
  const price = Number(product?.price);
  const image = product?.thumbnail || product?.image || product?.images?.[0];

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/85 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,0.14)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={product?.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {product?.category || "General"}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <h2 className="line-clamp-2 text-lg font-semibold leading-6 text-slate-950">
            {product?.title}
          </h2>
          <p className="line-clamp-3 text-sm leading-6 text-slate-600">
            {product?.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 pt-4">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">
              Price
            </div>
            <div className="mt-1 text-xl font-bold text-slate-950">
              {Number.isFinite(price) ? `₹${price.toLocaleString("en-IN")}` : "—"}
            </div>
          </div>

          <button
            type="button"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
