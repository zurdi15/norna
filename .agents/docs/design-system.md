# Design system (Norna frontend)

The frontend was rebuilt from scratch on the `norna-redesign` branch (plan: `plans/norna-redesign.md`).
The visual direction was fixed in phase 0: IBM Plex Sans + Plex Mono, Fjord accent in its "steel" tone,
runic radii (3/5/8/14px), and the Norns' captions (Urðr / Verðandi / Skuld) over past / present / future.

## Tokens

- Colors, type scale, radii, elevation and motion come from Audhumla's `norna` theme
  (`audhumla/themes/norna.css`), bridged into Tailwind by `audhumla/tailwind.css`. Change them in
  Audhumla, not here. `frontend/src/styles/tokens.css` only keeps what is Norna's own: IBM Plex as
  the body font, the z-index scale of the overlays still drawn here, and `--size-touch`.
- Colors resolve per scheme. `color-scheme` follows the OS until `useColorScheme()` (which
  delegates to Audhumla's `applyColorScheme`) stamps `data-scheme` on `<html>`. Never add a dark override by hand; change the token.
- Utilities: `bg-canvas`, `bg-surface`, `bg-surface-sunken`, `border-line`, `text-ink`,
  `text-ink-muted`, `text-ink-faint`, `bg-accent text-on-accent`, `text-danger`… Radii are
  `rounded-inner`, `rounded-ctl` (controls), `rounded-card` and `rounded-sheet`. Audhumla utilities: `au-thread` (1px line
  filling a row), `au-no-callout`, `au-safe-top/bottom/start/end`. Norna's own, in `styles/main.css`:
  `caption` (mono uppercase label), `border-hair`/`border-b-hair` (1.5px) and `tracking-code`.
- Text sizes: `3xs`(10) `2xs`(11) `xs`(12) `sm`(13) `base`(14, pointer body) `md`(15, touch body)
  `lg`(16, inputs on touch) `xl`(18) `2xl`(22) `3xl`(28).
- Browser chrome (`theme-color`, PWA manifest) can't read tokens. Keep the hex copies in
  `index.html` and `vite.config.ts` in sync with `--au-canvas`; at runtime Audhumla updates the meta from the token.

## Components

- Primitives come from `audhumla` (`AuButton`, `AuInput`, `AuDialog`, `AuMenu`, `AuSelect`…):
  import them by name, merge classes with its `cn()`. Audhumla's language follows Norna's through
  `provideAudhumlaLocale()` in `App.vue`. If a primitive is missing or wrong, fix it in Audhumla.
- There is no `src/ui/`: everything generic lives in Audhumla (`AuCalendar`, `AuColorSwatches`,
  `AuColorDot`, `AuContextMenu`, `AuThreads`, `AuToaster` + `toast`, `AuIconButton` with `tooltip`,
  `useSwipeAction`, `useLongPress`, `toCssHex`, `contrastInk`). Norna passes its own data: the label
  palette in `constants/labelColors.json` through `useColorSwatches()`.
- `src/features/<area>/`: domain components. `src/pages/`: thin route components.
- Icons: Lucide via `AuIcon`. An icon-only `<button>`/`AuButton` needs an accessible name
  (`eslint-rules/icon-button-accessible-name.js`); `AuIconButton` requires a `label` prop and shows it as a tooltip with `tooltip`.
- Pickers and menus open as a popover or dropdown from `md` up and as a bottom sheet or action
  sheet below it, through one adaptive overlay. Don't build two versions of a picker.

## Overlays

- Dialogs and drawers stack in the order they open (Audhumla's `useLayerStack`): a
  confirmation or a picker sheet opened from a dialog covers it and its backdrop dims it.
  Menus, popovers and selects use the popover layer, above every dialog. A new overlay uses the same.
- `AuAdaptivePopover` opens from a `trigger`, or points at an `anchor` that doesn't open it (a text
  selection). Never fake an anchor with an invisible trigger: it gets button semantics.
- `confirm()` (from `audhumla`, rendered by `AuConfirmHost` in `App.vue`) for destructive actions; toasts through `@/message` (Audhumla's `toast`; the text is the toast id, so repeats replace).
- On touch, row and card menus open with a long press as an action sheet (`AuContextMenu`).

## Pages, panels and dialogs

- A task opens beside the page it came from on wide screens (`/tasks/:id` with the page in
  `history.state`), and full screen on phones. Routes with `meta.modal` (settings of a project,
  create forms, About) open as a dialog over the page they came from; linked directly, they are
  pages. Link to both through `useBackdropLink()`; frame dialog pages with `ModalPage`.
- A page shown behind a panel or dialog reads its own url through `useDisplayedRoute()` /
  `useDisplayedRouteQuery()`, never `useRoute()` (that is the route on top).
- `meta.bare` renders a route without the shell but still needs a session (OAuth consent).
- Settings pages are framed by `features/settings/`: `SettingsPage` (header, back on phones),
  `SettingsSection`, and `SettingsRow` (label and description left, control right; it names the kit
  control inside, as `AuField` does). Settings save as they change, with one quiet toast.

## Data on screen

- Reads follow the cache live (`useProject`, `useLabels`…). An edit form copies what it edits into
  its own draft once the data has loaded; it never edits the cached object.
- Copy buttons use `useCopyFeedback()`: a brief check mark after a successful copy, no toast.

## Lint guardrails

- ESLint (`better-tailwindcss`) rejects unknown classes, conflicting classes and arbitrary colors
  (`bg-[#…]`, `text-[oklch(…)]`). Stylelint runs on plain CSS and enforces logical properties.

## Contracts the rewrite must keep

- URLs the backend or emails emit: `/tasks/:id`, `/projects/:id`, `/teams/:id`,
  `/user/settings/{general,api-tokens,email-update}`, `/?userEmailConfirm=`, `/?userPasswordReset=`,
  `/?accountDeletionConfirm=`, `/get-password-reset`, `/migrate/*`, `/user/export/download`,
  `/share/:share/auth`, `/auth/openid/:provider`, `/oauth/authorize`. Route names stay stable too.
- `index.html`: `<div id="app"></div>` (pkg/routes/static.go injects config after it), the
  `window.API_URL = '/api/v1'` line with single quotes, and a bare `<head>` (CI injects `window.TESTING`).
- Desktop: `?mode=quick-add` and the `window.quickEntry` / `window.nornaDesktop` bridges (no desktop app ships now; they stay for one).
- The service worker's `notificationclick` handler and the `package.json` scripts `build`,
  `build:dev` and `preview:dev` (used by magefile.go and release.yml).

## Upstream

Only the backend follows upstream. `mage dev:sync-upstream` merges `upstream/main`, restores
`frontend/` from HEAD and regenerates the API client. Review the list of discarded upstream frontend
changes it prints; `frontend/embed.go` and the e2e harness may still need a manual port.

## Guards

`pnpm guard` (CI, lint job) fails on raw hex colours, `cubic-bezier()`, arbitrary lengths like `w-[13px]` and
`dark:` variants in `src`; `pnpm guard:utilities` (CI, after build) fails on utilities Tailwind dropped and
CSS variables read but never declared. A line may opt out with `audhumla-guard-ignore` and a reason.
