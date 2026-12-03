# Editorial SVG Diagrams, Code-Backed Architecture & One-Page Explainers

Combine editorial precision (`Diagram Design`) with repository-grounded interactive system views (`Archify`) without shadows or Mermaid slop.

## Part A: Editorial HTML + SVG Diagrams (`Diagram Design`)

### 1. Philosophy & `4/10` Target Density
- **Ask First:** Would the reader learn faster from a concise table or paragraph? If yes, do not draw a diagram.
- **Delete Before Drawing:** Every node represents one distinct idea (merge nodes that always travel together). Delete edges obvious from spatial alignment or nesting.
- **Target `4/10` Density:** Keep schematics scannable without an external legend. Split diagrams past `9-15` nodes into linked sub-views.
- **Focal Restraint:** Reserve the strong `accent` color strictly for `1-2` focal nodes or paths per diagram; painting five nodes accent erases signal. Zero drop shadows; rely on crisp vector strokes and whitespace.

### 2. Brand Onboarding & Contrast Contract
- Never ship a generic default theme into a branded project silently: read project `DESIGN.md`, CSS tokens, or palette first (offer custom skinning or an existing style contract).
- Use semantic roles across SVG styles (`paper`, `paper-2`, `ink`, `ink-strong`, `muted`, `soft`, `rule`, `rule-solid`, `accent`, `accent-tint`, `link`).
- **Contrast Floor:** Regular text (`ink`, `muted`, `soft`, `link`, `accent` labels) clears `>= 4.5:1` against its actual composited surface (`>= 3:1` for arrows, strokes, borders, and focus outlines). Composite translucent fills over `paper` before measuring.

### 3. Two-Step Selection (`9 Semantic Patterns -> 54 Visual Types`)
**Step 1 (Pick Behavioral Pattern first when state, enforcement, or bottleneck carries meaning):**
- Fan-in, queue depth, finite capacity -> **Fan-in queue / bottleneck** (`Data flow`)
- Repeated Question / Input / Governance / Output slots -> **Stage framework** (`Process`)
- Loose input becoming a durable artifact -> **Unstructured input -> structured artifact** (`Data flow`)
- Two rule traces showing pass/fail/first divergence -> **Paired policy traces** (`Flowchart`)
- Trust boundaries + permitted/forbidden ingress -> **Secure paved road** (`Architecture`)
- Controls grouped by enforcement layer -> **Governance catalog** (`Layer stack`)
- Compensating defenses + residual risk propagation -> **Compensating security layers** (`Layer stack`)
- ID-addressable decomposition with per-block I/O + code link -> **Traceable block decomposition** (`Tree`)
- One entity moving through phases, waits, retries, terminal exits -> **Lifecycle phase map** (`State Machine`)

**Step 2 (Choose nearest Visual Type across 8 Families):**
1. *Architecture & Systems:* Architecture, Architecture Delta, IT Current-State, Layer Stack, Deployment, Dependency Graph (Arc), Exploded Axonometric, Axonometric Plan, Packet Structure.
2. *Flows & State:* Flowchart, Sequence, State Machine, Process, Swimlane, Steps, Loop/Flywheel, Event Modeling, Procedure Chart, SBGN.
3. *Data & Schema:* ER/Data Model, Database Schema, Data Flow, Medallion, DP Integration, DP Security Matrix, Sankey, UML Class.
4. *Time & Planning:* Timeline, Gantt, Schedule Network, Git Graph, Kanban, Story Map, Requirement Traceability.
5. *Strategy & Comparison:* Quadrant, Wardley Map, Venn, Pyramid/Funnel, Fishbone, Nested.
6. *Quantitative Charts:* Bar & Dumbbell, Waterfall, Line (Slopegraph/Ridgeline/Streamgraph/Bump), Scatter (Bubble/Beeswarm/Box Plot), Radar/Spider, Polar/Radial Lollipop, Treemap & Marimekko, Unit Grid, Heatmap.
7. *Hierarchy & Org:* Tree, Org Chart, High-Level Overview.
8. *Service & Experience:* User Journey, Service Blueprint.

### 4. SVG Rendering Invariants & Imports
- Static by default; use reveal animation only when ordered causality benefits from playback.
- Verify label bounding boxes in rendered SVG so zero node titles or edge captions clip, wrap unpredictably, or collide with connectors.
- **No Hidden Disclosure:** Core meanings and labels remain readable at a glance without hovering.
- Support clean import/upgrade of existing Mermaid, `.drawio`, `.excalidraw`, and PlantUML sources when provided.

---

## Part B: Interactive Code-Backed Architecture & Explainers (`Archify`)

### 1. Repository Evidence Grounding
- When diagramming a real codebase, trace real source files, routes, imports, queues, and schemas BEFORE drawing. Cite verified file paths or symbols on nodes; never invent unverified modules.

### 2. 10 Interactive Viewer Modes
Build explorable standalone HTML diagrams across `architecture`, `workflow`, `sequence`, `dataflow`, `lifecycle`, `erd`, `class`, `tree`, `timeline`, and `waterfall` with dual light/dark theme toggle, pan/zoom, node search/filter, and crisp SVG/PNG export.

### 3. Table-First ERD Law
- Render every physical column in entity tables with SQL types, key roles (`pk`, `fk`, `["pk", "fk"]`), and explicit foreign-key `references` (`"orders.id"`).
- Group tables into functional domains using clean rectangular bands (one row, one column, or a solid filled rectangle; never awkward L-shapes or abstract summary cards that hide real columns).

### 4. Architecture Diagnosis & PR Diff Views
- **Codebase Health:** Compute and map module coupling, circular dependencies, layer-boundary violations, and file/complexity hotspots from actual source imports.
- **PR / Branch Diff Diagrams:** For diff visualization, render change-marked merged-superset graphs highlighting `added`, `modified`, and `removed` nodes/edges.

### 5. Guided Story Walkthroughs & Opt-In One-Page Explainers
- Support interactive step-by-step highlight narration over complex diagrams when walking teammates through a flow.
- **One-Page Explainer (`offer` by default):** Build a conclusion-first offline HTML explainer (key conclusion at top, structured panels, embedded native diagrams/charts) ONLY when the user explicitly requests a page/explainer OR accepts a single brief offer on a complex multi-part report. Never generate unrequested explainer pages for routine fixes or simple answers.
