import type {
  GameServerEntry,
  ParsedSection,
  ParsedItem,
} from "../types/gameServer";
import { toTitleCase } from "../utils/configEntryUtils";

// {
//   tiers: {
//     hd:     { video_version: { sha, update_time } | null, resource_version }
//     sd:     { ... }
//     uhd:    { ... }
//     common: { video_version: null, resource_version }
//   }
//   lang_version: [{ name, version }, ...]
//   launcher_version: string
//   aggregate_version: string
// }

// Output: one ParsedSection per tier (HD/SD/UHD/Common) + one section
// for lang_version + one section for other version strings.

interface VideoVersion {
  sha: string;
  update_time: number;
}

interface OptionalResource {
  name: string;
  version: string;
}

interface TierConfig {
  video_version: VideoVersion | null;
  resource_version: string;
  optional_resource_version?: OptionalResource[];
}

interface WuwaTiers {
  hd?: TierConfig;
  sd?: TierConfig;
  uhd?: TierConfig;
  common?: TierConfig;
}

interface LangVersionItem {
  name: string;
  version: string;
}

interface WuwaConfig {
  tiers?: WuwaTiers;
  lang_version?: LangVersionItem[];
  launcher_version?: string;
  aggregate_version?: string;
}

function parseTier(name: string, tier: TierConfig): ParsedSection {
  const items: ParsedItem[] = [];

  items.push({ type: "row", key: "Resource Version", value: tier.resource_version });

  // if (tier.video_version) {
  //   items.push({ type: "heading", label: "Video Version" });
  //   items.push({
  //     type: "row",
  //     key: "SHA",
  //     value: tier.video_version.sha,
  //     truncatable: true,
  //   });
  //   items.push({
  //     type: "row",
  //     key: "Update Time",
  //     value: String(tier.video_version.update_time),
  //   });
  // }

  // if (tier.optional_resource_version) {
  //   items.push({ type: "heading", label: "Optional Resource Version" });
  //   for (const opt of tier.optional_resource_version) {
  //     items.push({
  //       type: "row",
  //       key: opt.name,
  //       value: opt.version,
  //       truncatable: true,
  //     })
  //   }
  // }

  return { title: name.toUpperCase(), items };
}

export function parseWuwa(entry: GameServerEntry): ParsedSection[] {
  const cfg = entry.configuration as unknown as WuwaConfig;
  const sections: ParsedSection[] = [];

  // 1. Tier sections (HD, SD, UHD, Common)
  if (cfg.tiers) {
    const tierOrder: Array<keyof WuwaTiers> = ["common", "sd", "hd", "uhd"];
    for (const key of tierOrder) {
      const tier = cfg.tiers[key];
      if (tier) {
        sections.push(parseTier(key, tier));
      }
    }
  }

  // 2. Lang version section
  if (cfg.lang_version && cfg.lang_version.length > 0) {
    const items: ParsedItem[] = [];
    items.push({ type: "heading", label: "Lang Version" });
    for (const lang of cfg.lang_version) {
      items.push({ type: "row", key: lang.name.toUpperCase(), value: lang.version });
    }
    sections.push({ items });
  }

  // 3. Another version string (launcher_version, aggregate_version, etc.)
  const versionKeys: Array<keyof WuwaConfig> = ["launcher_version", "aggregate_version"];
  const versionItems: ParsedItem[] = [];
  for (const key of versionKeys) {
    const val = cfg[key];
    if (typeof val === "string") {
      versionItems.push({ type: "row", key: toTitleCase(key), value: val });
    }
  }
  if (versionItems.length > 0) {
    sections.push({ items: versionItems });
  }

  return sections;
}
