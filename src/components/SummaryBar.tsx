import { getServerStatus } from "../utils/gameServerUtils";
import type { GameServerEntry } from "../types/gameServer";

interface SummaryBarProps { entries: GameServerEntry[]; }
function SummaryStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ background: "#16171d", borderRadius: 8, padding: "8px 14px" }}>
      <span style={{ fontSize: 11, color: "#888780" }}>{label}</span>
      <div style={{ fontSize: 18, fontWeight: 500, color }}>{value}</div>
    </div>
  );
}

export default function SummaryBar({ entries }: SummaryBarProps) {
  const total = entries.length;
  const online = entries.filter((e) => getServerStatus(e) === "online").length;
  const maintenance = total - online;
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", padding: "20px 24px 8px" }}>
      <SummaryStat label="Total region" value={total} color="#f1efe8" />
      <SummaryStat label="Online" value={online} color="#5dcaa5" />
      {maintenance > 0 && <SummaryStat label="Maintenance" value={maintenance} color="#efaf27" />}
    </div>
  );
}
