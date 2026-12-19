# Blood Warrior of Warhammer
*By Gabriel and Steve*

A standalone 2D side-scrolling HTML5 Canvas game. No server, build step, or external dependencies required.

## Play Locally (No Server)
Open [index.html](index.html) directly in your web browser (double-click it). Keep the `sfx/` folder in the same directory so all 24 sound effects load properly.

## Controls
- **Move:** `A` / `D` or `Left` / `Right` arrow keys
- **Attack / Fire:** `Space` (Chainsword melee, Bolter, Melta Gun, or Tank cannon)
- **Special 1 — Dash:** `Shift` (invulnerable dash attack; dodges enemy projectiles)
- **Special 2 — Inferno:** `Enter` (fire & dust AOE; gibs enemies)
- **Mute SFX:** `M`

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
