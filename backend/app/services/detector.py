KW = {
 "authority": [
  "cbi","police","customs","narcotics","cyber cell","inspector","trai","court",
  "पुलिस","सीबीआई","सी बी आई","इंस्पेक्टर","कस्टम",
  "போலீஸ்","போலிஸ்","காவல்","இன்ஸ்பெக்டர்","சிபிஐ","சி.பி.ஐ","சுங்கத்துறை",
 ],
 "threat": [
  "arrest","warrant","giraftaar","case registered","drugs","jail","illegal",
  "गिरफ्तार","वारंट","जेल","केस दर्ज","ड्रग्स",
  "கைது","வாரண்ட்","சிறை","வழக்கு பதிவு","போதைப்பொருள்",
 ],
 "isolation": [
  "don't tell","do not tell","kisi ko mat","kisi ko na","confidential","do not hang up","stay on","video call",
  "किसी को मत","किसी को न","कॉल मत काटना","गोपनीय",
  "யாரிடமும் சொல்ல","யாரிடமும் சொல்லாதீர்","அழைப்பைத் துண்டிக்க வேண்டாம்","ரகசியம்",
 ],
 "money": [
  "transfer","safe account","paise","upi","send the amount","verification amount",
  "पैसे","पैसा","ट्रांसफर","सुरक्षित खाते",
  "பணம","அனுப்பு","பரிமாற்ற","பாதுகாப்பான கணக்கு",
 ],
}
URG = [
 "immediately","right now","abhi","turant","jaldi","urgent","right away",
 "अभी","तुरंत","जल्दी",
 "உடனே","உடனடியாக","இப்போதே",
]
SAFE = ["never share your otp","do not share your otp","your balance is","if this was you"]
DEFAULT_W = {"authority":.15,"threat":.25,"isolation":.3,"money":.35,"urgency":.1,"thr":.6,"min":2}

class Session:
    def __init__(self, w=None):
        self.w = w or DEFAULT_W; self.stages = []; self.urg = 0; self.calm = 0

    def feed(self, text):
        t = text.lower()
        for s, ws in KW.items():
            if s not in self.stages and any(w in t for w in ws):
                self.stages.append(s)
        self.urg += sum(t.count(w) for w in URG)
        if any(w in t for w in SAFE): self.calm += 1
        risk = sum(self.w[s] for s in self.stages) + self.w["urgency"]*min(self.urg,3) - 0.2*self.calm
        risk = max(0.0, min(1.0, risk))
        scam = risk >= self.w["thr"] and len(self.stages) >= self.w["min"]
        level = "scam" if scam else "watch" if risk >= self.w["thr"]*0.5 else "safe"
        return {"stages": list(self.stages), "risk": round(risk, 2), "level": level, "alert": scam}