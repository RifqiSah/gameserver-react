import { useState } from "react";
import type { ParsedSection, ParsedItem } from "../types/gameServer";
import { ROW_PADDING_Y, truncateValue, TRUNCATE_LENGTH } from "../utils/configEntryUtils";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore if clipboard API is not available
    }
  }

  return (
    <button
      onClick={handleCopy}
      title="Copy full value"
      style={{
        flexShrink: 0,
        marginLeft: 6,
        padding: "2px 6px",
        fontSize: 11,
        color: copied ? "#5dcaa5" : "#888780",
        background: "transparent",
        border: "1px solid #2a2c36",
        borderRadius: 4,
        cursor: "pointer",
      }}
    >
      {copied ? "✓" : "copy"}
    </button>
  );
}

function RenderedRow({ item }: { item: Extract<ParsedItem, { type: "row" }> }) {
  const isLong = item.truncatable === true && item.value.length > TRUNCATE_LENGTH;
  const displayValue = isLong ? truncateValue(item.value) : item.value;

  // Lines without keys (e.g. IP addresses in Dragon Nest) — just full-width values
  if (!item.key) {
    return (
      <div
        style={{
          paddingTop: ROW_PADDING_Y,
          paddingBottom: ROW_PADDING_Y,
          fontSize: 12,
          color: "#d3d1c7",
          fontFamily: "monospace",
        }}
      >
        {item.value}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: ROW_PADDING_Y,
        paddingBottom: ROW_PADDING_Y,
      }}
    >
      <span style={{ fontSize: 12, color: "#5f5e5a", flexShrink: 0 }}>{item.key}</span>
      <span style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
        <span style={{ fontSize: 12, color: "#d3d1c7", fontFamily: "monospace" }}>
          {displayValue}
        </span>
        {isLong && <CopyButton text={item.value} />}
      </span>
    </div>
  );
}

function RenderedItem({ item }: { item: ParsedItem }) {
  switch (item.type) {
    case "heading":
      return (
        <div
          style={{
            paddingTop: ROW_PADDING_Y,
            paddingBottom: ROW_PADDING_Y,
            fontSize: 12,
            color: "#cfcdc4",
            fontWeight: 600,
          }}
        >
          {item.label}
        </div>
      );
    case "divider":
      return <div style={{ height: 8 }} />;
    case "row":
      return <RenderedRow item={item} />;
  }
}

interface ConfigSectionProps {
  sections: ParsedSection[];
}

export default function ConfigSection({ sections }: ConfigSectionProps) {
  if (sections.length === 0) return null;

  return (
    <div style={{ borderTop: "1px solid #23252e", marginTop: 10, paddingTop: 6 }}>
      {sections.map((section, idx) => (
        <div key={idx}>
          {/* Section title (e.g. tier name: HD, SD, UHD) */}
          {section.title && (
            <div
              style={{
                fontSize: 11,
                color: "#378add",
                fontWeight: 600,
                letterSpacing: "0.05em",
                paddingTop: idx > 0 ? 8 : 0,
                paddingBottom: 2,
              }}
            >
              {section.title}
            </div>
          )}

          {/* Separation line between sections (except the first one) */}
          {idx > 0 && !section.title && (
            <div style={{ borderTop: "1px solid #1e2028", margin: "8px 0" }} />
          )}

          {section.items.map((item, itemIdx) => (
            <RenderedItem key={itemIdx} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}
