import PoolStats from "../components/PoolStats";
import PrivacyShield from "../components/PrivacyShield";

export default function Pool() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      {/* Background glow */}
      <div className="fixed top-0 right-1/4 w-100 h-100 bg-accent-secondary/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-75 h-75 bg-accent-primary/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-2">
              Pool <span className="text-accent-secondary">Dashboard</span>
            </h1>
            <p className="text-text-secondary text-sm">
              Manage your shielded LP positions and track encrypted pool performance.
            </p>
          </div>
          <PrivacyShield status="secure" size="md" />
        </div>

        <PoolStats />
      </div>
    </div>
  );
}
