import type {
  GameServerEntry,
  ParsedSection,
  ParsedItem,
  RawConfigValue,
} from "../types/gameServer";
import { toTitleCase, TRUNCATE_LENGTH } from "../utils/configEntryUtils";

function flattenValue(value: RawConfigValue, depth = 0): ParsedItem[] {
  if (value === null) return [];

  if (typeof value === "string" || typeof value === "number") {
    return [
      {
        type: "row",
        key: "",
        value: String(value),
        truncatable: String(value).length > TRUNCATE_LENGTH,
      },
    ];
  }

  if (Array.isArray(value)) return [];

  // object
  const items: ParsedItem[] = [];
  for (const [k, v] of Object.entries(value)) {
    if (v === null) continue;
    if (typeof v === "string" || typeof v === "number") {
      items.push({
        type: "row",
        key: toTitleCase(k),
        value: String(v),
        truncatable: String(v).length > TRUNCATE_LENGTH,
      });
    } else if (!Array.isArray(v) && typeof v === "object") {
      if (depth < 2) {
        items.push({ type: "heading", label: toTitleCase(k) });
        items.push(...flattenValue(v, depth + 1));
      }
    }
  }
  return items;
}

export function parseGeneric(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration;
  if (!cfg || Object.keys(cfg).length === 0) return [];

  const items: ParsedItem[] = [];

  for (const [key, value] of Object.entries(cfg)) {
    if (value === null) continue;

    if (typeof value === "string" || typeof value === "number") {
      items.push({
        type: "row",
        key: toTitleCase(key),
        value: String(value),
        truncatable: String(value).length > TRUNCATE_LENGTH,
      });
    } else if (!Array.isArray(value) && typeof value === "object") {
      items.push({ type: "heading", label: toTitleCase(key) });
      items.push(...flattenValue(value));
    }
  }

  return [{ items }];
}
