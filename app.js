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
    marker: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    brush: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18.4 3.6a2.1 2.1 0 0 1 3 3L11 17l-4-4Z"/><path d="M7 13c-2.2 0-3 1.8-3 3.5C4 18 3 19 2 19c1.5 1.5 4.2 1.8 6 .6 1.2-.8 2-2.1 2-3.6"/></svg>`,
    crayon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l5 5-9.5 9.5L4 20l1.5-6.5Z"/><line x1="12.5" y1="6.5" x2="17.5" y2="11.5"/><line x1="7.5" y1="11.5" x2="12.5" y2="16.5"/></svg>`,
    bucket: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 11l-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2a2 2 0 0 0 2.8 0Z"/><path d="M5 2l5 5"/><path d="M2 13h15"/><path d="M21 16.5c0 1.4-1.1 2.5-2.5 2.5S16 17.9 16 16.5c0-1.6 2.5-4 2.5-4s2.5 2.4 2.5 4Z"/></svg>`,
    eraser: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H7L3 16a2 2 0 0 1 0-2.8L13.2 3a2 2 0 0 1 2.8 0L21 8a2 2 0 0 1 0 2.8L11.8 20"/><line x1="9" y1="7.2" x2="16.8" y2="15"/></svg>`
  };

  const DEFAULT_STICKERS = [
    '⭐', '🌟', '🌈', '☀️', '🌙', '💖',
    '🦋', '🌸', '🌼', '🍀', '👑', '✨',
    '🚀', '🦄', '🦕', '🐱', '🐶', '🐾',
    '🧁', '🍦', '🎈', '🎵', '⚡', '💎'
  ];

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
  const shakeUndoCheckbox = document.getElementById('shake-undo');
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
    shakeEnabled: false,
    canvasWidth: 1000,
    canvasHeight: 800,
    sourceImage: null,
    stickers: [],
    selectedStickerId: null,
    nextStickerId: 1,
    history: [],
    historyIndex: -1,
    maxHistory: 20,
    // Stroke & gesture state
    isDrawing: false,
    drawingPointerId: null,
    lastPoint: null,
    preStrokeImageData: null,
    strokeStartTime: 0,
    strokeMovedDist: 0,
    pendingStroke: null,
    pendingStrokeTimer: null,
    bucketPending: null,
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

  // Multi-touch gesture tracking
  const activePointers = new Map();
  let pinchState = null;
  let gestureHadMultiTouch = false;
  let maxSimultaneousPointers = 0;
  let multiTouchStartTime = 0;
  let multiTouchMaxMove = 0;
  let multiTouchStartOrigins = new Map();

  let toastTimer = null;
  function showToast(msg, ms = 1600) {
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

  // Prevent native iOS Safari pinch-zoom gesture
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((evtName) => {
    document.addEventListener(evtName, (evt) => evt.preventDefault(), { passive: false });
  });

  // --- Popovers ---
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

  // --- Viewport Fit & Transform (Maximized Image Area) ---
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
    const availW = Math.max(200, rect.width);
    const availH = Math.max(200, rect.height);
    const scale = Math.min(availW / state.canvasWidth, availH / state.canvasHeight);

    view.fitScale = scale;
    view.scale = scale;
    view.fitX = (rect.width - state.canvasWidth * scale) / 2;
    view.fitY = (rect.height - state.canvasHeight * scale) / 2;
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

  function undo(feedbackText) {
    if (state.historyIndex <= 0) return false;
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
    if (navigator.vibrate) navigator.vibrate(12);
    if (feedbackText) showToast(feedbackText, 1000);
    return true;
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
    activeToolIcon.innerHTML = TOOL_ICONS[toolName] || TOOL_ICONS.marker;
    toolRow.querySelectorAll('.tool-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === toolName);
    });
    paintCanvas.style.cursor = toolName === 'bucket' ? 'cell' : 'crosshair';
    selectSticker(null);
    renderColorSlots();
    if (closeMenu) closeAllPopovers();
  }

  // --- Line-Art Layer & Image Loading ---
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

    uploadSplash.classList.add('hidden');
    closeAllPopovers();
    fitToScreen();

    state.history = [];
    state.historyIndex = -1;
    pushHistory();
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
    const color = currentColor();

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

  // --- Deferred Stroke Helpers (prevents accidental marks before 2nd finger lands) ---
  function commitPendingStroke() {
    if (!state.pendingStroke) return;
    clearTimeout(state.pendingStrokeTimer);
    state.pendingStrokeTimer = null;

    const ps = state.pendingStroke;
    state.pendingStroke = null;
    state.isDrawing = true;
    state.drawingPointerId = ps.pointerId;
    state.strokeStartTime = ps.startTime;
    state.strokeMovedDist = 0;
    state.preStrokeImageData = paintCtx.getImageData(0, 0, state.canvasWidth, state.canvasHeight);

    const pts = ps.points;
    if (pts.length === 1) {
      drawStrokeSegment(pts[0], { x: pts[0].x + 0.1, y: pts[0].y + 0.1 });
      state.lastPoint = pts[0];
    } else {
      for (let i = 1; i < pts.length; i++) {
        drawStrokeSegment(pts[i - 1], pts[i]);
        state.strokeMovedDist += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      }
      state.lastPoint = pts[pts.length - 1];
    }

    clearTimeout(state.chromeFadeTimer);
    state.chromeFadeTimer = setTimeout(() => {
      if (state.isDrawing) appShell.classList.add('is-drawing');
    }, 90);
  }

  function cancelActiveToolForGesture() {
    state.bucketPending = null;
    if (state.pendingStrokeTimer) {
      clearTimeout(state.pendingStrokeTimer);
      state.pendingStrokeTimer = null;
    }
    state.pendingStroke = null;

    if (state.isDrawing) {
      clearTimeout(state.chromeFadeTimer);
      appShell.classList.remove('is-drawing');
      if (state.preStrokeImageData && (performance.now() - state.strokeStartTime < 340 || state.strokeMovedDist < 42)) {
        paintCtx.putImageData(state.preStrokeImageData, 0, 0);
      } else {
        pushHistory();
      }
      state.isDrawing = false;
      state.drawingPointerId = null;
      state.lastPoint = null;
      state.preStrokeImageData = null;
    }
  }

  function beginPinch() {
    cancelActiveToolForGesture();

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
      startViewY: view.y,
      maxScaleRatioDelta: 0
    };
  }

  // --- Unified Multi-Touch Stage Handling (Draw + Pinch-Zoom + 2-Finger Undo + 3-Finger Clean View) ---
  stage.addEventListener('pointerdown', (evt) => {
    if (!uploadSplash.classList.contains('hidden')) return;
    if (evt.target.closest('.sticker-item')) return;
    if (evt.button !== 0 && evt.pointerType === 'mouse') return;

    if (anyPopoverOpen()) {
      closeAllPopovers();
      return;
    }

    if (state.selectedStickerId != null) {
      selectSticker(null);
      return;
    }

    try {
      stage.setPointerCapture(evt.pointerId);
    } catch (_) {}

    activePointers.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });
    multiTouchStartOrigins.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });

    if (activePointers.size === 1) {
      gestureHadMultiTouch = false;
      maxSimultaneousPointers = 1;
      multiTouchMaxMove = 0;
    } else {
      if (!gestureHadMultiTouch) {
        multiTouchStartTime = performance.now();
        multiTouchMaxMove = 0;
      }
      gestureHadMultiTouch = true;
      maxSimultaneousPointers = Math.max(maxSimultaneousPointers, activePointers.size);
      beginPinch();
      return;
    }

    const pt = clientToCanvas(evt.clientX, evt.clientY);
    if (pt.x < 0 || pt.y < 0 || pt.x > state.canvasWidth || pt.y > state.canvasHeight) {
      return;
    }

    // Paint Bucket waits for clean single-finger tap on pointerup (never triggers on pinch!)
    if (state.tool === 'bucket') {
      state.bucketPending = {
        pointerId: evt.pointerId,
        clientX: evt.clientX,
        clientY: evt.clientY,
        canvasPt: pt
      };
      return;
    }

    // Defer brush/marker/crayon/eraser by ~55ms on touch so 2nd finger can land cleanly for pinch
    const deferMs = evt.pointerType === 'mouse' ? 0 : 55;
    state.pendingStroke = {
      pointerId: evt.pointerId,
      startTime: performance.now(),
      points: [pt]
    };
    if (deferMs === 0) {
      commitPendingStroke();
    } else {
      clearTimeout(state.pendingStrokeTimer);
      state.pendingStrokeTimer = setTimeout(() => {
        if (!gestureHadMultiTouch && activePointers.size === 1) {
          commitPendingStroke();
        }
      }, deferMs);
    }
  });

  stage.addEventListener('pointermove', (evt) => {
    if (!activePointers.has(evt.pointerId)) return;
    activePointers.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });

    const origin = multiTouchStartOrigins.get(evt.pointerId);
    if (origin) {
      const moved = Math.hypot(evt.clientX - origin.x, evt.clientY - origin.y);
      if (moved > multiTouchMaxMove) multiTouchMaxMove = moved;
    }

    // Cancel pending bucket tap if finger drags
    if (state.bucketPending && evt.pointerId === state.bucketPending.pointerId) {
      const d = Math.hypot(evt.clientX - state.bucketPending.clientX, evt.clientY - state.bucketPending.clientY);
      if (d > 14) state.bucketPending = null;
    }

    if (pinchState && activePointers.size >= 2) {
      const pts = Array.from(activePointers.values());
      const p1 = pts[0];
      const p2 = pts[1];
      const curDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const curMidX = (p1.x + p2.x) / 2;
      const curMidY = (p1.y + p2.y) / 2;

      const ratio = curDist / pinchState.startDist;
      pinchState.maxScaleRatioDelta = Math.max(pinchState.maxScaleRatioDelta, Math.abs(ratio - 1));

      const minScale = view.fitScale * 0.85;
      const maxScale = view.fitScale * 6;
      const nextScale = Math.max(minScale, Math.min(maxScale, pinchState.startScale * ratio));

      const rect = stage.getBoundingClientRect();
      const worldX = (pinchState.startMidX - rect.left - pinchState.startViewX) / pinchState.startScale;
      const worldY = (pinchState.startMidY - rect.top - pinchState.startViewY) / pinchState.startScale;

      view.scale = nextScale;
      view.x = curMidX - rect.left - worldX * nextScale;
      view.y = curMidY - rect.top - worldY * nextScale;
      applyTransform();
      return;
    }

    if (gestureHadMultiTouch) return;

    if (state.pendingStroke && evt.pointerId === state.pendingStroke.pointerId) {
      const pt = clientToCanvas(evt.clientX, evt.clientY);
      state.pendingStroke.points.push(pt);
      const first = state.pendingStroke.points[0];
      const screenMove = Math.hypot(pt.x - first.x, pt.y - first.y) * view.scale;
      if (screenMove > 10) {
        commitPendingStroke();
      }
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

  function toggleHideUi() {
    const isHidden = appShell.classList.contains('ui-hidden');
    if (isHidden) {
      appShell.classList.remove('ui-hidden');
      btnRestoreUi.classList.add('hidden');
    } else {
      closeAllPopovers();
      selectSticker(null);
      appShell.classList.add('ui-hidden');
      btnRestoreUi.classList.remove('hidden');
      showToast('Tap anywhere to show tools', 1200);
    }
  }

  function handlePointerEnd(evt) {
    const wasMultiTouch = gestureHadMultiTouch;
    const scaleDelta = pinchState ? pinchState.maxScaleRatioDelta : 0;

    activePointers.delete(evt.pointerId);
    multiTouchStartOrigins.delete(evt.pointerId);

    if (wasMultiTouch) {
      if (activePointers.size < 2) {
        pinchState = null;
      }
      // All fingers lifted: evaluate tap gestures or snap zoom back to fit
      if (activePointers.size === 0) {
        const elapsed = performance.now() - multiTouchStartTime;
        const wasQuickTap = elapsed < 300 && multiTouchMaxMove < 18 && scaleDelta < 0.08;

        if (wasQuickTap && maxSimultaneousPointers === 2) {
          undo('Undo');
        } else if (wasQuickTap && maxSimultaneousPointers >= 3) {
          toggleHideUi();
        } else if (view.scale <= view.fitScale * 1.04) {
          fitToScreen();
        }
        gestureHadMultiTouch = false;
        maxSimultaneousPointers = 0;
      }
      return;
    }

    // Single-finger Paint Bucket tap completion
    if (state.bucketPending && evt.pointerId === state.bucketPending.pointerId) {
      const targetPt = state.bucketPending.canvasPt;
      state.bucketPending = null;
      if (evt.type === 'pointerup') {
        const changed = floodFill(targetPt.x, targetPt.y, currentColor());
        if (changed) pushHistory();
      }
      return;
    }

    // Single-finger quick tap with brush/marker/crayon/eraser
    if (state.pendingStroke && evt.pointerId === state.pendingStroke.pointerId) {
      if (evt.type === 'pointerup') {
        commitPendingStroke();
      } else {
        clearTimeout(state.pendingStrokeTimer);
        state.pendingStrokeTimer = null;
        state.pendingStroke = null;
      }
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
    const maxScale = view.fitScale * 6;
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

  // --- Shake to Undo (iOS Safari + Android) ---
  let lastShakeTime = 0;
  let lastAccel = null;
  let shakeSpikeCount = 0;
  let firstSpikeTime = 0;

  function onDeviceMotion(evt) {
    if (!state.shakeEnabled) return;
    const acc = evt.accelerationIncludingGravity || evt.acceleration;
    if (!acc || acc.x == null) return;

    const now = performance.now();
    if (now - lastShakeTime < 1000) {
      lastAccel = { x: acc.x, y: acc.y, z: acc.z };
      return;
    }

    if (lastAccel) {
      const delta =
        Math.abs(acc.x - lastAccel.x) +
        Math.abs(acc.y - lastAccel.y) +
        Math.abs(acc.z - lastAccel.z);

      if (delta > 26) {
        if (now - firstSpikeTime > 500) {
          shakeSpikeCount = 1;
          firstSpikeTime = now;
        } else {
          shakeSpikeCount += 1;
        }
        if (shakeSpikeCount >= 2) {
          shakeSpikeCount = 0;
          lastShakeTime = now;
          undo('Undo');
        }
      }
    }
    lastAccel = { x: acc.x, y: acc.y, z: acc.z };
  }

  async function setShakeUndoEnabled(enable) {
    if (!enable) {
      state.shakeEnabled = false;
      shakeUndoCheckbox.checked = false;
      window.removeEventListener('devicemotion', onDeviceMotion);
      return;
    }

    if (typeof DeviceMotionEvent === 'undefined') {
      shakeUndoCheckbox.checked = false;
      showToast('Motion sensor not available here');
      return;
    }

    if (typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const res = await DeviceMotionEvent.requestPermission();
        if (res !== 'granted') {
          shakeUndoCheckbox.checked = false;
          showToast('Motion permission was declined');
          return;
        }
      } catch (_) {
        shakeUndoCheckbox.checked = false;
        showToast('Could not enable motion sensor');
        return;
      }
    }

    state.shakeEnabled = true;
    shakeUndoCheckbox.checked = true;
    window.addEventListener('devicemotion', onDeviceMotion);
    showToast('Shake to undo enabled');
  }

  shakeUndoCheckbox.addEventListener('change', () => {
    setShakeUndoEnabled(shakeUndoCheckbox.checked);
  });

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

  btnUndo.addEventListener('click', () => undo());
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

  protectLinesCheckbox.addEventListener('change', () => {
    state.protectLines = protectLinesCheckbox.checked;
    updateLineArtLayerOrder();
  });

  btnHideUi.addEventListener('click', toggleHideUi);
  btnRestoreUi.addEventListener('click', toggleHideUi);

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

  // File Uploads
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

  // Keyboard shortcuts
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
