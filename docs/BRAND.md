# Showreel — Brand & Design System

> A personal brand that behaves like a film: always dark, one neon accent, and the scroll is the playhead.
> Replace everything in `[brackets]` with your own details.

---

## 1. Brand essence

| | |
|---|---|
| **Concept** | "Your portfolio is a showreel." Every section is a scene, the page has a timecode, and scrolling plays it. |
| **Personality** | Confident · Technical · Cinematic · Precise · Friendly (the cartoon avatar keeps it human) |
| **Tagline** | `[I build systems that run real businesses.]` |
| **Is** | Dark, focused, high-contrast, motion-led, few elements per screen |
| **Is not** | Newspaper layouts, light themes, rainbow palettes, stock photos, clutter |

### Voice & tone
- **Short and direct.** One idea per line. Example: "Projects that run in production."
- **Film language as a light touch:** *Scene 02*, *Final scene*, *End of reel*, *Scroll to play*. Don't overdo it.
- **Numbers over adjectives:** "15+ systems delivered" beats "highly experienced".
- **First person, active voice:** "I design, build, ship, and keep it running."

---

## 2. Logo & name

- **Wordmark:** full name in Inter 700, letter-spacing `-0.07em`.
  - First word solid `#F1F5EC`.
  - Second word **neon outline** (`-webkit-text-stroke: 2px #B9FF3B`, transparent fill).
- **Monogram / favicon:** initials `[RK]` in a neon `#B9FF3B` circle with dark text, or a dark circle with a neon ring.
- **Avatar mark:** a circular crop of the cartoon face with a 1px neon border and a soft green glow. It's used in the nav.
- **Clear space:** at least the height of one capital letter on all sides.
- **Don'ts:** don't stretch it, don't use any color other than neon or off-white, and don't put it on light backgrounds.

---

## 3. Color

Always dark mode. **Neon is the only accent.** Use it for at most ~10% of any screen.

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#050605` | Page background |
| `--bg-2` | `#0A0C09` | Alternate section / cards |
| `--surface` | `#0F120E` | Panels, frames |
| `--surface-2` | `#151913` | Hover surface |
| `--line` | `rgba(255,255,255,.08)` | Hairline borders |
| `--line-2` | `rgba(255,255,255,.16)` | Strong borders, tags |
| `--text` | `#F1F5EC` | Primary text (warm off-white, never pure white) |
| `--muted` | `#8A9384` | Secondary text |
| `--dim` | `#4D5449` | Disabled, inactive dots |
| **`--neon`** | **`#B9FF3B`** | Accent: key words, numbers, buttons, active states |
| `--neon-glow` | `rgba(185,255,59,.45)` | Glows and shadows only |
| `--rec` | `#FF3B3B` | The "● REC" dot only |

**Project tints:** use these only inside project mockups, at a maximum of 30–50% mix over dark.
Blue `#38BDF8` · Orange `#FB923C` · Purple `#C084FC`

**Contrast:**
- Text `#F1F5EC` on `#050605` is about 18:1.
- Muted `#8A9384` on `#050605` is about 6:1, so use it only for secondary text.
- Text on neon buttons is always `#050605`.

---

## 4. Typography

| Role | Font | Weight | Size | Tracking | Line height |
|---|---|---|---|---|---|
| Hero name | Inter | 700 | `clamp(5rem, 21vw, 22rem)` | `-0.07em` | 0.8 |
| Display / scene title | Inter | 700 | `clamp(2rem, 4.2vw, 4rem)` | `-0.045em` | 1.0 |
| H2 | Inter | 700 | `clamp(2.2rem, 5vw, 4.2rem)` | `-0.045em` | 1.02 |
| Big statement | Inter | 600 | `clamp(1.7rem, 3.4vw, 3.1rem)` | `-0.035em` | 1.18 |
| H3 | Inter | 700 | `clamp(1.5rem, 2.6vw, 2.3rem)` | `-0.04em` | 1.05 |
| Body | Inter | 400 | 16–18px | `0` | 1.55 |
| Label / eyebrow | JetBrains Mono | 500 | 0.72–0.78rem | `0.14–0.16em`, UPPERCASE | — |
| Timecode / meta | JetBrains Mono | 500 | 0.72rem | `0.08em`, tabular numbers | — |

**Typography rules:**
- **Emphasis:** highlight 1–3 key words per heading in neon (`<em>`). Never highlight a whole paragraph.
- **Eyebrows:** a mono label with a 22px neon line before it, e.g. `—— SELECTED WORK`.
- **Fonts:** self-host them as woff2 and preload the 700 weight.

---

## 5. Layout & spacing

- **Container:** `max-width: 1280px`, side padding `clamp(1.25rem, 4vw, 3.5rem)`.
- **Section rhythm:** `clamp(4rem, 8vw, 7rem)` vertical padding. Pinned scenes are always 100svh.
- **Radius:** buttons and tags `999px` · cards and frames `14–18px` · glass panels `16–18px`.
- **Grid:** content leans left; the avatar or visual sits center or right. Keep at least 40% of each screen as empty black space.

---

## 6. Imagery: the avatar

- **Style:** a 3D or cartoon version of yourself. It must be recognizable: same face, hair, beard and outfit in every pose. Fix any flaws you want (for example teeth).
- **Outfit:** `[navy blazer, light-blue shirt, dark trousers, brown shoes]`. Keep it identical across all poses.
- **Poses:**
  - Seated on a stool, arms crossed (hero)
  - Standing, arms crossed (about)
  - Presenting, hand open toward the content (work)
  - Waving (contact)
- **Format:**
  - Transparent WebP cutouts, about 560–900px wide.
  - Lit with `drop-shadow(0 0 40–50px rgba(185,255,59,.12))`.
  - Placed on dark backgrounds only.
- **Don'ts:** don't use photos next to the cartoon, mismatched outfits, extra limbs, or chibi proportions.

---

## 7. Signature components

### Top HUD
- **Left:** avatar mark and name.
- **Center:** glass pill nav (`rgba(15,18,14,.6)` with a 12px blur); the active link fills neon with dark text.
- **Right:** a blinking red **● REC** label and a neon **Let's talk** button.

### Bottom scrubber (the "video player")
- **Timecode:** `00:MM:SS:FF` at 24fps, mapped to page scroll.
- **Track:** 3px, neon fill, an 11px glowing playhead, and tick marks per chapter.
- **Chapter label:** e.g. `03 · WORK`. Clicking the track seeks to that point.

### Buttons
- **Primary:** neon background, dark text, pill shape, a glow `0 10px 40px -8px var(--neon-glow)`, and 2px lift on hover.
- **Ghost:** 1px `--line-2` border; on hover the border and text turn neon.

### Other components
- **Tags:** mono 0.72rem, pill-shaped, 1px `--line-2` border, muted text.
- **Glass panel:** `rgba(10,12,9,.8)`, 12px blur, 1px `--line` border, 18px radius. Use it for mobile scene captions.
- **Film strip:** black band with sprocket holes top and bottom (repeating 16×12px rectangles at 14% white). Frames are 14px-radius cards.

### Atmosphere layers
- Film grain at 7% opacity, animated in 6 steps per second.
- Radial vignette.
- Neon perspective grid floor (70px cells, `rotateX(72deg)`, masked to fade upward).
- Green radial spotlight behind the avatar.

---

## 8. Motion

Motion is the brand. **Scroll drives everything; time-based animation is reserved for the intro and small loops.**

| Principle | Rule |
|---|---|
| Easing | Entrances use `expo.out` / `cubic-bezier(.16,1,.3,1)`. Scrubbed timelines use linear (`none`). |
| Scrub | 0.6–0.8s smoothing, plus Lenis smooth scroll (lerp ≈ 0.09). |
| Cuts | A 0.25s neon flash (overlay blend at 70%), the outgoing pose blurs to 14px and scales up, the incoming pose un-blurs from the side. |
| Text in/out | Fade with 40–60px of vertical travel. Lists stagger by 0.25. |
| Durations | Intro 1–1.4s · entrances 0.8–1.2s · hovers 0.3–0.4s |
| Loops | REC blink, scroll-wheel hint, grain. Marquees speed up with scroll velocity. |
| Pinned scenes | Hero ≈ 450vh (320vh on mobile) · About ≈ 180vh · Work = horizontal distance |
| Reduced motion | No pinning or scrubbing; all content visible and static; grain and blink off. |

**Scene order:**
1. Loader 0→100%, then a curtain wipe
2. Hero film (push-in → cut → cut)
3. About word reveal with counters
4. Horizontal work strip
5. Velocity marquees
6. Timeline draw
7. Final scene with a wave, ending on "END OF REEL"

---

## 9. Do & don't

| ✅ Do | ❌ Don't |
|---|---|
| One neon accent, used sparingly | Add a second bright accent color |
| Huge type with tight tracking | Use small headings or loose tracking |
| Let black space breathe | Fill every corner |
| Numbers and short lines | Long paragraphs |
| The same avatar character everywhere | Mix photos and cartoons |
| Scroll-driven motion with a static fallback | Autoplay video with sound, or scroll-jacking without a progress UI |

---

## 10. Quick tokens (CSS)

```css
:root {
  --bg: #050605; --bg-2: #0a0c09; --surface: #0f120e; --surface-2: #151913;
  --line: rgba(255,255,255,.08); --line-2: rgba(255,255,255,.16);
  --text: #f1f5ec; --muted: #8a9384; --dim: #4d5449;
  --neon: #b9ff3b; --neon-glow: rgba(185,255,59,.45); --rec: #ff3b3b;
  --f: "Inter", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, monospace;
  --ease: cubic-bezier(.16, 1, .3, 1);
  --pad: clamp(1.25rem, 4vw, 3.5rem);
}
```
