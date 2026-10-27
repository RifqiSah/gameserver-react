import { useState, useEffect, useMemo } from "react";
import { fetchGameServers } from "../api/gameServerApi";
import { groupByGame, buildGameTabList } from "../utils/gameServerUtils";
import type { GameServerEntry, GameTabItem } from "../types/gameServer";

interface UseGameServersResult {
  loading: boolean;
  error: string | null;
  gameTabs: GameTabItem[];
  activeGameKey: string | null;
  setActiveGameKey: (key: string) => void;
  activeEntries: GameServerEntry[];
  refresh: () => Promise<void>;
}

export function useGameServers(): UseGameServersResult {
  const [rawEntries, setRawEntries] = useState<GameServerEntry[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeGameKey, setActiveGameKey] = useState<string | null>(null);

  async function loadData(): Promise<void> {
    setLoading(true);
    setError(null);
    try {
      const entries = await fetchGameServers();
      setRawEntries(entries);

      setActiveGameKey((current) => {
        if (current !== null) return current;
        const groups = groupByGame(entries);
        return Object.keys(groups)[0] ?? null;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const groups = useMemo(() => {
    if (!rawEntries) return {};
    return groupByGame(rawEntries);
  }, [rawEntries]);

  const gameTabs = useMemo(() => buildGameTabList(groups), [groups]);

  const activeEntries = activeGameKey ? groups[activeGameKey] ?? [] : [];

  return {
    loading,
    error,
    gameTabs,
    activeGameKey,
    setActiveGameKey,
    activeEntries,
    refresh: loadData,
  };
}
