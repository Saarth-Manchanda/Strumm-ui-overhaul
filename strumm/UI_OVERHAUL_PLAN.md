# Strumm UI overhaul

Reference: Depolish. Flat near-black, off-white, one orange accent, thin rules, square corners, monospace labels.

## Why it looks generic now
- Glow blobs, radial gradients, glass blur and coloured shadows on most surfaces.
- Rounded cards everywhere (about 390 `rounded-*` uses).
- The same hero box + pill chip + giant heading on every page, pushing content below the fold.
- Filler copy ("bolder, louder", "bold sweep").
- Headings ask Google Fonts for "Clash Display", which it does not host, so they fell back to Palatino (fixed in phase 0).

## Rules for every screen
1. Flat surfaces, separated by 1px lines. No gradients, blur, glow or hover lift.
2. Square corners. Circles only for avatars and the play button (make that square too if preferred).
3. JetBrains Mono for headings, nav, labels, buttons, numbers. Inter for long text and track lists.
4. Orange only for: active state, primary action, progress bar.
5. Page header = small `[ 03 / ROOMS ]` label + one-line title. No hero box.
6. Lists over cards for songs, rooms, playlists.

## Phases (one per session; tick when done)
- [x] **0. Landing page.** `components/Landing.tsx`, `CursorTrail.tsx`, shown at `/` when logged out. Login stays at `/login`. Text is `[enter text here]` slots. Font import fixed.
- [x] **1. Tokens** (`app/globals.css`, biggest change for least code). In `@theme`, set `--radius-*` to 0-2px and `--shadow-*` to none. Flatten `.reform-panel/card/chip/input`, `.glass`, `.text-glow`, `.box-glow`, body gradients. New default colours: bg `#101112`, text `#e6e4df`, line `#2a2b2c`, accent `#f0541e`. Remove the radial overlay in `app/layout.tsx`.
- [ ] **2. Shell.** `Navigation.tsx` (plain rows, orange bar for active, drop the tagline chip), `MobileBottomNav.tsx`, `FriendActivitySidebar.tsx`, `ConditionalFooter.tsx`, `AuthWrapper.tsx`.
- [ ] **3. Player.** `EditorialPlayer.tsx`, `FullscreenPlayerOverlay.tsx`, `player/SeekBar.tsx`. Leave `AudioEngine.tsx` alone.
- [ ] **4. Main pages.** Replace the hero headers with one shared `PageHeader`: home, search, playlists, playlist detail, podcasts, settings.
- [ ] **5. Remaining pages.** Rooms, circle, replay, profile, stats, lyrics, login (`AuthSystem.tsx`, waveform canvas with hardcoded orange).
- [ ] **6. Sweep.** Legal/error pages, loading skeletons, `ReplayShareModal.tsx` colours, mobile check.

Each phase: `pnpm --filter web test`, then look at the pages at desktop and phone width.

## Open choices (defaults apply unless changed)
- Themes: keep the picker, but each theme changes only the accent; backgrounds stay near-black.
- Monospace: headings and UI only, not paragraphs.
- Landing copy: you write it; each `<T />` in `Landing.tsx` is one slot.
