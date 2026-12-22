# Blood Warrior of Warhammer
*By Gabriel and Steve*

A standalone 2D side-scrolling HTML5 Canvas game. No server, build step, or external dependencies required.

## Play Locally (No Server)
Open [index.html](index.html) directly in your web browser (double-click it). Keep the `sfx/` folder in the same directory so all 24 sound effects load properly.

## Controls
- **Move:** `A` / `D` or `Left` / `Right` arrow keys
- **Attack / Fire:** `Space` (Chainsword melee, Bolter, chapter heavy weapon — Blood: Heavy Flamer, Ultra: Melta Gun, Dark: Plasma Pistol — or Tank cannon)
- **Special 1 — Dash:** `Shift` (invulnerable dash attack; dodges enemy projectiles)
- **Special 2 — Inferno / Ultraslash / Deathwing:** `Enter` (chapter AOE special)
- **Mute SFX:** `M`

## Chapters
Click the glowing gene-seed emblem at the top of the title screen to switch chapters:
- **Blood (Blood Angels):** 10 HP, balanced speed, **Inferno** AOE, **Heavy Flamer** drop
- **Ultra (Ultramarines):** 14 HP, slower (`0.8×`), **Ultraslash** (smaller AOE, `2×` damage), **Melta Gun** drop
- **Dark (Dark Angels):** 8 HP, faster (`1.2×`), half dash cooldown, **Deathwing** (`1.5×` AOE, light damage), **Plasma Pistol** drop

## Host on GitHub Pages
1. Initialize a git repository and push the files (`index.html`, `.nojekyll`, `README.md`, and `sfx/`) to GitHub:
   ```bash
   git init
   git add index.html .nojekyll README.md sfx
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your game will be live at `https://<your-username>.github.io/<your-repo>/`.
