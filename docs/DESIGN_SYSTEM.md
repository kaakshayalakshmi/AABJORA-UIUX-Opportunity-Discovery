# AABJORA Design System

## Visual direction

AABJORA uses a midnight-navy foundation, electric indigo actions, calm neutral surfaces, and restrained gradient depth. The aim is thoughtful and capable—not loud—so early-career seekers can scan information with confidence.

## Tokens

| Token | Value / intent |
| --- | --- |
| `--navy` | `#091632`, brand foundation |
| `--blue` | `#4868f7`, primary interaction color |
| `--surface` | Page/card surface, white in light theme |
| `--surface-soft` | Quiet section background |
| `--line` | Low-contrast structural border |
| `--radius` | `18px`, primary card/container radius |
| `--radius-sm` | `12px`, control radius |

The system is implemented as CSS custom properties in `src/styles/index.css`; dark theme values are set with `data-theme="dark"` on the document root.

## Typography

- **Manrope** is used for interface and long-form clarity.
- **Playfair Display** is used sparingly in the hero to give the brand a distinctive human note.
- **DM Mono** labels lightweight metadata, search context, and section kickers.

Body copy is at least 16px in general reading contexts. Regular labels remain at or above 14px where task-critical.

## Reusable patterns

- `OpportunityCard` supports standard and featured density.
- `Filters` contains labeled native controls, a mobile drawer, reset action, and active-count indicator.
- `EmptyState`, `ErrorState`, and skeleton cards make asynchronous states explicit.
- Buttons have clear primary, secondary, and light variations plus visible keyboard focus.

## Accessibility notes

The module uses semantic landmarks, heading order, skip navigation, labeled search/filter controls, keyboard-operable menus, focus-visible styling, status announcements, and reduced-motion handling. It has not been independently audited for full WCAG 2.2 AA conformance.
