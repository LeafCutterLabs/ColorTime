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

  // Simple, flat, gradient-free vector stickers (1–5 flat colors max each, tightly cropped viewBoxes)
  const DEFAULT_STICKERS = [
    {
      name: 'Star',
      svg: `<svg viewBox="6 5 52 50" xmlns="http://www.w3.org/2000/svg"><polygon points="32,6 39.6,21.8 57,24.2 44.3,36.4 47.4,53.8 32,45.4 16.6,53.8 19.7,36.4 7,24.2 24.4,21.8" fill="#FFCA3A"/></svg>`
    },
    {
      name: 'Heart',
      svg: `<svg viewBox="9 9 46 46" xmlns="http://www.w3.org/2000/svg"><path d="M32 54 C28 50.5 10 38.5 10 24 C10 15.5 16.5 10 23.5 10 C27.8 10 30.8 12.2 32 15 C33.2 12.2 36.2 10 40.5 10 C47.5 10 54 15.5 54 24 C54 38.5 36 50.5 32 54 Z" fill="#FF595E"/></svg>`
    },
    {
      name: 'Sun',
      svg: `<svg viewBox="3 3 58 58" xmlns="http://www.w3.org/2000/svg"><g stroke="#FF9F1C" stroke-width="5" stroke-linecap="round"><line x1="32" y1="6" x2="32" y2="13"/><line x1="32" y1="51" x2="32" y2="58"/><line x1="6" y1="32" x2="13" y2="32"/><line x1="51" y1="32" x2="58" y2="32"/><line x1="13.6" y1="13.6" x2="18.6" y2="18.6"/><line x1="45.4" y1="45.4" x2="50.4" y2="50.4"/><line x1="50.4" y1="13.6" x2="45.4" y2="18.6"/><line x1="18.6" y1="45.4" x2="13.6" y2="50.4"/></g><circle cx="32" cy="32" r="14" fill="#FFCA3A"/></svg>`
    },
    {
      name: 'Moon',
      svg: `<svg viewBox="11 10 47 43" xmlns="http://www.w3.org/2000/svg"><path d="M40 12 A20 20 0 1 0 52 46 A16 16 0 1 1 40 12 Z" fill="#FFCA3A"/><circle cx="47" cy="18" r="3.5" fill="#4CC9F0"/><circle cx="54" cy="27" r="2.2" fill="#4CC9F0"/></svg>`
    },
    {
      name: 'Cloud',
      svg: `<svg viewBox="6 13 54 34" xmlns="http://www.w3.org/2000/svg"><path d="M18 46 H48 A10 10 0 0 0 49 26.2 A14 14 0 0 0 22.5 22.5 A11 11 0 0 0 18 46 Z" fill="#8ECAE6"/></svg>`
    },
    {
      name: 'Rainbow',
      svg: `<svg viewBox="5 19 54 30" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke-linecap="round"><path d="M8 46 A24 24 0 0 1 56 46" stroke="#FF595E" stroke-width="4.5"/><path d="M13 46 A19 19 0 0 1 51 46" stroke="#FFCA3A" stroke-width="4.5"/><path d="M18 46 A14 14 0 0 1 46 46" stroke="#8AC926" stroke-width="4.5"/><path d="M23 46 A9 9 0 0 1 41 46" stroke="#1982C4" stroke-width="4.5"/><path d="M27.5 46 A4.5 4.5 0 0 1 36.5 46" stroke="#6A4C93" stroke-width="4"/></g></svg>`
    },
    {
      name: 'Flower',
      svg: `<svg viewBox="7 6 50 49" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="17" r="10" fill="#FF99C8"/><circle cx="46" cy="27" r="10" fill="#FF99C8"/><circle cx="41" cy="44" r="10" fill="#FF99C8"/><circle cx="23" cy="44" r="10" fill="#FF99C8"/><circle cx="18" cy="27" r="10" fill="#FF99C8"/><circle cx="32" cy="32" r="9.5" fill="#FFCA3A"/></svg>`
    },
    {
      name: 'Butterfly',
      svg: `<svg viewBox="6 13 52 39" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="25" rx="13" ry="11" fill="#6A4C93"/><ellipse cx="44" cy="25" rx="13" ry="11" fill="#6A4C93"/><ellipse cx="22" cy="42" rx="10" ry="9" fill="#FF99C8"/><ellipse cx="42" cy="42" rx="10" ry="9" fill="#FF99C8"/><rect x="29" y="18" width="6" height="30" rx="3" fill="#252322"/></svg>`
    },
    {
      name: 'Crown',
      svg: `<svg viewBox="9 15 46 37" xmlns="http://www.w3.org/2000/svg"><path d="M10 46 L14 20 L25 32 L32 16 L39 32 L50 20 L54 46 Z" fill="#FFCA3A"/><rect x="10" y="45" width="44" height="6" rx="3" fill="#FF9F1C"/><circle cx="21" cy="40" r="3" fill="#1982C4"/><circle cx="32" cy="39" r="3.5" fill="#FF595E"/><circle cx="43" cy="40" r="3" fill="#8AC926"/></svg>`
    },
    {
      name: 'Lightning',
      svg: `<svg viewBox="14 5 36 54" xmlns="http://www.w3.org/2000/svg"><polygon points="36,6 15,35 30,35 26,58 49,28 34,28" fill="#FFCA3A"/></svg>`
    },
    {
      name: 'Rocket',
      svg: `<svg viewBox="11 7 42 52" xmlns="http://www.w3.org/2000/svg"><polygon points="22,38 12,48 22,46" fill="#FF595E"/><polygon points="42,38 52,48 42,46" fill="#FF595E"/><polygon points="27,46 32,58 37,46" fill="#FFCA3A"/><path d="M32 8 C23 17 21 30 23 46 H41 C43 30 41 17 32 8 Z" fill="#D9E2EC"/><path d="M32 8 C27.5 12.5 25.5 16.5 24.5 20 H39.5 C38.5 16.5 36.5 12.5 32 8 Z" fill="#FF595E"/><circle cx="32" cy="30" r="5.5" fill="#1982C4"/></svg>`
    },
    {
      name: 'Gem',
      svg: `<svg viewBox="7 13 50 42" xmlns="http://www.w3.org/2000/svg"><polygon points="18,14 46,14 56,28 32,54 8,28" fill="#4CC9F0"/><polygon points="18,14 32,28 8,28" fill="#90E0EF"/><polygon points="46,14 56,28 32,28" fill="#1982C4"/><polygon points="32,28 56,28 32,54" fill="#1982C4"/></svg>`
    },
    {
      name: 'Smiley',
      svg: `<svg viewBox="7 7 50 50" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="24" fill="#FFCA3A"/><circle cx="23.5" cy="27" r="3" fill="#252322"/><circle cx="40.5" cy="27" r="3" fill="#252322"/><circle cx="17" cy="34" r="3.5" fill="#FF99C8"/><circle cx="47" cy="34" r="3.5" fill="#FF99C8"/><path d="M22 37 Q32 46 42 37" fill="none" stroke="#252322" stroke-width="3.5" stroke-linecap="round"/></svg>`
    },
    {
      name: 'Paw',
      svg: `<svg viewBox="9 10 46 42" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="26" r="6" fill="#8D5524"/><circle cx="26" cy="17" r="6" fill="#8D5524"/><circle cx="38" cy="17" r="6" fill="#8D5524"/><circle cx="48" cy="26" r="6" fill="#8D5524"/><path d="M18 42 C18 33 24 29 32 29 C40 29 46 33 46 42 C46 48 41 51 36 49.5 C33.5 48.8 30.5 48.8 28 49.5 C23 51 18 48 18 42 Z" fill="#8D5524"/></svg>`
    },
    {
      name: 'Clover',
      svg: `<svg viewBox="9 9 46 49" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="20" r="10.5" fill="#8AC926"/><circle cx="20" cy="32" r="10.5" fill="#18A974"/><circle cx="44" cy="32" r="10.5" fill="#18A974"/><path d="M32 34 L32 54" stroke="#18A974" stroke-width="5" stroke-linecap="round"/></svg>`
    },
    {
      name: 'Balloon',
      svg: `<svg viewBox="15 6 34 55" xmlns="http://www.w3.org/2000/svg"><path d="M32 45 Q28 52 34 58" fill="none" stroke="#252322" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="32" cy="26" rx="16" ry="19" fill="#FF595E"/><polygon points="28,44 36,44 32,48" fill="#FF595E"/><ellipse cx="25" cy="19" rx="3.5" ry="6" fill="#FF99C8"/></svg>`
    },
    {
      name: 'Cupcake',
      svg: `<svg viewBox="12 8 40 47" xmlns="http://www.w3.org/2000/svg"><polygon points="16,35 48,35 43,54 21,54" fill="#2EC4B6"/><path d="M13 35 A9 9 0 0 1 22 25 A11 11 0 0 1 42 25 A9 9 0 0 1 51 35 Z" fill="#FF99C8"/><circle cx="32" cy="14" r="5" fill="#FF595E"/><circle cx="24" cy="29" r="2" fill="#FFCA3A"/><circle cx="35" cy="28" r="2" fill="#FFCA3A"/><circle cx="42" cy="31" r="2" fill="#FFCA3A"/></svg>`
    },
    {
      name: 'Music',
      svg: `<svg viewBox="10 8 44 45" xmlns="http://www.w3.org/2000/svg"><path d="M24 44 V16 L50 11 V39" fill="none" stroke="#4361EE" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="19" cy="45" rx="8" ry="6.5" fill="#4361EE"/><ellipse cx="45" cy="40" rx="8" ry="6.5" fill="#4361EE"/></svg>`
    },
    {
      name: 'Bow',
      svg: `<svg viewBox="6 17 52 30" xmlns="http://www.w3.org/2000/svg"><path d="M32 32 L10 18 C7 24 7 40 10 46 Z" fill="#F72585"/><path d="M32 32 L54 18 C57 24 57 40 54 46 Z" fill="#F72585"/><circle cx="32" cy="32" r="7.5" fill="#FF99C8"/></svg>`
    },
    {
      name: 'Sparkle',
      svg: `<svg viewBox="5 5 54 54" xmlns="http://www.w3.org/2000/svg"><path d="M32 6 Q34 28 58 32 Q34 36 32 58 Q30 36 6 32 Q30 28 32 6 Z" fill="#4CC9F0"/><circle cx="50" cy="14" r="4" fill="#FFCA3A"/></svg>`
    }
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
  const floatingTop = document.getElementById('floating-top');
  const bottomDock = document.getElementById('bottom-dock');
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

  // --- Viewport Fit & Transform (Full Middle Area as Drawable Canvas) ---
  function getMiddleSafeBounds() {
    const rect = stage.getBoundingClientRect();
    let topClear = 62;
    let bottomClear = 84;

    if (floatingTop) {
      const topRect = floatingTop.getBoundingClientRect();
      if (topRect.height > 0) {
        topClear = Math.max(topClear, Math.ceil(topRect.bottom - rect.top + 8));
      }
    }
    if (bottomDock) {
      const dockRect = bottomDock.getBoundingClientRect();
      if (dockRect.height > 0) {
        bottomClear = Math.max(bottomClear, Math.ceil(rect.bottom - dockRect.top + 10));
      }
    }

    const availW = Math.max(200, rect.width);
    const availH = Math.max(200, rect.height - topClear - bottomClear);
    return { rect, topClear, bottomClear, availW, availH };
  }

  function applyTransform() {
    canvasTransform.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`;
    pageFrame.style.setProperty('--view-scale', String(view.scale));
    const relZoom = view.scale / view.fitScale;
    const isZoomed = Math.abs(relZoom - 1) > 0.06;
    btnResetZoom.classList.toggle('hidden', !isZoomed);
    if (isZoomed) {
      btnResetZoom.textContent = `${Math.round(relZoom * 100)}%`;
    }
  }

  function fitToScreen() {
    const { rect, topClear, availW, availH } = getMiddleSafeBounds();
    const scale = Math.min(availW / state.canvasWidth, availH / state.canvasHeight);

    view.fitScale = scale;
    view.scale = scale;
    view.fitX = (rect.width - state.canvasWidth * scale) / 2;
    view.fitY = topClear + (availH - state.canvasHeight * scale) / 2;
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

  function extractLineArt(img, canvasW, canvasH, drawX, drawY, drawW, drawH) {
    const temp = document.createElement('canvas');
    temp.width = canvasW;
    temp.height = canvasH;
    const tCtx = temp.getContext('2d');
    tCtx.fillStyle = '#ffffff';
    tCtx.fillRect(0, 0, canvasW, canvasH);
    tCtx.drawImage(img, drawX, drawY, drawW, drawH);

    const src = tCtx.getImageData(0, 0, canvasW, canvasH);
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

    lineCtx.clearRect(0, 0, canvasW, canvasH);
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
    const maxDim = 1400;
    const { availW, availH } = getMiddleSafeBounds();
    const viewScale = maxDim / Math.max(availW, availH);
    const canvasW = Math.max(360, Math.round(availW * viewScale));
    const canvasH = Math.max(360, Math.round(availH * viewScale));

    // Fit the imported photo completely inside the full middle canvas so nothing is cut off
    // while leaving the entire middle viewport drawable (even outside the image bounds).
    const natW = img.naturalWidth || img.width || canvasW;
    const natH = img.naturalHeight || img.height || canvasH;
    const imgRatio = Math.min(canvasW / natW, canvasH / natH);
    const drawW = Math.round(natW * imgRatio);
    const drawH = Math.round(natH * imgRatio);
    const drawX = Math.round((canvasW - drawW) / 2);
    const drawY = Math.round((canvasH - drawH) / 2);

    state.sourceImage = img;
    setupPageDimensions(canvasW, canvasH);
    paintCtx.clearRect(0, 0, canvasW, canvasH);

    extractLineArt(img, canvasW, canvasH, drawX, drawY, drawW, drawH);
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

  // --- Stickers (Independent Editable Layer) ---
  function buildStickerGrid() {
    stickerGrid.innerHTML = '';
    DEFAULT_STICKERS.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-choice';
      btn.title = item.name;
      btn.setAttribute('aria-label', item.name);
      btn.innerHTML = item.svg;
      btn.addEventListener('click', () => addSticker({ kind: 'svg', content: item.svg }));
      stickerGrid.appendChild(btn);
    });
  }

  function getSvgAspect(svgText) {
    const m = /viewBox="[^"]*?\s+([\d.]+)\s+([\d.]+)"/.exec(svgText);
    if (m) {
      const w = parseFloat(m[1]);
      const h = parseFloat(m[2]);
      if (w > 0 && h > 0) return w / h;
    }
    return 1;
  }

  function getStickerBox(sticker) {
    const aspect = sticker.aspect || 1;
    if (aspect >= 1) {
      return { w: sticker.size, h: Math.max(24, Math.round(sticker.size / aspect)) };
    }
    return { w: Math.max(24, Math.round(sticker.size * aspect)), h: sticker.size };
  }

  function addSticker({ kind, content, aspect }) {
    const rect = stage.getBoundingClientRect();
    const center = clientToCanvas(rect.left + rect.width / 2, rect.top + rect.height / 2);
    const x = Math.max(40, Math.min(state.canvasWidth - 40, center.x + (Math.random() - 0.5) * 40));
    const y = Math.max(40, Math.min(state.canvasHeight - 40, center.y + (Math.random() - 0.5) * 40));
    const resolvedAspect = aspect || (kind === 'svg' ? getSvgAspect(content) : 1);

    const sticker = {
      id: state.nextStickerId++,
      kind,
      content,
      aspect: resolvedAspect,
      x: Math.round(x),
      y: Math.round(y),
      size: Math.round(Math.min(state.canvasWidth, state.canvasHeight) * 0.17),
      rotation: 0,
      flipX: false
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

  function bringStickerToFront(id) {
    const idx = state.stickers.findIndex((s) => s.id === id);
    if (idx >= 0 && idx < state.stickers.length - 1) {
      const [item] = state.stickers.splice(idx, 1);
      state.stickers.push(item);
    }
  }

  function selectSticker(id) {
    state.selectedStickerId = id;
    if (id != null) bringStickerToFront(id);
    stickerBar.classList.toggle('hidden', id == null);
    renderStickers();
  }

  function duplicateSticker(source) {
    if (!source) return;
    const offset = Math.max(28, Math.round(source.size * 0.45));
    let nextX = source.x + offset;
    if (nextX > state.canvasWidth - source.size * 0.25) {
      nextX = Math.max(source.size * 0.25, source.x - offset);
    }
    const copy = {
      ...source,
      id: state.nextStickerId++,
      x: Math.round(nextX),
      y: Math.round(source.y)
    };
    state.stickers.push(copy);
    selectSticker(copy.id);
    pushHistory();
  }

  function renderStickers() {
    stickerLayer.innerHTML = '';
    state.stickers.forEach((sticker) => {
      const isSelected = sticker.id === state.selectedStickerId;
      const box = getStickerBox(sticker);
      const el = document.createElement('div');
      el.className = 'sticker-item' + (isSelected ? ' selected' : '') + (sticker.flipX ? ' flipped' : '');
      el.style.width = `${box.w}px`;
      el.style.height = `${box.h}px`;
      el.style.left = `${sticker.x - box.w / 2}px`;
      el.style.top = `${sticker.y - box.h / 2}px`;
      el.style.transform = `rotate(${sticker.rotation}deg)`;

      if (sticker.kind === 'svg') {
        el.innerHTML = sticker.content;
        const svgEl = el.querySelector('svg');
        if (svgEl) svgEl.classList.add('sticker-svg');
      } else {
        const img = document.createElement('img');
        img.src = sticker.content;
        img.alt = 'Sticker';
        el.appendChild(img);
      }

      if (isSelected) {
        // Top-left handle: Delete sticker
        const deleteHandle = document.createElement('button');
        deleteHandle.type = 'button';
        deleteHandle.className = 'sticker-handle sticker-delete-handle';
        deleteHandle.setAttribute('aria-label', 'Delete sticker');
        deleteHandle.title = 'Delete';
        deleteHandle.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`;
        deleteHandle.addEventListener('pointerdown', (evt) => {
          evt.stopPropagation();
          evt.preventDefault();
          state.stickers = state.stickers.filter((s) => s.id !== sticker.id);
          selectSticker(null);
          pushHistory();
        });
        el.appendChild(deleteHandle);

        // Top-right handle: Duplicate sticker with exact same size, rotation, and flip
        const copyHandle = document.createElement('button');
        copyHandle.type = 'button';
        copyHandle.className = 'sticker-handle sticker-copy-handle';
        copyHandle.setAttribute('aria-label', 'Duplicate sticker');
        copyHandle.title = 'Duplicate';
        copyHandle.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
        copyHandle.addEventListener('pointerdown', (evt) => {
          evt.stopPropagation();
          evt.preventDefault();
          duplicateSticker(sticker);
        });
        el.appendChild(copyHandle);

        // Bottom-left handle: Mirror (Flip Horizontal)
        const mirrorHandle = document.createElement('button');
        mirrorHandle.type = 'button';
        mirrorHandle.className = 'sticker-handle sticker-mirror-handle';
        mirrorHandle.setAttribute('aria-label', 'Mirror sticker');
        mirrorHandle.title = 'Mirror';
        mirrorHandle.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="4" x2="12" y2="20" stroke-dasharray="2.5 2.5"/><polygon points="9,7 3,12 9,17" fill="currentColor" stroke="none"/><polygon points="15,7 21,12 15,17"/></svg>`;
        mirrorHandle.addEventListener('pointerdown', (evt) => {
          evt.stopPropagation();
          evt.preventDefault();
          sticker.flipX = !sticker.flipX;
          el.classList.toggle('flipped', sticker.flipX);
          pushHistory();
        });
        el.appendChild(mirrorHandle);

        // Bottom-right handle: Freeform resize + rotate (with gentle ±4° snap to flat 0°/90°/180°/270°)
        const handle = document.createElement('div');
        handle.className = 'sticker-handle sticker-resize-handle';
        handle.setAttribute('aria-label', 'Drag to resize and rotate sticker');
        handle.title = 'Drag to resize & rotate';
        handle.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`;

        handle.addEventListener('pointerdown', (evt) => {
          evt.stopPropagation();
          evt.preventDefault();
          const stageRect = stage.getBoundingClientRect();
          const centerScreen = {
            x: stageRect.left + view.x + sticker.x * view.scale,
            y: stageRect.top + view.y + sticker.y * view.scale
          };
          const startDist = Math.max(12, Math.hypot(evt.clientX - centerScreen.x, evt.clientY - centerScreen.y));
          const startAngle = Math.atan2(evt.clientY - centerScreen.y, evt.clientX - centerScreen.x);
          const origSize = sticker.size;
          const origRotation = sticker.rotation;
          let changed = false;
          let wasSnappedFlat = false;

          function onTransformMove(moveEvt) {
            const dx = moveEvt.clientX - centerScreen.x;
            const dy = moveEvt.clientY - centerScreen.y;
            const curDist = Math.max(12, Math.hypot(dx, dy));
            const curAngle = Math.atan2(dy, dx);

            const nextSize = Math.max(40, Math.min(600, Math.round(origSize * (curDist / startDist))));
            const deltaDeg = ((curAngle - startAngle) * 180) / Math.PI;
            let nextRotation = Math.round(origRotation + deltaDeg);

            // Soft snap to flat / 90° cardinal angles when within ±4°
            const nearestCardinal = Math.round(nextRotation / 90) * 90;
            const isNearCardinal = Math.abs(nextRotation - nearestCardinal) <= 4;
            if (isNearCardinal) {
              nextRotation = nearestCardinal;
              if (!wasSnappedFlat && navigator.vibrate) navigator.vibrate(8);
            }
            wasSnappedFlat = isNearCardinal;

            if (nextSize !== sticker.size || nextRotation !== sticker.rotation) {
              changed = true;
              sticker.size = nextSize;
              sticker.rotation = nextRotation;
              const nextBox = getStickerBox(sticker);
              el.style.width = `${nextBox.w}px`;
              el.style.height = `${nextBox.h}px`;
              el.style.left = `${sticker.x - nextBox.w / 2}px`;
              el.style.top = `${sticker.y - nextBox.h / 2}px`;
              el.style.transform = `rotate(${sticker.rotation}deg)`;
            }
          }

          function onTransformUp() {
            window.removeEventListener('pointermove', onTransformMove);
            window.removeEventListener('pointerup', onTransformUp);
            window.removeEventListener('pointercancel', onTransformUp);
            if (changed) pushHistory();
          }

          window.addEventListener('pointermove', onTransformMove);
          window.addEventListener('pointerup', onTransformUp);
          window.addEventListener('pointercancel', onTransformUp);
        });

        el.appendChild(handle);
      }

      el.addEventListener('pointerdown', (evt) => {
        if (evt.target.closest('.sticker-handle')) return;
        evt.stopPropagation();
        closeAllPopovers();

        const wasSelected = sticker.id === state.selectedStickerId;
        state.selectedStickerId = sticker.id;
        bringStickerToFront(sticker.id);
        stickerBar.classList.remove('hidden');

        // Keep `el` alive in DOM so first-touch dragging works immediately without re-tapping
        stickerLayer.querySelectorAll('.sticker-item.selected').forEach((other) => {
          if (other !== el) {
            other.classList.remove('selected');
            other.querySelectorAll('.sticker-handle').forEach((h) => h.remove());
          }
        });
        el.classList.add('selected');
        stickerLayer.appendChild(el);

        const startX = evt.clientX;
        const startY = evt.clientY;
        const origX = sticker.x;
        const origY = sticker.y;
        const dragBox = getStickerBox(sticker);
        let moved = false;

        function onMove(moveEvt) {
          const dx = (moveEvt.clientX - startX) / view.scale;
          const dy = (moveEvt.clientY - startY) / view.scale;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) moved = true;
          sticker.x = Math.max(0, Math.min(state.canvasWidth, origX + dx));
          sticker.y = Math.max(0, Math.min(state.canvasHeight, origY + dy));
          el.style.left = `${sticker.x - dragBox.w / 2}px`;
          el.style.top = `${sticker.y - dragBox.h / 2}px`;
        }

        function onUp() {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (!wasSelected) {
            renderStickers();
          }
          if (moved) pushHistory();
        }

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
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

  // Toolbar rotate buttons snap cleanly to the 15° grid (always hitting exact 0°/90°/180°/270°)
  const ROTATE_STEP = 15;

  document.getElementById('sticker-rotate-left').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    const snapped = Math.floor((s.rotation - 0.001) / ROTATE_STEP) * ROTATE_STEP;
    s.rotation = ((snapped % 360) + 360) % 360;
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-rotate-right').addEventListener('click', () => {
    const s = getSelectedSticker();
    if (!s) return;
    const snapped = Math.ceil((s.rotation + 0.001) / ROTATE_STEP) * ROTATE_STEP;
    s.rotation = ((snapped % 360) + 360) % 360;
    renderStickers();
    pushHistory();
  });

  document.getElementById('sticker-duplicate').addEventListener('click', () => {
    duplicateSticker(getSelectedSticker());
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
      const probe = new Image();
      probe.onload = () => {
        const aspect = (probe.naturalWidth || 1) / (probe.naturalHeight || 1);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sticker-choice';
        const img = document.createElement('img');
        img.src = dataUrl;
        btn.appendChild(img);
        btn.addEventListener('click', () => addSticker({ kind: 'image', content: dataUrl, aspect }));
        stickerGrid.prepend(btn);
        addSticker({ kind: 'image', content: dataUrl, aspect });
      };
      probe.src = dataUrl;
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
