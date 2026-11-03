import type { GameServerEntry, ParsedSection, ParsedItem } from "../types/gameServer";

interface DnServerFlags {
  new: number;
  open: number;
}

interface DnConfig {
  ip?: string[];
  server_flags?: DnServerFlags;
  patchConfigList?: string;
}

// function serverFlagLabel(value: number): string {
//   if (value === 1) return "Open";
//   if (value === 0) return "Closed";
//   return "N/A";
// }

export function parseDragonNest(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration as unknown as DnConfig;
  const items: ParsedItem[] = [];

  // Patch config URL (truncate — very longg)
  if (cfg.patchConfigList) {
    items.push({ type: "heading", label: 'Config List' });
    items.push({
      type: "row",
      key: "Patch Config",
      value: cfg.patchConfigList,
      truncatable: true,
    });
  }

  // IP list
  if (cfg.ip && cfg.ip.length > 0) {
    items.push({ type: "divider" });
    items.push({ type: "heading", label: `${cfg.ip.length} Servers` });
    for (const address of cfg.ip) {
      items.push({ type: "row", key: address, value: "" });
    }
  }

  // Server flags
  // if (cfg.server_flags) {
  //   items.push({ type: "divider" });
  //   items.push({
  //     type: "row",
  //     key: "New Server",
  //     value: serverFlagLabel(cfg.server_flags.new),
  //   });
  //   items.push({
  //     type: "row",
  //     key: "Open Server",
  //     value: serverFlagLabel(cfg.server_flags.open),
  //   });
  // }

  return items.length > 0 ? [{ items }] : [];
}
