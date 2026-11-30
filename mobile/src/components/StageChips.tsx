import { StyleSheet, Text, View } from "react-native";
import { C, F } from "../theme";
import { Lang, UI } from "../i18n";

const KEYS = ["authority", "threat", "isolation", "money"] as const;

export default function StageChips({ stages, lang }: { stages: string[]; lang: Lang }) {
  return (
    <View style={s.row}>
      {KEYS.map((key) => {
        const hit = stages.includes(key);
        return (
          <View key={key} style={[s.chip, hit && { backgroundColor: C.bad }]}>
            <Text style={[s.tx, hit && { color: "#fff" }]}>{UI[lang].stages[key]}</Text>
          </View>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 },
  chip: { backgroundColor: C.chip, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99 },
  tx: { color: C.mute, fontSize: 14, fontFamily: F.med },
});