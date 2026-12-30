# Alpona Studio — Interactive 2D/3D Bengali Alpona Symmetry Art & Image Processing Lab

**Course:** CSE 401 & CSE 402 — Computer Graphics & Image Processing Lab
**Institution:** Department of Computer Science and Engineering, Metropolitan University, Sylhet
**Submitted to:** Shrabanti Chowdhury, Senior Lecturer

| Author | Student ID | GitHub |
| --- | --- | --- |
| Shimul Chowdhury | 231-115-087 | [@ShimulCoding](https://github.com/ShimulCoding) |
| Gobindo Debnath Dipro | 231-115-118 | [@dipro20debnath](https://github.com/dipro20debnath) |

Alpona Studio is a design studio for **alpona** — the traditional Bengali floor art drawn with rice paste for
Pohela Boishakh, Ekushey February and pujas. Every stroke is mirrored around a centre point (radial symmetry),
so a few strokes become a complete alpona, and a dot-grid **kolam composer** turns rows of pulli dots
into one-stroke kolam designs. All graphics algorithms (Bresenham, midpoint circle, seed fill,
clipping, 2D/3D transformations, projection, Z-buffer, Phong lighting, FFT, morphology…) are implemented
from scratch, **twice**: once in **TypeScript** for the web studio and once in **C++11** for the desktop
app and command-line tool, and both versions are covered by automated tests.

The project contains **two programs**. You can run either one, or both:

| | Program | What you need | Time to first run |
| --- | --- | --- | --- |
| **Part A** | **Web Studio** (the full app, all features) | Node.js | ~3 minutes |
| **Part B** | **C++11 Desktop App** (OpenGL / FreeGLUT) + **AlponaCLI** | Code::Blocks with MinGW (FreeGLUT is included) | ~5 minutes |
| **Part C** | Automated tests (62 TypeScript + 48 C++11) | Node.js, g++ | ~1 minute |

## Use Alpona Studio (no install)

**Open it in your browser: <https://shimulcoding.github.io/Alphona/>**

- Works in Chrome, Edge, Firefox and Safari, on computers, tablets and phones.
- **Install it as an app:** in Chrome or Edge, click the install icon at the right of the address bar
  (or menu **⋮ → Cast, save and share → Install page as app**). On Android: menu **⋮ → Add to Home screen**.
  On iPhone/iPad (Safari): **Share → Add to Home Screen**. It then opens in its own window with its own icon.
- **Works offline** after the first visit, and your drafts and project gallery are saved in your own browser.
  Nothing is uploaded: there is no server, account or tracking. See the
  [privacy policy](https://shimulcoding.github.io/Alphona/privacy.html) ([`public/privacy.html`](public/privacy.html)).
- **Windows desktop app (C++/OpenGL):** download the latest `AlponaStudio-…-windows-x64.zip` from
  [Releases](https://github.com/ShimulCoding/Alphona/releases), extract it and double-click `AlponaStudio.exe`.

The rest of this README is for running and building the project from source.

### Quick start (cheat sheet)

Already have the tools? These are all the commands. Each part is explained step by step below.

| Goal | Windows | Linux / macOS |
| --- | --- | --- |
| Web Studio | double-click `RUN_STUDIO_WEB.bat` | `npm install` then `npm start` → <http://localhost:3000> |
| Desktop app | open `cpp-alpona-studio\AlponaStudio.cbp` in Code::Blocks → **F9** | `cd cpp-alpona-studio && make && ./AlponaStudio` |
| Command-line tool | `cd cpp-alpona-studio` → `mingw32-make cli` → `AlponaCLI.exe --help` | `cd cpp-alpona-studio && make cli && ./AlponaCLI --help` |
| All tests | `npm test` and `mingw32-make test` | `npm test` and `make -C cpp-alpona-studio test` |

### Prerequisites

| Tool | Needed for | Version | How to get it |
| --- | --- | --- | --- |
| **Node.js** (includes npm) | Web Studio, TypeScript tests | **20.19+** or **22.12+** (22 LTS recommended) | <https://nodejs.org/> |
| **Code::Blocks + MinGW** (Windows) | Desktop app, CLI, C++ tests | 64-bit `codeblocks-…mingw-setup.exe` | <https://www.codeblocks.org/downloads/binaries/> |
| **g++ + make** (Linux) | Desktop app, CLI, C++ tests | any g++ with C++11 | Ubuntu/Debian: `sudo apt install build-essential` · Fedora: `sudo dnf install gcc-c++ make` |
| **FreeGLUT** (Linux only) | Desktop app only (not CLI/tests) | 3.x | Ubuntu/Debian: `sudo apt install freeglut3-dev` · Fedora: `sudo dnf install freeglut-devel` |
| **Xcode Command Line Tools** (macOS) | Desktop app, CLI, C++ tests | any | `xcode-select --install` (GLUT and OpenGL are built in) |

On Windows, FreeGLUT is already included in the project (`cpp-alpona-studio/third_party/freeglut`), so you don't install it.
No database, API key, account or `.env` file is needed for any part.

---

## 0. Download the source code

**Option 1 — ZIP (easiest):** on the GitHub page click the green **`<> Code`** button → **Download ZIP**,
then right-click the ZIP → **Extract All…**. Open the extracted `Alphona-main` folder.

**Option 2 — Git:**
```bash
git clone https://github.com/ShimulCoding/Alphona.git
cd Alphona
```

> Tip for Windows: extract to a short path without special characters, e.g. `C:\Alphona-main`.

---

## Part A — Run the Web Studio (recommended)

### A1. Install Node.js (one time)
Download and install **Node.js 22 LTS** from <https://nodejs.org/> (keep all default options).
Node.js **20.19 or newer** is required; older versions will not work.

To check: open *Command Prompt* and type `node -v` — it should print `v22.x.x` (or `v20.19` or newer).

### A2. Start the app

**Windows (1 click):** double-click **`RUN_STUDIO_WEB.bat`** in the project folder.

- The first time, it installs the dependencies (needs internet, 1–3 minutes).
- Then your browser opens **<http://localhost:3000>** automatically.
- Keep the black window open while you use the app. Close it (or press `Ctrl+C`) to stop.

**Any OS (terminal / VS Code / PowerShell):**
```bash
npm install
npm start
```
`npm start` opens the browser automatically. (`npm run dev` does the same without opening the browser —
then open <http://localhost:3000> yourself.)

No API keys, accounts or `.env` file are needed. After the first install, the app works offline.

### A3. Guided tour — try every feature (follows the demo video)

Each step says what to click and what you should see. Steps 1–7 take about 5 minutes.

**Studio (the drawing page)**

1. **Pick a template.** In the *Quick-Start Canvas* bar at the top, click **Padma Lotus Courtyard**,
   **Boishakhi Terracotta Sun** or **Shankha & Kalka Rosette** → a complete alpona appears.
   Click **Blank Artisan Canvas** to start empty.
2. **Draw with symmetry.** With **Freehand (`F`)** selected, drag on the canvas → your one stroke is copied
   into every sector. In *Radial Symmetry* (right panel) click **4 / 6 / 8 / 12** or move the *Mirror lines*
   slider (3–16); untick **Reflect** to switch from mirror (dihedral Dₙ) to pure rotation (Cₙ).
3. **Other tools.** Line (`L`), Circle (`O`), Polygon (`P`), Bézier (`C`), Transform (`V`),
   Seed Fill (`B` — click inside a closed shape to fill it), Stroke Eraser (`E`), Group Select (`A`).
   Pick colours from *Alpona Pigments* and the floor colour from *Surface*.
4. **Undo / Redo / Clear** with the buttons under the canvas or `Ctrl+Z` / `Ctrl+Y`. Picking a template
   or opening a project can also be undone, so a mis-click never loses a drawing.
5. **Layers tab** (right panel): every stroke is a layer — hide/show, lock, delete, change opacity,
   bring forward / send backward, and colour-coded groups.
   **Craft tab:** procedural *Compose Alpona* (L-system vines, phyllotaxis, rhodonea petals),
   2D transformation matrix (scale, shear, shift) and the clipping window.
6. **Kolam Dot Grid** (Craft tab, below *Procedural Composer*): choose rows × columns of pulli dots
   (2–12), a symmetry (**Free / Mirror / Rotate**) and the mirror density, then click **Draw Kolam**.
   The result line shows how many loops were traced — with *One continuous stroke* ticked it searches
   seeds until the whole kolam is **one single line**. Tick *Colour each loop differently* and untick
   *One continuous stroke* to see every separate loop in its own colour. **Next** gives a new design,
   **+ Add on Top** layers a kolam over the current drawing. The kolam is made of normal layers, so it
   can be edited, exported, and viewed in 3D View and Floor & Print like any other drawing.
7. **Zoom & snap** (bar above the canvas): zoom −/+, **Pan**, **1× 720 ↔ 2× HD** preview,
   **Axis Snap**, **Ring Snap**, **Compass Lock**.

**Save, open and export** (buttons under the canvas and top-right)

8. **Export SVG** → downloads `alpona-studio-vector.svg` (strokes as vector lines, Seed Fill areas as
   filled vector shapes, so it matches the screen). **Export 4K PNG** (top right) →
   `alpona-studio-4k-uhd.png`. **Print Stencil** → `alpona-printable-stencil-300dpi.png`.
   **Replay Timelapse** replays how the alpona was drawn; **Export Reel** records it as a 1080×1080
   `.webm` video. **Greeting Card** adds a festive frame and caption to the design (included in exports).
9. **Save .alpona** → downloads `alpona-studio-project.alpona.json`. Click **Clear**, then
   **Load .alpona** and choose that file → your drawing comes back.
10. **Projects** (top bar): save several designs in the browser with thumbnails; open, rename or delete them.
   The studio also auto-saves — reload the page and your work is still there. The footer shows
   *Synced to Local Storage*, or a red *Not saved* warning if the browser blocks storage.

**The other three views** (top navigation)

11. **Image Lab** — image processing on your current design: point operations (grayscale, negative,
    log, gamma, contrast stretch, **histogram equalization** with live histogram), spatial 3×3 filters,
    morphology and **2D FFT**.
12. **3D View** — your alpona on a 3D courtyard: 1-, 2- and 3-point perspective vs. parallel projection,
    hidden-surface removal (**Wireframe / Painter's / Z-Buffer / Depth Map**), pitch/yaw/roll sliders,
    the live 4×4 matrix, and Night Diya Phong/Gouraud lighting.
13. **Floor & Print** — **Virtual Floor Try-On** (drag the 4 corner pins TL/TR/BR/BL to fit a floor
    photo; 3×3 homography; *Upload Photo* to use your own), **Chalk Blueprint & A4** printing at real
    size, **Team Planner**, **Saree Border** (frieze groups), **Laser Bridges** (stencil island
    bridging), **Jamdani Weave** chart, **Photo Unwarper** and **Projector & Trace**.
    **Team Planner** splits a large alpona (e.g. Shaheed Minar) between teams: choose the number of
    teams (1–24), **Sectors** (pie slices, numbered clockwise from the top) or **Strips** (bands from
    the top), the real width on the floor and the paint coverage. Each team gets its painted area and
    paint per colour; click a team to highlight its section, and download a printable **Team Sheet
    PNG** or a **Paint List CSV**.

**Help inside the app**

14. **Documentation** — Quick Start & Advanced Techniques manuals (the canvas stays usable beside it).
    **Run & Keys** (or press `?`) — all keyboard shortcuts. **C++ & Specs** — live matrices and a browser
    for the C++11 source files.

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `F` `L` `O` `P` `C` | Freehand, Line, Circle, Polygon, Bézier | `4` `6` `8` | 4, 6 or 8 sectors |
| `V` `B` `E` `A` | Transform, Seed Fill, Eraser, Group Select | `R` | Mirror (reflect) on/off |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo | `G` / `X` | Guides / symmetry axes on/off |
| `?` | Shortcut help | `Esc` | Close the help / Projects window |
| `S` | Axis Snap on/off | | |

Single-letter shortcuts are ignored while you are typing in a text box.

---

## Part B — Run the C++11 Desktop App (Code::Blocks + FreeGLUT)

The desktop app is a 1000×796 OpenGL window with **37 clickable buttons**: drawing tools, 4 templates,
6 pigments, 3 floor surfaces, 4×/6×/8×/12× symmetry with mirror, snap and guide axes, zoom, PNG/SVG/STL
export and 4 views (**2D Studio, Image Lab NPR, 3D Courtyard, Night Diya 3D**). Press **`K`** to draw a
7×7 pulli kolam (press again for a new one).

### B1. Windows with Code::Blocks
1. Install **Code::Blocks** with MinGW (the `codeblocks-…mingw-setup.exe` from <https://www.codeblocks.org/downloads/binaries/>).
2. Open **`cpp-alpona-studio\AlponaStudio.cbp`** in Code::Blocks and press **F9** (Build and run).
   Nothing else to install: **FreeGLUT 3.6.0 for 64-bit MinGW is bundled** in
   `cpp-alpona-studio\third_party\freeglut`, the project already points to it, and the build copies
   `libfreeglut.dll` next to `bin\Release\AlponaStudio.exe`.
3. Next time, just double-click **`RUN_CPP_DESKTOP.bat`** — it starts the built app directly
   (if the app is not built yet, it tries `mingw32-make`, and otherwise opens the project in Code::Blocks).

### B2. Linux / macOS terminal
Install the compiler and FreeGLUT once (see [Prerequisites](#prerequisites)):
```bash
sudo apt install build-essential freeglut3-dev
```
(Fedora: `sudo dnf install gcc-c++ make freeglut-devel`. macOS: `xcode-select --install`, GLUT is built in.)

Then build and start the app:
```bash
cd cpp-alpona-studio
make
./AlponaStudio
```
The app needs a graphical desktop. Over SSH or in a container without a display it stops with
`failed to open display` (use the CLI from Part C there instead). On Windows with MinGW in `PATH` the same
commands are `mingw32-make` and `AlponaStudio.exe`.

### B3. Using the desktop app
Click the buttons, or use the keys:

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `F` `L` `O` `B` | Brush, Line, Circle, Fill | `4` `6` `8` `2` | 4×, 6×, 8×, 12× symmetry |
| `U` / `Y` / `C` | Undo / Redo / Clear | `R` | Mirror (Dₙ) ↔ rotation (Cₙ) |
| `M` / `N` | Padma Lotus / Boishakhi Sun template | `A` / `X` | Guide axes / Magnetic snap |
| `q` `w` `e` `d` `z` | Ivory, Sindoor, Turmeric, Pata, Neel | `+` `-` `0` | Zoom in / out / 100% |
| `S` / `V` / `T` | Save PNG / SVG / 3D STL | `K` | Pulli kolam (next design on each press) |
| `Esc` | Exit | | |

Exported files (`alpona_export_N.png`, `alpona_vector_N.svg`, `alpona_pitha_mold_N.stl`) are saved in the
`cpp-alpona-studio` folder. More details: [`cpp-alpona-studio/README.md`](cpp-alpona-studio/README.md).

---

## Part C — Automated tests & the command-line tool

```bash
# TypeScript engine: 62 tests (run in the project folder, after npm install)
npm test

# C++11 engine: 48 tests, no OpenGL needed (Windows: mingw32-make test)
cd cpp-alpona-studio
make test

# Headless C++11 CLI (Windows: mingw32-make cli, then AlponaCLI.exe ...)
make cli
./AlponaCLI --motif padma --export-png padma.png --export-svg padma.svg \
            --export-stl padma_pitha.stl --mode pitha --export-weave padma_loom.csv \
            --export-stencil padma_stencil.png
./AlponaCLI --kolam 7x7 --kolam-symmetry mirror --export-png kolam.png --export-svg kolam.svg
./AlponaCLI --motif padma --size 720 --team-plan 6 --floor-cm 300 --export-team-plan teams.csv
./AlponaCLI --help
```

Expected: `# pass 62` / `# fail 0` and `All 48 C++11 Alpona Studio v1.4.2 tests passed!`.
The CLI writes its files into the `cpp-alpona-studio` folder. All CLI options are listed by `--help` and in
[`cpp-alpona-studio/README.md`](cpp-alpona-studio/README.md#4-tests-and-alponacli).

### All commands at a glance

Web Studio (run in the project folder):

| Command | What it does |
| --- | --- |
| `npm install` | Install the dependencies (once). `npm ci` installs the exact versions from `package-lock.json`. |
| `npm start` | Development server on <http://localhost:3000> and opens the browser |
| `npm run dev` | Same server without opening the browser (also reachable from other devices on your network) |
| `npm test` | 62 TypeScript engine tests |
| `npm run lint` | TypeScript type check |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the production build from `dist/` on <http://localhost:4173> (run `npm run build` first) |

C++11 (run inside `cpp-alpona-studio`; on Windows type `mingw32-make` instead of `make`):

| Command | What it does |
| --- | --- |
| `make` | Build the desktop app `AlponaStudio` (OpenGL / FreeGLUT) |
| `make cli` | Build the command-line tool `AlponaCLI` (no OpenGL needed) |
| `make test` | Build and run the 48 C++11 tests (no OpenGL needed) |
| `make clean` | Delete the built programs |

---

## Syllabus coverage (CLO-1 to CLO-6)

| CLO | Topics | Where in the code (C++11 `cpp-alpona-studio/src/*.cpp` & TypeScript `src/graphics/*.ts`) |
| --- | --- | --- |
| **CLO-1** | Colour models (RGB/HSV/CMYK), Porter-Duff alpha compositing, K-means quantization, dithering, DDA & Bresenham line, seed fill | `rasterizer`, `canvas_buffer.h`, `floodfill`, `colorModels.ts`, `colorway_remap`, `weave_chart` (Bayer & Floyd–Steinberg) |
| **CLO-2** | Midpoint circle, cubic Bézier (de Casteljau), 2D homogeneous transforms (T·R·Sh·S and inverse), Chaikin subdivision, L-systems, mirror-curve (pulli kolam) tracing with reflection & rotation symmetry | `rasterizer`, `bezier`, `transforms`, `layer_transform`, `stroke_craft`, `generative_composer`, `kolam_composer`, `canvas_assist`, `viewport_camera`, `frame_cache` |
| **CLO-3** | Line clipping (Cohen–Sutherland, Liang–Barsky), polygon clipping (Sutherland–Hodgman, Weiler–Atherton), hit-test picking | `transforms`, `layer_stack` |
| **CLO-4** | 3D transformations, parallel vs. perspective projection, 3D relief meshes (STL), frieze groups, 3×3 homography | `projection3d`, `stl_stamp`, `homography`, `photo_unwarper`, `frieze_border` |
| **CLO-5** | Hidden-surface removal (Painter's, Z-buffer), Phong/Gouraud illumination, NPR shading | `projection3d`, `phong_lighting`, `natural_media` |
| **CLO-6** | Image fundamentals, histogram, BFS connectivity (N₄, N₈), spatial & FFT filters, morphology, pixel classification & region partitioning (team floor plan) | `image_processing`, `photo_unwarper`, `stencil_bridger`, `team_planner` |

## Project structure

```
Alphona/
├── RUN_STUDIO_WEB.bat        Windows 1-click launcher for the web studio (Part A)
├── RUN_CPP_DESKTOP.bat       Windows launcher for the C++ desktop app (Part B)
├── package.json              Web app dependencies and scripts (npm start / test / build)
├── index.html, src/          Web studio (React + TypeScript + Vite)
├── public/                   App icons, manifest.webmanifest and sw.js (installable, offline web app)
├── .github/workflows/        CI (ci.yml), website deploy (deploy-web.yml), desktop releases (release-desktop.yml)
│   ├── App.tsx, components/  User interface
│   └── graphics/             Graphics engine + graphics.test.ts (62 tests)
└── cpp-alpona-studio/        C++11 engine
    ├── src/, include/        Engine, main.cpp (FreeGLUT desktop app), cli_pipeline.cpp (AlponaCLI)
    ├── tests/                test_graphics.cpp (48 tests)
    ├── third_party/freeglut/ FreeGLUT 3.6.0 for 64-bit MinGW (Windows build, no install needed)
    ├── AlponaStudio.cbp      Code::Blocks project
    └── Makefile              make / make cli / make test
```

## Publishing (for maintainers)

| What | How it is published | Workflow |
| --- | --- | --- |
| Web studio | Every push to `main` that passes the type check, tests and build is deployed to GitHub Pages. | `.github/workflows/deploy-web.yml` |
| Windows desktop app | Pushing a tag such as `v1.4.3` builds `AlponaStudio.exe` + `AlponaCLI.exe`, zips them with `libfreeglut.dll`, and attaches the zip to a **draft** release. Open the draft on GitHub and press **Publish release**. | `.github/workflows/release-desktop.yml` |

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions.**

To release a new version: bump `version` in `package.json`, merge to `main` (the website updates by itself),
then `git tag v1.4.3 && git push origin v1.4.3` for the desktop download.

The web studio is a static site (`npm run build` → `dist/`), so it can also be hosted on Netlify, Cloudflare Pages
or Vercel with build command `npm run build` and output folder `dist`. Set `BASE_PATH` only when it is served
from a sub-folder (GitHub Pages sets `BASE_PATH=/Alphona/` automatically).

The installable-app files are `public/manifest.webmanifest`, `public/sw.js` (offline cache) and `public/icons/`.

## License

Alpona Studio is released under the [MIT License](LICENSE) © 2026 Shimul Chowdhury and Gobindo Debnath Dipro.
The bundled FreeGLUT 3.6.0 in `cpp-alpona-studio/third_party/freeglut` keeps its own licence
([`COPYING`](cpp-alpona-studio/third_party/freeglut/COPYING)).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `'node' is not recognized` | Install Node.js 22 LTS (A1), then **close and reopen** Command Prompt / the `.bat` file. |
| `Node.js version is too old` | Install Node.js 22 LTS from <https://nodejs.org/>. |
| `npm install` fails | Check the internet connection. Then delete the `node_modules` folder and try again. |
| Port 3000 is busy | Close the other program using it, or run `npx vite --port=3001 --open`. |
| Browser shows an old version | Press `Ctrl+F5` to reload. The installed app updates itself the next time it is opened while online. |
| Code::Blocks: `cannot find -lfreeglut` or `skipping incompatible libfreeglut.a` | The bundled FreeGLUT is 64-bit: install the 64-bit Code::Blocks *mingw-setup* (the default download), and keep the `third_party` folder next to `AlponaStudio.cbp`. |
| `libfreeglut.dll was not found` when starting the app | Copy `cpp-alpona-studio\third_party\freeglut\bin\x64\libfreeglut.dll` next to `AlponaStudio.exe` (the build normally does this). |
| `make` is not recognized on Windows | Use `mingw32-make` (comes with Code::Blocks MinGW), or use Code::Blocks (B1). |
| `mingw32-make` / `g++` is not recognized on Windows | Add MinGW to `PATH`: Start → *Edit the system environment variables* → *Environment Variables* → *Path* → *New* → `C:\Program Files\CodeBlocks\MinGW\bin`. Reopen Command Prompt. Or just build with Code::Blocks (B1). |
| PowerShell: `npm.ps1 cannot be loaded because running scripts is disabled` | Use *Command Prompt* or the `.bat` file instead, or run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Linux: `GL/glut.h: No such file or directory` or `cannot find -lglut` | `sudo apt install freeglut3-dev` (Fedora: `sudo dnf install freeglut-devel`). The CLI and tests (`make cli`, `make test`) don't need it. |
| Linux: `freeglut ... failed to open display` | The desktop app needs a graphical session (not SSH / headless). On WSL use Windows 11 (WSLg), or use the Windows build. |
| macOS: `xcrun: error: invalid active developer path` | Run `xcode-select --install`, then `make` again. |
