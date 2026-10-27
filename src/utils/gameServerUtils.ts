import type {
  GameServerEntry,
  GroupedEntries,
  GameTabItem,
  ServerStatus,
} from "../types/gameServer";

export const GAME_DISPLAY_NAME: Record<string, string> = {
  dn: "Dragon Nest",
};

export function groupByGame(entries: GameServerEntry[]): GroupedEntries {
  const groups: GroupedEntries = {};
  for (const entry of entries) {
    const key = entry.group;
    if (!groups[key]) groups[key] = [];
    groups[key].push(entry);
  }
  return groups;
}

export function getGameDisplayName(gameKey: string, entries: GameServerEntry[]): string {
  if (GAME_DISPLAY_NAME[gameKey]) return GAME_DISPLAY_NAME[gameKey];
  return entries[0]?.long_name ?? gameKey;
}

export function buildGameTabList(groups: GroupedEntries): GameTabItem[] {
  return Object.entries(groups).map(([key, entries]) => ({
    key,
    label: getGameDisplayName(key, entries),
  }));
}

export function getServerStatus(entry: GameServerEntry): ServerStatus {
  return entry.server === 1 ? "online" : "maintenance";
}

export function formatPatchDate(iso: string): string {
  return new Date(iso).toLocaleString("id-ID", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
