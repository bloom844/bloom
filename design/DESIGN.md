# Bloom — Design Plan

The user chose five references (`design/home.jpg`, `habits.jpg`, `routines.jpg`, `tasks.jpg`, `calendar.jpg`). They win wherever they disagree with default guidance: a warm ivory editorial system rather than the starter's look, an editorial serif voice throughout, and a custom floating five-tab shell instead of the stock native tab bar.

## Grounding
- **Subject:** a personal growth greenhouse — small daily habits, rituals and tasks that accumulate into a life you are building.
- **Who uses it:** thoughtful, busy people who want calm structure, not a gamified dashboard. One phone, one hand, mornings and evenings.
- **Core action:** marking a habit, routine step, or task complete (and adding a new one in seconds).
- **Moment of use:** first thing in the morning or a quiet evening pause, in soft indoor light; the app should feel like a linen notebook with pressed botanical photographs, not a SaaS dashboard.

## Three directions considered
1. **Pressed-paper editor (chosen):** warm ivory paper, espresso-black botanical photo cards, gold hairline accents, large high-contrast serif headlines, floating translucent five-tab bar.
2. **Dark glass conservatory:** deep forest/charcoal surfaces with frosted glass and pale botanicals — dramatic, but it loses the airy morning calm and lightness of the chosen references.
3. **Botanical minimal card list:** sage/cream cards with thin line drawings — friendly, but too generic and loses the editorial hi-low contrast that makes the references feel unmistakably Bloom.

Direction 2 lost because it turned a calm daytime ritual into a nighttime mood; direction 3 lost because it flattened the signature photo cards and serif hierarchy into an ordinary wellness template.

## Palette (light-first, warm paper)
| Token | Hex | Role |
|---|---|---|
| `--background` | `#F7F4EF` | warm ivory paper, applied everywhere |
| `--surface` | `#FBF9F5` | raised paper cards, sheets, tab bar |
| `--foreground` | `#1A1712` | espresso ink for text, icons, active states |
| `--muted` | `#777068` | secondary copy, inactive tabs, metadata |
| `--accent` | `#8C6A35` | antique gold for eyebrows, active tab, progress, primary actions |
| `--accent-soft` | `#EDDCC0` | selected chip fills, progress tracks, soft highlights |
| `--hero` | `#1C1912` | espresso-black feature card, cream-on-dark text |
| `--on-hero` | `#F8F1E6` | cream text/buttons on espresso cards |
| `--line` | `#E7E1D7` | warm hairlines and card borders |
| `--success` | `#4A6B43` | muted moss for completed checks and success rings |
| `--danger` | `#9B4437` | restrained terracotta for high priority and destructive confirm |

The app is intentionally light-themed to match the chosen references even if the phone is set to dark; `userInterfaceStyle` stays automatic at the platform level, while the shell uses the paper palette consistently.

## Type voice
- **Display / editorial serif:** Cormorant Garamond (Medium/SemiBold) and EB Garamond Italic for quotes — loaded at runtime via `expo-font` from bundled TTFs. Used for screen headlines, section headings, card titles, row titles, big numerals and quotes.
- **UI sans:** system sans (SF Pro on iOS / Roboto on Android) for eyebrows, subtitles, buttons, metadata, tab labels and form helper text.
- Measured from the 1056×2288 references at 2.7 px/pt: eyebrow ~12 pt with slight tracking; screen headline ~31–33 pt with tight leading; subtitle ~11–12 pt; section heading ~19–20 pt; feature-card title ~21–23 pt; row titles ~14–15 pt; metadata ~10–11 pt; tab labels ~9–10 pt. Spacing is compact: page side padding ~19–20 pt, card radius ~21 pt, card padding ~16 pt.

## Photographic style
One warm chiaroscuro editorial botanical shoot: cream magnolia and olive leaves on espresso-black velvet or sunlit ivory linen; a handmade stoneware mug on a warm wooden table with leaf shadows; a clear water glass on dark wood; soft misty ridgelines in warm sepia. All hero/card art is cropped from the user's references into `assets/images/bloom/` so the exact objects, light and shadows are preserved. No stock illustrations, no emoji as icons.

## Shell
```
┌─────────────────────────────────────┐
│ ● bloom mark (top-left, subtle)     │  ivory scroll content
│ Today                               │  gold eyebrow
│ Big things                          │  serif 32pt
│ build here              (3/5 tasks) │  ring at right
│                                     │
│  [ espresso photo feature card ]    │
│  [ raised paper list card ]         │
│  [ three metric tiles ]             │
│  [ dark habit card ]                │
│  [ quote card ]                     │
│                                     │
│  ╭───────────────────────────────╮  │
│  │ ⌂ Home  ♧ Habits  ◔ Routines  │  │  floating warm-white capsule
│  │ ▢ Tasks  ▦ Calendar           │  │  active = espresso chip + gold
│  ╰───────────────────────────────╯  │
└─────────────────────────────────────┘
```
Every tab shares: `ScrollView` root on `bg-background` with `px-5 pt-safe-offset-2 pb-safe-offset-28 gap-5`; a top-left small botanical bloom mark that gently breathes/rotates subtly; gold eyebrow + serif two-line headline; same floating five-tab bar; same card radii, hairline borders, soft shadow; cream CTA pills with arrow; shared add/edit bottom sheets in the same editorial style. The tab bar overlays scrolling content; screens end with enough bottom padding so the last card clears it when scrolled to the bottom.

## Screens

### Home (drawn two ways, stronger kept)
Sketch A — stat grid first: four small tiles under title, then task list. It looks like the default dashboard the plan explicitly avoids.
Sketch B (kept) — exact reference thesis: editorial headline + ring, then the espresso photo card for today's next task, then the agenda list, three metric tiles, dark habit card, quote card.
```
Today                    ◯ 3/5
Big things               tasks
build here
┌───────────────────────────┐
│ TODAY'S TASKS  [magnolia] │
│ Finish the design         │
│ proposal                  │
│ ◷ Due today · 10:00 AM    │
│ ( Start task → )          │
└───────────────────────────┘
┌───────────────────────────┐
│ ✓ Morning workout  7:30 › │
│ ✓ Read 20 pages    8:45 › │
│ ○ Finish the design 10:00 │
│ ○ Grocery shopping  4:00  │
│ ○ Evening journaling 9:00 │
└───────────────────────────┘
[ ◯78% Daily progress ] [🌿5 streak] [★12 habits]
┌───────────────────────────┐
│ TODAY'S HABIT  [water]    │
│ Drink 8 glasses of water  │
│ ▬▬▬▬▬▬▭▭  6/8            │
└───────────────────────────┘
┌───────────────────────────┐
│ “ Discipline is ... [ridge]│
└───────────────────────────┘
```
All numbers, rows and progress read live from the store. Tap a task circle to toggle; tap the habit card to add one glass with a fill-and-check signature moment; "Start task" opens that task.

### Habits
Eyebrow + headline + leaf-shadow art; dark magnolia "DAILY FOCUS" card; "Your habit streaks" with three gold-icon tiles; "This week" with seven ringed days and chevrons; "My habits" with `+ Add habit` and rows (circle, serif name, flame streak, count, chevron). Tapping the circle completes/increments with animated ring and check + success haptic. Add habit opens an editorial sheet; tapping a row opens edit/delete.

### Routines
Eyebrow + headline + leaf art; three type cards (Morning/Work/Evening) switch the active routine; dark photo feature card with "Start routine →"; step list card with progress bar and timed rows. Starting opens a calm step-by-step runner sheet with timer, Back/Next, Pause/Resume and a completion celebration. Steps toggle from the list. "+ Add routine" / "+" in the sheet lets users create their own.

### Tasks
Eyebrow + headline with magnolia branch art; search field + filter button; category chips with live counts; Today / Upcoming / Completed sections each with count badge + "See all"; rows show category, priority, due time; quote card. Checking animates the circle and strikes the title. Add/edit task (title, category, priority, due day/time, subtasks, notes) persists. Search filters live; See all toggles full section; empty search shows a reset action.

### Calendar
Eyebrow + headline with magnolia art; Day/Week/Month custom segmented + Today button; seven-day strip with gold selected circle and dot; dark magnolia quote card for the selected day; vertical timeline unifying personal events, tasks and habits by time with tinted icon circles and right-side checks/chevrons; quote card. Selecting a day updates the timeline. Day shows timeline; Week shows a 7-column overview; Month shows a grid with event dots. `+` adds an event/reminder for the selected day; tapping items toggles habits/tasks or opens details.

## Signature moment — "Bloom tick"
When a habit or routine step is completed from Home or Habits: the completion circle fills with moss/espresso, a check draws in, a soft botanical ring/petal pulse expands once, the card's progress bar sweeps to the new value, and a success haptic fires. When a daily habit reaches its full target, a small bloom glyph unfurls beside the count and a one-time success haptic plays. Motion uses `timing.draw` / `timing.enter` tokens and respects reduced motion.

## Unmistakable identity
It should look like a printed botanical journal that became an app: ivory paper, espresso photo plates, antique gold rules, and oversized literary serif headlines — calm enough for morning light and exact enough to trust with a day.
