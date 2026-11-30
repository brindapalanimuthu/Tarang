import { Platform } from "react-native";
import { API_URL } from "./config";
import { File } from "expo-file-system";

export type Analysis = {
  stages: string[];
  risk: number;
  level: "safe" | "watch" | "scam";
  alert: boolean;
  text?: string;
  error?: string | null;
};

async function postJson(path: string, body: object) {
  const r = await fetch(API_URL + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return r.json();
}

export const resetSession = (sid: string) => postJson("/api/reset", { sid });

export const sendText = (sid: string, text: string): Promise<Analysis> =>
  postJson("/api/text", { sid, text });

export async function sendChunk(
  sid: string,
  lang: string,
  uri: string
): Promise<Analysis> {
  const form = new FormData();
  form.append("sid", sid);
  form.append("lang", lang);

  if (Platform.OS === "web") {
    // Browsers need the recorded audio as a Blob
    const blob = await (await fetch(uri)).blob();
    const ext = blob.type.includes("mp4")
      ? "m4a"
      : blob.type.includes("ogg")
      ? "ogg"
      : "webm";
    form.append("audio", blob, `chunk.${ext}`);
  } else {
    form.append("audio", new File(uri) as any, "chunk.m4a");
  }

  const r = await fetch(API_URL + "/api/chunk", { method: "POST", body: form });
  return r.json();
}

export const getResults = () =>
  fetch(API_URL + "/api/results").then((r) => r.json());