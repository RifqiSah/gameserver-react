import StatusBadge, { STATUS_CONFIG } from "./StatusBadge";
import ConfigSection from "./ConfigSection";
import { parseConfiguration } from "../parsers";
import { getServerStatus, formatPatchDate } from "../utils/gameServerUtils";
import type { GameServerEntry } from "../types/gameServer";
import PreDownloadBadge from "./Predownload";
import { CARD_GAP, type GroupLayout } from "../utils/gameServerUtils";

interface EntryCardProps {
  entry: GameServerEntry;
  layout?: GroupLayout;
}

export default function EntryCard({ entry, layout }: EntryCardProps) {
  const status = getServerStatus(entry);
  const accent = STATUS_CONFIG[status].fg;
  const sections = parseConfiguration(entry);

  const flexBasis = layout
    ? `calc((100% - ${CARD_GAP * (layout.columns - 1)}px) / ${layout.columns})`
    : "260px";

  return (
    <div
      style={{
        background: "#16171d",
        border: "1px solid #23252e",
        borderLeft: `3px solid ${accent}`,
        borderRadius: 8,
        padding: "16px 18px",
        // width: 260,
        flex: layout ? `0 0 ${flexBasis}` : `1 1 ${flexBasis}`,
        minWidth: 220,
        maxWidth: layout ? layout.cardMaxWidth : 360,
        boxSizing: "border-box" as const,
      }}
    >
      {/* Header: game name + version + status badge */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <div style={{ fontWeight: 500, fontSize: 14, color: "#f1efe8" }}>
            {entry.long_name}{" "}
            <span style={{ color: "#5f5e5a" }}>v{entry.version}</span>
          </div>
        </div>
        <PreDownloadBadge
          version={entry.version}
          pre_version={entry.pre_version}
        />
        <StatusBadge status={status} />
      </div>

      {/* Patch date */}
      <div style={{ fontSize: 11, color: "#5f5e5a", marginTop: 4 }}>
        Patched {formatPatchDate(entry.patch_time)}
      </div>

      {/* Body: parser result, rendered by ConfigSection */}
      <ConfigSection sections={sections} />
    </div>
  );
}
