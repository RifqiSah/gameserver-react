import type { GameServerEntry, ParsedSection, ParsedItem } from "../types/gameServer";

interface HoyoAsset {
  version: number;
  suffix: string;
  suffix2?: string;
}

interface HoyoConfig {
  data?: HoyoAsset;
  silence?: HoyoAsset;
  resource?: HoyoAsset;
  asb_base?: HoyoAsset;
  asb?: HoyoAsset;
  lua?: HoyoAsset;
  ifix?: HoyoAsset;
  design?: HoyoAsset;
}

const v = (a?: HoyoAsset) => a?.version ?? "?";

function parseVersionName(short_name: string, entry: GameServerEntry, cfg: HoyoConfig): string {
  switch (short_name.toLowerCase()) {
    case "genshin":
      return `OSRELWin${entry.version}_R${v(cfg.resource)}_S${v(cfg.silence)}_D${v(cfg.data)}`;
    case "hsr":
      return `OSPRODWin${entry.version}_D${v(cfg.design)}_A${v(cfg.asb)}_L${v(cfg.lua)}`;
    case "zzz":
      return `OSPRODWin${entry.version}_R${v(cfg.resource)}_S${v(cfg.silence)}_D${v(cfg.design)}`;
    case "petit":
      return `OSRELWin${entry.version}_R${v(cfg.resource)}_S${v(cfg.silence)}_D${v(cfg.data)}`;
    default:
      return "UNK";
  }
}

export function parseHoyo(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration as unknown as HoyoConfig;
  const items: ParsedItem[] = [];

  items.push({ type: "heading", label: "Version" });

  const version_name = parseVersionName(entry.short_name, entry, cfg);
  items.push({ type: "row", key: version_name, value: "" });

  return items.length > 0 ? [{ items }] : [];
}
