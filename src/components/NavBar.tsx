import { Link, useLocation } from "react-router-dom";
import { ShieldIcon, WalletIcon } from "../icons";

export default function NavBar() {
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/swap", label: "Swap" },
    { to: "/pool", label: "Pool" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel !rounded-none border-x-0 border-t-0">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <ShieldIcon className="w-8 h-8 text-accent-primary" />
            <div className="absolute inset-0 bg-accent-primary/20 blur-lg rounded-full group-hover:bg-accent-primary/30 transition-colors" />
          </div>
          <span className="font-heading text-xl font-bold bg-gradient-to-r from-accent-light to-accent-secondary bg-clip-text text-transparent">
            Blind Vaults
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                location.pathname === link.to
                  ? "bg-accent-primary/15 text-accent-light"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Wallet Connect Button */}
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-light text-text-primary text-sm font-semibold transition-all duration-200 hover:shadow-[0_0_20px_var(--accent-glow)] active:scale-[0.98] cursor-pointer">
          <WalletIcon className="w-4 h-4" />
          <span>Connect Wallet</span>
        </button>
      </div>
    </nav>
  );
}
