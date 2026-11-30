import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SMS from "expo-sms";

const KEY = "family_number";

export const loadFamily = async () => (await AsyncStorage.getItem(KEY)) ?? "";
export const saveFamily = (n: string) => AsyncStorage.setItem(KEY, n.trim());

export async function alertFamily(number: string): Promise<string> {
  if (!number) return "No family number saved.";
  const msg =
    "Tarang alert: I may be getting a scam call right now. " +
    "Someone is asking for money or threatening arrest. Please call me.";
  if (Platform.OS === "web") {
    (window as any).location.href = `sms:${number}?body=${encodeURIComponent(msg)}`;
    return "Family alert prepared (SMS opens on phones; on a laptop this is a demo).";
  }
  if (!(await SMS.isAvailableAsync())) return "SMS is not available on this phone.";
  const { result } = await SMS.sendSMSAsync([number], msg);
  return result; // "sent" | "cancelled" | "unknown"
}