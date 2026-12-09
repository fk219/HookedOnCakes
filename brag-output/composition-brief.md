# Hyperframes Composition Brief: HookedOnCakes

## Objective
Create a short launch-style brag video for HookedOnCakes with voiceover and captions.

## Output
- Composition directory: `E:\FKodeLabs\Portfolio Projects\HookedOnCakes\brag-output\composition\`
- Rendered video: `E:\FKodeLabs\Portfolio Projects\HookedOnCakes\brag-output\brag.mp4`
- Format: landscape — 1920×1080
- Duration: ~21s (flex to VO; never past 25s)

## Source Material
- Project root: `E:\FKodeLabs\Portfolio Projects\HookedOnCakes`
- Primary files read: `README.md`, `docs/case-study.md`, `frontend/src/index.css`
- Product name: HookedOnCakes
- Tagline / strongest claim: "Two storefronts. One truth." — stock, money, order state, and email stay consistent
- Key UI or visual moment to recreate: the idempotency key returning the same order; the outbox retry
- Copy that must appear verbatim:
  - "SAME ORDER"
  - "reserved before the order is accepted"
  - "Sweet shop, hard problems solved."

## Creative Direction
- Tone preset: polished
- Creative direction: a pâtisserie at night — dark chocolate, cream, honey light, one berry accent
- Interpretation: warm but rigorous; consistency beats sweetness
- Angle: two storefronts, one truth — the consistency machinery
- Hook: "Two storefronts. One truth."
- Outro: "HookedOnCakes. Sweet shop, hard problems solved."
- Avoid: cutesy cake clichés, invented payment claims

## Visual Identity
- Background: #0c0708; panel #160d0f / #1b0f11
- Text: #f8e9d8; muted rgba(248,233,216,0.62)
- Accent: #e7b45e (honey), #ff3f6f (berry), #9bb27b (pistachio)
- Fonts: Playfair Display (serif display), Inter (body), IBM Plex Mono (data)
- Visual references: cake cards, ledger rows, outbox cards, honey rules

## Storyboard
1. Hook — 3.2s — "Two storefronts." / "One truth."
2. The retry — 4.6s — order card; attempt 2 same key; SAME ORDER stamp
3. The reserve — 4.6s — inventory row; reserved qty 2; refund releases to 3
4. The outbox — 4.6s — intent written first; send failed; retry sent
5. Outro — 3.2s — "HookedOnCakes." / "Sweet shop, hard problems solved."

## Audio
- Audio role: warm night-cafe bed
- Audio arc: warm → payoff → trust → resolution → fade
- Music: `assets/music/happy-beats-business-moves-vol-11-by-ende-dot-app.mp3`
- Music treatment: volume ~0.11, fade out last 1.5s
- Music cue guidance: detect via `npx hyperframes beats`; lock the SAME ORDER stamp and the outbox retry
- Audio-reactive treatment: none
- Audio-coupled moments:
  - Scene 1 — rule tick
  - Scene 2 — flip on stamp
  - Scene 3 — tick per event
  - Scene 4 — tick on retry
  - Scene 5 — low landing
- SFX selection guidance: soft ticks; one flip
- SFX analysis guidance: brag skill `assets/sfx/sfx-analysis.md`
- Audio files: music → `composition/assets/music/`; VO → `composition/assets/voiceover.wav`

## Voiceover
- Enabled. `af_heart` via `npx hyperframes tts`; script in brag-plan.md

## Captions
- Five drops bottom-left synced to VO (text in brag-plan.md § Captions)

## Hyperframes Instructions
Load `hyperframes`, `hyperframes-registry`, `hyperframes-cli`, `media-use`.

Requirements:
- Real UI recreation: order card + inventory row + outbox card
- Text readable; floors honored
- 15–25s; flex to VO
- Music/SFX layer; music ducks
- Beat locks: SAME ORDER stamp + outbox retry (±0.15s)
- No audio-reactive
- Fonts: Playfair Display / Inter / IBM Plex Mono (auto-resolved)
- `hyperframes check` before render — fix every error including contrast
- Local only
