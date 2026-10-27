import type { GameServerEntry, ParsedSection, ParsedItem } from "../types/gameServer";
import { toTitleCase } from "../utils/configEntryUtils";

// {
//   data:     { suffix: string, version: number }
//   silence:  { suffix: string, version: number }
//   resource: { suffix: string, version: number }
// }

interface GenshinAsset {
  suffix: string;
  version: number;
}

interface GenshinConfig {
  data?: GenshinAsset;
  silence?: GenshinAsset;
  resource?: GenshinAsset;
}

function parseAsset(label: string, asset: GenshinAsset): ParsedItem[] {
  return [
    { type: "heading", label },
    { type: "row", key: "Suffix", value: asset.suffix, truncatable: true },
    { type: "row", key: "Version", value: String(asset.version) },
  ];
}

export function parseGenshin(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration as unknown as GenshinConfig;
  const items: ParsedItem[] = [];

  const assetKeys: Array<keyof GenshinConfig> = ["data", "silence", "resource"];
  for (const key of assetKeys) {
    const asset = cfg[key];
    if (asset) {
      items.push(...parseAsset(toTitleCase(key), asset));
    }
  }

  return items.length > 0 ? [{ items }] : [];
}
