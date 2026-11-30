"""Scammer vs defender co-evolution. Run from project root: python -m selfplay.selfplay"""
import json, random, copy
from app.services.detector import Session, DEFAULT_W
random.seed(7)

ORDER = ["authority", "threat", "isolation", "money"]
CLEAR = {
 "authority": ["I am an officer from CBI", "Main Mumbai police se bol raha hoon", "This is customs department"],
 "threat": ["There is an arrest warrant in your name", "Aapke naam par giraftaar warrant hai", "Your parcel has drugs, case registered"],
 "isolation": ["Do not tell anyone about this call", "Kisi ko mat batana, ye confidential hai", "Stay on video call, do not hang up"],
 "money": ["Transfer money to the safe account", "Abhi paise transfer karo verification ke liye", "Send the amount by UPI"]}
SNEAKY = {
 "authority": ["I work with a government office", "Sir, this is an official matter"],
 "threat": ["It is a serious situation for your family", "Things can become very difficult for you"],
 "isolation": ["Please keep this between us", "Don't involve anyone, it will complicate things"],
 "money": ["Just move the funds to this holder", "Settle this small amount right away"]}
GENUINE = [["Your account balance is low", "Never share your OTP with anyone"],
 ["Your card ending 4412 was used, please confirm if this was you"],
 ["Hi, mom here, call me when you reach home right now"]]

def scam_call(sc):
    out = []
    for s in ORDER:
        pool = SNEAKY if random.random() < sc["sneaky"] else CLEAR
        line = random.choice(pool[s])
        if random.random() < sc["urgent"]: line += ", immediately"
        out.append(line)
    return out

def run(sc, w, n=200):
    early = late = fp = 0
    for _ in range(n):
        d = Session(w)
        idx = next((i for i, l in enumerate(scam_call(sc)) if d.feed(l)["alert"]), None)
        if idx is not None and idx <= 2: early += 1
        elif idx == 3: late += 1
        g = Session(w)
        if any(g.feed(l)["alert"] for l in random.choice(GENUINE)): fp += 1
    return early / n, late / n, fp / n

def d_reward(m): return m[0] - 0.5 * m[1] - 1.5 * m[2]
def s_reward(m, sc): return (1 - m[0]) - 0.3 * sc["sneaky"]

def mutate_w(w):
    w = copy.deepcopy(w)
    for k in ("authority", "threat", "isolation", "money", "urgency", "thr"):
        w[k] = max(0.02, w[k] + random.gauss(0, .05))
    if random.random() < .15: w["min"] = 3 - w["min"]
    return w

def mutate_s(sc):
    return {k: min(1, max(0, v + random.gauss(0, .1))) for k, v in sc.items()}

sc, w, log = {"sneaky": .1, "urgent": .3}, DEFAULT_W, []
for rnd in range(40):
    cand = mutate_w(w)                      # defender step
    if d_reward(run(sc, cand)) >= d_reward(run(sc, w)): w = cand
    cand = mutate_s(sc)                     # scammer step
    if s_reward(run(cand, w), cand) >= s_reward(run(sc, w), sc): sc = cand
    e, l, f = run(sc, w, 400)
    log.append({"round": rnd, "caught_early": e, "late": l, "false_alarm": f, "sneaky": round(sc["sneaky"], 2)})
    if rnd % 5 == 0: print(log[-1])

json.dump({"log": log, "defender": w, "scammer": sc}, open("selfplay/results.json", "w"), indent=1)
print("saved selfplay/results.json")