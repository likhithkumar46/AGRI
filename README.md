# AgriGuard AI

**Intelligent AI-Powered Crop Protection and Livestock Health Support**

> **Tagline:** AgriGuard AI – Protecting Crops. Supporting Livestock. Empowering Farmers.

## Hackathon Details
- **Event:** AGENTRON HACKATHON
- **Track:** TRACK 02 – AGRICULTURE & COOPERATION
- **Team:** AI BOYS (`AG-027`)
- **Members:** Nissi James, Likith Kumar, Bargav, Charan

## Features
1. **Plant & Crop Disease Detection (12+ Plants & Crops)** — Drag-and-drop leaf upload, on-device canvas pixel inspection (green/brown/yellow ratios), downloadable field-officer `.txt` report, and Telugu/English guidance.
2. **Real Neural Insect & Pest Identification + Auto-Siren** — TensorFlow.js **MobileNet V2** (`3-view zoom ensemble`: full frame + center 60% crop + detected box crop) paired with live **Sarvam 105B** entomologist advisor (`POST /api/sarvam/insect-advice`) to separate harmful pests from beneficial pollinators (bees, ladybugs, dragonflies, spiders), with live camera scanning, `0–100` threat score, **automatic dual-tone emergency siren** (`src/utils/sirenEngine.ts`), spoken Telugu/English alerts, and downloadable AI insect report.
3. **Wild Animal Alert Camera** — Live webcam motion-triggered siren + perimeter feeds (Wild Boar, Monkey, Clear Zone), mobile notification preview, and safe non-harmful wildlife guides (Wild Boar, Monkey, Elephant, Deer/Nilgai, Stray Cattle, Crop Birds).
4. **Animal & Livestock Health Screening (8+ Species)** — Cows, Buffaloes, Goats, Sheep, Poultry, Dogs, Cats, and Pigs with photo upload, symptom checklist, downloadable vet handoff summary, and prominent veterinary disclaimer.
5. **Live Sarvam AI Voice Agent (Auto Telugu ↔ English)** — Secure server-side proxy (`server/sarvamPlugin.mjs`) running **Saaras `v4`** auto-detect STT, **`sarvam-105b-conversations`** LLM, and **Bulbul `v3`** TTS (selectable voices: `Priya`, `Shubh`, `Aditya`, `Ritu`, `Rahul`) with floating global drawer, 11-step live pipeline diagram, and graceful browser fallback.
6. **Smart Farmer Alert System & Dashboard** — Persistent alerts, category filters, severity labels, Recharts analytics, **Export CSV**, and mobile-ready **PWA** (`manifest.webmanifest`) with bottom navigation bar.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS v4
- Lucide React Icons
- Recharts
- Firebase-ready configuration (`src/services/firebaseConfig.ts`)

## Getting Started
```bash
npm install
npm run dev
```

## Sarvam AI Setup (Live Telugu & English Voice + Chat)
AgriGuard AI includes a **secure server-side proxy** (`server/sarvamPlugin.ts`) that follows the official [Sarvam AI Authentication guide](https://docs.sarvam.ai/api-reference/authentication) using the `api-subscription-key` header. Your API key is **never** exposed to browser JavaScript.

1. Generate your API subscription key from the [Sarvam AI Dashboard](https://dashboard.sarvam.ai/).
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Set your server-only key in `.env.local`:
   ```env
   SARVAM_API_KEY=your_sarvam_api_subscription_key_here
   SARVAM_BASE_URL=https://api.sarvam.ai
   SARVAM_STT_MODEL=saaras:v4
   SARVAM_TTS_MODEL=bulbul:v3
   SARVAM_TTS_SPEAKER=shubh
   SARVAM_CHAT_MODEL=sarvam-105b-conversations
   ```
4. Restart `npm run dev` — the Voice Assistant status bar automatically switches to **Sarvam AI Connected**!
   - **STT:** `/api/sarvam/stt` → `POST /speech-to-text` (`saaras:v4`)
   - **Chat:** `/api/sarvam/chat` → `POST /v2/chat/completions` (`sarvam-105b-conversations`)
   - **TTS:** `/api/sarvam/tts` → `POST /text-to-speech` (`bulbul:v3`, native `te-IN` & `en-IN` audio)

*If `SARVAM_API_KEY` is omitted, the Voice Assistant seamlessly falls back to browser Speech APIs and demo conversations.*

Build for production:
```bash
npm run build
```

## Prototype Notice
All AI predictions, bounding boxes, analytics charts, and notifications use **simulated demonstration data** until trained TensorFlow/Keras, YOLO, speech, and Firebase services are connected via `.env.local`. No real passwords or API keys are stored.
