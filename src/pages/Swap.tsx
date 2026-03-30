import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import SwapCard from "../components/SwapCard";
import {
  LockIcon,
  ZapIcon,
  EyeOffIcon,
  ShieldIcon,
  ChevronDownIcon,
} from "../icons";

/* ── Collapsible Info Section (progressive disclosure) ───── */

function InfoSection({
  icon,
  title,
  children,
  defaultOpen = false,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="glass-panel rounded-2xl! overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-bg-elevated/50 transition-colors duration-200"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-accent-primary/15 flex items-center justify-center text-accent-light shrink-0">
            {icon}
          </div>
          <span className="font-heading text-sm font-semibold">{title}</span>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDownIcon className="w-4 h-4 text-text-muted" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-(--border-subtle) pt-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Swap Page ───────────────────────────────────────────── */

export default function Swap() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="min-h-screen pt-24 pb-32 px-4 sm:px-6">
      {/* Background glows */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-125 h-125 bg-accent-primary/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-40 right-1/3 w-75 h-75 bg-accent-secondary/5 rounded-full blur-[120px]" />
      </div>

      {/* max-width 800px, single column, centered */}
      <div className="max-w-200 mx-auto relative z-10 space-y-10">
        {/* Section 1: Intro */}
        <motion.header
          className="text-center space-y-4"
          initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-3xl sm:text-4xl font-bold">
            Encrypted <span className="text-accent-light">Swap</span>
          </h1>
          <p className="text-text-secondary max-w-md mx-auto text-sm leading-relaxed">
            Trade tokens with zero-knowledge privacy. Your swap amounts and
            routes stay invisible to everyone.
          </p>
        </motion.header>

        {/* Section 2: Swap Card */}
        <SwapCard />

        {/* Section 3: Detail Reveal */}
        <motion.div
          className="space-y-3"
          initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <InfoSection
            icon={<LockIcon className="w-3.5 h-3.5" />}
            title="How Encrypted Swaps Work"
            defaultOpen
          >
            <ol className="space-y-3 text-xs text-text-secondary leading-relaxed">
              <li className="flex gap-2.5">
                <span className="text-accent-light font-bold shrink-0">1.</span>
                Your swap intent is encrypted locally using your wallet key
              </li>
              <li className="flex gap-2.5">
                <span className="text-accent-light font-bold shrink-0">2.</span>
                A ZK-proof is generated to verify validity without revealing
                details
              </li>
              <li className="flex gap-2.5">
                <span className="text-accent-light font-bold shrink-0">3.</span>
                The proof is submitted on-chain and matched with encrypted
                counterparties
              </li>
              <li className="flex gap-2.5">
                <span className="text-accent-light font-bold shrink-0">4.</span>
                Settlement occurs atomically — tokens appear in your wallet
              </li>
            </ol>
          </InfoSection>

          <InfoSection
            icon={<ShieldIcon className="w-3.5 h-3.5" />}
            title="Privacy Guarantees"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs">
                <div className="w-7 h-7 rounded-lg bg-accent-primary/15 flex items-center justify-center text-accent-light shrink-0">
                  <EyeOffIcon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-text-secondary font-medium">Hidden Order Book</p>
                  <p className="text-text-muted mt-0.5">
                    No one can front-run your trades
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <div className="w-7 h-7 rounded-lg bg-accent-secondary/15 flex items-center justify-center text-accent-secondary shrink-0">
                  <ZapIcon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-text-secondary font-medium">MEV Protected</p>
                  <p className="text-text-muted mt-0.5">
                    Sandwich attacks are impossible
                  </p>
                </div>
              </div>
            </div>
          </InfoSection>
        </motion.div>

        {/* Section 4: Footer */}
        <footer className="text-center pt-4 border-t border-(--border-subtle)">
          <p className="text-xs text-text-muted">
            All swaps are encrypted end-to-end. Not even the protocol can see
            your activity.
          </p>
        </footer>
      </div>

      {/* Floating Sticky CTA */}
      <motion.div
        className="fixed bottom-6 left-1/2 z-50 w-full max-w-200 px-4 sm:px-6"
        style={{ x: "-50%" }}
        initial={prefersReduced ? {} : { y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <button className="w-full py-4 rounded-2xl bg-linear-to-r from-accent-primary to-accent-light text-text-primary font-semibold text-sm shadow-[0_0_30px_var(--accent-glow)] hover:shadow-[0_0_40px_rgba(229,165,10,0.4)] hover:brightness-110 transition-all duration-200 active:scale-[0.98] cursor-pointer backdrop-blur-md">
          Initiate Encrypted Swap
        </button>
      </motion.div>
    </div>
  );
}
