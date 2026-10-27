export type ServerStatus = "online" | "maintenance" | "offline";

// The raw configuration varies from game to game, each parser has its own shape
// which will cast to their game-specific shape.
export type RawConfigValue =
  | string
  | number
  | null
  | RawConfigValue[]
  | { [key: string]: RawConfigValue };

export interface RawConfiguration {
  [key: string]: RawConfigValue;
}

export interface HotfixHash {
  hash: string;
  version: string;
}

// One entry from the API response "data" array.
// Note: The "group" field is used for tab grouping.
export interface GameServerEntry {
  short_name: string;
  long_name: string;
  version: string;
  pre_version: string | null;
  server: 0 | 1;
  patch_time: string;
  hotfix_hash: HotfixHash[];
  group: string;
  configuration: RawConfiguration;
}

export interface GameServerApiResponse {
  success: boolean;
  data: GameServerEntry[];
  message: string;
}

export type GroupedEntries = Record<string, GameServerEntry[]>;

export interface GameTabItem {
  key: string;
  label: string;
}

// Game parsers (parseWuwa, parseGenshin, etc.) convert the raw "configuration"
// into a ParsedSection array ready for rendering ConfigSection.
// EntryCard doesn't need to know what game it is — just render the ParsedSection.

// Key-value aligned rows, with optional truncate + copy keys.
export interface ParsedRow {
  type: "row";
  key: string;
  value: string;
  truncatable?: boolean;
}

// Heading section (Lang Version, HD, SD, etc.).
export interface ParsedHeading {
  type: "heading";
  label: string;
}

// Divider for visual distance between groups.
export interface ParsedDivider {
  type: "divider";
}

export type ParsedItem = ParsedRow | ParsedHeading | ParsedDivider;

// One visual block in the card: optional title (e.g., tier "HD") +
// an array of items rendered sequentially.
export interface ParsedSection {
  title?: string;
  items: ParsedItem[];
}
