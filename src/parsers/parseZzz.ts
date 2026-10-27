import type { GameServerEntry, ParsedSection, ParsedItem } from "../types/gameServer";
import { toTitleCase } from "../utils/configEntryUtils";

// {
//   design:   { suffix: string, version: number }
//   silence:  { suffix: string, version: number }
//   resource: { suffix: string, version: number }
// }

interface ZzzAsset {
  suffix: string;
  version: number;
}

type ZzzConfig = Record<string, ZzzAsset>;

export function parseZzz(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration as unknown as ZzzConfig;
  const items: ParsedItem[] = [];

  for (const [key, asset] of Object.entries(cfg)) {
    if (asset && typeof asset === "object" && "suffix" in asset) {
      items.push({ type: "heading", label: toTitleCase(key) });
      items.push({ type: "row", key: "Suffix", value: asset.suffix, truncatable: true });
      items.push({ type: "row", key: "Version", value: String(asset.version) });
    }
  }

  return items.length > 0 ? [{ items }] : [];
}
