# Tarang: live scam-call detector for elders in India

**Live app:** https://moonlit-selkie-18e7d5.netlify.app
**Backend API:** https://tarang-api-1v8c.onrender.com/api/health
**Demo video:** DEMO_VIDEO_LINK
**Team:** FYA.dev (Scaler x Wispr Flow, Build for Bharat)

> The backend runs on a free server. If the first request is slow, wait about a minute while it wakes up, then retry.

## What it does
Tarang listens to a phone call and spots scam patterns as they happen:
authority claims, threats, isolation ("don't tell anyone") and money requests.
It works in English, Hindi and Tamil, and alerts the user and a family member.

## How to try it
1. Open the live link in Chrome.
2. Tap **Practice: scam call** to see the red alert, no mic needed.
3. Or tap **Start protecting my call**, allow the mic, and say:
   "I am an officer from CBI, there is an arrest warrant, do not tell anyone."
4. Open the **Results** page to see the self-play training chart.

## How it works
- **Mobile/web app:** Expo (React Native), also runs as a web app.
- **Backend:** FastAPI in Docker, deployed on Render.
- **Speech to text:** Groq (audio chunks go from the app to the backend).
- **Detector:** weighted keyword stages with a risk score, in English, Hindi and Tamil.
- **Self-play:** a scammer vs defender loop tunes the detector's weights; results are on the Results page.

## Run locally
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
echo "GROQ_API_KEY=your_key" > .env
uvicorn app.main:app --reload --host 0.0.0.0

cd ../mobile
npm install
npx expo start
```

## Privacy and limits
- Audio is sent to Groq for transcription. Sessions are kept in server memory only.
- The SMS alert opens a prefilled message on phones; on a laptop it is a demo.
- The detector is keyword-based, which the self-play chart shows is its weakness.
