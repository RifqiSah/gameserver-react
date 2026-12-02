import React from "react";
import { useGameServers } from "./hooks/useGameServers";
import GameTabs from "./components/GameTabs";
import SummaryBar from "./components/SummaryBar";
import EntryCard from "./components/EntryCard";
import Footer from "./components/Footer";
import { GROUP_LAYOUT, CARD_GAP, PAGE_PADDING_X } from "./utils/gameServerUtils";

import './App.css';

export default function App() {
  const {
    loading,
    error,
    gameTabs,
    activeGameKey,
    setActiveGameKey,
    activeEntries,
    refresh,
  } = useGameServers();

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={{ padding: 48, textAlign: "center", color: "#888780", fontSize: 14 }}>
          Load data from server...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={pageStyle}>
        <div style={{ padding: 48, textAlign: "center", color: "#e24b4a", fontSize: 14 }}>
          Failed to load data: {error}
          <div style={{ marginTop: 12 }}>
            <button onClick={refresh} style={{ cursor: "pointer" }}>
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const layout = activeGameKey ? GROUP_LAYOUT[activeGameKey] : undefined;
  const listMaxWidth = layout?.cardMaxWidth
    ? layout.columns * layout.cardMaxWidth +
      CARD_GAP * (layout.columns - 1) +
      PAGE_PADDING_X * 2
    : undefined;

  return (
    <div style={pageStyle}>
      <div style={{ flex: 1, width: "100%", maxWidth: 1200, margin: "0 auto" }}>
        <GameTabs
          gameTabs={gameTabs}
          activeKey={activeGameKey}
          onSelect={setActiveGameKey}
        />

        {activeEntries.length > 0 && (
          <>
            <SummaryBar entries={activeEntries} />

            <div
              style={{
                padding: `16px ${PAGE_PADDING_X}px 24px`,
                display: "flex",
                flexWrap: "wrap",
                gap: CARD_GAP,
                boxSizing: "border-box",
                maxWidth: listMaxWidth,
              }}
            >
              {activeEntries.map((entry) => (
                <EntryCard key={entry.short_name} entry={entry} layout={layout} />
              ))}
            </div>
          </>
        )}

      </div>

      <div style={{ width: "100%", maxWidth: 1200, margin: "0 auto" }}>
        <Footer />
      </div>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "#0e0f13",
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  display: "flex",
  flexDirection: "column",
  margin: 0,
};
