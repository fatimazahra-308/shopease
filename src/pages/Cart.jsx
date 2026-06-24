import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { items, total, setQty, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg text-slate-500">Your cart is empty.</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brandDark"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-extrabold">Your cart</h1>
      <ul className="space-y-3">
        {items.map((i) => (
          <li
            key={i.id}
            className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3"
          >
            <img src={i.image} alt="" className="h-14 w-14 object-contain" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{i.title}</p>
              <p className="text-sm text-slate-500">${i.price.toFixed(2)}</p>
            </div>
            <label className="sr-only" htmlFor={`qty-${i.id}`}>
              Quantity for {i.title}
            </label>
            <input
              id={`qty-${i.id}`}
              type="number"
              min="1"
              value={i.qty}
              onChange={(e) => setQty(i.id, Number(e.target.value))}
              className="w-16 rounded-lg border border-slate-300 px-2 py-1 text-center"
            />
            <span className="w-20 text-right font-semibold">
              ${(i.price * i.qty).toFixed(2)}
            </span>
            <button
              onClick={() => remove(i.id)}
              className="rounded-lg px-2 py-1 text-slate-400 hover:text-red-500"
              aria-label={`Remove ${i.title} from cart`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
        <button onClick={clear} className="text-sm text-slate-500 hover:text-red-500">
          Clear cart
        </button>
        <div className="text-right">
          <p className="text-sm text-slate-500">Total</p>
          <p className="text-2xl font-extrabold text-brand">${total.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
