import { motion, useReducedMotion } from "framer-motion";
import { ShieldIcon, LockIcon } from "../icons";

interface PrivacyShieldProps {
  status?: "encrypted" | "decrypting" | "secure";
  size?: "sm" | "md" | "lg";
}

const statusConfig = {
  encrypted: {
    ring: "border-accent-secondary",
    glow: "bg-accent-secondary/20",
    text: "text-accent-secondary",
    label: "Encrypted",
    dotColor: "#E5A50A",
  },
  decrypting: {
    ring: "border-warning",
    glow: "bg-warning/20",
    text: "text-warning",
    label: "Decrypting",
    dotColor: "#F59E0B",
  },
  secure: {
    ring: "border-success",
    glow: "bg-success/20",
    text: "text-success",
    label: "Secure",
    dotColor: "#22C55E",
  },
};

const sizeMap = {
  sm: { badge: "w-10 h-10", icon: "w-4 h-4", lock: "w-2.5 h-2.5" },
  md: { badge: "w-14 h-14", icon: "w-6 h-6", lock: "w-3 h-3" },
  lg: { badge: "w-20 h-20", icon: "w-8 h-8", lock: "w-4 h-4" },
};

export default function PrivacyShield({
  status = "encrypted",
  size = "md",
}: PrivacyShieldProps) {
  const prefersReduced = useReducedMotion();
  const s = statusConfig[status];
  const sz = sizeMap[size];

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        {/* Outer rotating dashed ring */}
        <motion.div
          className={`absolute -inset-1.5 rounded-full border-2 border-dashed ${s.ring} opacity-30`}
          animate={prefersReduced ? {} : { rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        {/* Pulsing glow backdrop */}
        <motion.div
          className={`absolute -inset-2 ${s.glow} rounded-full blur-xl`}
          animate={
            prefersReduced
              ? {}
              : { scale: [1, 1.25, 1], opacity: [0.5, 0.8, 0.5] }
          }
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main floating badge */}
        <motion.div
          className={`relative ${sz.badge} rounded-full glass-panel flex items-center justify-center`}
          animate={prefersReduced ? {} : { y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          whileHover={prefersReduced ? {} : { scale: 1.1 }}
        >
          <div className="relative">
            <ShieldIcon className={`${sz.icon} ${s.text}`} />
            <LockIcon
              className={`absolute -bottom-0.5 -right-1 ${sz.lock} ${s.text}`}
            />
          </div>
        </motion.div>
      </div>

      {/* Status label with pulsing dot */}
      <div
        className={`flex items-center gap-1.5 text-xs font-medium ${s.text}`}
      >
        <motion.span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: s.dotColor }}
          animate={prefersReduced ? {} : { opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {s.label}
      </div>
    </div>
  );
}
