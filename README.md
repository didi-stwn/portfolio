# Portfolio

> **Live Demo:** [didi-stwn.github.io/portfolio](https://didi-stwn.github.io/portfolio/)

A **React portfolio page** built with `react-markdown` to showcase projects — supporting public projects (FHD iframe preview) and private projects (image slider with zoom lightbox).

## Features

- **Sidebar + Content Layout** — Project navigation with search filtering by name or tag
- **Markdown Descriptions** — Each project is written in markdown (rendered via `react-markdown` + `remark-gfm`) for easy editing
- **Public Projects** — Live FHD (1920×1080) iframe preview scaled down to fit the viewport using `ResizeObserver`
- **Private Projects** — Image slider with title/description per image; click to open a zoom lightbox with scroll-to-zoom (0.5×–8×) and drag-to-pan
- **Document Favicon** — Custom SVG document icon in the browser tab
- **Dynamic Page Title** — Browser title updates to `"Portfolio - [project name]"` based on the active project
- **Light Mode** — Clean, minimal light theme with responsive layout

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg          # Custom document icon
│   ├── index.html           # App entry HTML
│   ├── manifest.json
│   └── nlc/                 # NodeLinx Core project screenshots
├── src/
│   ├── components/
│   │   ├── ProjectDetail.js # Main content: iframe, slider, zoom, markdown
│   │   └── Sidebar.js       # Project list with search
│   ├── App.js               # Root layout with search + routing logic
│   ├── App.css              # All styles (light mode, responsive)
│   ├── projects.js          # Project data (JS file with template literals)
│   └── index.js             # React DOM entry
└── markdown/                # Source markdown files for projects
```

## Data

Edit [`src/projects.js`](src/projects.js) to add or update projects. Each project supports:

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `title` | string | Project display name |
| `description` | string | Short description shown in sidebar card |
| `github` | string\|null | GitHub repo URL (null for private repos) |
| `demo` | string\|null | Live demo URL (null for private projects) |
| `type` | `"public"`\|`"private"` | Controls whether iframe or image slider is shown |
| `tags` | string[] | Searchable tags |
| `images` | `{ src, title, description }[]` | Image slider data (private projects only) |
| `markdown` | string | Full project description in markdown (use template literals) |
