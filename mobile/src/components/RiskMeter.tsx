import { StyleSheet, Text, View } from "react-native";
import { C, F } from "../theme";
import { Lang, UI } from "../i18n";

const COLOR = { safe: C.ok, watch: C.warn, scam: C.bad } as const;

export default function RiskMeter({ level, risk, lang }: { level: "safe" | "watch" | "scam"; risk: number; lang: Lang }) {
  const color = COLOR[level];
  return (
    <View>
      <Text style={[s.label, { color }]}>{UI[lang].levels[level]}</Text>
      <View style={s.track}>
        <View style={[s.fill, { width: `${Math.round(risk * 100)}%` as any, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  label: { fontSize: 28, fontFamily: F.bold },
  track: { height: 12, backgroundColor: C.chip, borderRadius: 6, overflow: "hidden", marginTop: 10 },
  fill: { height: "100%", borderRadius: 6 },
});