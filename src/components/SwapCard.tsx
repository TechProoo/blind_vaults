import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SwapIcon, ChevronDownIcon, LockIcon } from "../icons";
import PrivacyShield from "./PrivacyShield";

const TOKENS = [
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "USDC", name: "USD Coin" },
  { symbol: "DAI", name: "Dai" },
  { symbol: "WBTC", name: "Wrapped Bitcoin" },
];

/* ── Token Selector Dropdown ─────────────────────────────── */

function TokenSelector({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (t: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      <motion.button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-bg-elevated border border-(--border-default) hover:bg-bg-overlay transition-colors duration-200 text-sm font-medium cursor-pointer"
        whileHover={prefersReduced ? {} : { scale: 1.03 }}
        whileTap={prefersReduced ? {} : { scale: 0.97 }}
      >
        {selected}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDownIcon className="w-3.5 h-3.5 opacity-60" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute top-full mt-2 right-0 w-44 glass-panel !rounded-xl p-1.5 z-20"
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {TOKENS.map((t) => (
              <button
                key={t.symbol}
                onClick={() => {
                  onSelect(t.symbol);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 cursor-pointer ${
                  selected === t.symbol
                    ? "bg-accent-primary/20 text-accent-light"
                    : "hover:bg-bg-elevated"
                }`}
              >
                <span className="font-medium">{t.symbol}</span>
                <span className="text-text-muted ml-2 text-xs">{t.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Encrypted Input Field ───────────────────────────────── */

function EncryptedField({
  label,
  balance,
  amount,
  onAmountChange,
  token,
  onTokenChange,
  hint,
}: {
  label: string;
  balance: string;
  amount: string;
  onAmountChange: (v: string) => void;
  token: string;
  onTokenChange: (t: string) => void;
  hint: string;
}) {
  const [focused, setFocused] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`glass-panel !rounded-2xl p-5 transition-shadow duration-200 ${
        focused ? "shadow-[0_0_24px_var(--accent-glow)]" : ""
      }`}
      whileHover={prefersReduced ? {} : { y: -1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-text-muted font-medium uppercase tracking-wider">
          {label}
        </span>
        <span className="text-xs text-text-muted">Balance: {balance}</span>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="0.0"
          className="flex-1 bg-transparent text-2xl font-heading font-semibold outline-none placeholder:text-text-disabled min-w-0"
        />
        <TokenSelector selected={token} onSelect={onTokenChange} />
      </div>

      {/* Encrypted status hint */}
      <div className="flex items-center gap-1.5 mt-3 text-xs text-accent-secondary/60">
        <LockIcon className="w-3 h-3 shrink-0" />
        <span>{hint}</span>
      </div>
    </motion.div>
  );
}

/* ── Progressive Disclosure: Swap Details ────────────────── */

function SwapDetails() {
  const [expanded, setExpanded] = useState(false);

  const rows = [
    { label: "Rate", value: "1 ETH = 3,245.12 USDC", accent: false },
    { label: "Slippage", value: "0.5%", accent: false },
    { label: "Privacy Fee", value: "0.1%", accent: true },
    { label: "Route", value: "Shielded Pool v2", accent: false },
    { label: "ZK Proof Time", value: "~1.2s", accent: false },
  ];

  const visible = expanded ? rows : rows.slice(0, 3);

  return (
    <div className="mt-5 p-4 rounded-2xl bg-bg-surface border border-(--border-subtle)">
      <AnimatePresence initial={false}>
        {visible.map((row) => (
          <motion.div
            key={row.label}
            className="flex justify-between text-xs py-1.5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-text-muted">{row.label}</span>
            <span className={row.accent ? "text-accent-secondary" : "text-text-secondary"}>
              {row.value}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-2 text-xs text-accent-light/70 hover:text-accent-light transition-colors duration-200 cursor-pointer w-full text-center"
      >
        {expanded ? "Show less" : "More details"}
      </button>
    </div>
  );
}

/* ── Main SwapCard ───────────────────────────────────────── */

export default function SwapCard() {
  const [fromToken, setFromToken] = useState("ETH");
  const [toToken, setToToken] = useState("USDC");
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const prefersReduced = useReducedMotion();

  function handleFlip() {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  }

  return (
    <motion.div
      className="clay-card p-1.5 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Inner glass panel */}
      <div className="glass-panel p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-xl font-bold">Encrypted Swap</h2>
            <p className="text-xs text-text-muted mt-1">
              Trade privately via zero-knowledge proofs
            </p>
          </div>
          <PrivacyShield status="encrypted" size="sm" />
        </div>

        {/* Input Fields */}
        <div className="space-y-3">
          <EncryptedField
            label="From"
            balance="4.2069"
            amount={fromAmount}
            onAmountChange={setFromAmount}
            token={fromToken}
            onTokenChange={setFromToken}
            hint="Amount encrypted via ZK-proof"
          />

          {/* Flip button */}
          <div className="flex justify-center -my-1 relative z-10">
            <motion.button
              onClick={handleFlip}
              className="w-11 h-11 rounded-xl bg-accent-primary/20 border border-accent-primary/30 flex items-center justify-center cursor-pointer"
              whileHover={prefersReduced ? {} : { scale: 1.12, backgroundColor: "rgba(229,165,10,0.3)" }}
              whileTap={prefersReduced ? {} : { scale: 0.92, rotate: 180 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <SwapIcon className="w-4 h-4 text-accent-light" />
            </motion.button>
          </div>

          <EncryptedField
            label="To"
            balance="6,420.00"
            amount={toAmount}
            onAmountChange={setToAmount}
            token={toToken}
            onTokenChange={setToToken}
            hint="Output obscured until settlement"
          />
        </div>

        {/* Progressive disclosure details */}
        <SwapDetails />
      </div>
    </motion.div>
  );
}
