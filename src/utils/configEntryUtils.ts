export const INDENT_STEP = 14;
export const ROW_PADDING_Y = 3;
export const TRUNCATE_LENGTH = 12;

export function toTitleCase(str: string): string {
  return str
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function truncateValue(raw: string): string {
  if (raw.length <= TRUNCATE_LENGTH) return raw;
  return `${raw.slice(0, TRUNCATE_LENGTH)}...`;
}

export function labelColor(depth: number): string {
  return depth === 0 ? "#cfcdc4" : "#5f5e5a";
}

export function labelWeight(depth: number): "normal" | "bold" | 400 | 600 {
  return depth === 0 ? 600 : 400;
}