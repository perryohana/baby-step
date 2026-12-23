---
name: "Baby Step — Calm Parenting Companion"
description: "A warm, calm, and reassuring Hebrew RTL design system built on oat-linen surfaces, deep eucalyptus sage, and soft organic typography for tired new parents."
---

## Overview

Baby Step is a calm, warm, and reassuring mobile companion for new parents during the early weeks and years. Inspired by organic wellness editorials and tactile modern mobile craft, the interface avoids clinical sterility and harsh contrast. Instead, it pairs sunlit oat-linen surfaces with deep eucalyptus sage, gentle terracotta warmth, and generous rounded geometry to feel like a quiet breath at 3:00 AM.

- **Audience:** Exhausted new mothers, fathers, and grandparents navigating week-by-week baby development in Hebrew (`dir="rtl"`).
- **Design Style:** Soft organic minimalism — tonal surface layering, pill-shaped interactive controls, warm editorial photography/illustrations, and generous breathing room.
- **Theme Polarity:** Light mode by default, using warm alabaster and linen tones instead of stark pure white to reduce glare.

## Colors

The palette anchors on **Deep Eucalyptus** (`primary`) for calm trust and primary actions, paired with **Warm Terracotta** (`secondary`) for gentle highlights and **Warm Sand** (`tertiary`) for nurturing milestones. Surfaces step gently from warm alabaster (`#FFF8F0`) to pure white cards (`#FFFFFF`) and soft linen containers (`#F4EDE2`).

- **Primary (Deep Eucalyptus):** Grounded, restorative, and legible for primary CTAs, active chips, and user chat bubbles.
- **Secondary (Warm Terracotta):** Used sparingly for milestone indicators, trial notices, and gentle warmth.
- **Surfaces:** Tonal cream and linen layers separate feed sections and cards without heavy outlines.

```yaml
colors:
  light:
    primary: "#264336"
    on-primary: "#FFFFFF"
    primary-container: "#3D5A4C"
    on-primary-container: "#B0D0BE"
    secondary: "#8C4E37"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFAD91"
    on-secondary-container: "#793E29"
    tertiary: "#493B25"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#61523A"
    on-tertiary-container: "#DBC6A8"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F0"
    on-background: "#1E1B15"
    surface: "#FFF8F0"
    surface-dim: "#E0D9CE"
    surface-bright: "#FFF8F0"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FAF3E7"
    surface-container: "#F4EDE2"
    surface-container-high: "#EFE7DC"
    surface-container-highest: "#E9E1D7"
    on-surface: "#1E1B15"
    surface-variant: "#DEE4DE"
    on-surface-variant: "#424844"
    outline: "#727974"
    outline-variant: "#C2C8C2"
    inverse-surface: "#333029"
    inverse-on-surface: "#F7F0E5"
    inverse-primary: "#AECEBC"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#AECEBC"
    on-primary: "#193629"
    primary-container: "#3D5A4C"
    on-primary-container: "#B0D0BE"
    secondary: "#FFB59B"
    on-secondary: "#53210E"
    secondary-container: "#703722"
    on-secondary-container: "#F1A286"
    tertiary: "#D9C4A5"
    on-tertiary: "#3B2E19"
    tertiary-container: "#61523A"
    on-tertiary-container: "#DBC6A8"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#16130D"
    on-background: "#E9E1D7"
    surface: "#16130D"
    surface-dim: "#16130D"
    surface-bright: "#3C3931"
    surface-container-lowest: "#100E08"
    surface-container-low: "#1E1B15"
    surface-container: "#221F19"
    surface-container-high: "#2D2A23"
    surface-container-highest: "#38342D"
    on-surface: "#E9E1D7"
    surface-variant: "#424844"
    on-surface-variant: "#C2C8C2"
    outline: "#8C928D"
    outline-variant: "#424844"
    inverse-surface: "#E9E1D7"
    inverse-on-surface: "#333029"
    inverse-primary: "#476556"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

All screens use `dir="rtl"` and `lang="he"` on `<html>`. **Rubik** brings soft, rounded warmth to Hebrew headlines and section titles, while **Heebo** provides effortless, high-legibility scanning for body copy, chat responses, and form labels.

```yaml
typography:
  display-lg:
    fontFamily: "Rubik"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Rubik"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Rubik"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.15px
  headline-lg-mobile:
    fontFamily: "Rubik"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.1px
  headline-md:
    fontFamily: "Rubik"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Rubik"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Heebo"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-md:
    fontFamily: "Heebo"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Heebo"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Heebo"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Heebo"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Heebo"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column fluid layout (`390px` base viewport) with generous `20px` horizontal page padding and a strict `4px` / `8px` spacing rhythm. Horizontal carousels bleed cleanly to the viewport edge while preserving `20px` start alignment in RTL.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 28px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` `#FFF8F0` → `surface-container-low` `#FAF3E7` → `surface-container-lowest` `#FFFFFF`) paired with ultra-soft warm ambient shadows (`0 8px 24px -4px rgba(30, 27, 21, 0.06)`) on elevated cards and the floating chat button. Avoid heavy borders or stark drop shadows.

## Shapes

Soft, welcoming corner radii throughout: full pills (`9999px`) for primary buttons, filter chips, and the floating chat action; `24px` (`xl`) for featured feed cards and illustrations; `16px` (`lg`) for inputs, chat bubbles, and carousel cards.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are gentle, unhurried, and never jarring. Interactive taps respond cleanly within `150ms`, while cards and chat bubbles settle softly over `250ms` with a smooth decelerating curve. Nothing loops or pulses unnecessarily.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, calm, reassuring, and practical — never judgmental or alarmist. Speaks directly to the parent in natural, everyday Hebrew.
- **Clarity for tired readers:** Short paragraphs (2–3 sentences max), scannable bullet points, and clear source citations (e.g. `מקור: משרד הבריאות`) where medical guidance is referenced.
- **Button labels:** Action-oriented and clear (`המשך`, `המשך עם Apple`, `שאלי את Baby Step`).
- **Numbers & dates:** Standard Hebrew week counts (`בן 7 שבועות`, `בעוד 5 ימים`) with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
