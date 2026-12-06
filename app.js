(() => {
  'use strict';

  const STORAGE_KEY_SLOTS = 'colortime_color_slots_v1';
  const DEFAULT_SLOTS = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];

  const PICKER_COLORS = [
    '#ff595e', '#ff7b54', '#ff9f1c', '#ffca3a', '#c5e063', '#8ac926',
    '#2ec4b6', '#18a974', '#4cc9f0', '#1982c4', '#4361ee', '#6a4c93',
    '#b5179e', '#f72585', '#ff99c8', '#f4c2a1', '#8d5524', '#222222'
  ];

  const TOOL_ICONS = {
    marker: '🖍️',
    brush: '🖌️',
    crayon: '✏️',
    bucket: '🪣',
    eraser: '🧽'
  };

  const DEFAULT_STICKERS = [
    '⭐', '🌟', '🌈', '☀️', '🌙', '💖',
    '🦋', '🌸', '🌼', '🍀', '👑', '✨',
    '🚀', '🦄', '🦕', '🐱', '🐶', '🐾',
    '🧁', '🍦', '🎈', '🎵', '⚡', '💎'
  ];

  const SAMPLE_PAGES = {
    butterfly: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect width="1000" height="800" fill="#ffffff"/>
      <g fill="none" stroke="#111111" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M475 340 C390 140, 140 120, 145 300 C150 430, 310 445, 470 400 Z"/>
        <path d="M525 340 C610 140, 860 120, 855 300 C850 430, 690 445, 530 400 Z"/>
        <path d="M475 415 C320 435, 195 535, 255 645 C310 735, 455 660, 480 515 Z"/>
        <path d="M525 415 C680 435, 805 535, 745 645 C690 735, 545 660, 520 515 Z"/>
        <circle cx="290" cy="275" r="62"/><circle cx="710" cy="275" r="62"/>
        <circle cx="290" cy="275" r="28"/><circle cx="710" cy="275" r="28"/>
        <circle cx="345" cy="560" r="46"/><circle cx="655" cy="560" r="46"/>
        <path d="M210 355 C265 345, 340 355, 420 375"/>
        <path d="M790 355 C735 345, 660 355, 580 375"/>
        <ellipse cx="500" cy="455" rx="34" ry="155" fill="#ffffff"/>
        <circle cx="500" cy="265" r="42" fill="#ffffff"/>
        <line x1="470" y1="395" x2="530" y2="395"/><line x1="467" y1="445" x2="533" y2="445"/>
        <line x1="468" y1="495" x2="532" y2="495"/><line x1="474" y1="545" x2="526" y2="545"/>
        <circle cx="485" cy="258" r="5" fill="#111111"/><circle cx="515" cy="258" r="5" fill="#111111"/>
        <path d="M487 278 Q500 290 513 278"/>
        <path d="M482 227 C460 155, 415 130, 395 145"/><circle cx="390" cy="148" r="12" fill="#ffffff"/>
        <path d="M518 227 C540 155, 585 130, 605 145"/><circle cx="610" cy="148" r="12" fill="#ffffff"/>
      </g>
    </svg>`,

    rocket: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect width="1000" height="800" fill="#ffffff"/>
      <g fill="none" stroke="#111111" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="185" cy="185" r="72" fill="#ffffff"/>
        <path d="M90 212 C135 235, 250 205, 285 155"/>
        <circle cx="820" cy="175" r="65" fill="#ffffff"/>
        <circle cx="798" cy="158" r="14"/><circle cx="842" cy="195" r="18"/>
        <polygon points="150,430 164,462 198,465 172,487 180,520 150,502 120,520 128,487 102,465 136,462"/>
        <polygon points="845,420 859,452 893,455 867,477 875,510 845,492 815,510 823,477 797,455 831,452"/>
        <path d="M398 445 C320 475, 295 555, 315 625 L412 565 Z" fill="#ffffff"/>
        <path d="M602 445 C680 475, 705 555, 685 625 L588 565 Z" fill="#ffffff"/>
        <path d="M435 585 C425 655, 455 715, 500 750 C545 715, 575 655, 565 585 Z" fill="#ffffff"/>
        <path d="M465 585 C460 635, 478 675, 500 698 C522 675, 540 635, 535 585 Z"/>
        <path d="M500 95 C415 185, 388 340, 412 585 L588 585 C612 340, 585 185, 500 95 Z" fill="#ffffff"/>
        <path d="M435 215 Q500 235 565 215"/><path d="M408 530 Q500 545 592 530"/>
        <circle cx="500" cy="350" r="68" fill="#ffffff"/><circle cx="500" cy="350" r="46"/>
        <path d="M500 485 L485 610 L515 610 Z" fill="#ffffff"/>
      </g>
    </svg>`,

    dino: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect width="1000" height="800" fill="#ffffff"/>
      <g fill="none" stroke="#111111" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 680 Q250 630 520 675 Q780 715 980 660"/>
        <circle cx="845" cy="145" r="58" fill="#ffffff"/>
        <path d="M120 190 C90 190, 80 150, 110 140 C115 105, 165 95, 190 120 C225 105, 265 135, 255 168 C275 180, 265 205, 235 205 L130 205 C115 205, 112 195, 120 190 Z"/>
        <polygon points="365,245 335,205 390,210"/>
        <polygon points="410,305 370,275 422,268"/>
        <polygon points="462,360 432,320 488,332"/>
        <polygon points="535,380 518,332 572,355"/>
        <polygon points="612,415 612,365 655,400"/>
        <polygon points="682,470 702,425 724,475"/>
        <path d="M270 185 C235 185, 210 210, 215 245 C220 282, 260 295, 310 295 C330 355, 345 430, 345 500 C345 555, 365 600, 385 660 L452 660 L452 585 C490 595, 535 595, 575 585 L575 660 L642 660 C650 615, 658 580, 670 555 C740 570, 815 550, 865 495 C805 510, 745 505, 700 475 C655 415, 585 375, 485 375 C440 375, 412 315, 395 250 C385 198, 330 185, 270 185 Z" fill="#ffffff"/>
        <path d="M350 475 C395 450, 480 455, 550 510 C562 535, 565 560, 560 582 C510 592, 468 590, 442 580 C412 560, 372 530, 350 475 Z"/>
        <circle cx="485" cy="425" r="24"/><circle cx="575" cy="445" r="30"/><circle cx="645" cy="495" r="20"/>
        <circle cx="272" cy="228" r="8" fill="#111111"/><path d="M224 260 Q255 280 290 264"/>
      </g>
    </svg>`
  };

  // --- DOM Elements ---
  const appShell = document.getElementById('app-shell');
  const stage = document.getElementById('stage');
  const canvasTransform = document.getElementById('canvas-transform');
  const pageFrame = document.getElementById('page-frame');
  const paintCanvas = document.getElementById('paint-canvas');
  const lineArtCanvas = document.getElementById('lineart-canvas');
  const paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
  const lineCtx = lineArtCanvas.getContext('2d', { willReadFrequently: true });
  const stickerLayer = document.getElementById('sticker-layer');

  const uploadSplash = document.getElementById('upload-splash');
  const dropOverlay = document.getElementById('drop-overlay');
  const pageUpload = document.getElementById('page-upload');
  const stickerUpload = document.getElementById('sticker-upload');

  const btnMenu = document.getElementById('btn-menu');
  const btnResetZoom = document.getElementById('btn-reset-zoom');
  const btnUndo = document.getElementById('btn-undo');
  const btnHideUi = document.getElementById('btn-hide-ui');
  const btnRestoreUi = document.getElementById('btn-restore-ui');

  const menuPopover = document.getElementById('menu-popover');
  const protectLinesCheckbox = document.getElementById('protect-lines');
  const btnClear = document.getElementById('btn-clear');
  const btnFit = document.getElementById('btn-fit');

  const colorSlotsEl = document.getElementById('color-slots');
  const btnToolTrigger = document.getElementById('btn-tool-trigger');
  const activeToolIcon = document.getElementById('active-tool-icon');
  const btnStickerTrigger = document.getElementById('btn-sticker-trigger');

  const toolPopover = document.getElementById('tool-popover');
  const toolRow = document.getElementById('tool-row');
  const brushSizeInput = document.getElementById('brush-size');
  const sizeDotPreview = document.getElementById('size-dot-preview');
  const sizeLabel = document.getElementById('size-label');

  const colorPopover = document.getElementById('color-popover');
  const pickerGrid = document.getElementById('picker-grid');
  const customColorInput = document.getElementById('custom-color-input');

  const stickerPopover = document.getElementById('sticker-popover');
  const stickerGrid = document.getElementById('sticker-grid');
  const stickerBar = document.getElementById('sticker-bar');
  const toastEl = document.getElementById('toast');

  // --- State ---
  function loadSavedSlots() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SLOTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 5) return parsed;
      }
    } catch (_) {}
    return [...DEFAULT_SLOTS];
  }

  function saveSlots(slots) {
    try {
      localStorage.setItem(STORAGE_KEY_SLOTS, JSON.stringify(slots));
    } catch (_) {}
  }

  const state = {
    slots: loadSavedSlots(),
    activeSlot: 0,
    editingSlot: 0,
    tool: 'marker',
    lastDrawTool: 'marker',
    brushSize: 18,
    protectLines: true,
    canvasWidth: 1000,
    canvasHeight: 800,
    sourceImage: null,
    stickers: [],
    selectedStickerId: null,
    nextStickerId: 1,
    history: [],
    historyIndex: -1,
    maxHistory: 20,
    isDrawing: false,
    drawingPointerId: null,
    lastPoint: null,
    preStrokeImageData: null,
    strokeStartTime: 0,
    strokeMovedDist: 0,
    chromeFadeTimer: null
  };

  // Viewport transform (canvas-pixel coords -> screen coords)
  const view = {
    scale: 1,
    x: 0,
    y: 0,
    fitScale: 1,
    fitX: 0,
    fitY: 0
  };

  // Multi-touch tracking for pinch-to-zoom & pan
  const activePointers = new Map();
  let pinchState = null;

  let toastTimer = null;
  function showToast(msg, ms = 1800) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), ms);
  }

  function currentColor() {
    return state.slots[state.activeSlot];
  }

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

  // --- Popovers Management ---
  function closeAllPopovers() {
    menuPopover.classList.add('hidden');
    toolPopover.classList.add('hidden');
    colorPopover.classList.add('hidden');
    stickerPopover.classList.add('hidden');
    btnToolTrigger.classList.remove('open');
    btnStickerTrigger.classList.remove('open');
  }

  function anyPopoverOpen() {
    return (
      !menuPopover.classList.contains('hidden') ||
      !toolPopover.classList.contains('hidden') ||
      !colorPopover.classList.contains('hidden') ||
      !stickerPopover.classList.contains('hidden')
    );
  }

  // --- Viewport Fit & Transform ---
  function applyTransform() {
    canvasTransform.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`;
    const relZoom = view.scale / view.fitScale;
    const isZoomed = Math.abs(relZoom - 1) > 0.06;
    btnResetZoom.classList.toggle('hidden', !isZoomed);
    if (isZoomed) {
      btnResetZoom.textContent = `${Math.round(relZoom * 100)}%`;
    }
  }

  function fitToScreen() {
    const rect = stage.getBoundingClientRect();
    const padX = 14;
    const padTop = 62;
    const padBottom = 86;
    const availW = Math.max(200, rect.width - padX * 2);
    const availH = Math.max(200, rect.height - padTop - padBottom);
    const scale = Math.min(availW / state.canvasWidth, availH / state.canvasHeight);

    view.fitScale = scale;
    view.scale = scale;
    view.fitX = (rect.width - state.canvasWidth * scale) / 2;
    view.fitY = padTop + (availH - state.canvasHeight * scale) / 2;
    view.x = view.fitX;
    view.y = view.fitY;
    applyTransform();
  }

  function clientToCanvas(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    return {
      x: (clientX - rect.left - view.x) / view.scale,
      y: (clientY - rect.top - view.y) / view.scale
    };
  }

  // --- History (Undo) ---
  function cloneStickers(list) {
    return list.map((s) => ({ ...s }));
  }

  function pushHistory() {
    const snap = {
      imageData: paintCtx.getImageData(0, 0, state.canvasWidth, state.canvasHeight),
      stickers: cloneStickers(state.stickers)
    };
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    if (state.history.length > state.maxHistory) state.history.shift();
    state.historyIndex = state.history.length - 1;
    btnUndo.disabled = state.historyIndex <= 0;
  }

  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex -= 1;
    const snap = state.history[state.historyIndex];
    paintCtx.putImageData(snap.imageData, 0, 0);
    state.stickers = cloneStickers(snap.stickers);
    if (!state.stickers.some((s) => s.id === state.selectedStickerId)) {
      state.selectedStickerId = null;
      stickerBar.classList.add('hidden');
    }
    renderStickers();
    btnUndo.disabled = state.historyIndex <= 0;
  }

  // --- Color Slots (5 Swatches + Long Press to Change) ---
  function renderColorSlots() {
    colorSlotsEl.innerHTML = '';
    state.slots.forEach((hex, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-slot' + (idx === state.activeSlot && state.tool !== 'eraser' ? ' active' : '');
      btn.style.background = hex;
      btn.setAttribute('aria-label', `Color ${idx + 1} (hold to change)`);

      let pressTimer = null;
      let longPressed = false;
      let startX = 0;
      let startY = 0;

      btn.addEventListener('pointerdown', (evt) => {
        if (evt.button === 2) return;
        longPressed = false;
        startX = evt.clientX;
        startY = evt.clientY;
        btn.classList.add('pressing');

        pressTimer = setTimeout(() => {
          longPressed = true;
          btn.classList.remove('pressing');
          if (navigator.vibrate) navigator.vibrate(16);
          openColorSlotPicker(idx);
        }, 420);
      });

      btn.addEventListener('pointermove', (evt) => {
        if (!pressTimer) return;
        if (Math.hypot(evt.clientX - startX, evt.clientY - startY) > 10) {
          clearTimeout(pressTimer);
          pressTimer = null;
          btn.classList.remove('pressing');
        }
      });

      function endPress(shouldSelect) {
        if (pressTimer) {
          clearTimeout(pressTimer);
          pressTimer = null;
        }
        btn.classList.remove('pressing');
        if (shouldSelect && !longPressed) {
          selectColorSlot(idx);
        }
      }

      btn.addEventListener('pointerup', () => endPress(true));
      btn.addEventListener('pointercancel', () => endPress(false));
      btn.addEventListener('pointerleave', () => endPress(false));

      // Desktop right-click shortcut to change color slot
      btn.addEventListener('contextmenu', (evt) => {
        evt.preventDefault();
        openColorSlotPicker(idx);
      });

      colorSlotsEl.appendChild(btn);
    });
    updateSizePreview();
  }

  function selectColorSlot(idx) {
    state.activeSlot = idx;
    if (state.tool === 'eraser') {
      setTool(state.lastDrawTool || 'marker', false);
    }
    closeAllPopovers();
    renderColorSlots();
  }

  function openColorSlotPicker(idx) {
    state.editingSlot = idx;
    closeAllPopovers();
    customColorInput.value = state.slots[idx];
    colorPopover.classList.remove('hidden');
  }

  function applyColorToEditingSlot(hex) {
    state.slots[state.editingSlot] = hex;
    state.activeSlot = state.editingSlot;
    saveSlots(state.slots);
    if (state.tool === 'eraser') {
      setTool(state.lastDrawTool || 'marker', false);
    }
    renderColorSlots();
  }

  function buildColorPickerGrid() {
    pickerGrid.innerHTML = '';
    PICKER_COLORS.forEach((hex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'picker-swatch';
      btn.style.background = hex;
      btn.setAttribute('aria-label', hex);
      btn.addEventListener('click', () => {
        applyColorToEditingSlot(hex);
        closeAllPopovers();
      });
      pickerGrid.appendChild(btn);
    });
  }

  // --- Tools & Brush Size ---
  function updateSizePreview() {
    const dim = Math.max(8, Math.min(28, state.brushSize * 0.45));
    sizeDotPreview.style.width = `${dim}px`;
    sizeDotPreview.style.height = `${dim}px`;
    sizeDotPreview.style.background = state.tool === 'eraser' ? '#ffffff' : currentColor();
    sizeLabel.textContent = String(state.brushSize);
  }

  function setTool(toolName, closeMenu = true) {
    state.tool = toolName;
    if (toolName !== 'eraser') {
      state.lastDrawTool = toolName;
    }
    activeToolIcon.textContent = TOOL_ICONS[toolName] || '🖍️';
    toolRow.querySelectorAll('.tool-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === toolName);
    });
    paintCanvas.style.cursor = toolName === 'bucket' ? 'cell' : 'crosshair';
    selectSticker(null);
    renderColorSlots();
    if (closeMenu) closeAllPopovers();
  }

  // --- Line-Art Extraction & Page Loading ---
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

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (lum > 235) {
        data[i + 3] = 0;
      } else if (lum < 85) {
        data[i] = Math.min(r, 32);
        data[i + 1] = Math.min(g, 32);
        data[i + 2] = Math.min(b, 32);
        data[i + 3] = 255;
      } else {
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

  function setupPageDimensions(width, height) {
    state.canvasWidth = width;
    state.canvasHeight = height;
    paintCanvas.width = width;
    paintCanvas.height = height;
    lineArtCanvas.width = width;
    lineArtCanvas.height = height;
    pageFrame.style.width = `${width}px`;
    pageFrame.style.height = `${height}px`;
  }

  function loadImageToStage(img) {
    const maxDim = 1300;
    const natW = img.naturalWidth || img.width || 1000;
    const natH = img.naturalHeight || img.height || 800;
    const ratio = Math.min(maxDim / natW, maxDim / natH, 1);
    const width = Math.max(240, Math.round(natW * ratio));
    const height = Math.max(240, Math.round(natH * ratio));

    state.sourceImage = img;
    setupPageDimensions(width, height);

    paintCtx.clearRect(0, 0, width, height);

    extractLineArt(img, width, height);
    updateLineArtLayerOrder();

    state.stickers = [];
    selectSticker(null);
    renderStickers();

    // Auto-hide upload splash and menu immediately, and auto-scale to fit
    uploadSplash.classList.add('hidden');
    closeAllPopovers();
    fitToScreen();

    state.history = [];
    state.historyIndex = -1;
    pushHistory();
  }

  function loadSamplePage(key) {
    if (key === 'blank') {
      state.sourceImage = null;
      setupPageDimensions(1000, 1200);
      paintCtx.clearRect(0, 0, 1000, 1200);
      lineCtx.clearRect(0, 0, 1000, 1200);
      updateLineArtLayerOrder();
      state.stickers = [];
      selectSticker(null);
      renderStickers();
      uploadSplash.classList.add('hidden');
      closeAllPopovers();
      fitToScreen();
      state.history = [];
      state.historyIndex = -1;
      pushHistory();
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
      showToast('Pick a PNG, JPG, WebP, or SVG image');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => loadImageToStage(img);
      img.onerror = () => showToast('Could not open that image');
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // --- Brush Engines (Marker, Brush, Crayon, Eraser) ---
  function drawCrayonDab(cx, cy, radius, color) {
    paintCtx.fillStyle = color;
    const grains = Math.max(12, Math.round(radius * 2.4));
    for (let i = 0; i < grains; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.sqrt(Math.random()) * radius;
      const gx = cx + Math.cos(angle) * dist;
      const gy = cy + Math.sin(angle) * dist;
      const sz = 1.2 + Math.random() * 2.4;
      paintCtx.globalAlpha = 0.28 + Math.random() * 0.45;
      paintCtx.fillRect(gx, gy, sz, sz);
    }
    paintCtx.globalAlpha = 1;
  }

  function drawStrokeSegment(from, to) {
    const tool = state.tool;
    const size = state.brushSize;
    const color = tool === 'eraser' ? '#ffffff' : currentColor();

    if (tool === 'marker' || tool === 'eraser') {
      paintCtx.save();
      paintCtx.lineCap = 'round';
      paintCtx.lineJoin = 'round';
      if (tool === 'eraser') {
        paintCtx.globalCompositeOperation = 'destination-out';
        paintCtx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        paintCtx.strokeStyle = color;
      }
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
      paintCtx.globalAlpha = 0.86;
      paintCtx.beginPath();
      paintCtx.moveTo(from.x, from.y);
      paintCtx.lineTo(to.x, to.y);
      paintCtx.stroke();
      paintCtx.restore();
      return;
    }

    if (tool === 'crayon') {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dist = Math.hypot(dx, dy);
      const step = Math.max(2, size * 0.22);
      const steps = Math.max(1, Math.ceil(dist / step));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        drawCrayonDab(from.x + dx * t, from.y + dy * t, size * 0.55, color);
      }
    }
  }

  // --- Smart Scanline Flood Fill (Bucket) ---
  function floodFill(startX, startY, fillHex) {
    const w = state.canvasWidth;
    const h = state.canvasHeight;
    const sx = Math.floor(startX);
    const sy = Math.floor(startY);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return false;

    const paintImg = paintCtx.getImageData(0, 0, w, h);
    const pData = paintImg.data;
    const lData = lineCtx.getImageData(0, 0, w, h).data;

    const startIdx = (sy * w + sx) * 4;
    if (lData && lData[startIdx + 3] > 110 && (state.protectLines || pData[startIdx + 3] < 20)) return false;

    const targetEmpty = pData[startIdx + 3] < 20;
    const targetR = targetEmpty ? 255 : pData[startIdx];
    const targetG = targetEmpty ? 255 : pData[startIdx + 1];
    const targetB = targetEmpty ? 255 : pData[startIdx + 2];
    const fill = hexToRgba(fillHex);

    if (
      !targetEmpty &&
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
      const isEmpty = pData[idx + 3] < 20;
      if (lData && lData[idx + 3] > 100 && (state.protectLines || isEmpty)) return false;
      if (targetEmpty) return isEmpty;
      if (isEmpty) return false;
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

  // --- Unified Multi-Touch Stage Handling (Draw + Pinch-to-Zoom + Pan) ---
  function beginPinch() {
    // Cancel any accidental single-finger stroke started right before 2nd finger landed
    if (state.isDrawing) {
      clearTimeout(state.chromeFadeTimer);
      appShell.classList.remove('is-drawing');
      if (state.preStrokeImageData && (performance.now() - state.strokeStartTime < 280 || state.strokeMovedDist < 36)) {
        paintCtx.putImageData(state.preStrokeImageData, 0, 0);
      } else {
        pushHistory();
      }
      state.isDrawing = false;
      state.drawingPointerId = null;
      state.lastPoint = null;
      state.preStrokeImageData = null;
    }

    const pts = Array.from(activePointers.values());
    if (pts.length < 2) return;
    const p1 = pts[0];
    const p2 = pts[1];
    pinchState = {
      startDist: Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
      startMidX: (p1.x + p2.x) / 2,
      startMidY: (p1.y + p2.y) / 2,
      startScale: view.scale,
      startViewX: view.x,
      startViewY: view.y
    };
  }

  stage.addEventListener('pointerdown', (evt) => {
    // Ignore clicks on splash overlay or stickers (stickers handle their own drag)
    if (!uploadSplash.classList.contains('hidden')) return;
    if (evt.target.closest('.sticker-item')) return;
    if (evt.button !== 0 && evt.pointerType === 'mouse') return;

    // Close open popovers on first tap without leaving a paint mark
    if (anyPopoverOpen()) {
      closeAllPopovers();
      return;
    }

    // Deselect selected sticker cleanly without painting
    if (state.selectedStickerId != null) {
      selectSticker(null);
      return;
    }

    stage.setPointerCapture(evt.pointerId);
    activePointers.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });

    if (activePointers.size === 2) {
      beginPinch();
      return;
    }

    if (activePointers.size > 2) return;

    const pt = clientToCanvas(evt.clientX, evt.clientY);
    if (pt.x < 0 || pt.y < 0 || pt.x > state.canvasWidth || pt.y > state.canvasHeight) {
      return;
    }

    if (state.tool === 'bucket') {
      const changed = floodFill(pt.x, pt.y, currentColor());
      if (changed) pushHistory();
      return;
    }

    state.isDrawing = true;
    state.drawingPointerId = evt.pointerId;
    state.lastPoint = pt;
    state.strokeStartTime = performance.now();
    state.strokeMovedDist = 0;
    state.preStrokeImageData = paintCtx.getImageData(0, 0, state.canvasWidth, state.canvasHeight);

    drawStrokeSegment(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });

    clearTimeout(state.chromeFadeTimer);
    state.chromeFadeTimer = setTimeout(() => {
      if (state.isDrawing) appShell.classList.add('is-drawing');
    }, 110);
  });

  stage.addEventListener('pointermove', (evt) => {
    if (!activePointers.has(evt.pointerId)) return;
    activePointers.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });

    if (pinchState && activePointers.size >= 2) {
      const pts = Array.from(activePointers.values());
      const p1 = pts[0];
      const p2 = pts[1];
      const curDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const curMidX = (p1.x + p2.x) / 2;
      const curMidY = (p1.y + p2.y) / 2;

      const minScale = view.fitScale * 0.85;
      const maxScale = view.fitScale * 5.5;
      const nextScale = Math.max(minScale, Math.min(maxScale, pinchState.startScale * (curDist / pinchState.startDist)));

      const rect = stage.getBoundingClientRect();
      const worldX = (pinchState.startMidX - rect.left - pinchState.startViewX) / pinchState.startScale;
      const worldY = (pinchState.startMidY - rect.top - pinchState.startViewY) / pinchState.startScale;

      view.scale = nextScale;
      view.x = curMidX - rect.left - worldX * nextScale;
      view.y = curMidY - rect.top - worldY * nextScale;
      applyTransform();
      return;
    }

    if (state.isDrawing && evt.pointerId === state.drawingPointerId) {
      const pt = clientToCanvas(evt.clientX, evt.clientY);
      state.strokeMovedDist += Math.hypot(pt.x - state.lastPoint.x, pt.y - state.lastPoint.y);
      drawStrokeSegment(state.lastPoint, pt);
      state.lastPoint = pt;
      if (state.strokeMovedDist > 12) {
        appShell.classList.add('is-drawing');
      }
    }
  });

  function handlePointerEnd(evt) {
    activePointers.delete(evt.pointerId);

    if (pinchState && activePointers.size < 2) {
      pinchState = null;
      if (view.scale <= view.fitScale * 1.04) {
        fitToScreen();
      }
      return;
    }

    if (state.isDrawing && evt.pointerId === state.drawingPointerId) {
      clearTimeout(state.chromeFadeTimer);
      appShell.classList.remove('is-drawing');
      state.isDrawing = false;
      state.drawingPointerId = null;
      state.lastPoint = null;
      state.preStrokeImageData = null;
      pushHistory();
    }
  }

  stage.addEventListener('pointerup', handlePointerEnd);
  stage.addEventListener('pointercancel', handlePointerEnd);

  // Desktop mouse wheel zoom around cursor
  stage.addEventListener('wheel', (evt) => {
    if (!uploadSplash.classList.contains('hidden')) return;
    evt.preventDefault();
    const factor = evt.deltaY < 0 ? 1.12 : 1 / 1.12;
    const minScale = view.fitScale * 0.9;
    const maxScale = view.fitScale * 5.5;
    const nextScale = Math.max(minScale, Math.min(maxScale, view.scale * factor));
    const rect = stage.getBoundingClientRect();
    const mx = evt.clientX - rect.left;
    const my = evt.clientY - rect.top;
    const worldX = (mx - view.x) / view.scale;
    const worldY = (my - view.y) / view.scale;

    view.scale = nextScale;
    view.x = mx - worldX * nextScale;
    view.y = my - worldY * nextScale;
    if (view.scale <= view.fitScale * 1.03 && evt.deltaY > 0) {
      fitToScreen();
    } else {
      applyTransform();
    }
  }, { passive: false });

  // --- Stickers ---
  function buildStickerGrid() {
    stickerGrid.innerHTML = '';
    DEFAULT_STICKERS.forEach((emoji) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-choice';
      btn.textContent = emoji;
      btn.addEventListener('click', () => addSticker({ kind: 'emoji', content: emoji }));
      stickerGrid.appendChild(btn);
    });
  }

  function addSticker({ kind, content }) {
    const rect = stage.getBoundingClientRect();
    const center = clientToCanvas(rect.left + rect.width / 2, rect.top + rect.height / 2);
    const x = Math.max(40, Math.min(state.canvasWidth - 40, center.x + (Math.random() - 0.5) * 40));
    const y = Math.max(40, Math.min(state.canvasHeight - 40, center.y + (Math.random() - 0.5) * 40));

    const sticker = {
      id: state.nextStickerId++,
      kind,
      content,
      x: Math.round(x),
      y: Math.round(y),
      size: Math.round(Math.min(state.canvasWidth, state.canvasHeight) * 0.16),
      rotation: 0
    };
    state.stickers.push(sticker);
    closeAllPopovers();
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
    state.stickers.forEach((sticker) => {
      const el = document.createElement('div');
      el.className = 'sticker-item' + (sticker.id === state.selectedStickerId ? ' selected' : '');
      el.style.width = `${sticker.size}px`;
      el.style.height = `${sticker.size}px`;
      el.style.left = `${sticker.x - sticker.size / 2}px`;
      el.style.top = `${sticker.y - sticker.size / 2}px`;
      el.style.transform = `rotate(${sticker.rotation}deg)`;

      if (sticker.kind === 'emoji') {
        const span = document.createElement('span');
        span.className = 'sticker-emoji-node';
        span.textContent = sticker.content;
        span.style.fontSize = `${sticker.size * 0.82}px`;
        el.appendChild(span);
      } else {
        const img = document.createElement('img');
        img.src = sticker.content;
        img.alt = 'Sticker';
        el.appendChild(img);
      }

      el.addEventListener('pointerdown', (evt) => {
        evt.stopPropagation();
        closeAllPopovers();
        selectSticker(sticker.id);

        const startX = evt.clientX;
        const startY = evt.clientY;
        const origX = sticker.x;
        const origY = sticker.y;
        let moved = false;

        el.setPointerCapture(evt.pointerId);

        function onMove(moveEvt) {
          const dx = (moveEvt.clientX - startX) / view.scale;
          const dy = (moveEvt.clientY - startY) / view.scale;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) moved = true;
          sticker.x = Math.max(0, Math.min(state.canvasWidth, origX + dx));
          sticker.y = Math.max(0, Math.min(state.canvasHeight, origY + dy));
          el.style.left = `${sticker.x - sticker.size / 2}px`;
          el.style.top = `${sticker.y - sticker.size / 2}px`;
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

  // --- Controls Wiring ---
  btnMenu.addEventListener('click', (evt) => {
    evt.stopPropagation();
    const wasHidden = menuPopover.classList.contains('hidden');
    closeAllPopovers();
    if (wasHidden) menuPopover.classList.remove('hidden');
  });

  btnToolTrigger.addEventListener('click', (evt) => {
    evt.stopPropagation();
    const wasHidden = toolPopover.classList.contains('hidden');
    closeAllPopovers();
    if (wasHidden) {
      toolPopover.classList.remove('hidden');
      btnToolTrigger.classList.add('open');
    }
  });

  btnStickerTrigger.addEventListener('click', (evt) => {
    evt.stopPropagation();
    const wasHidden = stickerPopover.classList.contains('hidden');
    closeAllPopovers();
    if (wasHidden) {
      stickerPopover.classList.remove('hidden');
      btnStickerTrigger.classList.add('open');
    }
  });

  toolRow.addEventListener('click', (evt) => {
    const btn = evt.target.closest('.tool-item');
    if (btn) setTool(btn.dataset.tool, true);
  });

  brushSizeInput.addEventListener('input', (evt) => {
    state.brushSize = Number(evt.target.value);
    updateSizePreview();
  });

  customColorInput.addEventListener('input', (evt) => {
    applyColorToEditingSlot(evt.target.value);
  });

  customColorInput.addEventListener('change', () => {
    closeAllPopovers();
  });

  btnUndo.addEventListener('click', undo);
  btnResetZoom.addEventListener('click', fitToScreen);

  btnFit.addEventListener('click', () => {
    fitToScreen();
    closeAllPopovers();
  });

  btnClear.addEventListener('click', () => {
    paintCtx.clearRect(0, 0, state.canvasWidth, state.canvasHeight);
    state.stickers = [];
    selectSticker(null);
    renderStickers();
    pushHistory();
    closeAllPopovers();
  });

  function updateLineArtLayerOrder() {
    if (state.protectLines) {
      paintCanvas.style.zIndex = '1';
      lineArtCanvas.style.zIndex = '2';
    } else {
      lineArtCanvas.style.zIndex = '1';
      paintCanvas.style.zIndex = '2';
    }
    stickerLayer.style.zIndex = '3';
  }

  protectLinesCheckbox.addEventListener('change', () => {
    state.protectLines = protectLinesCheckbox.checked;
    updateLineArtLayerOrder();
  });

  // Hide UI completely for clean screenshots
  btnHideUi.addEventListener('click', () => {
    closeAllPopovers();
    selectSticker(null);
    appShell.classList.add('ui-hidden');
    btnRestoreUi.classList.remove('hidden');
    showToast('Tap anywhere to bring tools back', 1200);
  });

  btnRestoreUi.addEventListener('click', () => {
    appShell.classList.remove('ui-hidden');
    btnRestoreUi.classList.add('hidden');
  });

  // Sticker Toolbar Actions
  document.getElementById('sticker-smaller').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    s.size = Math.max(40, Math.round(s.size * 0.85));
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-bigger').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    s.size = Math.min(520, Math.round(s.size * 1.18));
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

  document.getElementById('sticker-delete').addEventListener('click', () => {
    if (state.selectedStickerId == null) return;
    state.stickers = state.stickers.filter((s) => s.id !== state.selectedStickerId);
    selectSticker(null);
    pushHistory();
  });

  // File Uploads & Samples
  pageUpload.addEventListener('change', (evt) => {
    const file = evt.target.files?.[0];
    if (file) handlePageFile(file);
    evt.target.value = '';
  });

  stickerUpload.addEventListener('change', (evt) => {
    const file = evt.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-choice';
      const img = document.createElement('img');
      img.src = dataUrl;
      img.style.width = '78%';
      img.style.height = '78%';
      img.style.objectFit = 'contain';
      btn.appendChild(img);
      btn.addEventListener('click', () => addSticker({ kind: 'image', content: dataUrl }));
      stickerGrid.prepend(btn);
      addSticker({ kind: 'image', content: dataUrl });
    };
    reader.readAsDataURL(file);
    evt.target.value = '';
  });

  document.querySelectorAll('[data-sample]').forEach((btn) => {
    btn.addEventListener('click', () => loadSamplePage(btn.dataset.sample));
  });

  // Drag & Drop support
  stage.addEventListener('dragover', (evt) => {
    evt.preventDefault();
    dropOverlay.classList.add('visible');
  });

  stage.addEventListener('dragleave', (evt) => {
    if (evt.target === stage || !stage.contains(evt.relatedTarget)) {
      dropOverlay.classList.remove('visible');
    }
  });

  stage.addEventListener('drop', (evt) => {
    evt.preventDefault();
    dropOverlay.classList.remove('visible');
    const file = evt.dataTransfer?.files?.[0];
    if (file) handlePageFile(file);
  });

  // Keyboard shortcuts (helpful on desktop)
  window.addEventListener('keydown', (evt) => {
    if ((evt.ctrlKey || evt.metaKey) && evt.key.toLowerCase() === 'z') {
      evt.preventDefault();
      undo();
    } else if ((evt.key === 'Delete' || evt.key === 'Backspace') && state.selectedStickerId != null) {
      state.stickers = state.stickers.filter((s) => s.id !== state.selectedStickerId);
      selectSticker(null);
      pushHistory();
    } else if (evt.key === 'Escape') {
      closeAllPopovers();
      selectSticker(null);
    }
  });

  window.addEventListener('resize', () => {
    fitToScreen();
  });

  // --- Boot ---
  buildColorPickerGrid();
  buildStickerGrid();
  renderColorSlots();
  setTool('marker', false);
  setupPageDimensions(1000, 800);
  paintCtx.clearRect(0, 0, 1000, 800);
  updateLineArtLayerOrder();
  fitToScreen();
})();
