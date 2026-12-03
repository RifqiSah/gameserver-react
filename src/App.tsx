import React from "react";
import { useGameServers } from "./hooks/useGameServers";
import GameTabs from "./components/GameTabs";
import SummaryBar from "./components/SummaryBar";
import EntryCard from "./components/EntryCard";
import Footer from "./components/Footer";
import { GROUP_LAYOUT, CARD_GAP, PAGE_PADDING_X } from "./utils/gameServerUtils";

import './App.css';

const MIN_CARD_WIDTH = 240;
const DEFAULT_CARD_MAX_WIDTH = 360;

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

  // Per-group layout (e.g. hoyo = 2 columns). Groups without an entry in
  // GROUP_LAYOUT use the default automatic layout.
  const layout = activeGameKey ? GROUP_LAYOUT[activeGameKey] : undefined;

  const listMaxWidth = layout?.cardMaxWidth
    ? layout.columns * layout.cardMaxWidth +
      CARD_GAP * (layout.columns - 1) +
      PAGE_PADDING_X * 2
    : undefined;

  // Grid column sizing:
  // - with layout: each column is (100% - total gap) / columns, but never
  //   narrower than MIN_CARD_WIDTH, so phones fall back to 1 full-width column
  // - without layout: automatic columns between MIN_CARD_WIDTH and 360px
  // auto-fill (not auto-fit) so a row with fewer cards keeps the same card
  // width instead of stretching.
  const minCol = layout
    ? `max(${MIN_CARD_WIDTH}px, calc((100% - ${CARD_GAP * (layout.columns - 1)}px - 1px) / ${layout.columns}))`
    : `${MIN_CARD_WIDTH}px`;
  const maxCol = layout
    ? layout.cardMaxWidth
      ? `${layout.cardMaxWidth}px`
      : "1fr"
    : `${DEFAULT_CARD_MAX_WIDTH}px`;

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
                display: "grid",
                gridTemplateColumns: `repeat(auto-fill, minmax(${minCol}, ${maxCol}))`,
                gap: CARD_GAP,
                boxSizing: "border-box",
                maxWidth: listMaxWidth,
              }}
            >
              {activeEntries.map((entry) => (
                <EntryCard key={entry.short_name} entry={entry} />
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
