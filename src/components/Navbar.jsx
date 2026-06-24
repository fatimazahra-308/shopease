import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-extrabold text-brand">
          Shop<span className="text-slate-800">Ease</span>
        </Link>
        <Link
          to="/cart"
          className="relative rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:border-brand"
          aria-label={`Cart with ${count} item${count === 1 ? "" : "s"}`}
        >
          🛒 Cart
          {count > 0 && (
            <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">
              {count}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}
