# Design Language: The Forgotten Archive

## 1. Philosophy & Metaphor
This interface treats digital web demos like physical artifacts tucked into paper folders and stored in a quiet drawer. Instead of modern SaaS UI patterns (glassmorphism, bouncy springs, uniform product cards), every visual and motion choice reflects **heavy cardstock, aged ink, friction, and slight human imperfection**.

### Core Principles
* **Tactile over Digital:** Surfaces have subtle grain, crisp paper edges, and directional shadows that mimic overlapping sheets.
* **Weight & Friction:** Motion accelerates quickly when "pulled" and decelerates smoothly without rubbery bounce.
* **Editorial Restraint:** The interface frames the demos quietly; the interactive experiments inside the folders provide the visual fireworks.

---

## 2. Color System
Colors avoid pure white (`#FFFFFF`) and pure black (`#000000`), favoring warm, sun-faded paper stocks and softened ink tones.

### Surfaces
* `--bg-desk` (`#F2EFE9`): Primary viewport background; warm archival cotton.
* `--folder-manila` (`#E5D9C3`): Default aged manila folder stock.
* `--folder-kraft` (`#D2C1A5`): Darker kraft cardstock used for visual rhythm and depth between stacked folders.
* `--folder-sage` (`#CBD2C6`): Muted filing-cabinet green for featured or categorized folders.
* `--paper-insert` (`#FAF8F5`): Clean off-white index card inside each folder where live demos mount.

### Ink & Accents
* `--ink-primary` (`#23211E`): Soft charcoal typewriter ink for primary titles and body copy.
* `--ink-muted` (`#6E685F`): Faded graphite for timestamps, file numbers, and technical metadata.
* `--accent-stamp` (`#C84B31`): Dried red rubber-stamp ink for active states, status badges (`WIP`, `NEW`), and focus rings.
* `--border-crease` (`rgba(35, 33, 30, 0.14)`): `1px` crisp edge separating stacked paper layers.

---

## 3. Typography
* **System & Tabs (`--font-mono`):** `'IBM Plex Mono', 'Space Mono', monospace` — Used for folder tab labels, file IDs (`FILE_001`), dates, and tech tags. Tabs are set in `UPPERCASE` with `0.06em` letter-spacing.
* **Editorial & Notes (`--font-sans`):** `'Plus Jakarta Sans', system-ui, sans-serif` — Used for demo descriptions, notes, and UI controls inside an open folder.
* **Marginalia (`--font-hand`):** `'Caveat', cursive` — Used sparingly for small, rotated annotations (e.g., *"built in 2 hrs"*).

---

## 4. Elevation & Texture
* **Upward Stack Shadow (`--shadow-stack`):** Casts a tight shadow *upward* onto the folder behind it to reinforce physical layering in a vertical drawer.
* **Lifted Shadow (`--shadow-lifted`):** Deeper, softer shadow applied when a folder is pulled forward or opened onto the desk.
* **Paper Grain (`--grain-overlay`):** A non-interactive, low-opacity (`0.03`) SVG noise texture layered across the viewport to eliminate flat digital fills.

---

## 5. Motion & Physics Rules
* **Cardstock Curve (`--ease-paper`):** `cubic-bezier(0.22, 1, 0.36, 1)` — Fast initial response with a heavy, friction-dampened settle. Zero overshoot.
* **Riffle Speed (`--speed-riffle`):** `220ms` — Used when hovering across stacked folder tabs so rapid cursor movement feels responsive.
* **Pull Speed (`--speed-pull`):** `480ms` — Used when pulling a folder out of the stack into full view.
* **Micro-Tilt Rule:** Hover rotations must stay between `-1deg` and `1deg` to feel organic rather than cartoonish.

---

## 6. Component Vocabulary
1. **The Desk:** The outer viewport container (`--bg-desk`) with subtle paper grain.
2. **The Drawer:** The stacked list of overlapping folders.
3. **The Folder & Tab:** A cardstock container with a staggered top tab (`left: 4%`, `28%`, `52%` repeating) and upward stack shadow.
4. **The Slip:** The `--paper-insert` index card tucked inside a folder that peeks upward on hover and houses the live `<iframe>` or `<canvas>` demo when opened.
5. **The Stamp:** A sharp-cornered, `1.5px` bordered badge rotated `-2deg` in `--accent-stamp`.
