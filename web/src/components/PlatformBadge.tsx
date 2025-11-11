import { Platform } from "@/lib/shareGenerator";

const COLORS: Record<Platform, string> = {
  twitter: "from-sky-500 to-sky-600",
  linkedin: "from-blue-500 to-blue-700",
  facebook: "from-blue-600 to-blue-800",
  instagram: "from-rose-500 via-amber-500 to-purple-600",
  threads: "from-zinc-900 to-zinc-700",
};

const LABELS: Record<Platform, string> = {
  twitter: "X / Twitter",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  threads: "Threads",
};

interface PlatformBadgeProps {
  platform: Platform;
}

export function PlatformBadge({ platform }: PlatformBadgeProps) {
  const gradient =
    platform === "instagram"
      ? "bg-gradient-to-r " + COLORS[platform]
      : `bg-gradient-to-r ${COLORS[platform]}`;

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white ${gradient} shadow-sm`}
    >
      {LABELS[platform]}
    </span>
  );
}

