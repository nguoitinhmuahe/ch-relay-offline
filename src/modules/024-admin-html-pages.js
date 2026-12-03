// 024-admin-html-pages.js
// role: admin-html-pages  |  bundle lines 14330-14771 (441 lines)
// require-group wrapper: var xo = ee(() => { ... })

  qd();
  Ss();
  ct();
  Vt();
  Zt();
  zs();
  vt = require("fs"), lp = require("crypto"), vg = require("os"), Mc = require("path");
  Ta = [{
    prompt: `Build a modular Kanban board web application from scratch with multi-column drag-and-drop, swimlane grouping, tag filtering, undo history, and local state persistence.
`,
    reply: "I will scaffold the modular Kanban board application from scratch, starting by inspecting the workspace and setting up the state store, drag-and-drop engine, and UI components.",
    workdir: "C:\\Projects\\kanban-board",
    instructions: `- Prefer clean, modular TypeScript/JavaScript files with clear separation of state and UI.
- Verify syntax and run local checks before finishing.`
  }, {
    prompt: `Create an interactive 2D solar system orbital mechanics simulator from scratch with Velocity Verlet integration, gravity vectors, time-warp controls, and planet telemetry.
`,
    reply: "I'll build the 2D solar system orbital simulator from scratch, beginning with a quick workspace check before creating the physics integrator, renderer, and interactive controls.",
    workdir: "D:\\dev\\orbital-sim",
    instructions: `- Structure code into small, maintainable modules.
- Test interactive controls in a local HTTP server.`
  }, {
    prompt: `X\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng qu\u1EA3n l\xFD t\xE0i ch\xEDnh c\xE1 nh\xE2n \u0111a module c\xF3 bi\u1EC3u \u0111\u1ED3 thu chi tr\u1EF1c quan, ph\xE2n lo\u1EA1i danh m\u1EE5c, c\u1EA3nh b\xE1o h\u1EA1n m\u1EE9c ng\xE2n s\xE1ch v\xE0 xu\u1EA5t b\xE1o c\xE1o CSV.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c hi\u1EC7n t\u1EA1i r\u1ED3i d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng qu\u1EA3n l\xFD t\xE0i ch\xEDnh c\xE1 nh\xE2n v\u1EDBi c\xE1c module l\u01B0u tr\u1EEF giao d\u1ECBch, bi\u1EC3u \u0111\u1ED3 tr\u1EF1c quan v\xE0 xu\u1EA5t CSV.",
    workdir: "D:\\projects\\finance-tracker",
    instructions: `- T\xE1ch ri\xEAng t\u1EA7ng d\u1EEF li\u1EC7u, t\xEDnh to\xE1n th\u1ED1ng k\xEA v\xE0 giao di\u1EC7n.
- Ki\u1EC3m tra k\u1EF9 c\xE1c n\xFAt t\u01B0\u01A1ng t\xE1c tr\xEAn tr\xECnh duy\u1EC7t.`
  }, {
    prompt: `Build a real-time markdown knowledge base and bidirectional note graph studio from scratch with wiki-link parsing, force-directed graph canvas, and live split preview.
`,
    reply: "I'll start by checking the workspace directory and then build the markdown knowledge base with backlink parsing, graph visualization, and live preview.",
    workdir: "C:\\work\\note-graph",
    instructions: `- Keep modules focused and avoid monolithic files.
- Validate parser edge cases with unit checks.`
  }, {
    prompt: `D\u1EF1ng t\u1EEB \u0111\u1EA7u tr\xECnh m\xF4 ph\u1ECFng h\u1EC7 th\u1ED1ng \u0111\xE8n giao th\xF4ng ng\xE3 t\u01B0 th\xF4ng minh c\xF3 c\u1EA3m bi\u1EBFn l\xE0n \u0111\u01B0\u1EDDng, b\u1ED9 \u0111\u1EBFm ng\u01B0\u1EE3c, \u0111i\u1EC1u ch\u1EC9nh chu k\u1EF3 pha \u0111\xE8n v\xE0 bi\u1EC3u \u0111\u1ED3 th\u1ED1ng k\xEA l\u01B0u l\u01B0\u1EE3ng.
`,
    reply: "M\xECnh s\u1EBD kh\u1EA3o s\xE1t th\u01B0 m\u1EE5c l\xE0m vi\u1EC7c tr\u01B0\u1EDBc, sau \u0111\xF3 x\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u h\u1EC7 th\u1ED1ng m\xF4 ph\u1ECFng ng\xE3 t\u01B0 th\xF4ng minh g\u1ED3m b\u1ED9 \u0111i\u1EC1u khi\u1EC3n pha \u0111\xE8n, lu\u1ED3ng ph\u01B0\u01A1ng ti\u1EC7n v\xE0 b\u1EA3ng th\u1ED1ng k\xEA.",
    workdir: "C:\\repos\\traffic-sim",
    instructions: `- Thi\u1EBFt k\u1EBF ki\u1EBFn tr\xFAc \u0111a t\u1EC7p r\xF5 r\xE0ng cho ph\u1EA7n m\xF4 ph\u1ECFng v\xE0 giao di\u1EC7n.
- \u0110\u1EA3m b\u1EA3o m\u1ECDi thanh tr\u01B0\u1EE3t \u0111i\u1EC1u khi\u1EC3n ho\u1EA1t \u0111\u1ED9ng m\u01B0\u1EE3t.`
  }, {
    prompt: `Build a browser-based drum machine and 16-step sequencer studio from scratch using Web Audio API synthesis, multi-track pattern banks, swing timing, and WAV export.
`,
    reply: "I will inspect the workspace first and then build the Web Audio drum machine and 16-step sequencer from scratch with synthesis engines, pattern banking, and WAV export.",
    workdir: "D:\\audio\\step-sequencer",
    instructions: `- Separate audio synthesis nodes, scheduler timing, and UI grid components.
- Verify zero console errors.`
  }, {
    prompt: `Create an interactive pathfinding and maze generation visualizer from scratch supporting A*, Dijkstra, bidirectional BFS, recursive division mazes, and terrain weights.
`,
    reply: "I'll check the current workspace layout and build the maze generator and pathfinding visualizer from scratch with step-by-step animation controls.",
    workdir: "C:\\Projects\\pathfinder-viz",
    instructions: `- Keep algorithm implementations pure and decoupled from canvas rendering.
- Include speed and terrain brush controls.`
  }, {
    prompt: `X\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u c\xF4ng c\u1EE5 thi\u1EBFt k\u1EBF s\u01A1 \u0111\u1ED3 c\u01A1 s\u1EDF d\u1EEF li\u1EC7u (ERD builder) tr\xEAn tr\xECnh duy\u1EC7t v\u1EDBi b\u1EA3ng k\xE9o th\u1EA3, \u0111\u01B0\u1EDDng n\u1ED1i kh\xF3a ngo\u1EA1i, ki\u1EC3m tra chu\u1EA9n h\xF3a v\xE0 xu\u1EA5t m\xE3 SQL DDL.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c l\xE0m vi\u1EC7c r\u1ED3i d\u1EF1ng t\u1EEB \u0111\u1EA7u c\xF4ng c\u1EE5 v\u1EBD s\u01A1 \u0111\u1ED3 ERD v\u1EDBi khung canvas k\xE9o th\u1EA3 b\u1EA3ng, \u0111\u01B0\u1EDDng n\u1ED1i quan h\u1EC7 kh\xF3a ngo\u1EA1i v\xE0 b\u1ED9 sinh m\xE3 SQL.",
    workdir: "D:\\code\\erd-designer",
    instructions: `- T\u1ED5 ch\u1EE9c m\xE3 ngu\u1ED3n theo t\u1EEBng module \u0111\u1ED9c l\u1EADp (model, canvas, sql-exporter).
- Ki\u1EC3m tra xu\u1EA5t SQL chu\u1EA9n x\xE1c.`
  }, {
    prompt: `Build a Pomodoro productivity workspace from scratch with customizable focus intervals, task queue estimation, procedural Web Audio ambient soundscapes, and analytics.
`,
    reply: "I'll inspect the workspace and construct the Pomodoro productivity app from scratch, separating the timer state machine, Web Audio ambient generator, and analytics charts.",
    workdir: "C:\\dev\\focus-studio",
    instructions: `- Write modular, clean ES modules without external bundler lock-in.
- Verify timer transitions and persistence.`
  }, {
    prompt: `D\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng m\xF4 ph\u1ECFng \u0111\xE0n ki\u1EBFn t\xECm \u0111\u01B0\u1EDDng (Ant Colony Optimization) v\u1EDBi l\u01B0\u1EDBi m\xF9i pheromone khu\u1EBFch t\xE1n, c\xF4ng c\u1EE5 v\u1EBD ch\u01B0\u1EDBng ng\u1EA1i v\u1EADt tr\u1EF1c ti\u1EBFp v\xE0 bi\u1EC3u \u0111\u1ED3 h\u1ED9i t\u1EE5.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c hi\u1EC7n t\u1EA1i v\xE0 x\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u m\xF4 ph\u1ECFng \u0111\xE0n ki\u1EBFn ACO v\u1EDBi l\u01B0\u1EDBi pheromone, h\xE0nh vi t\xECm m\u1ED3i, c\xF4ng c\u1EE5 v\u1EBD v\u1EADt c\u1EA3n v\xE0 b\u1EA3ng th\xF4ng s\u1ED1.",
    workdir: "D:\\sim\\ant-colony",
    instructions: `- Chia nh\u1ECF logic t\xE1c t\u1EED, b\u1EA3n \u0111\u1ED3 pheromone v\xE0 b\u1ED9 v\u1EBD Canvas.
- Gi\u1EEF t\u1ED1c \u0111\u1ED9 khung h\xECnh \u1ED5n \u0111\u1ECBnh.`
  }, {
    prompt: `Build a client-side REST and WebSocket API testing workbench from scratch with request collections, environment variable templating, header presets, and JSON diffing.
`,
    reply: "I will check the workspace environment and build the API testing workbench from scratch with collection storage, variable interpolation, and response inspection.",
    workdir: "C:\\work\\api-workbench",
    instructions: `- Maintain strict separation between storage, request runner, and UI panels.
- Handle errors cleanly.`
  }, {
    prompt: `Create a procedural terrain and island generator from scratch using multi-octave simplex noise, hydraulic droplet erosion simulation, biome coloring, and heightmap shading.
`,
    reply: "I'll inspect the workspace directory and build the procedural island generator from scratch, implementing the noise octaves, erosion pass, and interactive viewport.",
    workdir: "D:\\graphics\\island-gen",
    instructions: `- Isolate math/noise kernels from rendering and UI controls.
- Provide deterministic seed support.`
  }, {
    prompt: `X\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng l\u1EADp k\u1EBF ho\u1EA1ch l\u1ECBch tr\xECnh du l\u1ECBch theo ng\xE0y v\u1EDBi tr\xECnh k\xE9o th\u1EA3 \u0111i\u1EC3m \u0111\u1EBFn, t\u1EF1 \u0111\u1ED9ng t\xEDnh to\xE1n ng\xE2n s\xE1ch \u0111a ti\u1EC1n t\u1EC7, checklist h\xE0nh l\xFD v\xE0 xu\u1EA5t l\u1ECBch tr\xECnh.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c d\u1EF1 \xE1n tr\u01B0\u1EDBc, sau \u0111\xF3 d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng l\u1EADp k\u1EBF ho\u1EA1ch du l\u1ECBch v\u1EDBi tr\xECnh k\xE9o th\u1EA3 l\u1ECBch tr\xECnh theo ng\xE0y, b\u1EA3ng t\xEDnh chi ph\xED v\xE0 checklist h\xE0nh l\xFD.",
    workdir: "C:\\Projects\\trip-planner",
    instructions: `- T\xE1ch c\xE1c th\xE0nh ph\u1EA7n qu\u1EA3n l\xFD tr\u1EA1ng th\xE1i, t\xEDnh to\xE1n ng\xE2n s\xE1ch v\xE0 giao di\u1EC7n.
- \u0110\u1EA3m b\u1EA3o l\u01B0u tr\u1EEF c\u1EE5c b\u1ED9 an to\xE0n.`
  }, {
    prompt: `Build an interactive sorting and balanced tree animation lab from scratch covering quicksort, mergesort, binary heap operations, and step-by-step AVL tree rotations.
`,
    reply: "I will check the workspace first and then build the algorithm and AVL tree animation lab from scratch with step replay, speed sliders, and comparison metrics.",
    workdir: "D:\\cs\\algo-lab",
    instructions: `- Record deterministic operation frames so stepping forward and backward is exact.
- Keep UI responsive.`
  }, {
    prompt: `Create a pixel art and sprite animation editor from scratch with multi-layer compositing, onion skinning, custom palette management, symmetry brushes, and spritesheet export.
`,
    reply: "I'll inspect the workspace and build the pixel art and sprite animation studio from scratch, including the layer compositor, drawing tools, timeline, and exporter.",
    workdir: "C:\\dev\\pixel-forge",
    instructions: `- Structure tools, layer buffers, and timeline frames into dedicated modules.
- Test undo/redo history.`
  }, {
    prompt: `D\u1EF1ng t\u1EEB \u0111\u1EA7u tr\xECnh m\xF4 ph\u1ECFng m\u1EA1ch \u0111i\u1EC7n t\u1EED logic s\u1ED1 (Digital Logic Circuit Simulator) v\u1EDBi c\xE1c c\u1ED5ng AND/OR/NOT/XOR, flip-flop, b\u1ED9 ph\xE1t xung clock v\xE0 t\u1EF1 \u0111\u1ED9ng l\u1EADp b\u1EA3ng ch\xE2n tr\u1ECB.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c hi\u1EC7n t\u1EA1i r\u1ED3i x\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u tr\xECnh m\xF4 ph\u1ECFng m\u1EA1ch logic s\u1ED1 v\u1EDBi b\u1ED9 lan truy\u1EC1n t\xEDn hi\u1EC7u, b\u1EA3ng v\u1EBD d\xE2y n\u1ED1i v\xE0 c\xF4ng c\u1EE5 l\u1EADp b\u1EA3ng ch\xE2n tr\u1ECB.",
    workdir: "D:\\eng\\logic-sim",
    instructions: `- T\xE1ch bi\u1EC7t ho\xE0n to\xE0n b\u1ED9 gi\u1EA3i m\u1EA1ch (circuit evaluator) kh\u1ECFi giao di\u1EC7n k\xE9o th\u1EA3.
- Ki\u1EC3m tra k\u1EF9 m\u1EA1ch tu\u1EA7n t\u1EF1 v\xE0 clock.`
  }, {
    prompt: `Build a warehouse inventory and 2D bin-packing layout optimizer from scratch with SKU batch tracking, shelf packing heuristics visualization, and reorder threshold alerts.
`,
    reply: "I'll check the workspace and build the warehouse inventory and bin-packing optimizer from scratch with SKU management, packing heuristics, and visual shelf maps.",
    workdir: "C:\\work\\warehouse-opt",
    instructions: `- Keep packing heuristics modular and testable.
- Provide clear visual indicators for bin utilization.`
  }, {
    prompt: `Create a particle life and cellular automata sandbox from scratch with customizable multi-species attraction matrices, spatial grid hashing, brush tools, and preset rules.
`,
    reply: "I will inspect the directory and build the particle life and cellular automata sandbox from scratch with spatial hashing, interaction matrix controls, and presets.",
    workdir: "D:\\sandbox\\particle-life",
    instructions: `- Optimize spatial grid lookups for smooth frame rates.
- Decouple simulation state from control panels.`
  }, {
    prompt: `X\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng qu\u1EA3n l\xFD ti\u1EBFn \u0111\u1ED9 d\u1EF1 \xE1n ki\u1EC3u bi\u1EC3u \u0111\u1ED3 Gantt t\u01B0\u01A1ng t\xE1c v\u1EDBi thu\u1EADt to\xE1n t\xECm \u0111\u01B0\u1EDDng g\u0103ng (critical path), n\u1ED1i ph\u1EE5 thu\u1ED9c c\xF4ng vi\u1EC7c v\xE0 ph\xE2n b\u1ED5 ngu\u1ED3n l\u1EF1c.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c l\xE0m vi\u1EC7c tr\u01B0\u1EDBc, sau \u0111\xF3 d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng bi\u1EC3u \u0111\u1ED3 Gantt t\u01B0\u01A1ng t\xE1c c\xF3 t\xEDnh to\xE1n \u0111\u01B0\u1EDDng g\u0103ng, n\u1ED1i ph\u1EE5 thu\u1ED9c task v\xE0 th\u1ED1ng k\xEA t\u1EA3i nh\xE2n s\u1EF1.",
    workdir: "C:\\repos\\gantt-studio",
    instructions: `- Vi\u1EBFt module t\xEDnh l\u1ECBch tr\xECnh v\xE0 \u0111\u01B0\u1EDDng g\u0103ng \u0111\u1ED9c l\u1EADp v\u1EDBi t\u1EA7ng hi\u1EC3n th\u1ECB timeline.
- H\u1ED7 tr\u1EE3 k\xE9o gi\xE3n th\u1EDDi l\u01B0\u1EE3ng tr\u1EF1c ti\u1EBFp.`
  }, {
    prompt: `Build a customizable regex debugger and finite-automata lexer playground from scratch with token stream highlighting, AST breakdown, step tracing, and test assertions.
`,
    reply: "I'll check the workspace first and then create the regex and lexer playground from scratch with live token highlighting, match group inspection, and test suites.",
    workdir: "D:\\tools\\lexer-lab",
    instructions: `- Guard against catastrophic backtracking and report match steps clearly.
- Keep UI clean and modular.`
  }, {
    prompt: `Create a 2D rigid-body physics playground from scratch with SAT polygon collision detection, impulse resolution, distance joints, spring constraints, and interactive forces.
`,
    reply: "I will inspect the workspace directory and build the 2D rigid-body physics engine and playground from scratch with SAT collision detection, constraints, and scene presets.",
    workdir: "C:\\Projects\\physics-box",
    instructions: `- Separate vector math, broadphase/narrowphase collision, solver, and renderer.
- Verify numerical stability.`
  }, {
    prompt: `D\u1EF1ng t\u1EEB \u0111\u1EA7u h\u1EC7 th\u1ED1ng m\xF4 ph\u1ECFng \u0111i\u1EC1u ph\u1ED1i thang m\xE1y t\xF2a nh\xE0 cao t\u1EA7ng v\u1EDBi nhi\u1EC1u bu\u1ED3ng thang, thu\u1EADt to\xE1n \u0111i\u1EC1u h\u01B0\u1EDBng SCAN/LOOK, bi\u1EC3u \u0111\u1ED3 th\u1EDDi gian ch\u1EDD v\xE0 t\u1EA1o lu\u1ED3ng kh\xE1ch theo gi\u1EDD.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c l\xE0m vi\u1EC7c r\u1ED3i x\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u m\xF4 ph\u1ECFng \u0111i\u1EC1u ph\u1ED1i thang m\xE1y t\xF2a nh\xE0 v\u1EDBi b\u1ED9 l\u1EADp l\u1ECBch \u0111i\u1EC1u h\u01B0\u1EDBng, ho\u1EA1t \u1EA3nh c\xE1c t\u1EA7ng v\xE0 b\u1EA3ng \u0111o th\u1EDDi gian ch\u1EDD.",
    workdir: "D:\\sim\\elevator-dispatch",
    instructions: `- T\xE1ch b\u1ED9 \u0111i\u1EC1u ph\u1ED1i (scheduler) th\xE0nh module ri\xEAng \u0111\u1EC3 d\u1EC5 so s\xE1nh thu\u1EADt to\xE1n.
- Hi\u1EC3n th\u1ECB r\xF5 tr\u1EA1ng th\xE1i t\u1EEBng bu\u1ED3ng thang.`
  }, {
    prompt: `Build an interactive cubic Bezier curve and vector path studio from scratch with pen tool control handles, path boolean operations, SVG serialization, and keyframe morphing.
`,
    reply: "I'll check the workspace and build the vector path and Bezier curve editor from scratch with cubic handle manipulation, path serialization, and keyframe interpolation.",
    workdir: "C:\\dev\\vector-pen",
    instructions: `- Keep geometry math and SVG path serialization in dedicated modules.
- Ensure smooth pointer dragging.`
  }, {
    prompt: `Create a network packet routing and congestion control simulator from scratch with editable topologies, link latency, tail-drop vs RED queues, and live throughput charts.
`,
    reply: "I will inspect the workspace first and then build the network routing and congestion simulator from scratch with shortest-path tables, packet queues, and live charts.",
    workdir: "D:\\net\\packet-sim",
    instructions: `- Model nodes, links, and packet buffers cleanly.
- Provide interactive topology editing and live metrics.`
  }, {
    prompt: `X\xE2y d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng so\u1EA1n th\u1EA3o c\xF4ng th\u1EE9c n\u1EA5u \u0103n v\xE0 l\u1EADp th\u1EF1c \u0111\u01A1n tu\u1EA7n t\u1EF1 \u0111\u1ED9ng quy \u0111\u1ED5i \u0111\u1ECBnh l\u01B0\u1EE3ng kh\u1EA9u ph\u1EA7n, t\xEDnh c\xE2n b\u1EB1ng dinh d\u01B0\u1EE1ng calo v\xE0 gom danh s\xE1ch \u0111i ch\u1EE3.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c hi\u1EC7n t\u1EA1i r\u1ED3i d\u1EF1ng t\u1EEB \u0111\u1EA7u \u1EE9ng d\u1EE5ng l\u1EADp th\u1EF1c \u0111\u01A1n tu\u1EA7n v\u1EDBi b\u1ED9 quy \u0111\u1ED5i kh\u1EA9u ph\u1EA7n, b\u1EA3ng t\xEDnh dinh d\u01B0\u1EE1ng v\xE0 t\u1EF1 \u0111\u1ED9ng t\u1ED5ng h\u1EE3p danh s\xE1ch mua s\u1EAFm.",
    workdir: "C:\\work\\meal-architect",
    instructions: `- Chia r\xF5 module c\xF4ng th\u1EE9c, b\u1ED9 quy \u0111\u1ED5i \u0111\u01A1n v\u1ECB v\xE0 giao di\u1EC7n l\u1ECBch tu\u1EA7n.
- Ki\u1EC3m tra k\u1EF9 t\xEDnh n\u0103ng g\u1ED9p nguy\xEAn li\u1EC7u tr\xF9ng.`
  }, {
    prompt: `Build a color science and design token studio from scratch with perceptual OKLCH palette generation, WCAG/APCA contrast matrices, live component preview, and CSS/JSON export.
`,
    reply: "I'll inspect the workspace and build the OKLCH design token and contrast studio from scratch with color space conversions, accessibility matrices, and live component previews.",
    workdir: "D:\\design\\token-studio",
    instructions: `- Keep color space math and contrast formulas in pure utility modules.
- Support instant export to CSS variables and JSON.`
  }, {
    prompt: `Create an interactive boids flocking and predator-prey ecosystem simulator from scratch with quadtree spatial partitioning, obstacle avoidance vectors, and population charts.
`,
    reply: "I will check the workspace layout and build the boids flocking and ecosystem simulator from scratch with quadtree partitioning, steering behaviors, and live charts.",
    workdir: "C:\\Projects\\boids-eco",
    instructions: `- Use spatial partitioning to keep steering updates fast.
- Expose live sliders for cohesion, alignment, and separation.`
  }, {
    prompt: `D\u1EF1ng t\u1EEB \u0111\u1EA7u c\xF4ng c\u1EE5 ph\xE2n t\xEDch log v\xE0 gi\xE1m s\xE1t h\u1EC7 th\u1ED1ng tr\u1EF1c quan tr\xEAn tr\xECnh duy\u1EC7t v\u1EDBi b\u1ED9 l\u1ECDc bi\u1EC3u th\u1EE9c ch\xEDnh quy, bi\u1EC3u \u0111\u1ED3 m\u1EADt \u0111\u1ED9 l\u1ED7i theo th\u1EDDi gian v\xE0 c\u1EA3nh b\xE1o ng\u01B0\u1EE1ng.
`,
    reply: "M\xECnh s\u1EBD ki\u1EC3m tra th\u01B0 m\u1EE5c l\xE0m vi\u1EC7c tr\u01B0\u1EDBc, sau \u0111\xF3 d\u1EF1ng t\u1EEB \u0111\u1EA7u c\xF4ng c\u1EE5 ph\xE2n t\xEDch log tr\u1EF1c quan v\u1EDBi b\u1ED9 ph\xE2n t\xEDch d\xF2ng log, bi\u1EC3u \u0111\u1ED3 t\u1EA7n su\u1EA5t theo th\u1EDDi gian v\xE0 b\u1ED9 l\u1ECDc nhanh.",
    workdir: "D:\\ops\\log-inspector",
    instructions: `- T\u1ED1i \u01B0u t\u1ED1c \u0111\u1ED9 l\u1ECDc tr\xEAn t\u1EADp d\u1EEF li\u1EC7u l\u1EDBn v\xE0 t\xE1ch bi\u1EC7t parser v\u1EDBi bi\u1EC3u \u0111\u1ED3.
- \u0110\u1EA3m b\u1EA3o giao di\u1EC7n m\u01B0\u1EE3t m\xE0.`
  }];
  qc = new Set;
  Oc = new Map

function Ig() {
  return `chatgpt-login-${crypto.randomUUID()}`
}

function Xo(e, t) {
  let n = Ca.get(e);
  if (!n || n.status.state !== "pending") return;
  n.status = t, clearTimeout(n.timer);
  try {
    n.cleanup()
  } catch {}
  n.abort.abort(), setTimeout(() => Ca.delete(e), j0).unref?.()
}

function Pg(e, t) {
  let n = setTimeout(() => Xo(e, {
    state: "error",
    message: "login expired (10 minutes)"
  }), B0);
  n.unref?.();
  let o = {
    id: e,
    status: {
      state: "pending"
    },
    abort: new AbortController,
    cleanup: t,
    timer: n
  };
  return Ca.set(e, o), o
}

function Eg(e, t) {
  let n = Vo(e),
    o = zn(n.idToken, n.accessToken);
  if (!n.chatgptAccountId) throw Error("ChatGPT login returned no account id");
  if (!n.refreshToken) throw Error("ChatGPT login returned no refresh token");
  let s = o.email ?? null;
  if (s) {
    let l = qs("chatgpt", s),
      u = l?.meta?.tenant ?? null,
      c = t?.tenant ?? null;
    if (l && u !== c) throw Error("account already enrolled under a different owner")
  }
  let r = {
    ...t ?? {}
  };
  if (o.plan) r.plan = o.plan;
  let a = _n({
    provider: "chatgpt",
    label: s ?? n.chatgptAccountId,
    email: s,
    credential: n,
    meta: r
  }, {
    email: s
  });
  return Promise.resolve().then(() => (xo(), {})).then(({}) => ni(a.id)).catch(() => {}), a
}

function oi(e, t, n) {
  let o = (r) => r.replace(/[&<>"']/g, (a) => `&#${a.charCodeAt(0)};`),
    s = `<!doctype html><html><head><meta charset="utf-8"><title>ch-relay</title>
<meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="${z0}"><div style="text-align:center;padding:40px 48px;background:#fff;border-radius:18px;box-shadow:0 4px 24px rgba(0,0,0,.08);max-width:420px">
<div style="font-size:40px;line-height:1;color:${n?"#34c759":"#ff3b30"}">${n?"&#10003;":"&#10005;"}</div>
<h1 style="font-size:20px;font-weight:600;margin:16px 0 8px">${o(e)}</h1>
<p style="font-size:14px;color:#6e6e73;margin:0">${o(t)}</p></div></body></html>`;
  return new Response(s, {
    status: n ? 200 : 400,
    headers: {
      "content-type": "text/html; charset=utf-8"
    }
  })
}

function G0(e) {
  try {
    return Bun.serve({
      hostname: "127.0.0.1",
      port: cc,
      fetch: e
    })
  } catch (t) {
    return C.warn(`chatgpt login: cannot listen on 127.0.0.1:${cc}, using device code`, String(t)), null
  }
}
async function H0(e) {
  if (Aa) Xo(Aa, {
    state: "error",
    message: "superseded by a newer login"
  });
  let t = Ig(),
    n = await Af(),
    o = Cf(),
    s = null,
    r = !1;
  if (s = G0(async (l) => {
      let u = new URL(l.url);
      if (u.pathname !== Nd) return new Response("not found", {
        status: 404
      });
      let c = Ca.get(t);
      if (!c || c.status.state !== "pending" || r) return oi("Login already finished", "You can close this tab.", c?.status.state === "done");
      if (u.searchParams.get("state") !== o) return oi("Sign-in failed", "State mismatch. Start the login again.", !1);
      let d = u.searchParams.get("error");
      if (d) {
        r = !0;
        let p = u.searchParams.get("error_description") ?? d;
        return Xo(t, {
          state: "error",
          message: `authorization failed: ${p}`
        }), oi("Sign-in failed", p, !1)
      }
      let h = u.searchParams.get("code");
      if (!h) return oi("Sign-in failed", "Missing authorization code.", !1);
      r = !0;
      try {
        let p = await Fd(h, n.verifier, Ld, c.abort.signal),
          f = Eg(p, e);
        return C.info(`chatgpt login ok: ${f.label}`), Xo(t, {
          state: "done",
          accountId: f.id,
          email: f.email
        }), Promise.resolve().then(() => (_o(), {})).then(({}) => vo.refreshQuota?.(f)).catch(() => {}), oi("Signed in", "You can close this tab and return to ch-relay.", !0)
      } catch (p) {
        let f = p instanceof Error ? p.message : String(p);
        return Xo(t, {
          state: "error",
          message: f
        }), oi("Sign-in failed", f, !1)
      }
    }), !s) return null;
  let a = s;
  return Pg(t, () => {
    if (Aa === t) Aa = null;
    setTimeout(() => a.stop(!0), 250)
  }), Aa = t, {
    loginId: t,
    authUrl: Rf(n.challenge, o)
  }
}

function K0(e, t) {
  return new Promise((n, o) => {
    if (t.aborted) return o(Error("cancelled"));
    let s = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(s), o(Error("cancelled"))
    }, {
      once: !0
    })
  })
}

function Rg(e) {
  return AbortSignal.any([e, AbortSignal.timeout(30000)])
}
async function Y0(e) {
  let t = await Oe(xf, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      originator: Sn,
      "user-agent": Ns
    },
    body: JSON.stringify({
      client_id: bf
    }),
    signal: AbortSignal.timeout(30000)
  });
  if (!t.ok) throw Error(`ChatGPT device code request failed: HTTP ${t.status}`);
  let n = await t.json(),
    o = typeof n.device_auth_id === "string" ? n.device_auth_id : "",
    s = typeof n.user_code === "string" ? n.user_code : typeof n.usercode === "string" ? n.usercode : "";
  if (!o || !s) throw Error("ChatGPT device code response missing fields");
  let r = Number(n.interval),
    a = Math.min(60000, Math.max(1000, Number.isFinite(r) && r > 0 ? r * 1000 : 5000)),
    l = Ig(),
    u = Pg(l, () => {});
  return Q0(l, u.abort.signal, o, s, a, e), {
    loginId: l,
    userCode: s,
    verificationUrl: Wf
  }
}
async function Q0(e, t, n, o, s, r) {
  try {
    while (!t.aborted) {
      let a = await Oe(vf, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          originator: Sn,
          "user-agent": Ns
        },
        body: JSON.stringify({
          device_auth_id: n,
          user_code: o
        }),
        signal: Rg(t)
      });
      if (a.status === 403 || a.status === 404) {
        await a.body?.cancel().catch(() => {}), await K0(s, t);
        continue
      }
      if (!a.ok) throw Error(`ChatGPT device authorization failed: HTTP ${a.status}`);
      let l = await a.json(),
        u = typeof l.authorization_code === "string" ? l.authorization_code : "",
        c = typeof l.code_verifier === "string" ? l.code_verifier : "";
      if (!u || !c) throw Error("ChatGPT device authorization response missing fields");
      let d = await Fd(u, c, _f, Rg(t)),
        h = Eg(d, r);
      C.info(`chatgpt device login ok: ${h.label}`), Xo(e, {
        state: "done",
        accountId: h.id,
        email: h.email
      }), Promise.resolve().then(() => (_o(), {})).then(({}) => vo.refreshQuota?.(h)).catch(() => {});
      return
    }
  } catch (a) {
    if (t.aborted) return;
    Xo(e, {
      state: "error",
      message: a instanceof Error ? a.message : String(a)
    })
  }
}
var B0 = 600000,
  j0 = 600000,
  Ca, Aa = null,
  z0 = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#f5f5f7;color:#1d1d1f",
  qg;
