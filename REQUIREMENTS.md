# What's Your Coffee Personality? — Requirements

**Project:** quiz-project
**Owner:** PM (Toomas)
**Date:** 2026-05-31
**Status:** Approved spec — ready to build (Module 4.3)

---

## Concept

A short personality quiz that recommends a coffee drink based on the user's answers. Five lifestyle questions, four personality archetypes, percentage-based results that show the full breakdown across all coffees.

---

## Personality → Coffee Pairings (4 results)

| # | Personality | Coffee | Tagline | Image |
|---|---|---|---|---|
| 1 | **Bold Adventurer** | Double Espresso | *"You live for intensity"* | `/public/bold-adventurer.jpg` |
| 2 | **Cozy Classic** | Medium Roast Drip | *"Comfort in every cup"* | `/public/cozy-classic.jpg` |
| 3 | **Sweet Enthusiast** | Caramel Latte | *"Life's too short for bitter"* | `/public/sweet-enthusiast.jpg` |
| 4 | **Night Owl** | Red Eye (coffee + espresso shot) | *"Sleep is optional"* | `/public/night-owl.jpg` |

---

## Result Display Logic

**Show all percentages** (Option B).

After all 5 questions are answered, tally each personality's score (number of answers that mapped to it). Convert to percentages and display all four results, sorted from highest to lowest percentage.

**Example output:**
> You're 60% **Bold Adventurer** (Double Espresso) — *"You live for intensity"*
> 20% **Night Owl** (Red Eye)
> 20% **Cozy Classic** (Medium Roast Drip)
> 0% **Sweet Enthusiast** (Caramel Latte)

Each result shows the coffee name, tagline, and image. The top result is visually emphasized.

---

## Visual Style: Playful & Colorful

Based on `style-preview-1.html`. Key elements:

| Element | Spec |
|---|---|
| **Background** | Multi-color radial gradients (yellow #FFD166, teal #06D6A0, pink #EF476F, blue #118AB2) over a cream base (#FFF6E8) |
| **Card** | White, 28px rounded corners, slight -0.6° tilt, soft pink-tinted shadow, 3px cream border |
| **Heading font** | Fredoka (700) |
| **Body font** | Quicksand (500/700) |
| **Heading color** | Deep purple-navy #2D1B69 |
| **Answer cards** | Cream background (#FFF6E8), 18px rounded corners, pink hover state (border #EF476F, background #FFE9F0, lift -2px) |
| **Badge** | Yellow #FFD166 with brown text, used for "Question X of Y" |
| **Icons in answers** | **NONE** — clean text-only answer rows |

---

## Images

Four hero images, one per result, all themed around coffee + sunrise/morning light.

Stored at `/public/` in the project:
- `bold-adventurer.jpg` — espresso + sunrise (1200×1600)
- `cozy-classic.jpg` — drip coffee + morning light (1200×1800)
- `sweet-enthusiast.jpg` — caramel latte + golden hour (1200×1598)
- `night-owl.jpg` — coffee + dawn (1200×795)

All sourced from Unsplash (free, high quality, attribution-friendly).

Images appear:
- **On the result screen** (top of each personality card)
- **NOT in questions** (clean text-only questions)

---

## Icons

**No icons** in answer options. Clean text-only answer rows. The playful background and styled cards carry the personality without needing emoji.

---

## Quiz Questions (5 total)

Each question has 4 answers, one per personality. Answer-to-personality mapping shown explicitly.

### Question 1: How do you start your morning?

| Answer | Maps to |
|---|---|
| Pre-dawn workout, hit the ground running | Bold Adventurer |
| Slow coffee, podcast in the background | Cozy Classic |
| Cinnamon roll and a sugary latte | Sweet Enthusiast |
| I was already awake | Night Owl |

### Question 2: It's Saturday night. Where are you?

| Answer | Maps to |
|---|---|
| Hiking up to catch the sunrise from a peak | Bold Adventurer |
| On the couch with a book and a blanket | Cozy Classic |
| At a dessert bar trying every menu item | Sweet Enthusiast |
| Just hitting my creative stride at midnight | Night Owl |

### Question 3: Your ideal vacation?

| Answer | Maps to |
|---|---|
| Backpacking through somewhere remote | Bold Adventurer |
| A cottage with a fireplace and zero schedule | Cozy Classic |
| Food tour through Paris, Tokyo, or Mexico City | Sweet Enthusiast |
| Vegas or a city that doesn't sleep | Night Owl |

### Question 4: Pick your weekend breakfast:

| Answer | Maps to |
|---|---|
| Black coffee and a protein-heavy plate | Bold Adventurer |
| A homemade omelet, slowly enjoyed | Cozy Classic |
| Stack of pancakes with maple syrup and whipped cream | Sweet Enthusiast |
| Cold leftover pizza at 11am | Night Owl |

### Question 5: What's your relationship with sleep?

| Answer | Maps to |
|---|---|
| Up early, in bed early — discipline is freedom | Bold Adventurer |
| A solid 8 hours, with a wind-down routine | Cozy Classic |
| I love a long lazy sleep-in | Sweet Enthusiast |
| Sleep is something I do when the work is done | Night Owl |

---

## Flow

1. **Landing screen** — Quiz title, short intro, "Start" button
2. **Question screen** (× 5) — Show question + 4 answer options. Track which personality each answer maps to. "Question X of 5" progress indicator.
3. **Result screen** — Tally scores, calculate percentages, display all four results sorted by percentage. Top result emphasized. Include "Retake quiz" button.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** JavaScript / React
- **Styling:** CSS Modules or inline styles (matching `style-preview-1.html`)
- **Deployment:** Vercel (Module 4.5)
- **Version control:** GitHub (Module 4.4)

---

## Out of Scope (for v1)

- User accounts / saved results
- Sharing to social media
- Analytics / tracking
- Multiple language support
- Mobile-specific layout tweaks beyond responsive defaults
- Quiz randomization (questions appear in fixed order)
- Sound effects / animations beyond basic hover states

---

## Next Steps

- **Module 4.3 — Build:** Scaffold Next.js app, implement quiz logic, styling per Style 1, integrate images on result screen
- **Module 4.3 — Iterate:** Review live preview, request changes
- **Module 4.4 — GitHub:** Initialize repo, commit work
- **Module 4.5 — Go Live:** Deploy to Vercel
