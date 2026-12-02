import type { GameServerEntry, ParsedSection } from "../types/gameServer";
import { parseWuwa } from "./parseWuwa";
import { parseHoyo } from "./parseHoyo";
import { parseDragonNest } from "./parseDragonNest";
import { parseGeneric } from "./parseGeneric";

// parseConfiguration — main switch.

export function parseConfiguration(entry: GameServerEntry): ParsedSection[] {
  switch (entry.group) {
    case "wuwa":
      return parseWuwa(entry);
    case "hoyo":
      return parseHoyo(entry);
    case "dn":
      return parseDragonNest(entry);
    default:
      // New games that don't yet have a dedicated parser (dna, akef, etc.)
      // will be rendered as generic key-values ​​by parseGeneric.
      return parseGeneric(entry);
  }
}
