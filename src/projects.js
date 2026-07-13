const projects = [
  {
    id: "running-route",
    title: "Running Route",
    description: "Plan running routes with precise distance targets, elevation profiles, and GPX import/export.",
    github: "https://github.com/didi-stwn/running_route",
    demo: "https://didi-stwn.github.io/running_route/",
    type: "public",
    tags: ["react", "leaflet", "osrm", "routing", "fitness"],
    markdown: `
## Running Route

A React-based web application for planning running routes with precise distance targets. Uses **OSRM** (Open Source Routing Machine) for road-following routes and **OpenTopoData** for elevation profiles.

### Features

- **Target Distance Routing** — Enter a desired distance (km) with automatic detour algorithm that finds road-following routes matching your target by offsetting waypoints
- **Interactive Map** — Click to add waypoints, drag to reshape, double-click to delete; route arrow indicators for direction
- **Elevation Profile** — Toggle a chart showing elevation vs. distance; hover to locate the corresponding point on the map
- **GPX Import/Export** — Download your planned route as a GPX file or load an existing GPX to modify it
- **Loop Routes** — When start ≈ end, generates outward-looping route proposals
- **Mobile Support** — Responsive layout with touch-friendly waypoint handles

### Tech Stack

- **React 19** with hooks (useState, useEffect, useCallback, useRef, useMemo)
- **Leaflet.js** for map rendering
- **OSRM** (Open Source Routing Machine) for road routing
- **OpenTopoData** API for elevation data
- **Vercel serverless function** as custom proxy for CORS-free API access
    `.trim(),
  },
  {
    id: "image-labeling",
    title: "Image Labeling",
    description: "Browser-based image annotation tool with drawing tools, screenshot capture, and PNG export.",
    github: "https://github.com/didi-stwn/image-labeling",
    demo: "https://didi-stwn.github.io/image-labeling/",
    type: "public",
    tags: ["react", "canvas", "annotation", "drawing", "screenshot"],
    markdown: `
## Image Labeling

A browser-based image annotation and editing tool built with React. Draw shapes, add text, overlay images, take screenshots, and export your work — all client-side with no server required.

### Features

- **Drawing Tools** — Select, Pan, Rectangle, Ellipse, Triangle, Line, Arrow, Pen (freehand), and Text tool with full color customization
- **Image Overlay** — Upload images and place them as overlays with adjustable position, size, and rotation
- **Screenshot Capture** — Picture-in-Picture (PiP) capture flow with crop modal for selecting the area to keep
- **Clipboard Support** — Ctrl/Cmd+V to paste an image, Ctrl/Cmd+C to copy the canvas as an image
- **Export PNG** — Download the full canvas with all elements as a high-quality PNG file
- **Undo/Redo** — Up to 50 previous states with Ctrl/Cmd+Z (undo) and Ctrl/Cmd+Shift+Z (redo)
- **Inspector Panel** — Edit properties of the canvas or selected elements (position, size, rotation, colors)

### Tech Stack

- **React** (Create React App)
- **Canvas API** for all rendering and drawing operations
- **Document Picture-in-Picture API** for screenshot capture flow
- **lucide-react** for icons
    `.trim(),
  },
  {
    id: "video-labeling",
    title: "Video Labeling",
    description: "Browser-based video editor with multi-track timeline, drawing overlays, screen recording, and export.",
    github: "https://github.com/didi-stwn/video-labeling",
    demo: "https://didi-stwn.github.io/video-labeling/",
    type: "public",
    tags: ["react", "video", "editor", "timeline", "ffmpeg"],
    markdown: `
## Video Labeling

A browser-based video editing application built with React that lets you import videos and images, arrange them on a multi-track timeline, draw overlay shapes, adjust playback speed, trim clips, record screen, and export as WebM or MP4 — all client-side with no server required.

### Features

- **Multi-Track Timeline** — Video track with multiple clips plus unlimited overlay tracks for shapes, images, text, and video overlays
- **Media Management** — Import videos/images via drag-and-drop or URL; built-in screen recording (PiP or in-page)
- **Drawing Tools** — Selection, Rectangle, Circle, Triangle, Arrow, Line, and Text with keyboard shortcuts (V, R, C, T, A, L, X)
- **Clip Editing** — Drag to move/reorder, edge-drag trimming, hover split button to cut clips at playhead position
- **Playback Speed** — Adjust video playback rate from 0.25× to 4× with preset buttons
- **Properties Panel** — Edit position, size, rotation, timing, stroke/fill colors, opacity, font settings, and more
- **Export** — WebM (VP9, no transcoding) or MP4 (H.264 via FFmpeg.wasm) with pixel-perfect quality and progress indicator

### Tech Stack

- **React** — UI framework
- **Canvas API** — real-time rendering and drawing
- **MediaRecorder API** + **canvas.captureStream()** — WebM recording
- **Document Picture-in-Picture API** — PiP screen recording
- **FFmpeg.wasm** — client-side WebM to MP4 transcoding
- **Lucide React** — icon library
    `.trim(),
  },
  {
    id: "split-bill",
    title: "Split Bill",
    description: "Frontend-only multiple bill splitting app with OCR receipt scanning and automatic settlement calculation.",
    github: "https://github.com/didi-stwn/split-bill",
    demo: "https://didi-stwn.github.io/split-bill/",
    type: "public",
    tags: ["react", "finance", "ocr", "bills", "tesseract"],
    markdown: `
## Split Bill

A frontend-only bill splitting application for dividing expenses among friends. Built with React and Tesseract.js for OCR receipt scanning — no backend, no database, everything runs entirely in the browser.

### Features

- **Receipt Scanner** — Upload a receipt image and automatically parse item names & amounts using Tesseract.js browser-based OCR
- **Multi-Bill Support** — Organize items into separate bills with custom names, paid-by assignments, per-bill tax, and per-bill fixed discount
- **Items Management** — Add, edit, and delete items with description, amount, payer, and split assignment (including per-item tax override)
- **People Management** — Smart inline CRUD dropdown for creating, editing, or removing people directly in forms
- **Settlement Summary** — Automatically computes who owes whom with greedy debtor→creditor matching; includes subtotal, tax breakdown, discount, and grand total
- **Balance Detail** — Per-person net position breakdown showing who gets back (green), who owes (red), and who is settled (grey)
- **Export to PNG** — Export the Bills and Summary sections as a clean PNG image

### Tech Stack

- **React 19** — UI framework
- **Tesseract.js** — browser-based OCR via WebAssembly
- **html2canvas** — DOM-to-PNG export
- **lucide-react** — icon library
    `.trim(),
  },
  {
    id: "nodelinx-core",
    title: "NodeLinx Core - IoT Platform",
    description: "Industrial IoT platform with real-time data streaming, custom business logic, and a drag-and-drop UI builder.",
    github: null,
    demo: null,
    type: "private",
    images: [
      { src: "/nlc/preview.png", title: "Overview", description: "End-to-end IoT Platform as SaaS — built with Golang, React TypeScript, PostgreSQL, gRPC, Redis, NATS, RabbitMQ, S3, and Kafka." },
      { src: "/nlc/sys_arch.png", title: "System Architecture", description: "High-level architecture diagram showing microservices, data flow, and integration points." },
      { src: "/nlc/sol_arch.png", title: "Project Solution Architecture", description: "Example solution architecture for IIoT project." },
      { src: "/nlc/theme.png", title: "Develop Dark-Light Theme for the Application", description: "CSS variable-driven light/dark mode switching for the entire application UI." },
      { src: "/nlc/asset.png", title: "Real-time Asset & Device Monitoring", description: "Real-time device status and parameters via Server-Sent Events (SSE) pushing data from backend to frontend." },
      { src: "/nlc/gateway.png", title: "Data Source Mapping & Protocol Support", description: "Maps asset/device data to multiple sources — REST APIs, Modbus, OPC UA, MQTT, MTConnect, and more." },
      { src: "/nlc/db.png", title: "Database Integration & Custom Queries", description: "Connect multiple databases, write custom SQL queries, and expose results via REST APIs with dedicated drivers." },
      { src: "/nlc/js.png", title: "Custom Business Logic Engine", description: "Custom business logic in JavaScript executed server-side via Goja engine, integrated with other entities over gRPC." },
      { src: "/nlc/ui_builder.png", title: "UI Editor (Low-Code Builder)", description: "Drag-and-drop editor for building applications — dynamically renders UI by parsing JSON configurations." },
      { src: "/nlc/scheduler.png", title: "Background Services & Cron Jobs", description: "Cron-based background services for automated task execution." },
      { src: "/nlc/uac.png", title: "Organization & Access Control", description: "Organization tree hierarchy that drives user access control and permissions across the platform." },
      { src: "/nlc/public_api.png", title: "Public API & Third-Party Integration using Swagger API", description: "REST APIs exposed for third-party application integration." },
      { src: "/nlc/docs.png", title: "Application Documentation using MDX", description: "MDX-powered documentation system for responsive, interactive technical docs." }
    ],
    tags: ["rnd", "iot-platform", "distributed-system", "backend"],
    markdown: `
# NodeLinx Core: The Backbone of Your Industrial IoT Ecosystem

**NodeLinx Core** is a powerful and flexible **Industrial IoT Platform** that brings together seamless system integration, real-time data streaming, a visual UI builder, and custom service development — all in one unified environment.

With full support for **ERP systems**, **databases**, and **REST APIs**, NodeLinx Core enables scalable and smart industrial automation. Built-in **Access Control List (ACL)** functionality empowers administrators to fine-tune user permissions across features and workflows.

# Features

## 📡 Asset Management & Time-Series Streaming

Connect your machines directly to NodeLinx Core and stream asset data into a time-series database. Monitor operational performance, detect anomalies, and build data-driven strategies with ease.

## 🗃️ Custom Business Logic with Raw SQL

Connect to your existing databases and write **raw SQL queries** to build custom logic tailored to your business needs. NodeLinx Core gives you full control over how your data is used and transformed.

## 🛠️ Advanced Logic with JS Services

Build and run **JavaScript-based services** with access to **built-in functions** that interact with all entities in the NodeLinx ecosystem.

## 🎨 Drag-and-Drop UI Builder

Design beautiful and functional web-based dashboards using a **visual drag-and-drop interface**. Integrate all your entities — data, services, and logic — into dynamic user interfaces with zero coding.

## ⚙️ Background Services & Event Listeners

Run **services in the background** or trigger them based on specific data changes from connected assets.

## 🔔 Integrated Notifications

Send alerts and updates across multiple channels: **FCM**, **MQTT**, **Webhook**, **Email**.

## 🛡️ Custom Permissions

Define fine-grained, **custom permissions** that apply across the platform for complete control over user access.

## Tech Stack

- **React** — Frontend UI
- **Golang** — Backend services
- **PostgreSQL** — Database
- **TimescaleDB** — Time-series data
- **MQTT** — IoT messaging protocol
- **Kafka** — Message Broker
- **Goja** — JavaScript Interpreter
    `.trim(),
  },
  {
    id: "nodelinx-edge",
    title: "NodeLinx Edge - IoT Edge Platform",
    description: "Powerful edge computing platform for industrial environments. Collect and process OT data at the edge.",
    github: null,
    demo: null,
    type: "private",
    images: [
      { src: "/nle/overview.png", title: "Overview", description: "End-to-end IoT Edge Platform for collect and process OT data at the edge as SaaS — built with Golang, React TypeScript, PostgreSQL, gRPC, Redis, NATS, and S3." },
      { src: "/nle/sys_arch.png", title: "System Architecture", description: "High-level architecture diagram showing microservices, data flow, and integration points." },
      { src: "/nle/sol_arch.png", title: "Project Solution Architecture", description: "Example solution architecture for IIoT project." },
      { src: "/nle/theme.png", title: "Develop Dark-Light Theme for the Application", description: "CSS variable-driven light/dark mode switching for the entire application UI." },
      { src: "/nle/connector.png", title: "Connect to Industrial Protocols", description: "Connect seamlessly to industrial protocols, databases, IT systems, and file formats with configurable bidirectional data integration. Supports a wide range of communication protocols." },
      { src: "/nle/connector_details.png", title: "Protocol Configuration", description: "Configure each protocol to retrieve or push data with protocol-specific settings tailored to its unique requirements." },
      { src: "/nle/edgeprocessing.png", title: "Custom Data Processing Logic", description: "Create reusable custom data processing logic using JavaScript directly on the platform. Share logic across multiple pipelines to reduce duplication, maintain consistency, and accelerate development with a familiar class-based programming model." },
      { src: "/nle/cycle.png", title: "Data Processing Pipelines", description: "Create, manage, and customize data processing pipelines through an interactive flowchart interface. Design and modify pipelines effortlessly with an intuitive visual editor." },
      { src: "/nle/opc_server.png", title: "OPC UA Server", description: "NodeLinx Edge includes a built-in OPC UA Server that provides access to the latest data values via the OPC UA protocol. Configure server settings, manage authentication, and administer client certificates from a centralized interface." },
      { src: "/nle/uac.png", title: "User Management", description: "Manage users and user groups from a unified interface. Create, edit, delete, and organize accounts, assign permissions, and control access levels with ease." },
      { src: "/nle/api.png", title: "Public API & Third-Party Integration using Swagger API", description: "REST APIs exposed for third-party application integration." },
      { src: "/nle/docs.png", title: "Application Documentation using MDX", description: "MDX-powered documentation system for responsive, interactive technical docs." }
    ],
    tags: ["rnd", "iot-platform","edge-platform","collect-data", "distributed-system", "backend", "event-driven"],
    markdown: `
# NodeLinx Edge: Empowering Edge Intelligence in Industrial Environments

**NodeLinx Edge** is a powerful edge computing platform designed for industrial environments. It transforms raw Operational Technology (OT) data into structured, actionable insights directly at the source, enabling reliable, real-time decision-making while reducing latency and bandwidth usage.

## 🔗 Seamless Connectivity

Connect to a wide range of industrial protocols, databases, IT systems, and file formats through a unified integration platform. NodeLinx Edge enables reliable bidirectional data exchange between OT and IT systems with configurable protocol-specific settings.

## 🧩 Visual Pipeline Designer

Design, manage, and customize data processing pipelines using an intuitive drag-and-drop flowchart editor. Visually connect data sources, processors, and destinations to build complex workflows without writing code.

## 📊 Edge Data Processing & Aggregation

Process and analyze data directly at the edge with built-in aggregation and transformation capabilities. Support for operations such as **Count**, **Average**, **Sum**, **Min/Max**, **Group By**, and more allows users to convert raw industrial data into meaningful insights in real time.

## 💡 Reusable JavaScript Logic

Build reusable processing logic using JavaScript with a familiar object-oriented programming model. Share logic across multiple pipelines to reduce duplication, maintain consistency, and accelerate workflow development.

## 🛠 Built-in OPC UA Server

NodeLinx Edge includes a built-in OPC UA Server that exposes the latest data values through the OPC UA protocol. Configure server settings, authentication, and client certificates from a centralized management interface for secure industrial communication.

## 👥 User & Access Management

Manage users and user groups through a unified administration interface. Configure permissions, assign roles, and control access levels to ensure secure and organized platform management.

## Tech Stack

- **React** — Frontend UI
- **Golang** — Backend services
- **PostgreSQL** — Database
- **Nats** — Message Broker
- **Goja** — JavaScript Interpreter
    `.trim(),
  },
];

export default projects;

