# THEME — visual + interaction spec (binding for every surface)

Every visual artifact in this course (portal, every `sim.html`, lab UIs, scenario UI, generated
slides where possible) MUST follow this spec. No exceptions, no improvisation. If you are an
agent building UI, read this file first and use `assets/theme/theme.css` (or inline the same
tokens for single-file `sim.html`).

## Hard rules
1. **NO emoji. NO icons. NO icon fonts. NO image glyphs.** Text only. ASCII and Unicode
   box-drawing characters (`┌ ─ ┐ │ └ ┘ ├ ┤ ┬ ┴ ┼ █ ░ ▒ ▓`) are allowed for borders/bars.
2. **NO external network at runtime** — no CDN fonts, no remote CSS/JS. Inline or use
   `assets/theme/`. (Reinforces the local-only rule.)
3. Two coexisting surfaces, switchable by a body class:
   - `.theme-win` — Windows 95 desktop aesthetic (default).
   - `.theme-linux` — light Linux aesthetic.
   Both keep a **clean white content background**. Terminal panes are always green-on-black.
4. Type: UI font stack = `"MS Sans Serif", Tahoma, Geneva, system-ui, sans-serif`.
   Mono/terminal stack = `"Consolas", "Lucida Console", "DejaVu Sans Mono", "Courier New", monospace`.

## Color tokens (defined as CSS variables in theme.css)
### Document / content (both themes)
- `--bg`        `#ffffff`   clean white background
- `--fg`        `#000000`   body text
- `--muted`     `#555555`
- `--rule`      `#000000`   hairline rules

### Windows 95 chrome (`.theme-win`)
- `--win-face`     `#c0c0c0`  window/button face (gray)
- `--win-light`    `#ffffff`  top-left bevel
- `--win-shadow`   `#808080`  bottom-right bevel
- `--win-dark`     `#000000`  outer bevel
- `--win-title`    `#000080`  active title bar (navy)
- `--win-title-fg` `#ffffff`
- `--win-title-inactive` `#7f7f7f`
- Bevels via classes `.raised` (outset) and `.sunken` (inset) — 2px borders using the four tokens.

### Linux light (`.theme-linux`)
- `--lin-panel`  `#f5f5f5`  panel background
- `--lin-border` `#cccccc`
- `--lin-accent` `#3465a4`  (muted blue, GNOME-ish)
- Flat 1px borders, subtle, no bevels.

### Terminal pane (`.terminal`, both themes)
- `--term-bg`   `#000000`
- `--term-fg`   `#00ff00`   primary phosphor green
- `--term-dim`  `#00aa00`   secondary
- `--term-cursor` `#00ff00`  (steady block, optional blink)
- Always monospace. Selection: green bg / black fg.

## Keyword highlighting ("as per any OS")
Syntax highlighting is provided by a tiny self-contained highlighter (no Prism/no network).
Token classes are the contract; the *palette* swaps with the active theme so colors match the
host OS convention:

| token class | meaning   | `.theme-win` (classic console)     | `.theme-linux` (light) |
|-------------|-----------|------------------------------------|------------------------|
| `.tok-kw`   | keyword   | `#000080` navy                     | `#9c36b5` purple       |
| `.tok-str`  | string    | `#008000` green                    | `#2f9e44` green        |
| `.tok-num`  | number    | `#aa5500` brown                    | `#1971c2` blue         |
| `.tok-com`  | comment   | `#808080` gray italic              | `#868e96` gray italic  |
| `.tok-fn`   | function  | `#800080` purple                   | `#e8590c` orange       |
| `.tok-op`   | operator  | `--fg`                             | `--fg`                 |
Inside a `.terminal` pane, highlighting uses brighter-on-black variants (all in the green/amber
family) so it stays readable on the phosphor background.

## Layout idioms
- Windows: a `.window` = `.raised` frame + `.titlebar` (navy, left-aligned text, NO icons; a
  right-aligned `[_][□][X]` rendered as plain text characters is allowed) + `.window-body` (white).
- Buttons: `.btn` gray `.raised`, becomes `.sunken` on `:active`. Text labels only.
- Status bars / score panels: `.statusbar` `.sunken`, monospace, box-drawing separators.
- Scenario/terminal output: `.terminal` panes; prompts like `meridian@host:~$ ` in dim green.

## Acceptance (theme is "done" for a surface when)
- Renders offline with no external requests (check devtools Network = empty).
- Zero emoji/icons present (grep the file for emoji/icon-font references = none).
- Toggling `.theme-win` ⇄ `.theme-linux` restyles cleanly; white content bg in both.
- Any code shown is keyword-highlighted with the token classes above.
