# WiseLife Campaign Brief — Full Session Summary

Everything discussed and built in this chat, consolidated into one reference.

---

## Part 1 — Three general WiseLife brand campaign concepts

### 1. "How Flexible Are You, Really?" — UGC Challenge Campaign
**Insight:** People love self-assessment content that's quick and shareable.
**Mechanic:** Push the 60-Second Yoga Challenge game as the centerpiece. Seed micro-influencers who post their score + reaction, tag friends to beat it. Weekly leaderboard resets drive repeat play.
**Line:** *"5 Poses. 60 Seconds. Prove it."*
**Metric:** Shares per play, UGC volume, leaderboard repeat-play rate.

### 2. "Bend, Don't Break" — Brand/Positioning Campaign
**Insight:** Reframe flexibility as a metaphor for life resilience — emotional brand territory, not a growth stunt.
**Mechanic:** Short documentary-style film series of real people whose physical flexibility journey mirrors a life challenge; game as "try it yourself" CTA at the end.
**Line:** *"Wellness isn't about being perfect. It's about being able to bend."*
**Metric:** Brand lift, earned media mentions, video completion rate.

### 3. "60 Seconds, Anywhere" — Workplace/On-the-Go Wellness Campaign
**Insight:** Targets time-poor professionals; answers the "I don't have time for wellness" objection directly.
**Mechanic:** B2B2C — partner with employers/HR wellness programs; office leaderboards, team vs. team; also works as a camera-kiosk pop-up activation.
**Line:** *"You have 60 seconds. That's all WiseLife needs."*
**Metric:** Enterprise partnerships, activation participation, QR scan-to-play conversion.

---

## Part 2 — Three New Year-specific campaign angles

### 1. "The Resolution That Takes 60 Seconds"
Everyone starts at zero on Jan 1, replays through January to beat their own score — targets the actual Jan 1–31 resolution-failure window.
**Line:** *"Skip the resolution you'll quit by February. Try the one that takes 60 seconds."*

### 2. "Flex Your 2027" — Social Prediction/Recap Hook
Shareable "2027 Flexibility Forecast" card styled like a horoscope, riding the January recap/prediction content wave.
**Line:** *"Your 2027 starts with a stretch."*

### 3. "New Year, Same Couch" — Honest/Funny Anti-Resolution Angle
Counter-programming humor against "new year new me" fatigue; low-pressure CTA.
**Line:** *"You didn't do yoga in 2026 either. Just play once."*

**Recommendation given:** #1 for strategic safety, #2 for shareability instinct.

---

## Part 3 — Strategy note on AI-generated reels + the game as proof-of-concept

- Showing up with AI-generated reels per concept *and* a working interactive game is a strong differentiator — "show, don't tell."
- Risk flagged: AI video generation (Flow/Higgsfield) struggles with realistic human yoga anatomy — recommended a **stylized 3D/claymation** look instead of photoreal to sidestep uncanny-valley limb distortion.
- Keep reels short (6–10s per clip), tightly matched to each concept's one-liner.
- Suggested demo order: let the interviewer play the real game live first, then show the reels as "what it'd look like in market."
- Fallback suggested: cut in real screen-recordings of the actual game/scorecard if AI character consistency doesn't hold up.

---

## Part 4 — The Santa/Christmas idea

**Concept:** "Even Santa does yoga" — holiday-specific hook, timely (Christmas week), visual mismatch (jolly round Santa vs. flexible yogi) does the comedic work.

Feedback given: strong idea — recommended **not** over-committing to a specific named asana for factual accuracy; pick poses for the visual gag (Lotus/Easy pose or Camel pose play on the belly joke best). Suggested treating it as a standalone seasonal stunt OR a bridge into the New Year campaign (Santa hands off to "now it's your turn in 2027").

**Decision made:** Keep this reel **standalone** — not tied to the specific game mechanic (no "Yoga Score," no named poses like Tree/Warrior II/Goddess as app features, no "Play the 60-Second Challenge" CTA), since the game is being pitched as a separate idea in its own script.

---

## Part 5 — Santa character brief

**"Nikolai" — Yoga Santa**
- Chubby, chibi-proportioned Santa — big round belly, rosy cheeks, small gold-rimmed glasses, white beard tied back in a small bun
- Outfit: classic red-and-white Santa suit (kept recognizable), cream athleisure zip-up layered over it with a small gold "WiseLife" wordmark tag, white fur trim, bare feet or yoga socks
- Style: **3D Pixar/claymation-stylized**, not photoreal — avoids AI anatomy distortion and reads as more charming/brand-safe
- Expression: permanently delighted, slightly out of breath on effort

**Consistency method:** generate one character reference/turnaround image first (front, 3/4, side), then use that exact image as the input frame for every clip in Flow/Higgsfield (image-to-video, not text-to-video alone).

---

## Part 6 — Real WiseLife brand system (pulled from the codebase)

From `src/components/shared/Logo.tsx` and `src/app/globals.css`:
- **Wordmark:** "Wise" in regular serif + italic "Life" (Playfair Display serif font)
- **Colors:** Forest green `#294b38`, Sage `#a8b99a`, Cream `#f7f5ee`, Beige `#e9e2d5`, Gold `#c9a24b`, Charcoal `#30352f`
- **Decision:** Keep Santa's classic red/white silhouette (so the joke still reads instantly), but brand every *product* he uses in the real WiseLife palette and wordmark — stronger brand flex than reskinning Santa entirely.

### Branded products designed for the reel
| Product | Design |
|---|---|
| Yoga mat | Sage green `#a8b99a` mat, cream edge piping, gold "WiseLife" wordmark at one end |
| Athleisure top | Cream zip-up over the red suit, small gold wordmark tag on chest |
| Water bottle | Forest green bottle, gold cap, cream label with gold wordmark |
| Tote bag | Cream canvas tote (replaces his usual sack), gold wordmark printed on the side |

**Production note on logos:** AI image/video models frequently garble small legible text. First attempt includes the real "WiseLife" wordmark text directly in the prompts; fallback if it comes out wrong is to generate the product blank and stamp the real logo on in post (CapCut/Premiere).

---

## Part 7 — Character reference sheet prompt (generate this first)

```
Chibi 3D-rendered Santa Claus character, stylized claymation/Pixar-style proportions,
big round belly, rosy cheeks, small gold-rimmed glasses, white beard tied in a small
bun, classic red-and-white Santa suit with white fur trim, cream-colored zip-up
athleisure top layered over the suit with a small gold embroidered wordmark tag on
the chest, barefoot or white yoga socks. Character turnaround reference sheet:
front view, 3/4 view, and side view, same pose (standing, arms relaxed), consistent
proportions and face across all three views, neutral soft gray studio background,
even soft lighting, no shadows cast on background. Standing beside him: a sage-green
yoga mat with cream edge piping laid flat, and a cream canvas tote bag with a gold
geometric wordmark design on it resting against his leg. Clean flat character
illustration style, soft ambient occlusion only, no harsh shadows, no text readable
in the logo design (abstract gold emblem/wordmark shape only, not legible lettering).
High detail on fabric texture and the mat's piping stitching. Full body visible in
frame, centered, turnaround sheet format.
```

---

## Part 8 — Narrator voice brief

- **Character:** Warm, dry, mock-documentary narrator — mid-40s to 60s male voice, slightly posh/measured (Attenborough-adjacent), amused but never mocking
- **Pacing:** Unhurried, small dramatic pause before each punchline word
- **Tone:** Fond amusement, describing a beloved but slightly ridiculous subject with total sincerity
- **Energy arc:** Calm/observational on lines 1–5, warmer and more encouraging on lines 6–7 (payoff/CTA)

**Why Santa never needs to speak/lip-sync:** he's never shown talking on camera — the narrator is an off-screen voice. This means no lip-sync tooling is needed at all; the VO is just a separate audio track laid under the visuals.

### Full narrator script (generate as ONE audio file, then slice — not line by line, to avoid tonal drift between lines)
```
Even Santa Claus... needs a stretch after one night of chimneys.
[pause 0.6s]
So before the big night begins... he rolls out the mat.
[pause 0.6s]
Pose one. Balance isn't easy... when you're carrying a few extra cookies.
[pause 0.6s]
Pose two. Stronger than he looks.
[pause 0.6s]
Pose three. Still... the king of Christmas.
[pause 0.5s]
And if Santa can bend it...
[pause 0.3s]
...so can you. Stretch into the season — with WiseLife.
```

**If using ElevenLabs:** warm lower-register male preset from the narration/documentary category. Lock settings across the whole generation: Stability ~45–55%, Similarity ~75–85%, Style exaggeration ~20–30%. Use SSML/break tags for pauses, not literal "[pause]" text.

---

## Part 9 — Final storyboard (7 shots) — visual prompts, camera, narrator line, negative prompts

### Clip 1 — Hook
**Timecode:** 0:00–0:03 · **Duration:** 4s · **Camera:** slow push-in
**Narrator line:** *"Even Santa Claus... needs a stretch after one night of chimneys."*
**Voice tone:** calm, dry, observational opener
```
[Santa reference image], lying in a cozy bed in a warm red-lit bedroom on Christmas
morning, wakes up and stretches both arms overhead in a big exaggerated yawn, soft
quilted blanket, fairy lights glowing softly in the background, gentle bounce and
squash-stretch animation on the body, same character design, proportions and face
as the reference image, stylized 3D claymation render, soft warm key light from
one side, shallow depth of field, slow subtle camera push-in toward his face
```
**Negative prompt:** `extra limbs, distorted hands, warped face, flickering, multiple heads, text, blurry`

### Clip 2 — Setup / mat reveal
**Timecode:** 0:03–0:07 · **Duration:** 5s · **Camera:** static wide shot
**Narrator line:** *"So before the big night begins... he rolls out the mat."*
**Voice tone:** still calm/observational, slight anticipation building
```
[Santa reference image], standing beside a wooden sleigh in a cozy cabin-like
space, bends down and unrolls a sage-green yoga mat with cream edge piping onto
the wooden floor, a small gold embroidered wordmark logo reading "WiseLife" ("Wise"
in regular serif type, "Life" in italic serif type, gold foil finish) centered at
one end of the mat, playful bounce in the unrolling motion, warm ambient Christmas
lighting with soft bokeh from string lights, same character design as reference,
stylized 3D claymation render, static wide camera shot, mat fully visible and flat
on the ground by the end of the motion
```
**Negative prompt:** `warped logo text, misspelled text, extra limbs, mat curling unnaturally, distorted hands`

### Clip 3 — Pose 1: balance wobble
**Timecode:** 0:07–0:13 · **Duration:** 5s · **Camera:** locked medium shot
**Narrator line:** *"Pose one. Balance isn't easy... when you're carrying a few extra cookies."*
**Voice tone:** calm, observational, dry amusement
```
[Santa reference image], standing on a sage-green yoga mat with a small gold
embroidered "WiseLife" wordmark logo visible at one end, balancing on one leg in a
tree pose with the other foot resting against his standing leg, palms pressed
together at chest height, wobbling comically from side to side, belly jiggling
with each wobble, eyebrows raised in exaggerated concentration, warm ambient
lighting, same character design as reference, stylized 3D claymation render,
locked medium camera shot, full body in frame with the mat visible under his feet
```
**Negative prompt:** `falling over, extra legs, distorted feet, logo warping, motion blur on face`

### Clip 4 — Pose 2: strength beat
**Timecode:** 0:13–0:19 · **Duration:** 6s · **Camera:** slow orbit left
**Narrator line:** *"Pose two. Stronger than he looks."*
**Voice tone:** still calm/observational, slightly more admiring on "stronger"
```
[Santa reference image], standing on a sage-green yoga mat with a small gold
embroidered "WiseLife" wordmark at one end, in a warrior II pose with a wide
stance, front knee bent, back leg straight, both arms stretched out fully at
shoulder height, determined and jolly facial expression, cream athleisure zip-up
layered over his red suit with a small gold "WiseLife" wordmark tag on the chest,
warm ambient lighting with a slight golden rim light, same character design as
reference, stylized 3D claymation render, slow camera orbit moving left around
him, full body in frame throughout the orbit
```
**Negative prompt:** `arms bending unnaturally, extra fingers, logo text garbled, stance collapsing, flickering limbs`

### Clip 5 — Pose 3: the crown gag
**Timecode:** 0:19–0:24 · **Duration:** 5s · **Camera:** low angle, slight push-in
**Narrator line:** *"Pose three. Still... the king of Christmas."*
**Voice tone:** warm fondness, slight pause before "king" for the punchline
```
[Santa reference image], standing on a sage-green yoga mat with a small gold
embroidered "WiseLife" wordmark at one end, in a wide squat goddess pose, knees
bent outward, elbows bent at shoulder height with forearms raised vertically, a
small sparkling golden crown effect materializing above his head made of soft
glowing particles, proud and amused grin, warm ambient lighting, same character
design as reference, stylized 3D claymation render, low camera angle looking
slightly upward with a slow push-in, full body in frame with the crown sparkle
clearly visible above his hat
```
**Negative prompt:** `crown clipping through hat, distorted squat, extra limbs, sparkle particles obscuring face, logo warping`

### Clip 6 — Payoff
**Timecode:** 0:24–0:27 · **Duration:** 4s · **Camera:** push-in
**Narrator line:** *"And if Santa can bend it..."*
**Voice tone:** energy lifts — first half-step warmer, building toward the CTA
```
[Santa reference image], standing up straight from the yoga mat, laughing heartily
with his head tilted back slightly, reaching down and picking up a forest-green
water bottle with a gold cap and a cream label bearing a gold "WiseLife" wordmark
("Wise" regular serif, "Life" italic serif), raising the bottle toward the camera
in a cheerful cheers gesture, soft confetti particles in red, gold and cream
falling gently around him, warm joyful lighting, same character design as
reference, stylized 3D claymation render, camera push-in toward his face and the
raised bottle
```
**Negative prompt:** `bottle warping, extra hands, confetti obscuring face, logo text garbled, stiff motion`

### Clip 7 — CTA close
**Timecode:** 0:27–0:30 · **Duration:** 4s · **Camera:** static hold
**Narrator line:** *"...so can you. Stretch into the season — with WiseLife."*
**Voice tone:** warmest, most encouraging point of the whole read — direct address to the viewer
```
[Santa reference image], standing still, winking one eye at the camera with a
warm closed-mouth smile, a cream canvas tote bag slung over one shoulder with a
gold "WiseLife" wordmark printed on the side, soft warm lighting, clean
uncluttered background with open negative space to the right side of frame for a
text and logo overlay to be added in post, same character design as reference,
stylized 3D claymation render, completely static camera hold, no camera movement
```
**Negative prompt:** `both eyes closing, extra limbs, background clutter, logo warping, camera shake`

---

## Part 10 — Production workflow reminders

1. **Generate order:** Character reference sheet → Clip 2 (locks mat/logo rendering) → reuse that exact mat/logo wording in Clips 3 and 5 → Clip 7 last (simplest, lowest risk)
2. **Always attach the reference image** to every clip generation (image-to-video) — never generate later clips from text alone, or Santa's design will drift
3. **Narration:** generate the full script as one audio file with pause markers, then slice into 7 segments to match clip timecodes — don't regenerate line-by-line
4. **Logos:** attempt real wordmark text first; if garbled, fall back to blank product + logo overlay in post
5. **Caption decision:** dropped on-screen captions in favor of full narration; reserve on-screen text for the final logo lockup only (0:27–0:30)
6. **Export specs:** 1080×1920 (9:16), 30fps, 30s total runtime
7. **Demo order suggestion for the interview:** let them play the real game live first, then present the reels as "what it'd look like in market"
