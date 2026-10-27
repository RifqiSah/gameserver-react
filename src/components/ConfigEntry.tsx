import React, { useState } from "react";
import {
  INDENT_STEP,
  ROW_PADDING_Y,
  TRUNCATE_LENGTH,
  toTitleCase,
  truncateValue,
  labelColor,
  labelWeight,
} from "../utils/configEntryUtils";

type ConfigPrimitive = string | number;
type ConfigValue =
  | ConfigPrimitive
  | ConfigValue[]
  | { [key: string]: ConfigValue };

interface ConfigEntryProps {
  label: string;
  value: ConfigValue;
  depth?: number;
}

function isPlainObject(value: ConfigValue): value is Record<string, ConfigValue> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isArray(value: ConfigValue): value is ConfigValue[] {
  return Array.isArray(value);
}

interface LangVersionItem {
  name: string;
  version: string;
}

function isLangVersionArray(value: unknown): value is LangVersionItem[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (v) => typeof v === "object" && v !== null && "name" in v && "version" in v
    )
  );
}

// Small copy button. The local state "copied" is used to provide feedback
// momentarily (the icon changes to a check mark) after a successful copy.
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Just ignore it if the clipboard API fails -- the button just doesn't
      // provide feedback, it doesn't need to crash the app.
    }
  }

  return (
    <button
      onClick={handleCopy}
      title="Copy"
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

// Key-value rows are aligned left-right. truncatable={true} truncates values
// longer than TRUNCATE_LENGTH and inserts a CopyButton.
function KeyValueRow({
  keyLabel,
  displayValue,
  depth,
  keyColor,
  keyWeight,
  truncatable = false,
}: {
  keyLabel: string;
  displayValue: string;
  depth: number;
  keyColor: string;
  keyWeight: React.CSSProperties["fontWeight"];
  truncatable?: boolean;
}) {
  const isLong = truncatable && displayValue.length > TRUNCATE_LENGTH;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingLeft: depth * INDENT_STEP,
        paddingTop: ROW_PADDING_Y,
        paddingBottom: ROW_PADDING_Y,
      }}
    >
      <span style={{ fontSize: 12, color: keyColor, fontWeight: keyWeight, flexShrink: 0 }}>
        {keyLabel}
      </span>
      <span style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
        <span style={{ fontSize: 12, color: "#d3d1c7", fontFamily: "monospace" }}>
          {isLong ? truncateValue(displayValue) : displayValue}
        </span>
        {isLong && <CopyButton text={displayValue} />}
      </span>
    </div>
  );
}

function SectionHeading({ label, depth }: { label: string; depth: number }) {
  return (
    <div
      style={{
        paddingLeft: depth * INDENT_STEP,
        paddingTop: ROW_PADDING_Y,
        paddingBottom: ROW_PADDING_Y,
        fontSize: 12,
        color: labelColor(depth),
        fontWeight: labelWeight(depth),
      }}
    >
      {label}
    </div>
  );
}

export default function ConfigEntry({ label, value, depth = 0 }: ConfigEntryProps) {
  const displayLabel = toTitleCase(label);

  // Case 1: array of object with shape {name, version} -- example
  // real: lang_version: [{name: "en", version: "3.4.16"}, ...].
  if (isLangVersionArray(value)) {
    return (
      <div style={{ marginTop: depth === 0 ? 6 : 2 }}>
        <SectionHeading label={displayLabel} depth={depth} />
        {value.map((item) => (
          <KeyValueRow
            key={item.name}
            keyLabel={item.name.toUpperCase()}
            displayValue={item.version}
            depth={depth}
            keyColor={labelColor(depth + 1)}
            keyWeight={labelWeight(depth + 1)}
          />
        ))}
      </div>
    );
  }

  // Case 2: generic array (not lang_version), e.g. array of strings.
  if (isArray(value)) {
    return (
      <div style={{ marginTop: depth === 0 ? 6 : 2 }}>
        <SectionHeading label={displayLabel} depth={depth} />
        {value.map((item, idx) => (
          <ConfigEntry key={idx} label={`[${idx}]`} value={item} depth={depth} />
        ))}
      </div>
    );
  }

  // Case 3: regular object (not an array), e.g., video_version --
  // one line aligned left and right, long value truncated and copied.
  if (isPlainObject(value)) {
    return (
      <div style={{ marginTop: depth === 0 ? 6 : 2 }}>
        <SectionHeading label={displayLabel} depth={depth} />
        {Object.entries(value).map(([key, val]) => (
          <KeyValueRow
            key={key}
            keyLabel={toTitleCase(key)}
            displayValue={String(val)}
            depth={depth}
            keyColor={labelColor(depth + 1)}
            keyWeight={labelWeight(depth + 1)}
            truncatable
          />
        ))}
      </div>
    );
  }

  // Case 4: primitive (string/number) at top-level.
  return (
    <KeyValueRow
      keyLabel={displayLabel}
      displayValue={String(value)}
      depth={depth}
      keyColor={labelColor(depth)}
      keyWeight={labelWeight(depth)}
      truncatable
    />
  );
}