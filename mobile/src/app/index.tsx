import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import AlertOverlay from "../components/AlertOverlay";
import RiskMeter from "../components/RiskMeter";
import StageChips from "../components/StageChips";
import { useProtection } from "../hooks/useProtection";
import { LANGS, Lang, UI, WARN } from "../i18n";
import { C, F, SHADOW } from "../theme";
import { loadFamily, saveFamily } from "../family";

export default function Home() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("en");
  const [family, setFamily] = useState("");
  const p = useProtection(lang);
  const t = UI[lang];

  useEffect(() => {
    loadFamily().then(setFamily);
  }, []);

  return (
    <ScrollView contentContainerStyle={s.wrap} keyboardShouldPersistTaps="handled">
      <Text style={s.tag}>{t.tag}</Text>

      <View style={s.row}>
        {LANGS.map((l) => (
          <Pressable key={l.code} onPress={() => setLang(l.code)} style={[s.lang, lang === l.code && s.langOn]}>
            <Text style={[s.langTx, lang === l.code && { color: "#fff" }]}>{l.label}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={p.listening ? p.stop : p.start} style={[s.go, p.listening && { backgroundColor: C.bad }]}>
        <Text style={s.goTx}>{p.listening ? t.stop : t.start}</Text>
      </Pressable>

      <View style={s.row}>
        <Pressable style={s.ghost} onPress={() => p.practice("scam")}>
          <Text style={s.ghostTx}>{t.pScam}</Text>
        </Pressable>
        <Pressable style={s.ghost} onPress={() => p.practice("bank")}>
          <Text style={s.ghostTx}>{t.pBank}</Text>
        </Pressable>
      </View>

      <View style={s.card}>
        <Text style={s.label}>{t.family}</Text>
        <TextInput
          value={family}
          onChangeText={(v) => {
            setFamily(v);
            saveFamily(v);
          }}
          placeholder="+91 98765 43210"
          placeholderTextColor={C.mute}
          keyboardType="phone-pad"
          style={s.input}
        />
      </View>

      {!!p.error && <Text style={s.err}>{p.error}</Text>}

      <View style={s.card}>
        <RiskMeter level={p.state.level} risk={p.state.risk} lang={lang} />
        <StageChips stages={p.state.stages} lang={lang} />
      </View>

      <View style={s.card}>
        <Text style={s.tx}>{p.lines.length ? p.lines.join("\n") : t.empty}</Text>
      </View>

      <Pressable onPress={() => router.push("/results")}>
        <Text style={s.link}>{t.results}</Text>
      </Pressable>

      <AlertOverlay visible={p.alerted} message={WARN[lang]} family={family} lang={lang} onDismiss={p.dismiss} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  wrap: { padding: 18, gap: 14 },
  tag: { color: C.mute, fontSize: 15, fontFamily: F.reg },
  row: { flexDirection: "row", gap: 10 },
  lang: { flex: 1, backgroundColor: C.card, padding: 12, borderRadius: 14, alignItems: "center", borderWidth: 1, borderColor: C.line },
  langOn: { backgroundColor: C.ok, borderColor: C.ok },
  langTx: { color: C.ink, fontSize: 17, fontFamily: F.med },
  go: { backgroundColor: C.ok, padding: 20, borderRadius: 20, alignItems: "center", ...SHADOW },
  goTx: { color: "#fff", fontSize: 21, fontFamily: F.bold },
  ghost: { flex: 1, backgroundColor: C.card, padding: 14, borderRadius: 14, alignItems: "center", borderWidth: 1, borderColor: C.line },
  ghostTx: { color: C.ink, fontSize: 14, fontFamily: F.med, textAlign: "center" },
  err: { color: "#b7791f", fontSize: 14, fontFamily: F.reg },
  card: { backgroundColor: C.card, borderRadius: 20, padding: 18, ...SHADOW },
  label: { color: C.mute, fontSize: 14, fontFamily: F.reg },
  tx: { color: C.ink, fontSize: 16, lineHeight: 24, fontFamily: F.reg },
  input: { color: C.ink, fontSize: 20, fontFamily: F.med, borderBottomWidth: 1.5, borderBottomColor: C.line, paddingVertical: 8, marginTop: 8 },
  link: { color: C.ok, fontSize: 16, fontFamily: F.semi, textAlign: "center", padding: 10 },
});