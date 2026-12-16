# Hyperframes Composition Brief: Ghostclick

## Objective
Create a short launch-style brag video for Ghostclick.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080
- Duration: 21 seconds

## Source Material
- Project root: `/home/avanith/Documents/projects/ghostclick`
- Primary files read: `README.md`, `DEMO.md`, `entrypoints/sidepanel/index.html`, `entrypoints/sidepanel/style.css`, `entrypoints/sidepanel/App.tsx`, `entrypoints/sidepanel/AgentView.tsx`, `public/icon-128.png`
- Product name: Ghostclick
- Tagline / strongest claim: A local AI does it, step by step, and asks before anything that matters.
- Key UI or visual moment to recreate: dark side-panel home (white rounded ghost icon, pink glow) and the agent pending card (“Approve this action?” / Approve / Skip it) plus Working steps.
- Copy that must appear verbatim:
  - IT CLICKS FOR YOU.
  - Add one Lumen Air laptop to the cart.
  - Working…
  - CLICK → Product Inventory
  - TYPE → Lumen Air
  - CLICK → Add to cart
  - Approve this action?
  - Approve
  - Skip it
  - Added Lumen Air to the cart.
  - GHOSTCLICK
  - Asks before anything that matters.
  - On your GPU. Nothing leaves.

## Creative Direction
- Tone preset: cinematic
- Creative direction: a ghost that clicks, then waits for your yes
- Interpretation: full-bleed dark frames, large type, pink glow as the only light. Short declarative lines. The drama is the pause before Approve.
- Angle: The video is the dark side panel itself. One typed task, three steps, one approval. The ghost will click, and it will not do the click until you say so.
- Hook: Ghost icon blooms out of black inside a pink glow. Line holds: IT CLICKS FOR YOU.
- Outro / punchline: GHOSTCLICK. Asks before anything that matters. On your GPU. Nothing leaves.
- Avoid:
  - Generic SaaS language
  - Abstract filler visuals
  - Unrelated visual redesign
  - Light theme
  - Real people, team names, or directory records

## LOOK
Ground #05080f solid. Hero is the real `public/icon-128.png` ghost (white rounded square, black ghost and cursor) at about 280px with a local #ff2d95 radial glow, not a full-frame gradient. Ink #ffe8f4. Accent #ff2d95. Accent bright #ff7ac8. OK #3dff9a. Panel rgba(10, 20, 30, 0.82), hairline #402030, radius scaled to 18px for video. Display face Sora 700 (ship the woff2; it is not bundled). Status face IBM Plex Mono 500 (bundled). BANNED: Inter, Space Grotesk, Instrument Serif, Geist, JetBrains Mono as the display face, full-screen linear gradients, waveform bars, light theme, generic feature-card grids.

## Visual Identity
- Background: #05080f
- Text: #ffe8f4
- Accent: #ff2d95
- Display font: Sora
- Body font: IBM Plex Mono
- Visual references from the project: side-panel dark theme, ghost icon, Ask field, Working status, action log rows, Approve / Skip it card

## Storyboard
Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

Scene summary:
1. Hook — 3.2s — ghost icon and IT CLICKS FOR YOU.
2. Ask — 4.6s — typed task, then Go
3. One step — 5.0s — Working… and three action rows that stay
4. Approve — 4.2s — Approve this action?, cursor clicks Approve, result line
5. Outro — 4.0s — GHOSTCLICK, the ask-first line, the GPU line

## Audio
- Audio role: cinematic support
- Audio arc: low 110 BPM bed from the first frame, sparse ticks on typing, steps, and the Approve click, soft hit on the wordmark, fade over the last 1.2s
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`
- Music treatment: volume under the picture (~0.32), fade-in 0.4s, fade-out 1.2s
- Music cue guidance: bundled preset vol-12, tempo 109.96. Lock the first step near 8.74s, the Approve card near 13.11s, the wordmark near 17.47s. Step rows near 8.74, 9.83, 10.93 (every other beat), then hold.
- Audio-reactive treatment: subtle; pink glow strength on the ghost follows bass energy from extracted audio data. No waveform.
- Audio-coupled moments:
  - Hook — glow entrance and one soft impact
  - Ask — typing reveal with a few key ticks, click on Go
  - Steps — tick per row on the beat grid
  - Approve — card on the strong cue, dry click on Approve
  - Outro — wordmark on the strong cue
- SFX selection guidance: low HF-risk clicks (`interface/click_003.ogg`, `click_002.ogg`) and a soft impact (`impact/impactSoft_medium_001.ogg`). Logo: one `impact/impactBell_heavy_000.ogg`, quiet. Key ticks from `assets/sfx/keyboard/`. See `sfx-analysis.md`.
- SFX analysis guidance: `.agents/skills/brag/assets/sfx/sfx-analysis.md`
- Exact SFX choice: chosen to match the animation; files copied into `composition/assets/`.
- Audio files: music and SFX live in `brag-output/composition/assets/`

## Hyperframes Instructions
/brag workflow. Skip storyline, SPEC.md, usage, history, feedback, and REVIEW.md. `check` is the gate. No voiceover. Keep it local.
