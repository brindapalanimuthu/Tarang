import { useCallback, useRef, useState } from "react";
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder } from "expo-audio";
import * as Speech from "expo-speech";
import * as Haptics from "expo-haptics";
import { Analysis, resetSession, sendChunk, sendText } from "../api";
import { LANGS, Lang, PRACTICE, WARN } from "../i18n";

const CHUNK_MS = 5000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const EMPTY: Analysis = { stages: [], risk: 0, level: "safe", alert: false };

export function useProtection(lang: Lang) {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const sid = useRef(Math.random().toString(36).slice(2)).current;
  const live = useRef(false);
  const running = useRef(false);
  const warned = useRef(false);
  const langRef = useRef(lang);
  langRef.current = lang;

  const [listening, setListening] = useState(false);
  const [state, setState] = useState<Analysis>(EMPTY);
  const [lines, setLines] = useState<string[]>([]);
  const [alerted, setAlerted] = useState(false);
  const [error, setError] = useState("");

  const apply = useCallback((r: Analysis) => {
    if (r.error) setError(r.error);
    if (r.text) setLines((l) => [...l, r.text as string]);
    setState({ stages: r.stages, risk: r.risk, level: r.level, alert: r.alert });
    if (r.alert && !warned.current) {
      warned.current = true;
      setAlerted(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const l = LANGS.find((x) => x.code === langRef.current)!;
      Speech.speak(WARN[l.code], { language: l.speech });
    }
  }, []);

  const reset = useCallback(async () => {
    warned.current = false;
    setAlerted(false);
    setLines([]);
    setError("");
    setState(EMPTY);
    try {
      await resetSession(sid);
    } catch {
      setError("Can't reach the server. Check the API address in src/config.ts and your Wi-Fi.");
    }
  }, [sid]);

  const start = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    try {
      const perm = await AudioModule.requestRecordingPermissionsAsync();
      if (!perm.granted) {
        setError("Microphone permission is needed.");
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      try { await recorder.stop(); } catch {} // clear any stale session
      await reset();
      live.current = true;
      setListening(true);
      while (live.current) {
        await recorder.prepareToRecordAsync();
        recorder.record();
        for (let t = 0; t < CHUNK_MS && live.current; t += 250) await sleep(250);
        await recorder.stop();
        const uri = recorder.uri;
        if (uri) {
          sendChunk(sid, langRef.current, uri)
            .then(apply)
            .catch((e) => setError("Upload failed: " + String(e)));
        }
      }
    } catch (e) {
      setError(String(e));
      try { await recorder.stop(); } catch {}
    } finally {
      running.current = false;
      live.current = false;
      setListening(false);
    }
  }, [apply, recorder, reset, sid]);

  const stop = useCallback(() => {
    live.current = false;
  }, []);

  const practice = useCallback(
    async (kind: "scam" | "bank") => {
      live.current = false;
      await reset();
      for (const line of PRACTICE[kind]) {
        setLines((l) => [...l, line]);
        try {
          apply(await sendText(sid, line));
        } catch {
          setError("Can't reach the server.");
          return;
        }
        await sleep(2500);
      }
    },
    [apply, reset, sid]
  );

  const dismiss = useCallback(() => {
    Speech.stop();
    setAlerted(false);
  }, []);

  return { listening, state, lines, alerted, error, start, stop, practice, dismiss };
}