import type { GameServerEntry, ParsedSection, ParsedItem } from "../types/gameServer";
import { toTitleCase } from "../utils/configEntryUtils";

// {
//   asb:      { suffix, suffix2, version }
//   lua:      { suffix, suffix2, version }
//   ifix:     { suffix, suffix2, version }
//   design:   { suffix, suffix2, version }
//   asb_base: { suffix, suffix2, version }
// }

interface HsrAsset {
  suffix: string;
  suffix2?: string;
  version: number;
}

type HsrConfig = Record<string, HsrAsset>;

function parseAsset(label: string, asset: HsrAsset): ParsedItem[] {
  const items: ParsedItem[] = [{ type: "heading", label }];

  items.push({ type: "row", key: "Suffix", value: asset.suffix, truncatable: true });
  if (asset.suffix2) {
    items.push({ type: "row", key: "Suffix 2", value: asset.suffix2, truncatable: true });
  }
  items.push({ type: "row", key: "Version", value: String(asset.version) });

  return items;
}

export function parseHsr(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration as unknown as HsrConfig;
  const items: ParsedItem[] = [];

  for (const [key, asset] of Object.entries(cfg)) {
    if (asset && typeof asset === "object" && "version" in asset) {
      items.push(...parseAsset(toTitleCase(key), asset));
    }
  }

  return items.length > 0 ? [{ items }] : [];
}
