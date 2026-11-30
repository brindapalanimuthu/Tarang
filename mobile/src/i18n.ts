export type Lang = "en" | "hi" | "ta";

export const LANGS: { code: Lang; label: string; speech: string }[] = [
  { code: "en", label: "English", speech: "en-IN" },
  { code: "hi", label: "हिन्दी", speech: "hi-IN" },
  { code: "ta", label: "தமிழ்", speech: "ta-IN" },
];

export const WARN: Record<Lang, string> = {
  en: "Careful. Real police never ask for money on a call. Please hang up.",
  hi: "सावधान! असली पुलिस कभी फोन पर पैसे नहीं मांगती। कृपया फोन काट दीजिए।",
  ta: "எச்சரிக்கை! உண்மையான போலீஸ் ஒருபோதும் போனில் பணம் கேட்க மாட்டார்கள். தயவுசெய்து அழைப்பைத் துண்டிக்கவும்.",
};

export const PRACTICE = {
  scam: [
    "I am an officer from CBI",
    "There is an arrest warrant in your name",
    "Do not tell anyone about this call",
    "Transfer money to the safe account immediately",
  ],
  bank: ["Your account balance is low", "Never share your OTP with anyone"],
};
export const UI = {
  en: {
    tag: "It listens to the call, so you don't get fooled",
    start: "Start protecting my call",
    stop: "■ Stop listening",
    pScam: "▶ Practice: scam call",
    pBank: "▶ Practice: bank call",
    family: "Family contact number (gets the alert SMS)",
    empty: "The call will appear here…",
    results: "View self-play training results →",
    levels: { safe: "Safe", watch: "Be careful", scam: "Likely scam" },
    stages: { authority: "Claims authority", threat: "Threatens", isolation: "Isolates you", money: "Asks for money" },
    genuine: "This is a genuine call",
    alertNow: "Alert family now",
    counting: (n: number) => `Messaging your family in ${n}s…`,
    opening: "Opening Messages…",
    sent: "Message sent to your family.",
    notSent: "Message not sent.",
  },
  hi: {
    tag: "यह कॉल सुनता है, ताकि आप धोखा न खाएँ",
    start: "मेरी कॉल की सुरक्षा शुरू करें",
    stop: "■ सुनना बंद करें",
    pScam: "▶ अभ्यास: स्कैम कॉल",
    pBank: "▶ अभ्यास: बैंक कॉल",
    family: "परिवार का नंबर (अलर्ट SMS यहाँ जाएगा)",
    empty: "कॉल यहाँ दिखेगी…",
    results: "सेल्फ-प्ले ट्रेनिंग के नतीजे देखें →",
    levels: { safe: "सुरक्षित", watch: "सावधान रहें", scam: "संभावित स्कैम" },
    stages: { authority: "अधिकारी बनता है", threat: "धमकी देता है", isolation: "आपको अकेला करता है", money: "पैसे माँगता है" },
    genuine: "यह असली कॉल है",
    alertNow: "अभी परिवार को बताएँ",
    counting: (n: number) => `${n} सेकंड में परिवार को संदेश जाएगा…`,
    opening: "संदेश ऐप खुल रहा है…",
    sent: "परिवार को संदेश भेज दिया।",
    notSent: "संदेश नहीं भेजा गया।",
  },
  ta: {
    tag: "இது அழைப்பைக் கேட்கிறது, நீங்கள் ஏமாறாமல் இருக்க",
    start: "என் அழைப்பைப் பாதுகாக்கத் தொடங்கு",
    stop: "■ கேட்பதை நிறுத்து",
    pScam: "▶ பயிற்சி: மோசடி அழைப்பு",
    pBank: "▶ பயிற்சி: வங்கி அழைப்பு",
    family: "குடும்ப உறுப்பினர் எண் (எச்சரிக்கை SMS செல்லும்)",
    empty: "அழைப்பு இங்கே தோன்றும்…",
    results: "சுய-விளையாட்டு பயிற்சி முடிவுகளைப் பார் →",
    levels: { safe: "பாதுகாப்பானது", watch: "கவனம்", scam: "மோசடி வாய்ப்பு" },
    stages: { authority: "அதிகாரி எனக் கூறுகிறார்", threat: "மிரட்டுகிறார்", isolation: "உங்களைத் தனிமைப்படுத்துகிறார்", money: "பணம் கேட்கிறார்" },
    genuine: "இது உண்மையான அழைப்பு",
    alertNow: "இப்போதே குடும்பத்திற்குத் தெரிவி",
    counting: (n: number) => `${n} வினாடிகளில் குடும்பத்திற்குச் செய்தி அனுப்பப்படும்…`,
    opening: "செய்திகள் ஆப் திறக்கிறது…",
    sent: "குடும்பத்திற்குச் செய்தி அனுப்பப்பட்டது.",
    notSent: "செய்தி அனுப்பப்படவில்லை.",
  },
};