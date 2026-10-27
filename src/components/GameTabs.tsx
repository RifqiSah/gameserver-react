import type { GameTabItem } from "../types/gameServer";

interface GameTabsProps { gameTabs: GameTabItem[]; activeKey: string | null; onSelect: (key: string) => void; }

export default function GameTabs({ gameTabs, activeKey, onSelect }: GameTabsProps) {
  return (
    <div style={{ width: "100%", boxSizing: "border-box", display: "flex", gap: 4,
      padding: "12px 16px", overflowX: "auto", borderBottom: "1px solid #23252e",
      scrollbarWidth: "none" }}>
      {gameTabs.map(({ key, label }) => {
        const active = key === activeKey;
        return (
          <button key={key} onClick={() => onSelect(key)} style={{
            flexShrink: 0, padding: "7px 14px", borderRadius: 7,
            border: `1px solid ${active ? "#378add" : "#23252e"}`,
            background: active ? "rgba(55,138,221,0.12)" : "transparent",
            color: active ? "#f1efe8" : "#888780",
            fontSize: 13, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap" }}>
            {label}
          </button>
        );
      })}
    </div>
  );
}
