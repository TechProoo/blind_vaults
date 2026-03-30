import { TrendingUpIcon, LayersIcon, ZapIcon, LockIcon } from "../icons";
import { useApi } from "../hooks/useApi";
import { useAuth } from "../hooks/useAuth";
import { fetchStats, fetchUserPositions } from "../lib/api";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon: React.ReactNode;
}

function StatCard({ title, value, change, positive = true, icon }: StatCardProps) {
  return (
    <div className="clay-card p-6 hover:translate-y-[-2px] transition-transform duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-accent-primary/15 flex items-center justify-center text-accent-light">
          {icon}
        </div>
        {change && (
          <span className={`text-xs font-medium px-2 py-1 rounded-lg ${
            positive ? "bg-success/10 text-success" : "bg-error/10 text-error"
          }`}>
            {positive ? "+" : ""}{change}
          </span>
        )}
      </div>
      <p className="text-text-secondary text-sm mb-1">{title}</p>
      <p className="font-heading text-2xl font-bold">{value}</p>
    </div>
  );
}

export default function PoolStats() {
  const { walletAddress } = useAuth();
  
  // Fetch stats
  const { data: stats, isLoading: statsLoading } = useApi(() => fetchStats());
  
  // Fetch user positions
  const { data: positions, isLoading: positionsLoading } = useApi(
    () => fetchUserPositions(),
    [],
    { skip: !walletAddress }
  );

  const formatUSD = (value: number) => {
    if (value >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(1)}M`;
    }
    if (value >= 1_000) {
      return `$${(value / 1_000).toFixed(1)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Value Locked"
          value={statsLoading ? "Loading..." : formatUSD(stats?.totalTVL || 0)}
          change="12.3%"
          icon={<LayersIcon className="w-5 h-5" />}
        />
        <StatCard
          title="24h Volume"
          value={statsLoading ? "Loading..." : formatUSD(stats?.volume24h || 0)}
          change="8.7%"
          icon={<TrendingUpIcon className="w-5 h-5" />}
        />
        <StatCard
          title="Average APR"
          value={statsLoading ? "Loading..." : `${stats?.avgAPR || 0}%`}
          change="2.1%"
          icon={<ZapIcon className="w-5 h-5" />}
        />
        <StatCard
          title="Active Pools"
          value={statsLoading ? "Loading..." : `${stats?.poolCount || 0}`}
          change="3"
          icon={<LockIcon className="w-5 h-5" />}
        />
      </div>

      {/* LP Positions Table */}
      <div className="glass-panel overflow-hidden">
        <div className="p-5 border-b border-(--border-default)">
          <h3 className="font-heading text-lg font-semibold">Your LP Positions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-(--border-subtle)">
                <th className="text-left text-xs text-text-muted font-medium px-5 py-3">Pool</th>
                <th className="text-right text-xs text-text-muted font-medium px-5 py-3">My Share</th>
                <th className="text-right text-xs text-text-muted font-medium px-5 py-3">Value</th>
                <th className="text-right text-xs text-text-muted font-medium px-5 py-3">Privacy</th>
              </tr>
            </thead>
            <tbody>
              {positionsLoading ? (
                <tr>
                  <td colSpan={4} className="px-5 py-4 text-center text-sm text-text-secondary">
                    Loading positions...
                  </td>
                </tr>
              ) : positions && positions.length > 0 ? (
                positions.map((pos: any) => (
                  <tr key={pos.id} className="border-b border-(--border-subtle) hover:bg-bg-surface transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-medium text-sm">
                        {pos.pool.token0.symbol} / {pos.pool.token1.symbol}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-text-secondary">
                      {pos.shareAmount.toFixed(2)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-text-secondary">
                      {formatUSD(pos.shareValue)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs text-accent-secondary px-2 py-1 rounded-lg bg-accent-secondary/10">
                        <LockIcon className="w-3 h-3" />
                        Shielded
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-5 py-4 text-center text-sm text-text-secondary">
                    {walletAddress ? "No LP positions yet" : "Connect wallet to view positions"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Privacy & Protocol Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="clay-card p-6">
          <h4 className="font-heading font-semibold mb-4">Privacy Metrics</h4>
          <div className="space-y-4">
            {[
              { label: "Anonymity Set", value: "2,048", desc: "participants" },
              { label: "Encryption Level", value: "256-bit", desc: "AES-GCM" },
              { label: "ZK Proof Time", value: "1.2s", desc: "avg. generation" },
              { label: "Shield Coverage", value: "94%", desc: "of total TVL" },
            ].map((m) => (
              <div key={m.label} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{m.label}</span>
                <div className="text-right">
                  <span className="text-sm font-medium">{m.value}</span>
                  <span className="text-xs text-text-muted ml-1.5">{m.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="clay-card p-6">
          <h4 className="font-heading font-semibold mb-4">Protocol Stats</h4>
          <div className="space-y-4">
            {[
              { label: "Total Swaps", value: stats?.swapCount || 0, desc: "all time" },
              { label: "Active Pools", value: stats?.poolCount || 0, desc: "live" },
              { label: "Network", value: "Ethereum", desc: "Layer 1" },
              { label: "Governance", value: "Coming Soon", desc: "Phase 2" },
            ].map((m) => (
              <div key={m.label} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{m.label}</span>
                <div className="text-right">
                  <span className="text-sm font-medium">{typeof m.value === 'number' ? m.value : m.value}</span>
                  <span className="text-xs text-text-muted ml-1.5">{m.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
