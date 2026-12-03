# MATTER QUEST: UI Design (Task 3)

## Visual identity
Dark lab UI so particle animations and graphs stand out.

**Colors:** background `#0B1530`, cards `#14224A`, accent cyan `#22D3EE`, text `#F8FAFC`, muted `#94A3B8`.
**State colors (used everywhere):** solid `#60A5FA`, liquid `#2DD4BF`, gas `#A78BFA`, supercritical `#F472B6`.
**Heat:** absorbed `#FB923C`, released `#38BDF8`. **Feedback:** correct `#22C55E`, incorrect `#F87171` (always with icon + text).
**Fonts:** Poppins (headings, buttons), Inter (body), JetBrains Mono (numbers, temperatures, pressures).
**Icons:** line icons. Cube (L1), flame (L2), flask (L3), diagram axes (L4). Arrow up = heat absorbed, arrow down = heat released.
**Layout:** one column on mobile, centered 960px container on desktop. Buttons at least 48px tall. Persistent top bar (logo, level name, score, menu). 16px corners, glow border in the state color.

## Screens
1. **Main menu:** title, solid/liquid/gas particle panel, Play, How to Play, objective chips, four-segment progress bar.
2. **How to Play:** four cards (answer, score, unlock, feedback) and a Got it button.
3. **Level select:** four cards with icon, name, difficulty, stars, lock state and unlock hint.
4. **Gameplay:** top bar, progress dots (question 3 of 8), question card on top, activity zone below.
5. **Question:** question text, four large answers, optional hint. Matching and sorting use tap-to-select (no drag) for phones.
6. **Experiment:** canvas for particles or graphs, controls pinned below (temperature, pressure, heat), live mono readouts.
7. **Feedback panel:** bottom sheet with correct/incorrect header, "The concept", "Why your answer doesn't work", Continue.
8. **Score display:** animated score pill in the top bar and a per-level meter.
9. **Level complete:** stars, level score, one-line takeaway, Next Level / Retry.
10. **Final results:** total out of 400, level breakdown, strongest/weakest topics, rank badge, Play Again.

## Interaction and accessibility
Animation only where it teaches (particles, plateaus, curve shifts), transitions under 300ms. Keyboard reachable controls, contrast-safe text, reduced-motion support.
