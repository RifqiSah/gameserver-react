import axios from "axios";
import type { GameServerApiResponse, GameServerEntry } from "../types/gameServer";

const apiClient = axios.create({
  baseURL: "https://api.rifqisah.com/v1/shorekeeper",
  timeout: 8000,
});

export async function fetchGameServers(): Promise<GameServerEntry[]> {
  try {
    const response = await apiClient.get<GameServerApiResponse>("/server");
    const { success, data, message } = response.data;

    if (!success) {
      throw new Error(message || "API returned success: false");
    }

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        throw new Error(
          `Server responded with error (${error.response.status}): ${error.response.statusText}`
        );
      }
      if (error.request) {
        throw new Error("No response from server. Check your internet connection.");
      }
    }
    throw error;
  }
}
