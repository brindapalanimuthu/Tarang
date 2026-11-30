import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { getResults } from "../api";
import SelfPlayChart from "../components/SelfPlayChart";
import { C, F, SHADOW } from "../theme";

export default function Results() {
  const { width } = useWindowDimensions();
  const [log, setLog] = useState<any[]>([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    getResults()
      .then((d) => setLog(d.log ?? []))
      .catch(() => setErr("Can't reach the server."));
  }, []);

  const last = log[log.length - 1];
  return (
    <ScrollView contentContainerStyle={s.wrap}>
      <View style={s.card}>
        <SelfPlayChart log={log} width={width - 76} />
        <Text style={[s.key, { color: C.ok }]}>■ Caught early</Text>
        <Text style={[s.key, { color: C.bad }]}>■ Scammer sneakiness</Text>
        <Text style={[s.key, { color: C.mute }]}>■ False alarms</Text>
      </View>
      {!!err && <Text style={{ color: "#b7791f", fontFamily: F.reg }}>{err}</Text>}
      {last && (
        <Text style={s.note}>
          By round {log.length}, the scammer was sneaky {Math.round(last.sneaky * 100)}% of the time and the keyword
          defender caught {(last.caught_early * 100).toFixed(1)}% early. That is why the defender needs a smarter model.
        </Text>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  wrap: { padding: 18, gap: 14 },
  card: { backgroundColor: C.card, borderRadius: 20, padding: 18, ...SHADOW },
  key: { fontSize: 14, marginTop: 6, fontFamily: F.med },
  note: { color: C.ink, fontSize: 15, lineHeight: 23, fontFamily: F.reg },
});