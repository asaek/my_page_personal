# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal landing page for Asael Ponce Silva (computing consultancy), in Spanish (`lang="es"`). It is a static site: a single `index.html` with inline CSS and JS, plus assets in `img/`. There is no build system, package manager, tests, linter, or git repository.

To preview, open `index.html` in a browser (or run `python3 -m http.server` from the repo root).

## Architecture

Everything lives in `index.html`:

- **Theming**: CSS custom properties (`--bg`, `--title`, `--accent`, ...) defined under `:root` / `:root[data-theme="light"]` with a dark counterpart. Two scripts cooperate: an inline `<head>` script sets `data-theme` on `<html>` before first paint (from `localStorage['theme']`, falling back to `prefers-color-scheme`) to avoid flashing, and a script at the end of `<body>` wires the `#themeToggle` button. Change colors via the variables, not hard-coded values. The palette is documented in a comment at the top of the `<style>` block.
- **Sections**: top bar (`header.bar`), hero, services (3 `article.service`), "Mi trabajo", and footer.
- **"Mi trabajo" carousel**: `#workTrack` is a horizontal `scroll-snap` strip of `article.project` cards (vertical phone screenshot on the left inside `.shot`, text in `.project-body` on the right). Screenshots are forced to a 9:21 phone ratio with `object-fit: cover` inside a CSS phone bezel, so images in `img/` should be cropped to just the device screen (no emulator window or transparent margins). To add an app, copy an `<article class="project">`; cards with `<div class="empty">Captura</div>` are placeholders. The ←/→ buttons (`#workPrev`/`#workNext`, shown at all widths) are driven by a script at the end of `<body>` that scrolls one card width and disables at the ends.
- **Contact details** (email, phone, WhatsApp `wa.me` link, LinkedIn) are duplicated across the top bar, hero CTA, and footer. Update all occurrences together.
- A commented-out `facebook-domain-verification` meta tag in `<head>` is a placeholder for the Meta Business domain verification code.
- Fonts: Manrope via Google Fonts.
