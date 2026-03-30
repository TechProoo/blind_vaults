import { Link } from "react-router-dom";
import { ShieldIcon, EyeOffIcon, ZapIcon, LayersIcon, ArrowRightIcon, LockIcon } from "../icons";
import PrivacyShield from "../components/PrivacyShield";

const features = [
  {
    icon: <EyeOffIcon className="w-6 h-6" />,
    title: "Zero-Knowledge Swaps",
    description: "Execute trades without revealing amounts, tokens, or counterparties. Your strategy stays invisible.",
  },
  {
    icon: <ShieldIcon className="w-6 h-6" />,
    title: "Shielded Liquidity",
    description: "Provide liquidity to encrypted pools. Earn yield while your positions remain private.",
  },
  {
    icon: <ZapIcon className="w-6 h-6" />,
    title: "Instant Settlement",
    description: "ZK-proofs verify in under 2 seconds. No waiting, no exposure, no compromise.",
  },
  {
    icon: <LayersIcon className="w-6 h-6" />,
    title: "Multi-Chain Privacy",
    description: "Bridge assets across chains without leaving a trace. Privacy that travels with you.",
  },
];

const stats = [
  { label: "Total Value Locked", value: "$86.6M" },
  { label: "Encrypted Swaps", value: "142K+" },
  { label: "Privacy Pools", value: "42" },
  { label: "Avg. APR", value: "10.1%" },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background effects */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-accent-secondary/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="flex justify-center mb-8">
            <PrivacyShield status="encrypted" size="lg" />
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-text-primary via-text-primary to-text-secondary bg-clip-text text-transparent">
              DeFi That Can{"'"}t
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-light to-accent-secondary bg-clip-text text-transparent">
              See Your Data
            </span>
          </h1>

          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Blind Vaults is a privacy-preserving liquidity protocol powered by zero-knowledge proofs.
            Swap, provide liquidity, and earn yield — all without exposing your transactions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Link
              to="/swap"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-light text-text-primary font-semibold animate-glow-pulse hover:brightness-110 transition-all active:scale-[0.98]"
            >
              Launch App
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              to="/pool"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl glass-panel text-text-secondary font-semibold hover:bg-bg-elevated transition-all"
            >
              Explore Pools
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto glass-panel p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl sm:text-3xl font-bold bg-gradient-to-r from-accent-light to-accent-secondary bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Privacy by <span className="text-accent-light">Default</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Every transaction is encrypted end-to-end. No one — not even the protocol — can see your activity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="clay-card p-6 hover:translate-y-[-2px] transition-transform duration-200 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-2xl bg-accent-primary/15 flex items-center justify-center text-accent-light mb-4">
                  {f.icon}
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto glass-panel p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/5 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-secondary/10 flex items-center justify-center text-accent-secondary">
                <LockIcon className="w-6 h-6" />
              </div>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
              Ready to Go Dark?
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              Join thousands of users who trade with complete privacy.
              Your keys, your tokens, your business.
            </p>
            <Link
              to="/swap"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-secondary text-text-primary font-semibold animate-glow-pulse hover:brightness-110 transition-all active:scale-[0.98]"
            >
              Start Trading Privately
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-(--border-subtle) px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-text-muted text-sm">
            <ShieldIcon className="w-4 h-4" />
            <span>Blind Vaults Protocol</span>
          </div>
          <div className="flex gap-6 text-sm text-text-muted">
            <a href="#" className="hover:text-text-secondary transition-colors">Docs</a>
            <a href="#" className="hover:text-text-secondary transition-colors">GitHub</a>
            <a href="#" className="hover:text-text-secondary transition-colors">Discord</a>
            <a href="#" className="hover:text-text-secondary transition-colors">Audit</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
