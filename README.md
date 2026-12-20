# WiseLife — The 60-Second Yoga Challenge

"5 Poses. 60 Seconds. How Flexible Are You?"

A premium, browser-based yoga challenge game for the WiseLife wellness brand.
Players turn on their camera, match five yoga poses in sixty seconds using
real-time, on-device pose detection (MediaPipe), and get a personalised,
shareable Yoga Score.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- Framer Motion (animation)
- `@mediapipe/tasks-vision` — `PoseLandmarker`, running fully client-side
- Supabase (optional) — leaderboard persistence
- HTML Canvas — shareable scorecard image generation
- Lucide — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The camera and pose
model only load once you click **Start Challenge → Enable Camera**, and the
browser will prompt for camera permission at that point (camera access
requires HTTPS or `localhost` — see Browser Compatibility below).

### Scripts

| Command         | Description                        |
| --------------- | ----------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack)    |
| `npm run build` | Production build                    |
| `npm start`     | Serve the production build          |
| `npm run lint`  | Run ESLint                          |

## Project Structure

```
src/
  app/
    page.tsx            Landing page
    game/page.tsx        Camera setup + 60s gameplay
    results/page.tsx      Score reveal + sharing
    leaderboard/page.tsx  Leaderboard
  components/
    landing/             Hero, how-it-works, pose previews, footer
    game/                Camera stage, HUD, pose reference card
    results/             Score circle, pose breakdown, share buttons
    leaderboard/         Leaderboard table
    shared/              Button, logo, botanical decorations, pose illustrations
  hooks/
    useCamera.ts          getUserMedia lifecycle
    usePoseDetection.ts    MediaPipe PoseLandmarker loop (rAF-driven)
    useGameTimer.ts        60s countdown
    useYogaGame.ts         Game state machine, scoring, pose sequencing
  lib/
    mediapipe.ts          Loads the PoseLandmarker (WASM + model, lazy)
    poseGeometry.ts        Angle/landmark math helpers
    poseScoring.ts         Weighted check evaluation → accuracy
    bodyReadiness.ts        "Is your full body visible?" heuristic
    drawSkeleton.ts         Canvas skeleton overlay
    scorecard.ts            Shareable PNG scorecard (Canvas)
    supabase.ts             Leaderboard client + demo-mode fallback
  data/yogaPoses.ts       The 5 pose configs (checks, thresholds, copy)
  types/                 Shared TypeScript types
```

## How Pose Detection & Scoring Work

Pose matching is **not simulated** — each pose is a set of real geometric
checks run against MediaPipe's 33 body landmarks every frame:

- **Angle checks** — joint angles computed from three landmarks (e.g. hip‑knee‑ankle
  for "legs straight", shoulder‑elbow‑wrist for "arms extended").
- **Alignment checks** — relative positions/ratios (stance width vs. hip
  width, torso tilt from vertical, hand position relative to shoulders, etc).

Each check scores 0–1 against a target value and tolerance; checks are
weighted and combined into an overall **accuracy** (0–100%). Left/right is
resolved dynamically per frame (e.g. "whichever leg is lifted," "whichever
knee is more bent is the front leg") so the game works whichever way a
player naturally faces the camera.

When accuracy crosses a pose's threshold, a 2-second hold timer starts; if
it's held for the full 2 seconds the pose is marked complete. If the game's
60-second timer runs out mid-pose, that pose is scored on the *best*
accuracy achieved, with no completion/speed bonus — nothing is awarded for
poses never actually attempted.

**Scoring** (per pose, 100 pts · 500 pts total, normalised to a 0–100 Yoga Score):

- Body alignment — 50 pts
- Joint angle accuracy — 25 pts
- Holding the pose for 2s — 15 pts
- Completion speed — 10 pts

This measures real pose-matching accuracy and successful completion — it is
not a measurement of a person's true physical flexibility.

## Supabase Setup (optional)

Without Supabase configured, the leaderboard runs in **demo mode**: scores
are saved to `localStorage` on the player's own device only, and the UI
tells players this.

To enable a real, shared leaderboard:

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run:

   ```sql
   create table leaderboard (
     id uuid primary key default gen_random_uuid(),
     player_name text not null,
     score int not null check (score >= 0 and score <= 100),
     poses_completed int not null check (poses_completed >= 0 and poses_completed <= 5),
     created_at timestamptz not null default now()
   );

   alter table leaderboard enable row level security;

   create policy "Anyone can read the leaderboard"
     on leaderboard for select using (true);

   create policy "Anyone can submit a score"
     on leaderboard for insert with check (
       score >= 0 and score <= 100 and
       poses_completed >= 0 and poses_completed <= 5 and
       char_length(player_name) <= 24
     );
   ```

   This keeps writes open to anonymous players (no login required) while
   constraining submitted values at the database level — the UI also clamps
   and trims values before sending them, but the database is the real
   boundary for untrusted client input.

3. Copy `.env.example` to `.env.local` and fill in your project's URL and
   anon key (**Project Settings → API**):

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. Restart the dev server. The leaderboard page and results screen will
   automatically switch from demo mode to Supabase.

For production, consider adding a rate limit (e.g. a Supabase Edge
Function or a `pg_cron` cleanup) if abuse becomes a concern — the current
setup intentionally keeps the barrier to entry at zero (no accounts), per
the brief.

## MediaPipe Notes

- Uses `PoseLandmarker` (`pose_landmarker_lite`) from
  `@mediapipe/tasks-vision`, loaded lazily (only once a player reaches the
  camera step) from Google's CDN-hosted model + WASM runtime.
- Runs in `VIDEO` mode, driven by `requestAnimationFrame`, decoupled from
  React render cycles to avoid blocking the UI thread.
- Nothing is ever uploaded: detection runs entirely in-browser, the video
  element's `srcObject` is a local `MediaStream`, and the stream is
  explicitly stopped on exit/unmount.

## Browser Compatibility

- Requires a modern browser with `getUserMedia` and WebAssembly support
  (current Chrome, Edge, Safari, Firefox — desktop and mobile).
- Camera access requires a **secure context**: `localhost` in development,
  HTTPS in production. It will not work over plain HTTP on a remote host.
- MediaPipe's WASM pipeline benefits from GPU delegation where available;
  it falls back gracefully on devices without it, at a lower frame rate.
- Native `Web Share API` (used for "Share My Score") is supported on most
  mobile browsers; desktop browsers fall back to a WhatsApp Web share link.

## Deployment

Any Next.js host works (Vercel is the simplest path):

```bash
npm run build
```

1. Set the two `NEXT_PUBLIC_SUPABASE_*` environment variables in your
   host's dashboard if you want the shared leaderboard (otherwise demo mode
   just works, no configuration needed).
2. Make sure the deployment is served over **HTTPS** — camera access will
   silently fail otherwise.
3. Deploy. No server-side runtime requirements beyond standard Next.js
   hosting; there is no custom backend — Supabase (if configured) is called
   directly from the browser with its public anon key.
