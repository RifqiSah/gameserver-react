
import semver from "semver";

interface PreDownloadBadgeProps {
  version: string;
  pre_version?: string | null;
}

export default function PreDownloadBadge({
  version,
  pre_version,
}: PreDownloadBadgeProps) {
  if (
    !pre_version ||
    !semver.valid(version) ||
    !semver.valid(pre_version) ||
    !semver.gt(pre_version, version)
  ) {
    return null;
  }

  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 500,
        color: "#7c9cff",
        background: "rgba(124,156,255,0.12)",
        padding: "3px 9px",
        borderRadius: 5,
        whiteSpace: "nowrap",
      }}
    >
      Pre {pre_version}
    </span>
  );
}
