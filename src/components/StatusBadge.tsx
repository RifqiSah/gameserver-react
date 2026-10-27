import type { ServerStatus } from "../types/gameServer";

interface StatusBadgeProps { status: ServerStatus; }
interface StatusConfigEntry { label: string; fg: string; bg: string; }

export const STATUS_CONFIG: Record<ServerStatus, StatusConfigEntry> = {
  online:      { label: "Online",      fg: "#5dcaa5", bg: "rgba(93,202,165,0.12)"  },
  maintenance: { label: "Maintenance", fg: "#efaf27", bg: "rgba(239,175,39,0.12)"  },
  offline:     { label: "Offline",     fg: "#e24b4a", bg: "rgba(226,75,74,0.12)"   },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const c = STATUS_CONFIG[status] ?? STATUS_CONFIG.offline;
  return (
    <span style={{ fontSize: 11, fontWeight: 500, color: c.fg, background: c.bg,
      padding: "3px 9px", borderRadius: 5, whiteSpace: "nowrap" }}>
      {c.label}
    </span>
  );
}
