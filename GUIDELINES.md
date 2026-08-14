```markdown
# Everything Lab — Developer & Vibe Coding Guidelines

> Single Source of Truth (SSOT) for architecture, design tokens, UI patterns, and Canvas simulation rules across all simulation pages. Optimized for LLM context injection.

---

## 1. Project Structure & 3 Core Disciplines

The project is structured into three primary domains: **Science (`science/`)**, **Math (`math/`)**, and **Philosophy (`philosophy/`)**.

```text
everything-lab/
├── assets/
│   ├── css/global.css          # Fonts, CSS vars, slider styles, KaTeX adjustments
│   └── js/
│       ├── tailwind-config.js  # Tailwind theme extensions (fonts, 3-domain colors)
│       └── katex-init.js       # Global KaTeX auto-render initializer
├── index.html                  # Main hub with domain filter (All, Science, Math, Philosophy)
├── science/                    # Science simulations (Physics, Astronomy, Chemistry, Earth Sci)
├── math/                       # Mathematics simulations (Geometry, Calculus, Probability, Linear Alg)
└── philosophy/                 # Philosophy simulations (Logic, Epistemology, Thought Experiments, Ethics)
    └── <simulation-name>.html

```

### Relative Path Rules (Strict)

* **Root (`index.html`)**: `./assets/css/...`, `./assets/js/...`, `./<category>/<file>.html`
* **Subpages (`science/*.html`, `math/*.html`, `philosophy/*.html`)**:
* Shared Assets: `../assets/css/global.css`, `../assets/js/tailwind-config.js`, `../assets/js/katex-init.js`
* Hub Link: `../index.html`


* **External CDNs**: Tailwind Play CDN (`cdn.tailwindcss.com`) & KaTeX Core `v0.16.8`.

---

## 2. Tech Stack

* **Core**: Vanilla HTML5, ES6+ JS (Zero-build, static execution).
* **Styling**: Tailwind CSS (Play CDN) + `assets/js/tailwind-config.js` + `assets/css/global.css`.
* **Math / Logic**: KaTeX `v0.16.8` with inline `$...$` and display `$$...$$` delimiters.
* **Interactive Engine**: Native HTML5 2D Canvas (High-DPI Retina scaling, 60fps) / DOM interaction.
* **Typography**: `Pretendard` (sans) & `JetBrains Mono` (monospace).

---

## 3. Design Tokens & 3-Domain Color System

Warm minimalist aesthetic using a **Stone** neutral base + **3 distinct domain accent colors** + dark simulation viewport.

### 3.1 Base Neutral Palette

| Token | Value / Tailwind Class | Usage |
| --- | --- | --- |
| **Page BG** | `#fafaf9` (`bg-stone-50`) | Main page background |
| **Card Surface** | `#ffffff` (`bg-white`) | Cards, control panels, modal surfaces |
| **Primary Text** | `#1c1917` (`text-stone-900`) | Headings, primary values |
| **Muted Text** | `#78716c` (`text-stone-500`) | Descriptions, unit labels, footers |
| **Border / Divider** | `#e7e5e4` (`border-stone-200`) / `divide-stone-100` | Card borders, dividers |
| **Canvas Viewport** | `#0c0a09` (`bg-stone-950`) | Simulation / experiment canvas area |

### 3.2 The 3 Domain Colors

All badges follow: `bg-<color>-50 text-<color>-700 border-<color>-200 font-medium text-xs px-2.5 py-1 rounded border`

| Domain | Badge Tailwind Classes | Accent Hex (Canvas / Chart) | Topic Scope |
| --- | --- | --- | --- |
| **🔬 Science (과학)** | `bg-blue-50 text-blue-700 border-blue-100` | `#3b82f6` (Blue) / `#1d4ed8` | Physics, Astronomy, Chem, Earth Science |
| **📐 Math (수학)** | `bg-purple-50 text-purple-700 border-purple-100` | `#a855f7` (Purple) / `#7c3aed` | Geometry, Calculus, Trigonometry, Vectors |
| **🏛️ Philosophy (철학)** | `bg-amber-50 text-amber-800 border-amber-200` | `#f59e0b` (Amber) / `#b45309` | Formal Logic, Thought Experiments, Ethics |

---

## 4. Typography Hierarchy

* **Page Title (H1)**: `text-2xl font-bold tracking-tight text-stone-900`
* **Section Title (H2)**: `text-sm sm:text-base font-semibold text-stone-900`
* **Body / Description**: `text-sm text-stone-600 leading-relaxed`
* **Caption / Subtext**: `text-xs text-stone-500` / `text-[10px] text-stone-400`
* **Numbers / Logic Symbols**: `mono font-semibold text-stone-900` (`font-family: ui-monospace, 'JetBrains Mono', monospace`)

---

## 5. UI Layout & Component Patterns

### 5.1 12-Column Responsive Grid (Standard Lab View)

* **Left (5 Cols)**: Controls (sliders, radios, presets) + 2~3 metric cards.
* **Right (7 Cols)**: Dark Canvas / Interactive Viewport (`bg-stone-950`) + live overlay.
* **Bottom**: Live KaTeX derivation / logical truth tables (2-column cards).

```html
<div class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
  <!-- Left Panel (5 Cols) -->
  <div class="md:col-span-5 space-y-6">
    <div class="bg-white p-5 rounded-xl border border-stone-200 shadow-sm space-y-4">
      <!-- Input Controls -->
    </div>
    <div class="grid grid-cols-3 gap-2 text-center">
      <!-- Metric Cards -->
    </div>
  </div>

  <!-- Right Panel: Canvas/Simulation (7 Cols) -->
  <div class="md:col-span-7 bg-stone-950 rounded-xl p-4 border border-stone-800 flex flex-col justify-between shadow-inner">
    <div class="relative w-full h-80 bg-stone-900/90 rounded-lg overflow-hidden border border-stone-800">
      <canvas id="simCanvas" class="w-full h-full"></canvas>
    </div>
  </div>
</div>

```

### 5.2 Control Slider Pattern

```html
<div>
  <div class="flex justify-between items-center mb-1 text-xs">
    <label class="font-medium text-stone-700">Parameter ($x$)</label>
    <span class="mono font-semibold text-stone-900"><span id="valX">10</span> unit</span>
  </div>
  <input type="range" id="sliderX" min="0" max="50" step="1" value="10" 
         class="w-full h-1.5 bg-stone-200 rounded-lg cursor-pointer">
  <div class="flex justify-between text-[10px] text-stone-400 mt-0.5">
    <span>0</span><span>25</span><span>50</span>
  </div>
</div>

```

### 5.3 Metric Output Card Pattern

```html
<div class="bg-white p-3 rounded-xl border border-stone-200 shadow-sm text-center">
  <div class="text-[10px] text-stone-400 uppercase tracking-wider mb-1">Result ($R$)</div>
  <div class="text-lg font-bold mono text-stone-900" id="metricRes">0.00</div>
</div>

```

---

## 6. Implementation Rules for Canvas & Logic

1. **High-DPI Scaling (Mandatory)**:

```javascript
function resizeCanvas(canvas, ctx) {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
}

```

2. **Animation Loop**: Use `requestAnimationFrame` with delta time calculation.
3. **Dynamic KaTeX Rendering**:

```javascript
if (window.katex) {
  katex.render(`P \\land Q \\implies R`, document.getElementById('formulaEl'), { displayMode: true });
}

```

---

## 7. Starter Boilerplate (`<category>/<name>.html`)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Title - SciMath Lab</title>

  <!-- 1. Tailwind & Theme Config -->
  <script src="[https://cdn.tailwindcss.com](https://cdn.tailwindcss.com)"></script>
  <script src="../assets/js/tailwind-config.js"></script>

  <!-- 2. KaTeX -->
  <link rel="stylesheet" href="[https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css](https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css)">
  <script defer src="[https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js](https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js)"></script>
  <script defer src="[https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js](https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js)"></script>
  <script defer src="../assets/js/katex-init.js"></script>

  <!-- 3. Global CSS -->
  <link rel="stylesheet" href="../assets/css/global.css">
</head>
<body class="bg-stone-50 text-stone-900 antialiased min-h-screen">
  <div class="max-w-5xl mx-auto px-6 py-12">
    <!-- Header -->
    <header class="mb-8">
      <a href="../index.html" class="text-xs text-stone-500 hover:text-stone-900 inline-flex items-center gap-1 mb-3">
      <span>←</span>
      <span>🏠 메이페이지</span>
      </a>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h1 class="text-2xl font-bold tracking-tight">시뮬레이션 / 사고실험 명칭</h1>
        <!-- Subject Badge: Blue (Science) / Purple (Math) / Amber (Philosophy) -->
        <span class="text-xs px-2.5 py-1 rounded bg-blue-50 text-blue-700 font-medium border border-blue-100">
          과학 / 물리
        </span>
      </div>
      <p class="text-stone-500 text-sm mt-1">시뮬레이션 또는 논리 사고실험의 핵심 명제를 설명합니다.</p>
    </header>

    <!-- Main Grid -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
      <div class="md:col-span-5 space-y-6">
        <div class="bg-white p-5 rounded-xl border border-stone-200 shadow-sm space-y-4">
          <!-- Controls -->
        </div>
        <div class="grid grid-cols-3 gap-2 text-center">
          <!-- Metric / State Cards -->
        </div>
      </div>
      <div class="md:col-span-7 bg-stone-950 rounded-xl p-4 border border-stone-800 flex flex-col justify-between shadow-inner">
        <div class="relative w-full h-80 bg-stone-900/90 rounded-lg overflow-hidden border border-stone-800">
          <canvas id="simCanvas" class="w-full h-full"></canvas>
        </div>
      </div>
    </div>

    <!-- Explanation / Derivation -->
    <section class="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
      <h2 class="text-sm font-semibold text-stone-900">실시간 수식 유도 및 논리 분석</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div class="p-4 bg-stone-50 rounded-lg border border-stone-100 space-y-2">
          <div class="font-medium text-stone-700">1. 주요 명제 / 공식 1</div>
          <div id="katexFormula1" class="py-2 text-stone-900 overflow-x-auto"></div>
        </div>
        <div class="p-4 bg-stone-50 rounded-lg border border-stone-100 space-y-2">
          <div class="font-medium text-stone-700">2. 주요 명제 / 공식 2</div>
          <div id="katexFormula2" class="py-2 text-stone-900 overflow-x-auto"></div>
        </div>
      </div>
    </section>
  </div>

  <script>
    window.addEventListener('DOMContentLoaded', () => {
      const canvas = document.getElementById('simCanvas');
      const ctx = canvas.getContext('2d');

      function resize() {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
      }
      window.addEventListener('resize', resize);
      resize();

      // Simulation / Thought experiment loop...
    });
  </script>
</body>
</html>

```

---

## 8. AI Vibe Coding Invariant Rules

When generating or updating any simulation page:

1. **Never write inline `<style>` tags**: Always rely on `global.css` tokens and Tailwind utility classes.
2. **Strict relative paths**: Must use `../assets/...` and `../index.html` inside subfolders (`science/`, `math/`, `philosophy/`).
3. **Use the 3 Domain Colors strictly**:
* **Science**: Blue palette (`bg-blue-50 text-blue-700 border-blue-100`, `#3b82f6`)
* **Math**: Purple palette (`bg-purple-50 text-purple-700 border-purple-100`, `#a855f7`)
* **Philosophy**: Amber palette (`bg-amber-50 text-amber-800 border-amber-200`, `#f59e0b`)
4. **Always handle High-DPI Canvas**: Must scale with `devicePixelRatio`.
5. **Formulas & Logic Notation**: Always format math and symbolic logic using KaTeX ($...$).

```

```