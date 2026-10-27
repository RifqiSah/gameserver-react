import type { GameServerEntry, ParsedSection } from "../types/gameServer";
import { parseWuwa } from "./parseWuwa";
import { parseGenshin } from "./parseGenshin";
import { parseHsr } from "./parseHsr";
import { parseDragonNest } from "./parseDragonNest";
import { parseZzz } from "./parseZzz";
import { parseGeneric } from "./parseGeneric";

// parseConfiguration — main switch.

export function parseConfiguration(entry: GameServerEntry): ParsedSection[] {
  switch (entry.group) {
    case "wuwa":
      return parseWuwa(entry);
    case "genshin":
      return parseGenshin(entry);
    case "hsr":
      return parseHsr(entry);
    case "dn":
      return parseDragonNest(entry);
    case "zzz":
      return parseZzz(entry);
    default:
      // New games that don't yet have a dedicated parser (dna, akef, etc.)
      // will be rendered as generic key-values ​​by parseGeneric.
      return parseGeneric(entry);
  }
}
