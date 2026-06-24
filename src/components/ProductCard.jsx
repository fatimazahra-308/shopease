import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { add } = useCart();
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3 grid h-40 place-items-center">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="max-h-40 object-contain"
        />
      </div>
      <h3 className="line-clamp-2 text-sm font-semibold" title={product.title}>
        {product.title}
      </h3>
      <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
        {product.category}
      </p>
      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="text-lg font-bold text-brand">${product.price.toFixed(2)}</span>
        <button
          onClick={() => add(product)}
          className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-brandDark"
          aria-label={`Add ${product.title} to cart`}
        >
          Add
        </button>
      </div>
    </article>
  );
}
