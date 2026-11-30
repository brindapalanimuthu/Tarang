import { useEffect, useRef, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { C, F } from "../theme";
import { alertFamily } from "../family";
import { Lang, UI } from "../i18n";

type Props = { visible: boolean; message: string; family: string; lang: Lang; onDismiss: () => void };

export default function AlertOverlay({ visible, message, family, lang, onDismiss }: Props) {
  const t = UI[lang];
  const [n, setN] = useState(10);
  const [status, setStatus] = useState("");
  const fired = useRef(false);

  const fire = () => {
    fired.current = true;
    alertFamily(family).then((r) =>
      setStatus(r === "sent" ? t.sent : r === "cancelled" ? t.notSent : r)
    );
  };

  useEffect(() => {
    if (!visible) {
      setN(10);
      setStatus("");
      fired.current = false;
      return;
    }
    const id = setInterval(() => setN((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(id);
  }, [visible]);

  useEffect(() => {
    if (visible && n === 0 && !fired.current) fire();
  }, [n, visible]);

  const sendNow = () => {
    setN(0);
    if (!fired.current) fire();
  };

  return (
    <Modal visible={visible} animationType="fade" statusBarTranslucent>
      <View style={s.wrap}>
        <Text style={s.icon}>⚠️</Text>
        <Text style={s.msg}>{message}</Text>
        <Text style={s.family}>{status || (n > 0 ? t.counting(n) : t.opening)}</Text>
        {n > 0 && (
          <Pressable style={s.ghost} onPress={sendNow}>
            <Text style={s.ghostTx}>{t.alertNow}</Text>
          </Pressable>
        )}
        <Pressable style={s.btn} onPress={onDismiss}>
          <Text style={s.btnTx}>{t.genuine}</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: C.badSoft, alignItems: "center", justifyContent: "center", padding: 28, gap: 22 },
  icon: { fontSize: 64 },
  msg: { color: C.badInk, fontSize: 28, fontFamily: F.bold, textAlign: "center", lineHeight: 38 },
  family: { color: C.ink, fontSize: 16, fontFamily: F.reg, textAlign: "center" },
  ghost: { borderWidth: 2, borderColor: C.bad, paddingVertical: 12, paddingHorizontal: 22, borderRadius: 16 },
  ghostTx: { color: C.badInk, fontSize: 17, fontFamily: F.semi },
  btn: { backgroundColor: C.bad, paddingVertical: 16, paddingHorizontal: 26, borderRadius: 16 },
  btnTx: { color: "#fff", fontSize: 18, fontFamily: F.semi },
});