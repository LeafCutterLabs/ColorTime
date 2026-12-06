(() => {
  'use strict';

  // --- Palette & Stickers ---
  const PALETTE = [
    '#ff595e', '#ff7b54', '#ff9f1c', '#ffca3a',
    '#c5e063', '#8ac926', '#2ec4b6', '#18a974',
    '#4cc9f0', '#1982c4', '#4361ee', '#6a4c93',
    '#b5179e', '#f72585', '#ff99c8', '#f4c2a1',
    '#d4a373', '#8d5524', '#6c757d', '#222222',
    '#ffffff', '#ffe5ec', '#e0fbfc', '#fefae0'
  ];

  const DEFAULT_STICKERS = [
    '⭐', '🌟', '🌈', '☀️',
    '🌙', '💖', '🦋', '🌸',
    '🌼', '🍀', '👑', '✨',
    '🚀', '🦄', '🦕', '🐱',
    '🐶', '🐾', '🧁', '🍦',
    '🎈', '🎵', '⚡', '💎'
  ];

  // Built-in starter coloring pages (crisp SVG line art)
  const SAMPLE_PAGES = {
    butterfly: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect width="1000" height="800" fill="#ffffff"/>
      <g fill="none" stroke="#111111" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <!-- Upper wings -->
        <path d="M475 340 C390 140, 140 120, 145 300 C150 430, 310 445, 470 400 Z"/>
        <path d="M525 340 C610 140, 860 120, 855 300 C850 430, 690 445, 530 400 Z"/>
        <!-- Lower wings -->
        <path d="M475 415 C320 435, 195 535, 255 645 C310 735, 455 660, 480 515 Z"/>
        <path d="M525 415 C680 435, 805 535, 745 645 C690 735, 545 660, 520 515 Z"/>
        <!-- Wing details -->
        <circle cx="290" cy="275" r="62"/>
        <circle cx="710" cy="275" r="62"/>
        <circle cx="290" cy="275" r="28"/>
        <circle cx="710" cy="275" r="28"/>
        <circle cx="345" cy="560" r="46"/>
        <circle cx="655" cy="560" r="46"/>
        <path d="M210 355 C265 345, 340 355, 420 375"/>
        <path d="M790 355 C735 345, 660 355, 580 375"/>
        <!-- Body & head -->
        <ellipse cx="500" cy="455" rx="34" ry="155" fill="#ffffff"/>
        <circle cx="500" cy="265" r="42" fill="#ffffff"/>
        <!-- Stripes on body -->
        <line x1="470" y1="395" x2="530" y2="395"/>
        <line x1="467" y1="445" x2="533" y2="445"/>
        <line x1="468" y1="495" x2="532" y2="495"/>
        <line x1="474" y1="545" x2="526" y2="545"/>
        <!-- Face -->
        <circle cx="485" cy="258" r="5" fill="#111111"/>
        <circle cx="515" cy="258" r="5" fill="#111111"/>
        <path d="M487 278 Q500 290 513 278"/>
        <!-- Antennae -->
        <path d="M482 227 C460 155, 415 130, 395 145"/>
        <circle cx="390" cy="148" r="12" fill="#ffffff"/>
        <path d="M518 227 C540 155, 585 130, 605 145"/>
        <circle cx="610" cy="148" r="12" fill="#ffffff"/>
        <!-- Decorative flowers & clouds -->
        <g transform="translate(130, 640)">
          <circle cx="0" cy="-28" r="20"/><circle cx="28" cy="0" r="20"/>
          <circle cx="0" cy="28" r="20"/><circle cx="-28" cy="0" r="20"/>
          <circle cx="0" cy="0" r="18" fill="#ffffff"/>
        </g>
        <g transform="translate(870, 640)">
          <circle cx="0" cy="-28" r="20"/><circle cx="28" cy="0" r="20"/>
          <circle cx="0" cy="28" r="20"/><circle cx="-28" cy="0" r="20"/>
          <circle cx="0" cy="0" r="18" fill="#ffffff"/>
        </g>
      </g>
    </svg>`,

    rocket: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect width="1000" height="800" fill="#ffffff"/>
      <g fill="none" stroke="#111111" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <!-- Planet top left -->
        <circle cx="185" cy="185" r="72" fill="#ffffff"/>
        <path d="M90 212 C135 235, 250 205, 285 155"/>
        <path d="M120 165 C150 155, 195 148, 238 158"/>
        <!-- Moon top right -->
        <circle cx="820" cy="175" r="65" fill="#ffffff"/>
        <circle cx="798" cy="158" r="14"/>
        <circle cx="842" cy="195" r="18"/>
        <circle cx="805" cy="208" r="9"/>
        <!-- Stars -->
        <polygon points="150,430 164,462 198,465 172,487 180,520 150,502 120,520 128,487 102,465 136,462"/>
        <polygon points="845,420 859,452 893,455 867,477 875,510 845,492 815,510 823,477 797,455 831,452"/>
        <polygon points="760,640 770,662 794,664 776,680 781,704 760,691 739,704 744,680 726,664 750,662"/>
        <!-- Rocket fins -->
        <path d="M398 445 C320 475, 295 555, 315 625 L412 565 Z" fill="#ffffff"/>
        <path d="M602 445 C680 475, 705 555, 685 625 L588 565 Z" fill="#ffffff"/>
        <!-- Exhaust flame -->
        <path d="M435 585 C425 655, 455 715, 500 750 C545 715, 575 655, 565 585 Z" fill="#ffffff"/>
        <path d="M465 585 C460 635, 478 675, 500 698 C522 675, 540 635, 535 585 Z"/>
        <!-- Rocket body -->
        <path d="M500 95 C415 185, 388 340, 412 585 L588 585 C612 340, 585 185, 500 95 Z" fill="#ffffff"/>
        <!-- Nose cone line & bottom band -->
        <path d="M435 215 Q500 235 565 215"/>
        <path d="M408 530 Q500 545 592 530"/>
        <!-- Window -->
        <circle cx="500" cy="350" r="68" fill="#ffffff"/>
        <circle cx="500" cy="350" r="46"/>
        <!-- Center fin -->
        <path d="M500 485 L485 610 L515 610 Z" fill="#ffffff"/>
      </g>
    </svg>`,

    dino: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect width="1000" height="800" fill="#ffffff"/>
      <g fill="none" stroke="#111111" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <!-- Ground hills -->
        <path d="M20 680 Q250 630 520 675 Q780 715 980 660"/>
        <!-- Sun -->
        <circle cx="845" cy="145" r="58" fill="#ffffff"/>
        <line x1="845" y1="55" x2="845" y2="75"/>
        <line x1="845" y1="215" x2="845" y2="235"/>
        <line x1="755" y1="145" x2="775" y2="145"/>
        <line x1="915" y1="145" x2="935" y2="145"/>
        <line x1="782" y1="82" x2="797" y2="97"/>
        <line x1="893" y1="193" x2="908" y2="208"/>
        <line x1="908" y1="82" x2="893" y2="97"/>
        <line x1="797" y1="193" x2="782" y2="208"/>
        <!-- Cloud -->
        <path d="M120 190 C90 190, 80 150, 110 140 C115 105, 165 95, 190 120 C225 105, 265 135, 255 168 C275 180, 265 205, 235 205 L130 205 C115 205, 112 195, 120 190 Z"/>
        <!-- Back plates -->
        <polygon points="365,245 335,205 390,210"/>
        <polygon points="410,305 370,275 422,268"/>
        <polygon points="462,360 432,320 488,332"/>
        <polygon points="535,380 518,332 572,355"/>
        <polygon points="612,415 612,365 655,400"/>
        <polygon points="682,470 702,425 724,475"/>
        <!-- Dino body -->
        <path d="M270 185 C235 185, 210 210, 215 245 C220 282, 260 295, 310 295 C330 355, 345 430, 345 500 C345 555, 365 600, 385 660 L452 660 L452 585 C490 595, 535 595, 575 585 L575 660 L642 660 C650 615, 658 580, 670 555 C740 570, 815 550, 865 495 C805 510, 745 505, 700 475 C655 415, 585 375, 485 375 C440 375, 412 315, 395 250 C385 198, 330 185, 270 185 Z" fill="#ffffff"/>
        <!-- Belly patch -->
        <path d="M350 475 C395 450, 480 455, 550 510 C562 535, 565 560, 560 582 C510 592, 468 590, 442 580 C412 560, 372 530, 350 475 Z"/>
        <!-- Spots -->
        <circle cx="485" cy="425" r="24"/>
        <circle cx="575" cy="445" r="30"/>
        <circle cx="645" cy="495" r="20"/>
        <!-- Face -->
        <circle cx="272" cy="228" r="8" fill="#111111"/>
        <path d="M224 260 Q255 280 290 264"/>
        <!-- Claws -->
        <line x1="404" y1="640" x2="404" y2="660"/>
        <line x1="428" y1="640" x2="428" y2="660"/>
        <line x1="594" y1="640" x2="594" y2="660"/>
        <line x1="618" y1="640" x2="618" y2="660"/>
      </g>
    </svg>`
  };

  // --- DOM Elements ---
  const paintCanvas = document.getElementById('paint-canvas');
  const lineArtCanvas = document.getElementById('lineart-canvas');
  const paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
  const lineCtx = lineArtCanvas.getContext('2d', { willReadFrequently: true });
  const pageFrame = document.getElementById('page-frame');
  const canvasViewport = document.getElementById('canvas-viewport');
  const stageWrap = document.getElementById('stage-wrap');
  const dropOverlay = document.getElementById('drop-overlay');
  const stickerLayer = document.getElementById('sticker-layer');
  const stickerBar = document.getElementById('sticker-bar');

  const pageUpload = document.getElementById('page-upload');
  const sampleSelect = document.getElementById('sample-select');
  const protectLinesCheckbox = document.getElementById('protect-lines');
  const btnUndo = document.getElementById('btn-undo');
  const btnRedo = document.getElementById('btn-redo');
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const zoomLabel = document.getElementById('zoom-label');
  const btnClear = document.getElementById('btn-clear');
  const btnSave = document.getElementById('btn-save');

  const toolGrid = document.getElementById('tool-grid');
  const brushSizeInput = document.getElementById('brush-size');
  const sizeValueEl = document.getElementById('size-value');
  const sizePreviewEl = document.getElementById('size-preview');
  const sizePresets = document.querySelectorAll('.pill-btn');

  const colorGrid = document.getElementById('color-grid');
  const activeSwatchEl = document.getElementById('active-color-swatch');
  const customColorInput = document.getElementById('custom-color');
  const stickerGrid = document.getElementById('sticker-grid');
  const stickerUpload = document.getElementById('sticker-upload');
  const toastEl = document.getElementById('toast');

  // --- App State ---
  const state = {
    tool: 'marker',
    color: '#ff595e',
    brushSize: 20,
    zoom: 1,
    protectLines: true,
    canvasWidth: 1000,
    canvasHeight: 800,
    baseDisplayWidth: 800,
    baseDisplayHeight: 640,
    isDrawing: false,
    lastPoint: null,
    stickers: [],
    selectedStickerId: null,
    nextStickerId: 1,
    history: [],
    historyIndex: -1,
    maxHistory: 25,
    sourceImage: null
  };

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2200);
  }

  // --- Color Utilities ---
  function hexToRgba(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
      a: 255
    };
  }

  // --- UI Initialization ---
  function buildColorPalette() {
    colorGrid.innerHTML = '';
    PALETTE.forEach((hex) => {
      const btn = document.createElement('button');
      btn.className = 'swatch' + (hex.toLowerCase() === state.color.toLowerCase() ? ' active' : '');
      btn.style.background = hex;
      btn.title = hex;
      btn.setAttribute('aria-label', `Color ${hex}`);
      btn.addEventListener('click', () => setColor(hex));
      colorGrid.appendChild(btn);
    });
  }

  function setColor(hex) {
    state.color = hex;
    activeSwatchEl.style.background = hex;
    sizePreviewEl.style.background = state.tool === 'eraser' ? '#ffffff' : hex;
    customColorInput.value = hex;

    document.querySelectorAll('.swatch').forEach((el) => {
      el.classList.toggle('active', el.title.toLowerCase() === hex.toLowerCase());
    });

    // If user picks a color while on eraser or select, switch back to marker for convenience
    if (state.tool === 'eraser' || state.tool === 'sticker') {
      setTool('marker');
    }
  }

  function setTool(toolName) {
    state.tool = toolName;
    toolGrid.querySelectorAll('.tool-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === toolName);
    });

    if (toolName !== 'sticker') {
      selectSticker(null);
    }

    stickerLayer.classList.toggle('interactive', toolName === 'sticker');
    paintCanvas.style.cursor = toolName === 'bucket' ? 'cell' : toolName === 'sticker' ? 'default' : 'crosshair';
    sizePreviewEl.style.background = toolName === 'eraser' ? '#ffffff' : state.color;
  }

  function setBrushSize(size) {
    state.brushSize = Number(size);
    brushSizeInput.value = state.brushSize;
    sizeValueEl.textContent = `${state.brushSize}px`;
    const previewDim = Math.max(6, Math.min(46, state.brushSize * 0.7));
    sizePreviewEl.style.width = `${previewDim}px`;
    sizePreviewEl.style.height = `${previewDim}px`;

    sizePresets.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.size) === state.brushSize);
    });
  }

  function buildStickerTray() {
    stickerGrid.innerHTML = '';
    DEFAULT_STICKERS.forEach((emoji) => {
      const btn = document.createElement('button');
      btn.className = 'sticker-choice';
      btn.textContent = emoji;
      btn.title = 'Add sticker';
      btn.addEventListener('click', () => addSticker({ kind: 'emoji', content: emoji }));
      stickerGrid.appendChild(btn);
    });
  }

  // --- Tabs ---
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-content').forEach((c) => {
        c.classList.toggle('active', c.id === `tab-${target}`);
      });
    });
  });

  // --- Canvas Sizing & Zoom ---
  function computeFitSize() {
    const rect = canvasViewport.getBoundingClientRect();
    const maxW = Math.max(320, rect.width - 48);
    const maxH = Math.max(260, rect.height - 48);
    const scale = Math.min(maxW / state.canvasWidth, maxH / state.canvasHeight, 1);
    state.baseDisplayWidth = Math.round(state.canvasWidth * scale);
    state.baseDisplayHeight = Math.round(state.canvasHeight * scale);
    applyZoom();
  }

  function applyZoom() {
    const w = Math.round(state.baseDisplayWidth * state.zoom);
    const h = Math.round(state.baseDisplayHeight * state.zoom);
    pageFrame.style.width = `${w}px`;
    pageFrame.style.height = `${h}px`;
    zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
    renderStickers();
  }

  function setZoom(nextZoom) {
    state.zoom = Math.max(0.5, Math.min(3, Math.round(nextZoom * 100) / 100));
    applyZoom();
  }

  // --- History (Undo / Redo) ---
  function cloneStickers(list) {
    return list.map((s) => ({ ...s }));
  }

  function pushHistory() {
    const snapshot = {
      imageData: paintCtx.getImageData(0, 0, state.canvasWidth, state.canvasHeight),
      stickers: cloneStickers(state.stickers)
    };
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snapshot);
    if (state.history.length > state.maxHistory) {
      state.history.shift();
    }
    state.historyIndex = state.history.length - 1;
    updateHistoryButtons();
  }

  function restoreHistory(index) {
    if (index < 0 || index >= state.history.length) return;
    state.historyIndex = index;
    const snap = state.history[index];
    paintCtx.putImageData(snap.imageData, 0, 0);
    state.stickers = cloneStickers(snap.stickers);
    if (!state.stickers.some((s) => s.id === state.selectedStickerId)) {
      state.selectedStickerId = null;
    }
    renderStickers();
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    btnUndo.disabled = state.historyIndex <= 0;
    btnRedo.disabled = state.historyIndex >= state.history.length - 1;
  }

  // --- Loading Coloring Pages ---
  function setupBlankPage(width = 1000, height = 800) {
    state.sourceImage = null;
    state.canvasWidth = width;
    state.canvasHeight = height;
    paintCanvas.width = width;
    paintCanvas.height = height;
    lineArtCanvas.width = width;
    lineArtCanvas.height = height;

    paintCtx.fillStyle = '#ffffff';
    paintCtx.fillRect(0, 0, width, height);
    lineCtx.clearRect(0, 0, width, height);

    state.stickers = [];
    state.selectedStickerId = null;
    state.zoom = 1;
    computeFitSize();
    state.history = [];
    state.historyIndex = -1;
    pushHistory();
  }

  function extractLineArt(img, width, height) {
    const temp = document.createElement('canvas');
    temp.width = width;
    temp.height = height;
    const tCtx = temp.getContext('2d');
    tCtx.fillStyle = '#ffffff';
    tCtx.fillRect(0, 0, width, height);
    tCtx.drawImage(img, 0, 0, width, height);

    const src = tCtx.getImageData(0, 0, width, height);
    const data = src.data;

    // Convert light/white background to transparent while preserving smooth dark outlines
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (lum > 235) {
        data[i + 3] = 0;
      } else if (lum < 85) {
        // Keep dark outlines crisp
        data[i] = Math.min(r, 35);
        data[i + 1] = Math.min(g, 35);
        data[i + 2] = Math.min(b, 35);
        data[i + 3] = 255;
      } else {
        // Smooth anti-aliased edge transition
        const alpha = Math.round(((235 - lum) / (235 - 85)) * 255);
        data[i] = Math.round(r * 0.35);
        data[i + 1] = Math.round(g * 0.35);
        data[i + 2] = Math.round(b * 0.35);
        data[i + 3] = Math.max(0, Math.min(255, alpha));
      }
    }

    lineCtx.clearRect(0, 0, width, height);
    lineCtx.putImageData(src, 0, 0);
  }

  function loadImageToStage(img, label) {
    const maxDim = 1300;
    const naturalW = img.naturalWidth || img.width || 1000;
    const naturalH = img.naturalHeight || img.height || 800;
    const ratio = Math.min(maxDim / naturalW, maxDim / naturalH, 1);
    const width = Math.max(200, Math.round(naturalW * ratio));
    const height = Math.max(200, Math.round(naturalH * ratio));

    state.sourceImage = img;
    state.canvasWidth = width;
    state.canvasHeight = height;
    paintCanvas.width = width;
    paintCanvas.height = height;
    lineArtCanvas.width = width;
    lineArtCanvas.height = height;

    paintCtx.fillStyle = '#ffffff';
    paintCtx.fillRect(0, 0, width, height);

    if (state.protectLines) {
      extractLineArt(img, width, height);
      lineArtCanvas.style.display = 'block';
    } else {
      lineCtx.clearRect(0, 0, width, height);
      paintCtx.drawImage(img, 0, 0, width, height);
      lineArtCanvas.style.display = 'none';
    }

    state.stickers = [];
    state.selectedStickerId = null;
    state.zoom = 1;
    computeFitSize();
    state.history = [];
    state.historyIndex = -1;
    pushHistory();
    if (label) showToast(label);
  }

  function loadSamplePage(key) {
    if (key === 'blank') {
      setupBlankPage(1000, 800);
      showToast('Blank paper ready');
      return;
    }
    const svg = SAMPLE_PAGES[key];
    if (!svg) return;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      loadImageToStage(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function handlePageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please pick an image file (PNG, JPG, WebP, or SVG)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => loadImageToStage(img, `Loaded "${file.name}"`);
      img.onerror = () => showToast('Could not read that image');
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // --- Coordinate Helper ---
  function getCanvasPoint(evt) {
    const rect = paintCanvas.getBoundingClientRect();
    return {
      x: ((evt.clientX - rect.left) / rect.width) * state.canvasWidth,
      y: ((evt.clientY - rect.top) / rect.height) * state.canvasHeight
    };
  }

  // --- Brush Engines ---
  function drawCrayonDab(cx, cy, radius, color) {
    paintCtx.fillStyle = color;
    const grains = Math.max(12, Math.round(radius * 2.4));
    for (let i = 0; i < grains; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.sqrt(Math.random()) * radius;
      const gx = cx + Math.cos(angle) * dist;
      const gy = cy + Math.sin(angle) * dist;
      const size = 1.2 + Math.random() * 2.4;
      paintCtx.globalAlpha = 0.28 + Math.random() * 0.45;
      paintCtx.fillRect(gx, gy, size, size);
    }
    paintCtx.globalAlpha = 1;
  }

  function drawSparkleDab(cx, cy, radius, color) {
    const count = Math.max(3, Math.round(radius / 5));
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * radius * 1.4;
      const sx = cx + Math.cos(angle) * dist;
      const sy = cy + Math.sin(angle) * dist;

      paintCtx.save();
      paintCtx.translate(sx, sy);
      paintCtx.fillStyle = i % 3 === 0 ? '#ffffff' : color;
      paintCtx.globalAlpha = 0.65 + Math.random() * 0.35;

      if (Math.random() < 0.35) {
        // Tiny 4-point star
        const r = 3 + Math.random() * (radius * 0.28);
        paintCtx.beginPath();
        paintCtx.moveTo(0, -r);
        paintCtx.quadraticCurveTo(0, 0, r, 0);
        paintCtx.quadraticCurveTo(0, 0, 0, r);
        paintCtx.quadraticCurveTo(0, 0, -r, 0);
        paintCtx.quadraticCurveTo(0, 0, 0, -r);
        paintCtx.fill();
      } else {
        const dotR = 1.5 + Math.random() * 3.5;
        paintCtx.beginPath();
        paintCtx.arc(0, 0, dotR, 0, Math.PI * 2);
        paintCtx.fill();
      }
      paintCtx.restore();
    }
  }

  function drawWatercolorDab(cx, cy, radius, color) {
    const rgb = hexToRgba(color);
    const grad = paintCtx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius);
    grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.11)`);
    grad.addColorStop(0.75, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.06)`);
    grad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
    paintCtx.fillStyle = grad;
    paintCtx.beginPath();
    paintCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    paintCtx.fill();
  }

  function drawStrokeSegment(from, to) {
    const tool = state.tool;
    const size = state.brushSize;
    const color = tool === 'eraser' ? '#ffffff' : state.color;

    if (tool === 'marker' || tool === 'eraser') {
      paintCtx.save();
      paintCtx.lineCap = 'round';
      paintCtx.lineJoin = 'round';
      paintCtx.strokeStyle = color;
      paintCtx.lineWidth = size;
      paintCtx.beginPath();
      paintCtx.moveTo(from.x, from.y);
      paintCtx.lineTo(to.x, to.y);
      paintCtx.stroke();
      paintCtx.restore();
      return;
    }

    if (tool === 'brush') {
      paintCtx.save();
      paintCtx.lineCap = 'round';
      paintCtx.lineJoin = 'round';
      paintCtx.strokeStyle = color;
      paintCtx.lineWidth = size * 0.9;
      paintCtx.shadowColor = color;
      paintCtx.shadowBlur = Math.max(4, size * 0.35);
      paintCtx.globalAlpha = 0.85;
      paintCtx.beginPath();
      paintCtx.moveTo(from.x, from.y);
      paintCtx.lineTo(to.x, to.y);
      paintCtx.stroke();
      paintCtx.restore();
      return;
    }

    // Interpolated dab brushes (crayon, watercolor, sparkle)
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const step = tool === 'sparkle' ? Math.max(8, size * 0.6) : Math.max(2, size * 0.22);
    const steps = Math.max(1, Math.ceil(dist / step));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = from.x + dx * t;
      const y = from.y + dy * t;
      if (tool === 'crayon') {
        drawCrayonDab(x, y, size * 0.55, color);
      } else if (tool === 'watercolor') {
        drawWatercolorDab(x, y, size * 0.72, color);
      } else if (tool === 'sparkle') {
        drawSparkleDab(x, y, size * 0.75, color);
      }
    }
  }

  // --- Smart Flood Fill (Paint Bucket) ---
  function floodFill(startX, startY, fillHex) {
    const w = state.canvasWidth;
    const h = state.canvasHeight;
    const sx = Math.floor(startX);
    const sy = Math.floor(startY);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return false;

    const paintImg = paintCtx.getImageData(0, 0, w, h);
    const pData = paintImg.data;
    const lData = state.protectLines ? lineCtx.getImageData(0, 0, w, h).data : null;

    const startIdx = (sy * w + sx) * 4;
    // Ignore clicking directly on a dark line
    if (lData && lData[startIdx + 3] > 110) return false;

    const targetR = pData[startIdx];
    const targetG = pData[startIdx + 1];
    const targetB = pData[startIdx + 2];
    const fill = hexToRgba(fillHex);

    if (
      Math.abs(targetR - fill.r) <= 3 &&
      Math.abs(targetG - fill.g) <= 3 &&
      Math.abs(targetB - fill.b) <= 3
    ) {
      return false;
    }

    const tolerance = 42;
    const visited = new Uint8Array(w * h);

    function canFill(px, py) {
      const flat = py * w + px;
      if (visited[flat]) return false;
      const idx = flat * 4;
      if (lData && lData[idx + 3] > 100) return false;
      return (
        Math.abs(pData[idx] - targetR) <= tolerance &&
        Math.abs(pData[idx + 1] - targetG) <= tolerance &&
        Math.abs(pData[idx + 2] - targetB) <= tolerance
      );
    }

    const stack = [sx, sy];
    while (stack.length > 0) {
      const y = stack.pop();
      let x = stack.pop();

      while (x >= 0 && canFill(x, y)) x--;
      x++;

      let spanAbove = false;
      let spanBelow = false;

      while (x < w && canFill(x, y)) {
        const flat = y * w + x;
        visited[flat] = 1;
        const idx = flat * 4;
        pData[idx] = fill.r;
        pData[idx + 1] = fill.g;
        pData[idx + 2] = fill.b;
        pData[idx + 3] = 255;

        if (y > 0) {
          const aboveOk = canFill(x, y - 1);
          if (!spanAbove && aboveOk) {
            stack.push(x, y - 1);
            spanAbove = true;
          } else if (spanAbove && !aboveOk) {
            spanAbove = false;
          }
        }

        if (y < h - 1) {
          const belowOk = canFill(x, y + 1);
          if (!spanBelow && belowOk) {
            stack.push(x, y + 1);
            spanBelow = true;
          } else if (spanBelow && !belowOk) {
            spanBelow = false;
          }
        }
        x++;
      }
    }

    // 1-pixel bleed behind line-art edges so there are no white halos around outlines
    if (lData) {
      const offsets = [-1, 1, -w, w];
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const flat = row + x;
          if (!visited[flat]) continue;
          for (let k = 0; k < 4; k++) {
            const nFlat = flat + offsets[k];
            if (visited[nFlat]) continue;
            const nIdx = nFlat * 4;
            if (lData[nIdx + 3] > 20) {
              pData[nIdx] = fill.r;
              pData[nIdx + 1] = fill.g;
              pData[nIdx + 2] = fill.b;
              pData[nIdx + 3] = 255;
            }
          }
        }
      }
    }

    paintCtx.putImageData(paintImg, 0, 0);
    return true;
  }

  // --- Pointer Drawing Events ---
  paintCanvas.addEventListener('pointerdown', (evt) => {
    if (evt.button !== 0) return;

    if (state.tool === 'sticker') {
      selectSticker(null);
      return;
    }

    paintCanvas.setPointerCapture(evt.pointerId);
    const pt = getCanvasPoint(evt);

    if (state.tool === 'bucket') {
      const changed = floodFill(pt.x, pt.y, state.color);
      if (changed) pushHistory();
      return;
    }

    state.isDrawing = true;
    state.lastPoint = pt;
    drawStrokeSegment(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
  });

  paintCanvas.addEventListener('pointermove', (evt) => {
    if (!state.isDrawing) return;
    const pt = getCanvasPoint(evt);
    drawStrokeSegment(state.lastPoint, pt);
    state.lastPoint = pt;
  });

  function finishStroke() {
    if (!state.isDrawing) return;
    state.isDrawing = false;
    state.lastPoint = null;
    pushHistory();
  }

  paintCanvas.addEventListener('pointerup', finishStroke);
  paintCanvas.addEventListener('pointercancel', finishStroke);

  // --- Stickers Engine ---
  function addSticker({ kind, content }) {
    const jitterX = (Math.random() - 0.5) * 90;
    const jitterY = (Math.random() - 0.5) * 90;
    const sticker = {
      id: state.nextStickerId++,
      kind,
      content,
      x: Math.round(state.canvasWidth / 2 + jitterX),
      y: Math.round(state.canvasHeight / 2 + jitterY),
      size: Math.round(Math.min(state.canvasWidth, state.canvasHeight) * 0.14),
      rotation: 0
    };
    state.stickers.push(sticker);
    setTool('sticker');
    selectSticker(sticker.id);
    renderStickers();
    pushHistory();
  }

  function getSelectedSticker() {
    return state.stickers.find((s) => s.id === state.selectedStickerId) || null;
  }

  function selectSticker(id) {
    state.selectedStickerId = id;
    stickerBar.classList.toggle('hidden', id == null);
    renderStickers();
  }

  function renderStickers() {
    stickerLayer.innerHTML = '';
    const scaleX = (state.baseDisplayWidth * state.zoom) / state.canvasWidth;
    const scaleY = (state.baseDisplayHeight * state.zoom) / state.canvasHeight;

    state.stickers.forEach((sticker) => {
      const el = document.createElement('div');
      el.className = 'sticker-item' + (sticker.id === state.selectedStickerId ? ' selected' : '');
      const displaySize = sticker.size * scaleX;
      el.style.width = `${displaySize}px`;
      el.style.height = `${displaySize}px`;
      el.style.left = `${sticker.x * scaleX - displaySize / 2}px`;
      el.style.top = `${sticker.y * scaleY - displaySize / 2}px`;
      el.style.transform = `rotate(${sticker.rotation}deg)`;

      if (sticker.kind === 'emoji') {
        const span = document.createElement('span');
        span.className = 'sticker-emoji-node';
        span.textContent = sticker.content;
        span.style.fontSize = `${displaySize * 0.82}px`;
        el.appendChild(span);
      } else {
        const img = document.createElement('img');
        img.src = sticker.content;
        img.alt = 'Custom sticker';
        el.appendChild(img);
      }

      el.addEventListener('pointerdown', (evt) => {
        evt.stopPropagation();
        if (state.tool !== 'sticker') {
          setTool('sticker');
        }
        selectSticker(sticker.id);

        const startX = evt.clientX;
        const startY = evt.clientY;
        const origX = sticker.x;
        const origY = sticker.y;
        let moved = false;

        el.setPointerCapture(evt.pointerId);

        function onMove(moveEvt) {
          const curScaleX = (state.baseDisplayWidth * state.zoom) / state.canvasWidth;
          const curScaleY = (state.baseDisplayHeight * state.zoom) / state.canvasHeight;
          const dx = (moveEvt.clientX - startX) / curScaleX;
          const dy = (moveEvt.clientY - startY) / curScaleY;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) moved = true;
          sticker.x = Math.max(0, Math.min(state.canvasWidth, origX + dx));
          sticker.y = Math.max(0, Math.min(state.canvasHeight, origY + dy));
          const dSize = sticker.size * curScaleX;
          el.style.left = `${sticker.x * curScaleX - dSize / 2}px`;
          el.style.top = `${sticker.y * curScaleY - dSize / 2}px`;
        }

        function onUp() {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          el.removeEventListener('pointercancel', onUp);
          if (moved) pushHistory();
        }

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
        el.addEventListener('pointercancel', onUp);
      });

      stickerLayer.appendChild(el);
    });
  }

  stickerLayer.addEventListener('pointerdown', (evt) => {
    if (evt.target === stickerLayer) {
      selectSticker(null);
    }
  });

  // Sticker Toolbar Actions
  document.getElementById('sticker-smaller').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    s.size = Math.max(36, Math.round(s.size * 0.85));
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-bigger').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    s.size = Math.min(500, Math.round(s.size * 1.18));
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-rotate-left').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    s.rotation = (s.rotation - 15) % 360;
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-rotate-right').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    s.rotation = (s.rotation + 15) % 360;
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-duplicate').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    const copy = {
      ...s,
      id: state.nextStickerId++,
      x: Math.min(state.canvasWidth - 20, s.x + 28),
      y: Math.min(state.canvasHeight - 20, s.y + 28)
    };
    state.stickers.push(copy);
    selectSticker(copy.id);
    pushHistory();
  });

  document.getElementById('sticker-delete').addEventListener('click', () => {
    if (state.selectedStickerId == null) return;
    state.stickers = state.stickers.filter((s) => s.id !== state.selectedStickerId);
    selectSticker(null);
    pushHistory();
  });

  // Custom Sticker Upload
  stickerUpload.addEventListener('change', (evt) => {
    const file = evt.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      // Add to tray for reuse
      const btn = document.createElement('button');
      btn.className = 'sticker-choice';
      btn.title = file.name;
      const img = document.createElement('img');
      img.src = dataUrl;
      img.style.width = '78%';
      img.style.height = '78%';
      img.style.objectFit = 'contain';
      btn.appendChild(img);
      btn.addEventListener('click', () => addSticker({ kind: 'image', content: dataUrl }));
      stickerGrid.prepend(btn);

      addSticker({ kind: 'image', content: dataUrl });
      showToast('Custom sticker added!');
    };
    reader.readAsDataURL(file);
    evt.target.value = '';
  });

  // --- Export PNG ---
  async function exportPng() {
    const out = document.createElement('canvas');
    out.width = state.canvasWidth;
    out.height = state.canvasHeight;
    const ctx = out.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(paintCanvas, 0, 0);
    if (state.protectLines) {
      ctx.drawImage(lineArtCanvas, 0, 0);
    }

    for (const s of state.stickers) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate((s.rotation * Math.PI) / 180);
      if (s.kind === 'emoji') {
        ctx.font = `${Math.round(s.size * 0.82)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.content, 0, 0);
      } else {
        await new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const aspect = (img.naturalWidth || 1) / (img.naturalHeight || 1);
            let dw = s.size;
            let dh = s.size;
            if (aspect > 1) dh = s.size / aspect;
            else dw = s.size * aspect;
            ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
            resolve();
          };
          img.onerror = resolve;
          img.src = s.content;
        });
      }
      ctx.restore();
    }

    const link = document.createElement('a');
    link.download = 'color-time-artwork.png';
    link.href = out.toDataURL('image/png');
    link.click();
    showToast('Saved color-time-artwork.png');
  }

  // --- Event Wiring ---
  toolGrid.addEventListener('click', (evt) => {
    const btn = evt.target.closest('.tool-btn');
    if (btn) setTool(btn.dataset.tool);
  });

  brushSizeInput.addEventListener('input', (evt) => setBrushSize(evt.target.value));
  sizePresets.forEach((btn) => {
    btn.addEventListener('click', () => setBrushSize(btn.dataset.size));
  });

  customColorInput.addEventListener('input', (evt) => setColor(evt.target.value));

  pageUpload.addEventListener('change', (evt) => {
    const file = evt.target.files?.[0];
    if (file) handlePageFile(file);
    evt.target.value = '';
  });

  sampleSelect.addEventListener('change', (evt) => loadSamplePage(evt.target.value));

  protectLinesCheckbox.addEventListener('change', () => {
    state.protectLines = protectLinesCheckbox.checked;
    if (state.sourceImage) {
      if (state.protectLines) {
        extractLineArt(state.sourceImage, state.canvasWidth, state.canvasHeight);
        lineArtCanvas.style.display = 'block';
        showToast('Outlines protected on top layer');
      } else {
        lineArtCanvas.style.display = 'none';
        showToast('Free-paint mode (outlines hidden)');
      }
    }
  });

  btnUndo.addEventListener('click', () => restoreHistory(state.historyIndex - 1));
  btnRedo.addEventListener('click', () => restoreHistory(state.historyIndex + 1));
  btnZoomIn.addEventListener('click', () => setZoom(state.zoom + 0.25));
  btnZoomOut.addEventListener('click', () => setZoom(state.zoom - 0.25));
  zoomLabel.addEventListener('click', () => setZoom(1));

  btnClear.addEventListener('click', () => {
    paintCtx.fillStyle = '#ffffff';
    paintCtx.fillRect(0, 0, state.canvasWidth, state.canvasHeight);
    if (!state.protectLines && state.sourceImage) {
      paintCtx.drawImage(state.sourceImage, 0, 0, state.canvasWidth, state.canvasHeight);
    }
    state.stickers = [];
    selectSticker(null);
    renderStickers();
    pushHistory();
    showToast('Cleared coloring & stickers');
  });

  btnSave.addEventListener('click', exportPng);

  // Drag-and-drop coloring page onto stage
  stageWrap.addEventListener('dragover', (evt) => {
    evt.preventDefault();
    dropOverlay.classList.add('visible');
  });

  stageWrap.addEventListener('dragleave', (evt) => {
    if (evt.target === stageWrap || !stageWrap.contains(evt.relatedTarget)) {
      dropOverlay.classList.remove('visible');
    }
  });

  stageWrap.addEventListener('drop', (evt) => {
    evt.preventDefault();
    dropOverlay.classList.remove('visible');
    const file = evt.dataTransfer?.files?.[0];
    if (file) handlePageFile(file);
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (evt) => {
    const isMod = evt.ctrlKey || evt.metaKey;
    if (isMod && evt.key.toLowerCase() === 'z') {
      evt.preventDefault();
      if (evt.shiftKey) restoreHistory(state.historyIndex + 1);
      else restoreHistory(state.historyIndex - 1);
    } else if (isMod && evt.key.toLowerCase() === 'y') {
      evt.preventDefault();
      restoreHistory(state.historyIndex + 1);
    } else if ((evt.key === 'Delete' || evt.key === 'Backspace') && state.selectedStickerId != null) {
      evt.preventDefault();
      state.stickers = state.stickers.filter((s) => s.id !== state.selectedStickerId);
      selectSticker(null);
      pushHistory();
    }
  });

  window.addEventListener('resize', computeFitSize);

  // --- Boot ---
  buildColorPalette();
  buildStickerTray();
  setBrushSize(state.brushSize);
  setColor(state.color);
  loadSamplePage('butterfly');
})();
