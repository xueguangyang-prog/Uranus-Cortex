# Uranus Cortex — Carbon Design System

**Status:** Draft v1.0  
**Platform:** React + Vite  
**Design foundation:** IBM Carbon Design System v11  
**Scope:** Design rules and implementation constraints only. This document does not authorize page or screen development.

## 1. Purpose and principles

Uranus Cortex is an AI-assisted software engineering platform. Its visual language must support sustained technical work, precise operational feedback, and high information density without becoming visually noisy.

The design system follows five principles:

1. **Clarity before decoration** — hierarchy, state, and affordances must be immediately legible.
2. **Operational precision** — task state, tool execution, file changes, and Git actions must never be ambiguous.
3. **Low visual fatigue** — restrained contrast distribution and predictable surfaces for long sessions.
4. **Carbon consistency** — use Carbon components, tokens, and interaction conventions before creating custom equivalents.
5. **Progressive disclosure** — expose essential state first; keep advanced details available without overwhelming the primary workflow.

## 2. Brand direction

Use the standard IBM Carbon visual language without introducing a separate Uranus Cortex brand palette.

- Base character: precise, quiet, technical, dependable.
- Avoid: consumer-chat styling, decorative gradients, excessive glass effects, oversized marketing typography, and generic admin-dashboard ornamentation.
- Use Carbon's standard interactive and semantic colors for their intended roles.
- Keep the interface restrained and prioritize readability over decoration.

## 3. Carbon theme strategy

### 3.1 Default theme

Use Carbon's **white (light) theme** as the default theme throughout the product. Do not add a dark-theme implementation or theme switcher unless explicitly requested later.

Keep theme configuration centralized through Carbon's supported theme mechanism. Do not scatter theme-specific color values across components.

### 3.2 Token policy

- Use Carbon design tokens and component themes as the source of truth.
- Use Carbon semantic tokens for text, surfaces, borders, interactive elements, and status.
- Do not create a custom brand accent palette.
- Do not redefine Carbon token names or silently change their meaning.
- Do not use opacity as a substitute for a semantic disabled, hover, or selected state.
- Any unavoidable raw color must have a documented technical reason and an accessibility check.

### 3.3 Semantic color roles

| Role | Intended use | Rule |
|---|---|---|
| Primary action | Confirmed, high-value action | Use Carbon interactive tokens; reserve for the primary action |
| Secondary action | Supporting actions | Lower visual emphasis than primary |
| Focus | Keyboard and active focus indication | Preserve visible Carbon focus treatment |
| Success | Completed task, successful check, committed operation | Pair color with text/icon |
| Warning | Pending approval, degraded state, risky change | State the consequence in text |
| Error | Failed execution, invalid input, rejected operation | Include actionable context where possible |
| Informational | Neutral status and guidance | Must not be confused with success |
| Running | Active execution | Use a consistent progress indicator and explicit label |

Never communicate a critical state by color alone.

## 4. Typography

- Use Carbon's type scale and font-family configuration as the default.
- Use the Carbon UI type family for interface copy.
- Use a monospace family for code, terminal output, diffs, hashes, and machine-readable identifiers.
- Do not use monospace for ordinary explanatory prose.
- Maintain clear hierarchy between page/region titles, section labels, body text, helper text, and metadata.
- Avoid all-caps labels for long phrases; reserve uppercase for short technical tags where appropriate.
- Do not reduce essential operational text below accessible, comfortably readable sizes.

Use Carbon defaults; do not introduce additional font dependencies without a demonstrated need.

## 5. Spacing, layout, and density

- Use Carbon spacing tokens as the only default spacing scale.
- Prefer consistent alignment and predictable spacing over arbitrary per-component values.
- Use a compact density only for genuinely data-dense technical regions such as logs, file trees, and diff metadata.
- Keep primary actions and destructive actions visually separated.
- Avoid nested cards when a simple surface, divider, or grouping is sufficient.
- Establish a clear distinction between global navigation, task-level navigation, work surfaces, and contextual detail regions.

No page-specific layout is defined in this specification.

## 6. Shape, borders, and elevation

- Follow Carbon component geometry by default.
- Use borders and surface contrast to establish structure; avoid decorative shadows.
- Reserve elevation for meaningful layering such as menus, dialogs, popovers, and transient overlays.
- Do not apply a universal rounded-card treatment to every region.
- Prefer Carbon defaults; custom radii are not required.

## 7. Interaction and accessibility

- All interactive controls must have clear default, hover, focus, active, disabled, loading, and error states as applicable.
- Keyboard navigation and visible focus are mandatory.
- Prefer native Carbon components for dialogs, menus, notifications, forms, and buttons.
- Destructive operations require an explicit, clearly labeled action and an appropriate confirmation pattern.
- Async operations must expose progress, completion, failure, and cancellation state where supported.
- Do not use icon-only controls without an accessible name and an adequate hit target.
- Meet WCAG 2.2 AA contrast requirements as the project baseline.
- Respect reduced-motion preferences; motion must communicate state, not decorate.

## 8. Product semantics

The following terms and states should remain consistent across the product:

| Concept | Canonical state vocabulary |
|---|---|
| Agent lifecycle | Idle, Starting, Running, Waiting, Completed, Failed, Stopped |
| Task lifecycle | Queued, In progress, Awaiting input, Completed, Failed, Cancelled |
| Tool execution | Pending, Running, Succeeded, Failed, Timed out |
| Git operation | Uncommitted, Staged, Committed, Pushed, Conflict |
| Approval gate | Required, Approved, Rejected, Expired |
| Environment | Provisioning, Ready, Unavailable, Terminating |

Use the same state label in text, logs, notifications, and accessible names. Do not invent synonyms for the same underlying state.

## 9. Component governance

1. Check Carbon before creating a custom component.
2. Wrap Carbon components only when the product needs stable domain semantics or shared behavior.
3. Keep wrappers thin; do not fork Carbon markup or styling without a documented reason.
4. Custom components must define their API, states, keyboard behavior, accessibility contract, and token dependencies.
5. Avoid global CSS selectors that override Carbon internals.
6. Keep custom styles scoped and token-driven.
7. Do not introduce another component library without explicit architectural review.

## 10. React and Sass implementation rules

- Keep Carbon imports centralized where practical.
- The current stylesheet entry point may load Carbon Sass with @use '@carbon/react';.
- Do not add custom brand tokens or theme overrides when Carbon defaults meet the requirement.
- Do not add page styles or screen components during the foundation phase.
- Avoid direct DOM manipulation; use React state and component APIs.
- Keep UI state separate from server/agent execution state.
- Do not treat visual loading state as proof that a backend operation succeeded.

## 11. Motion

- Use motion only to explain transitions, progress, hierarchy, or feedback.
- Prefer short, restrained transitions.
- Avoid looping animation except for genuinely active work.
- Provide reduced-motion behavior.
- Never use animation as the sole indication that an operation is running.

## 12. Confirmed design decisions

- Default theme: Carbon white (light).
- Color system: standard IBM Carbon palette and semantic tokens.
- No custom brand accent palette.
- No additional dark theme or theme switcher.
- Use Carbon typography, spacing, and component defaults unless a concrete product requirement justifies an exception.

## 13. Out of scope

This document does not authorize:
- Building pages, routes, screens, or visual prototypes.
- Implementing product workflows or interactive UI.
- Deploying the application.
- Merging the foundation branch into main.

## 14. Acceptance criteria for this specification

Before implementation of product UI begins:

- Carbon light theme is used as the default.
- Carbon semantic colors and tokens are used consistently.
- Semantic state vocabulary is accepted.
- Accessibility baseline is applied.
- Any deviations from Carbon are documented with rationale.
