# Design System Contract (`DESIGN.md`)

Keep `DESIGN.md` concise, inspectable, and honest. Record proven tokens and intentional tradeoffs rather than aspirational fluff.

## Recommended Structure

```markdown
# Design Contract: <Product / Surface Name>

## 1. Memorable Core & Intent Mode(s)
- **What makes this unmistakably recognizable:** <1 concrete visual/interaction thesis>
- **Surface Modes:** `<Surface> -> <Persuade | Operate | Read | Experience>`

## 2. Safe Choices vs Deliberate Risks
- **Safe Choices (Earned Familiarity):** <e.g. standard keyboard nav, calm Operate spacing>
- **Deliberate Risks:** <risk taken> | **Gain:** <why it elevates> | **Cost:** <what must be guarded>

## 3. Core Tokens (5 Groups)
- **Palette:** ground, surface, primary-ink, muted-ink, accent, semantic-error/warn/ok
- **Typography:** display voice + reading/UI face + strict `rem` scale + `tabular-nums` rule
- **Spacing & Geometry:** base unit, container max-widths (`60-75ch` prose), concentric radii rule
- **Elevation & Borders:** hairline vs 3-layer shadow levels
- **Motion:** duration range (`150-250ms`), easing, `prefers-reduced-motion` fallback

## 4. Decisions Log (Intentional Rule Exceptions)
- **[YYYY-MM-DD] <Exception>:** Waived <rule> on <surface> because <reason>.
```
