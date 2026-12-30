/* ==========================================================================
   Next Page Resize — Complete Client-Side Image Tools Application
   100% Browser-Based | No Login Required | Zero Server Uploads
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Tool Definitions & Search Keywords
     ------------------------------------------------------------------------ */
  const TOOLS = [
    {
      id: 'resize',
      name: 'Image Resizer',
      shortName: 'Resize',
      icon: '📐',
      heroTitle: 'Free Online <span class="gradient-text">Image Resizer</span>',
      heroSub: 'Resize images by pixels, percentage, inches, cm, mm, or exact KB file size — fast, unlimited, and zero login required.',
      dropHeading: 'Select images to resize',
      desc: 'Resize any JPG, PNG, or WebP by px, cm, mm, inches, %, or target KB.',
      keywords: ['resize', 'resizer', 'dimensions', 'width', 'height', 'pixel', 'px', 'cm', 'mm', 'inch', 'dpi', 'percent', 'kb', '20kb', '50kb', '100kb', 'passport', 'photo', 'instagram', 'youtube', 'size', 'shrink', 'enlarge']
    },
    {
      id: 'bulk',
      name: 'Bulk Resizer',
      shortName: 'Bulk Resize',
      icon: '🗂️',
      heroTitle: 'Free <span class="gradient-text">Bulk Image Resizer</span>',
      heroSub: 'Upload dozens of photos together, apply one unified size or KB target, and download everything as a single ZIP file.',
      dropHeading: 'Drop multiple images for bulk resize',
      desc: 'Resize and convert multiple images at once with one-click ZIP download.',
      keywords: ['bulk', 'batch', 'multiple', 'zip', 'many', 'all', 'resize all', 'folder', 'group']
    },
    {
      id: 'compress',
      name: 'Image Compressor',
      shortName: 'Compress',
      icon: '🗜️',
      heroTitle: 'Free Online <span class="gradient-text">Image Compressor</span>',
      heroSub: 'Shrink JPG, WebP, and PNG file sizes with a live Before/After comparison slider or exact target KB limit.',
      dropHeading: 'Select images to compress',
      desc: 'Reduce image file size without losing quality using live comparison & target KB.',
      keywords: ['compress', 'compressor', 'reduce', 'kb', 'mb', '20kb', '50kb', '100kb', '200kb', 'smaller', 'optimize', 'shrink', 'lossy', 'quality', 'slider']
    },
    {
      id: 'crop',
      name: 'Crop Image',
      shortName: 'Crop',
      icon: '✂️',
      heroTitle: 'Free Online <span class="gradient-text">Image Cropper</span>',
      heroSub: 'Drag the interactive crop box or pick popular aspect ratios (1:1, 16:9, 9:16, 4:5, Passport) for exact framing.',
      dropHeading: 'Select an image to crop',
      desc: 'Interactive crop tool with draggable handles and social media aspect ratios.',
      keywords: ['crop', 'cropper', 'cut', 'trim', 'ratio', 'aspect', 'square', '1:1', '16:9', '9:16', '4:5', 'passport', 'thumbnail', 'frame']
    },
    {
      id: 'convert',
      name: 'Format Converter',
      shortName: 'Convert',
      icon: '🔁',
      heroTitle: 'Free <span class="gradient-text">Image Format Converter</span>',
      heroSub: 'Convert between JPG, PNG, WebP, BMP, and ICO formats right inside your browser with transparency fill options.',
      dropHeading: 'Select images to convert',
      desc: 'Convert JPG, PNG, WebP, BMP, and ICO instantly — single or batch.',
      keywords: ['convert', 'converter', 'jpg', 'jpeg', 'png', 'webp', 'bmp', 'ico', 'favicon', 'format', 'change extension', 'jpg to png', 'png to jpg', 'webp to jpg', 'jpg to webp']
    },
    {
      id: 'rotate',
      name: 'Rotate & Flip',
      shortName: 'Rotate & Flip',
      icon: '🔄',
      heroTitle: 'Rotate &amp; Flip <span class="gradient-text">Images Online</span>',
      heroSub: 'Rotate photos 90°, 180°, or straighten with a custom angle slider, plus flip horizontally or vertically.',
      dropHeading: 'Select an image to rotate or flip',
      desc: 'Rotate 90°/180°/custom angle and mirror flip photos horizontally or vertically.',
      keywords: ['rotate', 'flip', 'mirror', 'turn', 'angle', 'straighten', 'horizontal', 'vertical', '90', '180']
    },
    {
      id: 'pdf',
      name: 'Image to PDF',
      shortName: 'Image to PDF',
      icon: '📄',
      heroTitle: 'Free <span class="gradient-text">Image to PDF</span> Converter',
      heroSub: 'Combine one or more JPG, PNG, or WebP photos into a clean downloadable PDF (A4, Letter, or Fit) completely offline.',
      dropHeading: 'Select images to combine into PDF',
      desc: 'Turn photos into a multi-page PDF with A4/Letter/Fit layouts & margins.',
      keywords: ['pdf', 'image to pdf', 'jpg to pdf', 'png to pdf', 'photo to pdf', 'combine', 'merge', 'document', 'a4', 'letter', 'print']
    },
    {
      id: 'watermark',
      name: 'Watermark Tool',
      shortName: 'Watermark',
      icon: '💧',
      heroTitle: 'Add Text <span class="gradient-text">Watermark Online</span>',
      heroSub: 'Protect your photos with customizable text watermarks — control font size, color, opacity, angle, and position or tiling.',
      dropHeading: 'Select an image to watermark',
      desc: 'Add crisp custom text watermarks in any corner or repeating tiled pattern.',
      keywords: ['watermark', 'text', 'logo', 'copyright', 'brand', 'protect', 'tile', 'stamp', 'overlay']
    },
    {
      id: 'filters',
      name: 'Photo Filters',
      shortName: 'Filters',
      icon: '🎨',
      heroTitle: 'Free Online <span class="gradient-text">Photo Filters</span>',
      heroSub: 'Adjust brightness, contrast, saturation, blur, grayscale, sepia, or apply instant one-click color looks.',
      dropHeading: 'Select an image to enhance',
      desc: 'Tune brightness, contrast, saturation, blur, B&W, sepia, and preset looks.',
      keywords: ['filter', 'filters', 'brightness', 'contrast', 'saturation', 'blur', 'grayscale', 'black and white', 'b&w', 'sepia', 'vintage', 'invert', 'enhance', 'edit']
    },
    {
      id: 'picker',
      name: 'Color Picker',
      shortName: 'Color Picker',
      icon: '🧪',
      heroTitle: 'Image <span class="gradient-text">Color Picker</span>',
      heroSub: 'Click any pixel in your image to inspect and copy exact HEX, RGB, and HSL color codes instantly.',
      dropHeading: 'Select an image to pick colors from',
      desc: 'Inspect any pixel on your photo and copy HEX, RGB, or HSL codes.',
      keywords: ['color', 'colour', 'picker', 'eyedropper', 'hex', 'rgb', 'hsl', 'palette', 'swatch', 'pixel color']
    }
  ];

  const PRESETS = [
    { id: 'ig-post',     label: 'Instagram Post',       w: 1080, h: 1080, unit: 'px', note: '1:1 Square' },
    { id: 'ig-portrait', label: 'Instagram Portrait',   w: 1080, h: 1350, unit: 'px', note: '4:5 Feed' },
    { id: 'ig-story',    label: 'Instagram Story/Reel', w: 1080, h: 1920, unit: 'px', note: '9:16 Vertical' },
    { id: 'yt-thumb',    label: 'YouTube Thumbnail',    w: 1280, h: 720,  unit: 'px', note: '16:9 HD' },
    { id: 'yt-banner',   label: 'YouTube Banner',       w: 2560, h: 1440, unit: 'px', note: 'Channel Art' },
    { id: 'fb-cover',    label: 'Facebook Cover',       w: 820,  h: 312,  unit: 'px', note: 'Page Header' },
    { id: 'x-post',      label: 'X / Twitter Post',     w: 1200, h: 675,  unit: 'px', note: '16:9 Card' },
    { id: 'li-banner',   label: 'LinkedIn Banner',      w: 1584, h: 396,  unit: 'px', note: 'Profile Cover' },
    { id: 'wa-dp',       label: 'WhatsApp DP',          w: 500,  h: 500,  unit: 'px', note: 'Profile Photo' },
    { id: 'passport-in', label: 'Passport Photo (IN/EU)', w: 35, h: 45,   unit: 'mm', dpi: 300, note: '35×45 mm @ 300 DPI' },
    { id: 'passport-us', label: 'US Passport / Visa',   w: 2,    h: 2,    unit: 'in', dpi: 300, note: '2×2 in @ 300 DPI' },
    { id: 'sig-form',    label: 'Exam Signature Scan',  w: 140,  h: 60,   unit: 'px', note: 'Form Upload' },
    { id: 'hd-1080',     label: 'Full HD 1080p',        w: 1920, h: 1080, unit: 'px', note: '16:9 Wallpaper' },
    { id: 'icon-512',    label: 'App Icon / Logo',      w: 512,  h: 512,  unit: 'px', note: '512×512 Square' }
  ];

  const FILTER_PRESETS = {
    original: { label: 'Original', brightness: 100, contrast: 100, saturation: 100, blur: 0, grayscale: 0, sepia: 0, invert: 0 },
    vivid:    { label: 'Vivid',    brightness: 106, contrast: 118, saturation: 138, blur: 0, grayscale: 0, sepia: 0, invert: 0 },
    bw:       { label: 'B&W',      brightness: 104, contrast: 118, saturation: 0,   blur: 0, grayscale: 100, sepia: 0, invert: 0 },
    vintage:  { label: 'Vintage',  brightness: 104, contrast: 92,  saturation: 85,  blur: 0, grayscale: 0, sepia: 55, invert: 0 },
    warm:     { label: 'Warm',     brightness: 105, contrast: 104, saturation: 116, blur: 0, grayscale: 0, sepia: 24, invert: 0 },
    cool:     { label: 'Cool',     brightness: 103, contrast: 108, saturation: 82,  blur: 0, grayscale: 12, sepia: 0, invert: 0 },
    fade:     { label: 'Fade',     brightness: 110, contrast: 84,  saturation: 80,  blur: 0, grayscale: 8, sepia: 12, invert: 0 }
  };

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    tool: 'resize',
    images: [],        // { id, name, origSize, origType, width, height, img, src }
    activeIdx: 0,
    isProcessing: false,
    previewBlob: null,
    previewUrl: null,
    compareSplit: 50,
    pendingPreset: null,

    resize: {
      mode: 'size',    // 'size' | 'percent' | 'kb'
      unit: 'px',      // 'px' | 'in' | 'cm' | 'mm'
      dpi: 300,
      width: 0,
      height: 0,
      lockRatio: true,
      percent: 100,
      targetKb: 50,
      format: 'original', // 'original' | 'image/jpeg' | 'image/png' | 'image/webp'
      quality: 90,
      bgColor: '#ffffff'
    },

    compress: {
      mode: 'quality', // 'quality' | 'kb'
      quality: 72,
      targetKb: 100,
      format: 'image/jpeg'
    },

    crop: {
      ratio: 'free',   // 'free' | '1:1' | '4:3' | '16:9' | '9:16' | '4:5' | '3:2' | '35:45'
      x: 0.1, y: 0.1, w: 0.8, h: 0.8, // normalized 0..1 relative to image
      format: 'original',
      quality: 92
    },

    convert: {
      format: 'image/webp', // 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp' | 'image/x-icon'
      quality: 92,
      bgColor: '#ffffff',
      icoSize: 64
    },

    rotate: {
      deg: 0,
      customAngle: 0,
      flipH: false,
      flipV: false,
      bgColor: '#ffffff',
      format: 'original',
      quality: 92
    },

    pdf: {
      pageSize: 'a4',      // 'a4' | 'letter' | 'fit'
      orientation: 'portrait', // 'portrait' | 'landscape'
      marginMm: 10,
      quality: 86
    },

    watermark: {
      text: '© Next Page Resize',
      fontSize: 36,
      color: '#ffffff',
      opacity: 60,
      angle: -20,
      position: 'br',  // 'tl','tc','tr','ml','mc','mr','bl','bc','br'
      tiled: false,
      format: 'original',
      quality: 92
    },

    filters: {
      preset: 'original',
      brightness: 100,
      contrast: 100,
      saturation: 100,
      blur: 0,
      grayscale: 0,
      sepia: 0,
      invert: 0,
      format: 'original',
      quality: 92
    },

    picker: {
      hex: '#4f46e5',
      rgb: 'rgb(79, 70, 229)',
      hsl: 'hsl(243, 75%, 59%)',
      history: ['#4f46e5', '#2563eb', '#059669', '#0f172a']
    }
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    fileInput: document.getElementById('fileInput'),
    toolTabsBar: document.getElementById('toolTabsBar'),
    allToolsGrid: document.getElementById('allToolsGrid'),
    presetsShowcaseGrid: document.getElementById('presetsShowcaseGrid'),
    mobileToolList: document.getElementById('mobileToolList'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    dropzoneWrapper: document.getElementById('dropzoneWrapper'),
    dropzone: document.getElementById('dropzone'),
    dropzoneHeading: document.getElementById('dropzoneHeading'),
    selectImagesBtn: document.getElementById('selectImagesBtn'),
    trySampleBtn: document.getElementById('trySampleBtn'),
    editorShell: document.getElementById('editorShell'),
    fileCountBadge: document.getElementById('fileCountBadge'),
    addMoreBtn: document.getElementById('addMoreBtn'),
    quickRotateLeftBtn: document.getElementById('quickRotateLeftBtn'),
    quickRotateRightBtn: document.getElementById('quickRotateRightBtn'),
    quickFlipHBtn: document.getElementById('quickFlipHBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    canvasArea: document.getElementById('canvasArea'),
    statsStrip: document.getElementById('statsStrip'),
    statOriginal: document.getElementById('statOriginal'),
    statOutput: document.getElementById('statOutput'),
    statSavings: document.getElementById('statSavings'),
    queueStrip: document.getElementById('queueStrip'),
    sidebarControls: document.getElementById('sidebarControls'),
    sidebarFooter: document.getElementById('sidebarFooter'),
    toolSearchInput: document.getElementById('toolSearchInput'),
    searchResultsDropdown: document.getElementById('searchResultsDropdown'),
    mobileToolSearch: document.getElementById('mobileToolSearch'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    themeIconSun: document.getElementById('themeIconSun'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    closeMobileDrawerBtn: document.getElementById('closeMobileDrawerBtn'),
    infoModal: document.getElementById('infoModal'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    toastContainer: document.getElementById('toastContainer'),
    footerYear: document.getElementById('footerYear')
  };

  let previewTimer = null;
  let lastRenderToken = 0;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function fmtBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    const kb = bytes / 1024;
    if (kb < 1024) return kb.toFixed(kb >= 100 ? 0 : 1) + ' KB';
    return (kb / 1024).toFixed(2) + ' MB';
  }

  function unitToPx(val, unit, dpi) {
    const n = parseFloat(val) || 0;
    if (unit === 'in') return Math.round(n * dpi);
    if (unit === 'cm') return Math.round((n / 2.54) * dpi);
    if (unit === 'mm') return Math.round((n / 25.4) * dpi);
    return Math.round(n);
  }

  function pxToUnit(px, unit, dpi) {
    if (unit === 'in') return +(px / dpi).toFixed(2);
    if (unit === 'cm') return +((px / dpi) * 2.54).toFixed(2);
    if (unit === 'mm') return +((px / dpi) * 25.4).toFixed(1);
    return Math.round(px);
  }

  function resolveMime(formatChoice, origType) {
    if (formatChoice && formatChoice !== 'original') return formatChoice;
    if (origType === 'image/png' || origType === 'image/webp' || origType === 'image/jpeg') return origType;
    return 'image/jpeg';
  }

  function extFromMime(mime) {
    const map = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/bmp': 'bmp',
      'image/x-icon': 'ico',
      'application/pdf': 'pdf'
    };
    return map[mime] || 'jpg';
  }

  function baseFileName(name) {
    const idx = name.lastIndexOf('.');
    return idx > 0 ? name.slice(0, idx) : name;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function toast(msg, type = 'info') {
    const div = document.createElement('div');
    div.className = 'toast' + (type === 'success' ? ' success' : type === 'error' ? ' error' : '');
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transition = 'opacity 0.25s ease';
      setTimeout(() => div.remove(), 260);
    }, 2800);
  }

  function debouncePreview(delay = 140) {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => updatePreview(), delay);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function activeImage() {
    return state.images[state.activeIdx] || null;
  }

  /* ------------------------------------------------------------------------
     Theme Initialization
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem('npr-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('npr-theme', theme);
    const isDark = theme === 'dark';
    el.themeIconMoon.classList.toggle('hidden', isDark);
    el.themeIconSun.classList.toggle('hidden', !isDark);
  }

  /* ------------------------------------------------------------------------
     Render Static Lists (Tool Tabs, Grid, Presets, Mobile Drawer)
     ------------------------------------------------------------------------ */
  function renderStaticUI() {
    if (el.footerYear) el.footerYear.textContent = String(new Date().getFullYear());

    el.toolTabsBar.innerHTML = TOOLS.map((t) => `
      <button type="button" role="tab" class="tool-tab${t.id === state.tool ? ' active' : ''}"
              data-tool="${t.id}" aria-selected="${t.id === state.tool}">
        <span aria-hidden="true">${t.icon}</span>
        <span>${t.shortName}</span>
      </button>
    `).join('');

    el.allToolsGrid.innerHTML = TOOLS.map((t) => `
      <button type="button" class="tool-card" data-tool="${t.id}">
        <span class="tool-card-icon" aria-hidden="true">${t.icon}</span>
        <h3>${t.name}</h3>
        <p>${t.desc}</p>
        <span class="tool-card-link">Open tool →</span>
      </button>
    `).join('');

    el.presetsShowcaseGrid.innerHTML = PRESETS.map((p) => `
      <button type="button" class="preset-link-card" data-preset-id="${p.id}">
        <div>
          <strong>${p.label}</strong>
          <small>${p.w} × ${p.h} ${p.unit} • ${p.note}</small>
        </div>
        <span class="preset-arrow" aria-hidden="true">→</span>
      </button>
    `).join('');

    renderMobileToolList('');
  }

  function renderMobileToolList(query) {
    const q = query.trim().toLowerCase();
    const matches = TOOLS.filter((t) =>
      !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.keywords.some((k) => k.includes(q))
    );
    el.mobileToolList.innerHTML = matches.length
      ? matches.map((t) => `
          <button type="button" class="${t.id === state.tool ? 'active' : ''}" data-tool="${t.id}">
            <span>${t.icon}</span><span>${t.name}</span>
          </button>
        `).join('')
      : `<p style="padding:12px;color:var(--text-muted);font-size:0.88rem;">No matching tools found.</p>`;
  }

  /* ------------------------------------------------------------------------
     Header Tool & Preset Search ("Search wala key")
     ------------------------------------------------------------------------ */
  function buildSearchIndex() {
    const items = [];
    TOOLS.forEach((t) => {
      items.push({
        type: 'tool',
        id: t.id,
        icon: t.icon,
        title: t.name,
        sub: t.desc,
        searchBlob: [t.name, t.shortName, t.desc, ...t.keywords].join(' ').toLowerCase()
      });
    });
    PRESETS.forEach((p) => {
      items.push({
        type: 'preset',
        id: p.id,
        icon: '📏',
        title: `${p.label} (${p.w}×${p.h} ${p.unit})`,
        sub: `Preset size • ${p.note}`,
        searchBlob: `${p.label} ${p.w}x${p.h} ${p.unit} ${p.note} preset size`.toLowerCase()
      });
    });
    [20, 50, 100, 200].forEach((kb) => {
      items.push({
        type: 'kb',
        kb,
        icon: '🎯',
        title: `Resize Image Under ${kb} KB`,
        sub: `Target KB compression & resize preset`,
        searchBlob: `${kb}kb ${kb} kb compress under target size form exam`.toLowerCase()
      });
    });
    return items;
  }

  const SEARCH_INDEX = buildSearchIndex();

  function runToolSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      el.searchResultsDropdown.classList.add('hidden');
      el.searchResultsDropdown.innerHTML = '';
      return;
    }
    const matches = SEARCH_INDEX.filter((item) => item.searchBlob.includes(q)).slice(0, 8);
    if (!matches.length) {
      el.searchResultsDropdown.innerHTML = `<div class="search-no-result">No tools found for "${escapeHtml(query)}"</div>`;
    } else {
      el.searchResultsDropdown.innerHTML = matches.map((m, idx) => `
        <button type="button" class="search-result-item" role="option" data-search-idx="${idx}"
                data-stype="${m.type}" data-sid="${m.id || ''}" data-skb="${m.kb || ''}">
          <span style="font-size:1.15rem;flex-shrink:0;">${m.icon}</span>
          <span>
            <strong>${escapeHtml(m.title)}</strong>
            <small>${escapeHtml(m.sub)}</small>
          </span>
        </button>
      `).join('');
    }
    el.searchResultsDropdown.classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     Tool Switching & Presets
     ------------------------------------------------------------------------ */
  function setTool(toolId, opts = {}) {
    if (!TOOLS.some((t) => t.id === toolId)) toolId = 'resize';
    state.tool = toolId;

    const tool = TOOLS.find((t) => t.id === toolId);
    el.heroTitle.innerHTML = tool.heroTitle;
    el.heroSubtitle.textContent = tool.heroSub;
    el.dropzoneHeading.textContent = tool.dropHeading;

    if (opts.presetFormat) {
      state.convert.format = opts.presetFormat;
    }

    // Update active tab states
    el.toolTabsBar.querySelectorAll('.tool-tab').forEach((btn) => {
      const isActive = btn.dataset.tool === toolId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // Update URL hash cleanly without jumping
    if (window.location.hash !== '#' + toolId) {
      history.replaceState(null, '', '#' + toolId);
    }

    renderMobileToolList(el.mobileToolSearch.value || '');
    closeMobileDrawer();

    if (state.images.length) {
      renderWorkspace();
    }

    if (opts.scroll) {
      document.getElementById('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function applyPreset(presetId) {
    const p = PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    state.resize.mode = 'size';
    state.resize.unit = p.unit;
    if (p.dpi) state.resize.dpi = p.dpi;
    state.resize.width = p.w;
    state.resize.height = p.h;
    state.resize.lockRatio = false;
    state.pendingPreset = p;
    setTool('resize', { scroll: true });
    toast(`Preset loaded: ${p.label} (${p.w}×${p.h} ${p.unit})`, 'success');
    if (state.images.length) {
      renderSidebar();
      debouncePreview(50);
    }
  }

  function applyTargetKbPreset(kb) {
    state.resize.mode = 'kb';
    state.resize.targetKb = kb;
    state.compress.mode = 'kb';
    state.compress.targetKb = kb;
    if (state.resize.format === 'original' || state.resize.format === 'image/png') {
      state.resize.format = 'image/jpeg';
    }
    setTool('resize', { scroll: true });
    toast(`Target size set: Under ${kb} KB`, 'success');
    if (state.images.length) {
      renderSidebar();
      debouncePreview(50);
    }
  }

  /* ------------------------------------------------------------------------
     Image Loading (Upload / Drop / Paste / Sample)
     ------------------------------------------------------------------------ */
  function loadFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|svg|avif)$/i.test(f.name));
    if (!files.length) {
      toast('Please choose valid image files (JPG, PNG, WebP, GIF, BMP, SVG).', 'error');
      return;
    }

    let loaded = 0;
    const isFirstBatch = state.images.length === 0;

    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        state.images.push({
          id: Math.random().toString(36).slice(2, 10),
          name: file.name || 'image.png',
          origSize: file.size || 0,
          origType: file.type || 'image/jpeg',
          width: img.naturalWidth,
          height: img.naturalHeight,
          img,
          src: url
        });
        loaded++;
        if (loaded === files.length) {
          if (isFirstBatch) {
            state.activeIdx = 0;
            initResizeDimsFromActive();
          }
          renderWorkspace();
          toast(`Loaded ${loaded} image${loaded > 1 ? 's' : ''}`, 'success');
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        loaded++;
        toast(`Could not read "${file.name}".`, 'error');
      };
      img.src = url;
    });
  }

  function initResizeDimsFromActive() {
    const item = activeImage();
    if (!item || state.pendingPreset) {
      state.pendingPreset = null;
      return;
    }
    state.resize.width = pxToUnit(item.width, state.resize.unit, state.resize.dpi);
    state.resize.height = pxToUnit(item.height, state.resize.unit, state.resize.dpi);
  }

  function generateSampleImage() {
    const c = document.createElement('canvas');
    c.width = 1600;
    c.height = 1000;
    const ctx = c.getContext('2d');

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 700);
    sky.addColorStop(0, '#312e81');
    sky.addColorStop(0.5, '#4f46e5');
    sky.addColorStop(1, '#38bdf8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1600, 1000);

    // Sun glow
    const sun = ctx.createRadialGradient(1180, 290, 20, 1180, 290, 260);
    sun.addColorStop(0, 'rgba(254, 249, 195, 1)');
    sun.addColorStop(0.35, 'rgba(253, 224, 71, 0.55)');
    sun.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 1600, 1000);

    // Distant mountains
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(0, 680);
    ctx.lineTo(280, 400);
    ctx.lineTo(540, 580);
    ctx.lineTo(860, 340);
    ctx.lineTo(1200, 600);
    ctx.lineTo(1450, 430);
    ctx.lineTo(1600, 560);
    ctx.lineTo(1600, 1000);
    ctx.lineTo(0, 1000);
    ctx.closePath();
    ctx.fill();

    // Foreground hills
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(0, 760);
    ctx.quadraticCurveTo(420, 590, 820, 730);
    ctx.quadraticCurveTo(1240, 850, 1600, 670);
    ctx.lineTo(1600, 1000);
    ctx.lineTo(0, 1000);
    ctx.closePath();
    ctx.fill();

    // Sample badge text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.font = 'bold 58px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
    ctx.fillText('Next Page Resize', 90, 160);
    ctx.fillStyle = 'rgba(224, 231, 255, 0.88)';
    ctx.font = '500 30px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
    ctx.fillText('Sample Photo • 1600 × 1000 px', 90, 214);

    // Color swatches to test Color Picker & Filters
    const colors = ['#f43f5e', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ffffff'];
    colors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(90 + i * 74, 860, 56, 56, 12);
      ctx.fill();
    });

    c.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], 'next-page-sample.jpg', { type: 'image/jpeg' });
      loadFiles([file]);
    }, 'image/jpeg', 0.94);
  }

  /* ------------------------------------------------------------------------
     Canvas Processing & Pure-JS Encoders (BMP, ICO, PDF, Target KB)
     ------------------------------------------------------------------------ */
  function canvasToBlob(canvas, mime, quality) {
    return new Promise((resolve) => {
      if (mime === 'image/bmp') {
        resolve(encodeBMP(canvas));
        return;
      }
      if (mime === 'image/x-icon') {
        resolve(encodeICO(canvas, state.convert.icoSize || 64));
        return;
      }
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    });
  }

  // Pure-JS 24-bit BMP Encoder
  function encodeBMP(canvas) {
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, w, h).data;
    const rowSize = Math.ceil((w * 3) / 4) * 4;
    const pixelArraySize = rowSize * h;
    const fileSize = 54 + pixelArraySize;
    const buffer = new ArrayBuffer(fileSize);
    const dv = new DataView(buffer);

    // BMP File Header
    dv.setUint8(0, 0x42); dv.setUint8(1, 0x4d); // 'BM'
    dv.setUint32(2, fileSize, true);
    dv.setUint32(10, 54, true);

    // DIB Header
    dv.setUint32(14, 40, true);
    dv.setInt32(18, w, true);
    dv.setInt32(22, h, true); // bottom-up
    dv.setUint16(26, 1, true);
    dv.setUint16(28, 24, true);
    dv.setUint32(34, pixelArraySize, true);

    let offset = 54;
    for (let y = h - 1; y >= 0; y--) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const a = data[i + 3] / 255;
        const r = Math.round(data[i] * a + 255 * (1 - a));
        const g = Math.round(data[i + 1] * a + 255 * (1 - a));
        const b = Math.round(data[i + 2] * a + 255 * (1 - a));
        dv.setUint8(offset++, b);
        dv.setUint8(offset++, g);
        dv.setUint8(offset++, r);
      }
      offset += rowSize - w * 3;
    }
    return new Blob([buffer], { type: 'image/bmp' });
  }

  // Pure-JS PNG-in-ICO Encoder
  async function encodeICO(srcCanvas, size = 64) {
    const s = Math.min(256, Math.max(16, size));
    const c = document.createElement('canvas');
    c.width = s;
    c.height = s;
    const ctx = c.getContext('2d');
    const ratio = Math.min(s / srcCanvas.width, s / srcCanvas.height);
    const dw = srcCanvas.width * ratio;
    const dh = srcCanvas.height * ratio;
    ctx.drawImage(srcCanvas, (s - dw) / 2, (s - dh) / 2, dw, dh);

    const pngBlob = await new Promise((res) => c.toBlob(res, 'image/png'));
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
    const buf = new ArrayBuffer(22 + pngBytes.length);
    const dv = new DataView(buf);
    // ICONDIR
    dv.setUint16(0, 0, true);
    dv.setUint16(2, 1, true); // ICO type
    dv.setUint16(4, 1, true); // 1 image
    // ICONDIRENTRY
    dv.setUint8(6, s >= 256 ? 0 : s);
    dv.setUint8(7, s >= 256 ? 0 : s);
    dv.setUint8(8, 0);
    dv.setUint8(9, 0);
    dv.setUint16(10, 1, true);
    dv.setUint16(12, 32, true);
    dv.setUint32(14, pngBytes.length, true);
    dv.setUint32(18, 22, true);
    new Uint8Array(buf, 22).set(pngBytes);
    return new Blob([buf], { type: 'image/x-icon' });
  }

  // Pure-JS Multi-Page Image-to-PDF Builder (JPEG embedded, zero dependencies!)
  async function buildPDFFromImages(images, opts) {
    const mmToPt = (mm) => mm * 2.83464567;
    const pageSpecs = {
      a4: [595.28, 841.89],
      letter: [612, 792]
    };
    const marginPt = mmToPt(opts.marginMm || 0);

    const pagesData = [];
    for (const item of images) {
      // Scale image nicely if huge so PDF stays fast & reasonable in size
      const maxDim = 2000;
      const scale = Math.min(1, maxDim / Math.max(item.width, item.height));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(item.width * scale));
      c.height = Math.max(1, Math.round(item.height * scale));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(item.img, 0, 0, c.width, c.height);

      const jpgBlob = await new Promise((res) => c.toBlob(res, 'image/jpeg', opts.quality / 100));
      const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());

      let pw, ph;
      if (opts.pageSize === 'fit') {
        pw = c.width * 0.75 + marginPt * 2;
        ph = c.height * 0.75 + marginPt * 2;
      } else {
        const [bw, bh] = pageSpecs[opts.pageSize] || pageSpecs.a4;
        if (opts.orientation === 'landscape') { pw = bh; ph = bw; } else { pw = bw; ph = bh; }
      }

      const availW = Math.max(10, pw - marginPt * 2);
      const availH = Math.max(10, ph - marginPt * 2);
      const fit = Math.min(availW / c.width, availH / c.height);
      const dw = c.width * fit;
      const dh = c.height * fit;
      const dx = (pw - dw) / 2;
      const dy = (ph - dh) / 2;

      pagesData.push({ pw, ph, dw, dh, dx, dy, imgW: c.width, imgH: c.height, jpgBytes });
    }

    // Assemble PDF objects
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let pos = 0;

    const pushBytes = (bytes) => {
      chunks.push(bytes);
      pos += bytes.length;
    };
    const pushStr = (s) => pushBytes(enc.encode(s));

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    // Object 1: Catalog, Object 2: Pages
    const totalPages = pagesData.length;
    const kidsRefs = pagesData.map((_, i) => `${3 + i * 3} 0 R`).join(' ');

    offsets.push(pos);
    pushStr(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);

    offsets.push(pos);
    pushStr(`2 0 obj\n<< /Type /Pages /Kids [ ${kidsRefs} ] /Count ${totalPages} >>\nendobj\n`);

    pagesData.forEach((p, i) => {
      const pageObj = 3 + i * 3;
      const contentObj = pageObj + 1;
      const imgObj = pageObj + 2;

      offsets.push(pos);
      pushStr(`${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pw.toFixed(2)} ${p.ph.toFixed(2)}] /Resources << /XObject << /Im${i} ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`);

      const streamStr = `q ${p.dw.toFixed(2)} 0 0 ${p.dh.toFixed(2)} ${p.dx.toFixed(2)} ${p.dy.toFixed(2)} cm /Im${i} Do Q`;
      offsets.push(pos);
      pushStr(`${contentObj} 0 obj\n<< /Length ${streamStr.length} >>\nstream\n${streamStr}\nendstream\nendobj\n`);

      offsets.push(pos);
      pushStr(`${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.imgW} /Height ${p.imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpgBytes.length} >>\nstream\n`);
      pushBytes(p.jpgBytes);
      pushStr(`\nendstream\nendobj\n`);
    });

    const xrefPos = pos;
    const count = offsets.length;
    pushStr(`xref\n0 ${count}\n0000000000 65535 f \n`);
    for (let i = 1; i < count; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    return new Blob(chunks, { type: 'application/pdf' });
  }

  // Smart Target KB Compressor (binary search quality + optional gentle downscale)
  async function compressToTargetKb(item, targetBytes, mime, initialW, initialH, bgColor) {
    const outMime = (mime === 'image/png' || mime === 'image/bmp' || mime === 'image/x-icon') ? 'image/jpeg' : mime;
    let w = Math.max(16, Math.round(initialW));
    let h = Math.max(16, Math.round(initialH));
    let bestBlob = null;

    for (let pass = 0; pass < 7; pass++) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (outMime === 'image/jpeg') {
        ctx.fillStyle = bgColor || '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(item.img, 0, 0, w, h);

      let low = 0.08;
      let high = 0.96;
      let candidate = null;

      for (let i = 0; i < 8; i++) {
        const mid = (low + high) / 2;
        const b = await canvasToBlob(c, outMime, mid);
        if (!b) break;
        if (b.size <= targetBytes) {
          candidate = b;
          low = mid;
        } else {
          high = mid;
        }
      }

      if (candidate) {
        bestBlob = candidate;
        break;
      }

      // If still bigger than target at lowest quality, save lowest and shrink dims
      bestBlob = await canvasToBlob(c, outMime, 0.08);
      if (Math.max(w, h) <= 80) break;
      w = Math.max(16, Math.round(w * 0.78));
      h = Math.max(16, Math.round(h * 0.78));
    }

    return { blob: bestBlob, width: w, height: h, mime: outMime };
  }

  // Render an image with current active tool settings to { blob, width, height, mime, canvas }
  async function processImageItem(item, toolId = state.tool) {
    if (toolId === 'resize' || toolId === 'bulk') {
      const cfg = state.resize;
      const mime = resolveMime(cfg.format, item.origType);
      let tw = item.width;
      let th = item.height;

      if (cfg.mode === 'size') {
        tw = Math.max(1, unitToPx(cfg.width, cfg.unit, cfg.dpi) || item.width);
        th = Math.max(1, unitToPx(cfg.height, cfg.unit, cfg.dpi) || item.height);
      } else if (cfg.mode === 'percent') {
        const scale = Math.max(1, cfg.percent) / 100;
        tw = Math.max(1, Math.round(item.width * scale));
        th = Math.max(1, Math.round(item.height * scale));
      } else if (cfg.mode === 'kb') {
        const targetBytes = Math.max(4, cfg.targetKb) * 1024;
        const res = await compressToTargetKb(item, targetBytes, mime, item.width, item.height, cfg.bgColor);
        return res;
      }

      const c = document.createElement('canvas');
      c.width = tw;
      c.height = th;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (mime === 'image/jpeg') {
        ctx.fillStyle = cfg.bgColor || '#ffffff';
        ctx.fillRect(0, 0, tw, th);
      }
      ctx.drawImage(item.img, 0, 0, tw, th);
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: tw, height: th, mime, canvas: c };
    }

    if (toolId === 'compress') {
      const cfg = state.compress;
      const mime = resolveMime(cfg.format, item.origType);
      if (cfg.mode === 'kb') {
        return compressToTargetKb(item, Math.max(4, cfg.targetKb) * 1024, mime, item.width, item.height, '#ffffff');
      }
      const c = document.createElement('canvas');
      c.width = item.width;
      c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
      }
      ctx.drawImage(item.img, 0, 0);
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: c.width, height: c.height, mime, canvas: c };
    }

    if (toolId === 'crop') {
      const cfg = state.crop;
      const mime = resolveMime(cfg.format, item.origType);
      const sx = Math.round(cfg.x * item.width);
      const sy = Math.round(cfg.y * item.height);
      const sw = Math.max(1, Math.round(cfg.w * item.width));
      const sh = Math.max(1, Math.round(cfg.h * item.height));
      const c = document.createElement('canvas');
      c.width = sw;
      c.height = sh;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, sw, sh);
      }
      ctx.drawImage(item.img, sx, sy, sw, sh, 0, 0, sw, sh);
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: sw, height: sh, mime, canvas: c };
    }

    if (toolId === 'convert') {
      const cfg = state.convert;
      const mime = cfg.format;
      const c = document.createElement('canvas');
      c.width = item.width;
      c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg' || mime === 'image/bmp') {
        ctx.fillStyle = cfg.bgColor || '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
      }
      ctx.drawImage(item.img, 0, 0);
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: c.width, height: c.height, mime, canvas: c };
    }

    if (toolId === 'rotate') {
      const cfg = state.rotate;
      const mime = resolveMime(cfg.format, item.origType);
      const totalDeg = (cfg.deg + cfg.customAngle);
      const rad = (totalDeg * Math.PI) / 180;
      const sin = Math.abs(Math.sin(rad));
      const cos = Math.abs(Math.cos(rad));
      const nw = Math.max(1, Math.round(item.width * cos + item.height * sin));
      const nh = Math.max(1, Math.round(item.width * sin + item.height * cos));
      const c = document.createElement('canvas');
      c.width = nw;
      c.height = nh;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg' || cfg.customAngle !== 0) {
        ctx.fillStyle = cfg.bgColor || '#ffffff';
        ctx.fillRect(0, 0, nw, nh);
      }
      ctx.translate(nw / 2, nh / 2);
      ctx.rotate(rad);
      ctx.scale(cfg.flipH ? -1 : 1, cfg.flipV ? -1 : 1);
      ctx.drawImage(item.img, -item.width / 2, -item.height / 2);
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: nw, height: nh, mime, canvas: c };
    }

    if (toolId === 'watermark') {
      const cfg = state.watermark;
      const mime = resolveMime(cfg.format, item.origType);
      const c = document.createElement('canvas');
      c.width = item.width;
      c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
      }
      ctx.drawImage(item.img, 0, 0);

      const text = cfg.text || '';
      if (text.trim()) {
        const scaleFactor = Math.max(0.5, item.width / 1000);
        const pxSize = Math.round(cfg.fontSize * scaleFactor);
        ctx.save();
        ctx.globalAlpha = Math.max(0.05, Math.min(1, cfg.opacity / 100));
        ctx.font = `700 ${pxSize}px Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`;
        ctx.fillStyle = cfg.color || '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = Math.max(2, pxSize * 0.14);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const rad = (cfg.angle * Math.PI) / 180;
        if (cfg.tiled) {
          const metrics = ctx.measureText(text);
          const stepX = Math.max(120, metrics.width + pxSize * 2.2);
          const stepY = Math.max(100, pxSize * 3.8);
          for (let y = -c.height * 0.4; y < c.height * 1.4; y += stepY) {
            for (let x = -c.width * 0.4; x < c.width * 1.4; x += stepX) {
              ctx.save();
              ctx.translate(x, y);
              ctx.rotate(rad);
              ctx.fillText(text, 0, 0);
              ctx.restore();
            }
          }
        } else {
          const pad = Math.max(24, pxSize * 1.1);
          const posMap = {
            tl: [pad, pad, 'left', 'top'],
            tc: [c.width / 2, pad, 'center', 'top'],
            tr: [c.width - pad, pad, 'right', 'top'],
            ml: [pad, c.height / 2, 'left', 'middle'],
            mc: [c.width / 2, c.height / 2, 'center', 'middle'],
            mr: [c.width - pad, c.height / 2, 'right', 'middle'],
            bl: [pad, c.height - pad, 'left', 'bottom'],
            bc: [c.width / 2, c.height - pad, 'center', 'bottom'],
            br: [c.width - pad, c.height - pad, 'right', 'bottom']
          };
          const [tx, ty, align, base] = posMap[cfg.position] || posMap.br;
          ctx.translate(tx, ty);
          ctx.rotate(rad);
          ctx.textAlign = align;
          ctx.textBaseline = base;
          ctx.fillText(text, 0, 0);
        }
        ctx.restore();
      }
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: c.width, height: c.height, mime, canvas: c };
    }

    if (toolId === 'filters') {
      const cfg = state.filters;
      const mime = resolveMime(cfg.format, item.origType);
      const c = document.createElement('canvas');
      c.width = item.width;
      c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
      }
      ctx.filter = `brightness(${cfg.brightness}%) contrast(${cfg.contrast}%) saturate(${cfg.saturation}%) blur(${cfg.blur}px) grayscale(${cfg.grayscale}%) sepia(${cfg.sepia}%) invert(${cfg.invert}%)`;
      ctx.drawImage(item.img, 0, 0);
      ctx.filter = 'none';
      const blob = await canvasToBlob(c, mime, cfg.quality / 100);
      return { blob, width: c.width, height: c.height, mime, canvas: c };
    }

    // Fallback
    const c = document.createElement('canvas');
    c.width = item.width;
    c.height = item.height;
    c.getContext('2d').drawImage(item.img, 0, 0);
    const blob = await canvasToBlob(c, item.origType || 'image/jpeg', 0.92);
    return { blob, width: c.width, height: c.height, mime: item.origType || 'image/jpeg', canvas: c };
  }

  // Apply quick rotate/flip straight to the active image source
  async function bakeTransformOnActive(deg, flipH = false) {
    const item = activeImage();
    if (!item) return;
    const rad = (deg * Math.PI) / 180;
    const swap = Math.abs(deg) % 180 === 90;
    const c = document.createElement('canvas');
    c.width = swap ? item.height : item.width;
    c.height = swap ? item.width : item.height;
    const ctx = c.getContext('2d');
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate(rad);
    ctx.scale(flipH ? -1 : 1, 1);
    ctx.drawImage(item.img, -item.width / 2, -item.height / 2);

    const blob = await canvasToBlob(c, item.origType === 'image/png' ? 'image/png' : 'image/jpeg', 0.95);
    const newUrl = URL.createObjectURL(blob);
    const newImg = new Image();
    newImg.onload = () => {
      URL.revokeObjectURL(item.src);
      item.img = newImg;
      item.src = newUrl;
      item.width = newImg.naturalWidth;
      item.height = newImg.naturalHeight;
      item.origSize = blob.size;
      if (state.tool === 'resize' && state.resize.mode === 'size') {
        initResizeDimsFromActive();
      }
      renderWorkspace();
    };
    newImg.src = newUrl;
  }

  /* ------------------------------------------------------------------------
     Workspace Rendering
     ------------------------------------------------------------------------ */
  function renderWorkspace() {
    if (!state.images.length) {
      el.dropzoneWrapper.classList.remove('hidden');
      el.editorShell.classList.add('hidden');
      return;
    }

    el.dropzoneWrapper.classList.add('hidden');
    el.editorShell.classList.remove('hidden');

    const count = state.images.length;
    el.fileCountBadge.textContent = `${count} image${count > 1 ? 's' : ''}`;

    renderQueueStrip();
    renderSidebar();
    updatePreview();
  }

  function renderQueueStrip() {
    if (state.images.length <= 1) {
      el.queueStrip.classList.add('hidden');
      el.queueStrip.innerHTML = '';
      return;
    }
    el.queueStrip.classList.remove('hidden');
    el.queueStrip.innerHTML = state.images.map((item, i) => `
      <div class="queue-item${i === state.activeIdx ? ' active' : ''}" data-qidx="${i}" title="${escapeHtml(item.name)}">
        <img src="${item.src}" alt="${escapeHtml(item.name)}">
        <button type="button" class="queue-item-remove" data-qremove="${i}" aria-label="Remove ${escapeHtml(item.name)}">×</button>
        <span class="queue-item-badge">${item.width}×${item.height}</span>
      </div>
    `).join('');
  }

  async function updatePreview() {
    const item = activeImage();
    if (!item) return;

    const token = ++lastRenderToken;

    // Special Stage Views
    if (state.tool === 'pdf') {
      renderPdfStage();
      el.statOriginal.textContent = `${state.images.length} page${state.images.length > 1 ? 's' : ''}`;
      el.statOutput.textContent = state.pdf.pageSize.toUpperCase() + (state.pdf.pageSize === 'fit' ? '' : ` • ${state.pdf.orientation}`);
      el.statSavings.textContent = 'Ready to build';
      return;
    }

    if (state.tool === 'crop') {
      renderCropStage(item);
      const cw = Math.round(state.crop.w * item.width);
      const ch = Math.round(state.crop.h * item.height);
      el.statOriginal.textContent = `${item.width}×${item.height} px • ${fmtBytes(item.origSize)}`;
      el.statOutput.textContent = `${cw}×${ch} px`;
      el.statSavings.textContent = `${Math.round(state.crop.w * state.crop.h * 100)}% kept`;
      return;
    }

    if (state.tool === 'picker') {
      renderPickerStage(item);
      el.statOriginal.textContent = `${item.width}×${item.height} px`;
      el.statOutput.textContent = state.picker.hex.toUpperCase();
      el.statSavings.textContent = 'Click any pixel';
      return;
    }

    // Standard Processed Preview
    try {
      const res = await processImageItem(item, state.tool);
      if (token !== lastRenderToken || !res || !res.blob) return;

      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      state.previewBlob = res.blob;
      state.previewUrl = URL.createObjectURL(res.blob);

      if (state.tool === 'compress') {
        renderCompareStage(item.src, state.previewUrl);
      } else {
        el.canvasArea.innerHTML = `
          <div class="preview-container">
            <img src="${state.previewUrl}" alt="Processed preview of ${escapeHtml(item.name)}">
          </div>
        `;
      }

      el.statOriginal.textContent = `${item.width}×${item.height} • ${fmtBytes(item.origSize)}`;
      el.statOutput.textContent = `${res.width}×${res.height} • ${fmtBytes(res.blob.size)}`;

      const diff = item.origSize - res.blob.size;
      const pct = item.origSize > 0 ? Math.round((diff / item.origSize) * 100) : 0;
      if (diff > 0) {
        el.statSavings.textContent = `−${pct}% (${fmtBytes(diff)} saved)`;
        el.statSavings.parentElement.classList.add('highlight');
      } else if (diff < 0) {
        el.statSavings.textContent = `+${Math.abs(pct)}% larger`;
        el.statSavings.parentElement.classList.remove('highlight');
      } else {
        el.statSavings.textContent = 'Same size';
        el.statSavings.parentElement.classList.remove('highlight');
      }
    } catch (err) {
      console.error(err);
      toast('Error processing image preview.', 'error');
    }
  }

  /* ------------------------------------------------------------------------
     Special Interactive Stage Views
     ------------------------------------------------------------------------ */
  function renderCompareStage(origSrc, newSrc) {
    el.canvasArea.innerHTML = `
      <div class="compare-box" id="compareBox">
        <img src="${origSrc}" alt="Original image">
        <div class="compare-after-wrap" id="compareAfterWrap" style="clip-path: inset(0 0 0 ${state.compareSplit}%);">
          <img src="${newSrc}" alt="Compressed image">
        </div>
        <div class="compare-divider" id="compareDivider" style="left: ${state.compareSplit}%;">
          <div class="compare-knob">⇄</div>
        </div>
        <span class="compare-tag left">Original</span>
        <span class="compare-tag right">Compressed</span>
      </div>
    `;
    const box = document.getElementById('compareBox');
    const afterWrap = document.getElementById('compareAfterWrap');
    const divider = document.getElementById('compareDivider');
    if (!box) return;

    let dragging = false;
    const setSplit = (clientX) => {
      const rect = box.getBoundingClientRect();
      const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      state.compareSplit = pct;
      afterWrap.style.clipPath = `inset(0 0 0 ${pct}%)`;
      divider.style.left = `${pct}%`;
    };

    box.addEventListener('pointerdown', (e) => { dragging = true; setSplit(e.clientX); box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', (e) => { if (dragging) setSplit(e.clientX); });
    box.addEventListener('pointerup', () => { dragging = false; });
    box.addEventListener('pointercancel', () => { dragging = false; });
  }

  function renderCropStage(item) {
    el.canvasArea.innerHTML = `
      <div class="crop-wrapper" id="cropWrapper">
        <img src="${item.src}" id="cropImg" alt="Crop source image">
        <div class="crop-box" id="cropBox">
          <div class="crop-grid"></div>
          <div class="crop-handle nw" data-h="nw"></div>
          <div class="crop-handle ne" data-h="ne"></div>
          <div class="crop-handle sw" data-h="sw"></div>
          <div class="crop-handle se" data-h="se"></div>
          <div class="crop-handle n" data-h="n"></div>
          <div class="crop-handle s" data-h="s"></div>
          <div class="crop-handle e" data-h="e"></div>
          <div class="crop-handle w" data-h="w"></div>
          <div class="crop-dims-tag" id="cropDimsTag"></div>
        </div>
      </div>
    `;

    const img = document.getElementById('cropImg');
    const box = document.getElementById('cropBox');
    const tag = document.getElementById('cropDimsTag');
    const wrap = document.getElementById('cropWrapper');

    const syncBox = () => {
      const c = state.crop;
      box.style.left = (c.x * 100) + '%';
      box.style.top = (c.y * 100) + '%';
      box.style.width = (c.w * 100) + '%';
      box.style.height = (c.h * 100) + '%';
      const cw = Math.round(c.w * item.width);
      const ch = Math.round(c.h * item.height);
      tag.textContent = `${cw} × ${ch} px`;
      el.statOutput.textContent = `${cw}×${ch} px`;
      el.statSavings.textContent = `${Math.round(c.w * c.h * 100)}% kept`;
    };
    syncBox();

    let dragState = null;

    box.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const handle = e.target.dataset.h || 'move';
      const rect = img.getBoundingClientRect();
      dragState = {
        handle,
        startX: e.clientX,
        startY: e.clientY,
        rectW: rect.width,
        rectH: rect.height,
        orig: { ...state.crop }
      };
      wrap.setPointerCapture(e.pointerId);
    });

    wrap.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const dx = (e.clientX - dragState.startX) / dragState.rectW;
      const dy = (e.clientY - dragState.startY) / dragState.rectH;
      const o = dragState.orig;
      const minS = 0.05;
      let { x, y, w, h } = o;

      if (dragState.handle === 'move') {
        x = Math.max(0, Math.min(1 - w, o.x + dx));
        y = Math.max(0, Math.min(1 - h, o.y + dy));
      } else {
        const hh = dragState.handle;
        if (hh.includes('e')) w = Math.max(minS, Math.min(1 - o.x, o.w + dx));
        if (hh.includes('s')) h = Math.max(minS, Math.min(1 - o.y, o.h + dy));
        if (hh.includes('w')) {
          const nw = Math.max(minS, Math.min(o.x + o.w, o.w - dx));
          x = o.x + (o.w - nw);
          w = nw;
        }
        if (hh.includes('n')) {
          const nh = Math.max(minS, Math.min(o.y + o.h, o.h - dy));
          y = o.y + (o.h - nh);
          h = nh;
        }

        // Apply aspect lock if chosen
        const ratioVal = parseCropRatio(state.crop.ratio);
        if (ratioVal) {
          const imgRatio = item.width / item.height;
          const normRatio = ratioVal / imgRatio;
          if (hh.includes('e') || hh.includes('w')) {
            h = w / normRatio;
            if (y + h > 1) { h = 1 - y; w = h * normRatio; }
          } else {
            w = h * normRatio;
            if (x + w > 1) { w = 1 - x; h = w / normRatio; }
          }
        }
      }

      state.crop.x = x; state.crop.y = y; state.crop.w = w; state.crop.h = h;
      syncBox();
    });

    wrap.addEventListener('pointerup', () => { dragState = null; });
    wrap.addEventListener('pointercancel', () => { dragState = null; });
  }

  function parseCropRatio(key) {
    const map = {
      '1:1': 1, '4:3': 4 / 3, '16:9': 16 / 9,
      '9:16': 9 / 16, '4:5': 4 / 5, '3:2': 3 / 2, '35:45': 35 / 45
    };
    return map[key] || null;
  }

  function applyCropAspect(ratioKey) {
    state.crop.ratio = ratioKey;
    const item = activeImage();
    if (!item) return;
    const target = parseCropRatio(ratioKey);
    if (!target) {
      state.crop.x = 0.08; state.crop.y = 0.08; state.crop.w = 0.84; state.crop.h = 0.84;
      updatePreview();
      return;
    }
    const imgRatio = item.width / item.height;
    let cw, ch;
    if (target > imgRatio) {
      cw = 0.9;
      ch = (cw * imgRatio) / target;
    } else {
      ch = 0.9;
      cw = (ch * target) / imgRatio;
    }
    state.crop.w = Math.min(1, cw);
    state.crop.h = Math.min(1, ch);
    state.crop.x = (1 - state.crop.w) / 2;
    state.crop.y = (1 - state.crop.h) / 2;
    updatePreview();
  }

  function renderPickerStage(item) {
    el.canvasArea.innerHTML = `
      <div class="preview-container">
        <canvas id="pickerCanvas" class="picker-canvas"></canvas>
      </div>
    `;
    const canvas = document.getElementById('pickerCanvas');
    canvas.width = item.width;
    canvas.height = item.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(item.img, 0, 0);

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = Math.min(item.width - 1, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * item.width)));
      const py = Math.min(item.height - 1, Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * item.height)));
      const d = ctx.getImageData(px, py, 1, 1).data;
      setPickedColor(d[0], d[1], d[2]);
    });
  }

  function setPickedColor(r, g, b) {
    const toHex = (n) => n.toString(16).padStart(2, '0');
    const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    const rgb = `rgb(${r}, ${g}, ${b})`;

    // RGB to HSL
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
      else if (max === gn) h = ((bn - rn) / d + 2) / 6;
      else h = ((rn - gn) / d + 4) / 6;
    }
    const hsl = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;

    state.picker.hex = hex;
    state.picker.rgb = rgb;
    state.picker.hsl = hsl;
    if (!state.picker.history.includes(hex)) {
      state.picker.history.unshift(hex);
      state.picker.history = state.picker.history.slice(0, 12);
    }
    el.statOutput.textContent = hex.toUpperCase();
    renderSidebar();
  }

  function renderPdfStage() {
    el.canvasArea.innerHTML = `
      <div class="pdf-page-list">
        ${state.images.map((item, i) => `
          <div class="pdf-page-row">
            <span style="font-weight:700;color:var(--primary);min-width:26px;">#${i + 1}</span>
            <img src="${item.src}" alt="${escapeHtml(item.name)}">
            <div class="pdf-page-info">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${item.width} × ${item.height} px • ${fmtBytes(item.origSize)}</small>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-pdf-move="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''} title="Move Up">↑</button>
            <button type="button" class="btn btn-secondary btn-sm" data-pdf-move="${i}" data-dir="1" ${i === state.images.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
            <button type="button" class="btn btn-danger-soft btn-sm" data-qremove="${i}" title="Remove">×</button>
          </div>
        `).join('')}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Sidebar Controls Renderer for Each Tool
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const t = state.tool;
    const item = activeImage();
    let html = '';
    let footer = '';

    if (t === 'resize' || t === 'bulk') {
      const cfg = state.resize;
      const isBulk = t === 'bulk' || state.images.length > 1;
      html = `
        <div class="sidebar-title">
          <span>${t === 'bulk' ? '🗂️ Bulk Resize Settings' : '📐 Resize Settings'}</span>
        </div>

        <div class="seg-tabs">
          <button type="button" class="seg-tab${cfg.mode === 'size' ? ' active' : ''}" data-rmode="size">By Size</button>
          <button type="button" class="seg-tab${cfg.mode === 'percent' ? ' active' : ''}" data-rmode="percent">Percent</button>
          <button type="button" class="seg-tab${cfg.mode === 'kb' ? ' active' : ''}" data-rmode="kb">Target KB</button>
        </div>

        ${cfg.mode === 'size' ? `
          <div class="field-group">
            <label class="field-label" for="presetSelect">Social / Passport Preset</label>
            <select id="presetSelect" class="select">
              <option value="">— Choose a preset (optional) —</option>
              ${PRESETS.map((p) => `<option value="${p.id}">${p.label} (${p.w}×${p.h} ${p.unit})</option>`).join('')}
            </select>
          </div>

          <div class="field-row">
            <div class="field-group">
              <label class="field-label" for="resizeUnit">Unit</label>
              <select id="resizeUnit" class="select">
                <option value="px" ${cfg.unit === 'px' ? 'selected' : ''}>Pixels (px)</option>
                <option value="in" ${cfg.unit === 'in' ? 'selected' : ''}>Inches (in)</option>
                <option value="cm" ${cfg.unit === 'cm' ? 'selected' : ''}>Centimeters (cm)</option>
                <option value="mm" ${cfg.unit === 'mm' ? 'selected' : ''}>Millimeters (mm)</option>
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="resizeDpi">DPI ${cfg.unit === 'px' ? '(print)' : ''}</label>
              <select id="resizeDpi" class="select" ${cfg.unit === 'px' ? 'disabled' : ''}>
                ${[72, 96, 150, 300].map((d) => `<option value="${d}" ${cfg.dpi === d ? 'selected' : ''}>${d} DPI</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="field-row-lock">
            <div class="field-group">
              <label class="field-label" for="resizeWidth">Width (${cfg.unit})</label>
              <input type="number" id="resizeWidth" class="input" min="1" step="${cfg.unit === 'px' ? '1' : '0.1'}" value="${cfg.width}">
            </div>
            <button type="button" id="lockRatioBtn" class="lock-btn${cfg.lockRatio ? ' active' : ''}" title="Lock aspect ratio">
              ${cfg.lockRatio ? '🔒' : '🔓'}
            </button>
            <div class="field-group">
              <label class="field-label" for="resizeHeight">Height (${cfg.unit})</label>
              <input type="number" id="resizeHeight" class="input" min="1" step="${cfg.unit === 'px' ? '1' : '0.1'}" value="${cfg.height}">
            </div>
          </div>
          ${item ? `<div class="info-callout">Original: <strong>${item.width} × ${item.height} px</strong>${cfg.unit !== 'px' ? ` → Output: <strong>${unitToPx(cfg.width, cfg.unit, cfg.dpi)} × ${unitToPx(cfg.height, cfg.unit, cfg.dpi)} px</strong>` : ''}</div>` : ''}
        ` : ''}

        ${cfg.mode === 'percent' ? `
          <div class="field-group">
            <label class="field-label" for="percentSlider">Scale Percentage <span class="val" id="percentVal">${cfg.percent}%</span></label>
            <input type="range" id="percentSlider" min="5" max="250" value="${cfg.percent}">
          </div>
          <div class="quick-btn-grid">
            ${[25, 50, 75, 100, 125, 150, 200].map((p) => `<button type="button" class="mini-pill${cfg.percent === p ? ' active' : ''}" data-qpct="${p}">${p}%</button>`).join('')}
          </div>
        ` : ''}

        ${cfg.mode === 'kb' ? `
          <div class="field-group">
            <label class="field-label" for="targetKbInput">Maximum File Size (KB)</label>
            <input type="number" id="targetKbInput" class="input" min="5" max="10240" value="${cfg.targetKb}">
          </div>
          <div class="quick-btn-grid">
            ${[20, 30, 50, 100, 150, 200, 500].map((k) => `<button type="button" class="mini-pill${cfg.targetKb === k ? ' active' : ''}" data-qkb="${k}">${k} KB</button>`).join('')}
          </div>
          <div class="info-callout">Smart optimizer automatically adjusts JPEG/WebP quality (and gently scales down if needed) so your file stays <strong>under ${cfg.targetKb} KB</strong>.</div>
        ` : ''}

        <div class="divider"></div>

        <div class="field-group">
          <label class="field-label" for="resizeFormat">Export Format</label>
          <select id="resizeFormat" class="select">
            <option value="original" ${cfg.format === 'original' ? 'selected' : ''}>Original Format</option>
            <option value="image/jpeg" ${cfg.format === 'image/jpeg' ? 'selected' : ''}>JPG (best for photos / KB limit)</option>
            <option value="image/png" ${cfg.format === 'image/png' ? 'selected' : ''}>PNG (lossless / transparent)</option>
            <option value="image/webp" ${cfg.format === 'image/webp' ? 'selected' : ''}>WebP (smallest web size)</option>
          </select>
        </div>

        ${cfg.mode !== 'kb' && cfg.format !== 'image/png' ? `
          <div class="field-group">
            <label class="field-label" for="resizeQuality">Quality <span class="val" id="resizeQualityVal">${cfg.quality}%</span></label>
            <input type="range" id="resizeQuality" min="10" max="100" value="${cfg.quality}">
          </div>
        ` : ''}

        ${cfg.format === 'image/jpeg' ? `
          <div class="field-group">
            <label class="field-label" for="resizeBg">Background Fill (for transparent PNG)</label>
            <div class="color-input-wrap">
              <input type="color" id="resizeBg" value="${cfg.bgColor}">
              <span style="font-size:0.84rem;color:var(--text-muted);">${cfg.bgColor.toUpperCase()}</span>
            </div>
          </div>
        ` : ''}
      `;

      footer = `
        <button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">
          ⬇ Download ${isBulk ? 'Selected Image' : 'Resized Image'}
        </button>
        ${isBulk && state.images.length > 1 ? `
          <button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">
            📦 Download All ${state.images.length} Images (ZIP)
          </button>
        ` : ''}
      `;
    } else if (t === 'compress') {
      const cfg = state.compress;
      html = `
        <div class="sidebar-title"><span>🗜️ Compress Settings</span></div>
        <div class="seg-tabs two-col">
          <button type="button" class="seg-tab${cfg.mode === 'quality' ? ' active' : ''}" data-cmode="quality">Quality Slider</button>
          <button type="button" class="seg-tab${cfg.mode === 'kb' ? ' active' : ''}" data-cmode="kb">Target KB</button>
        </div>

        ${cfg.mode === 'quality' ? `
          <div class="field-group">
            <label class="field-label" for="compQuality">Compression Quality <span class="val" id="compQualityVal">${cfg.quality}%</span></label>
            <input type="range" id="compQuality" min="10" max="98" value="${cfg.quality}">
          </div>
          <div class="quick-btn-grid">
            ${[[40, 'Max Compress'], [65, 'Balanced'], [82, 'High Quality'], [92, 'Light']].map(([q, lbl]) => `
              <button type="button" class="mini-pill${cfg.quality === q ? ' active' : ''}" data-qcomp="${q}">${lbl} (${q}%)</button>
            `).join('')}
          </div>
        ` : `
          <div class="field-group">
            <label class="field-label" for="compTargetKb">Target Max File Size (KB)</label>
            <input type="number" id="compTargetKb" class="input" min="5" max="10240" value="${cfg.targetKb}">
          </div>
          <div class="quick-btn-grid">
            ${[20, 50, 100, 200, 500].map((k) => `<button type="button" class="mini-pill${cfg.targetKb === k ? ' active' : ''}" data-qckb="${k}">${k} KB</button>`).join('')}
          </div>
        `}

        <div class="field-group">
          <label class="field-label" for="compFormat">Output Format</label>
          <select id="compFormat" class="select">
            <option value="image/jpeg" ${cfg.format === 'image/jpeg' ? 'selected' : ''}>JPG (widest compatibility)</option>
            <option value="image/webp" ${cfg.format === 'image/webp' ? 'selected' : ''}>WebP (smallest size)</option>
          </select>
        </div>
        <div class="info-callout">Drag the <strong>⇄ slider</strong> on the image to compare original vs compressed quality live!</div>
      `;

      footer = `
        <button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Compressed Image</button>
        ${state.images.length > 1 ? `<button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">📦 Compress &amp; Download All (ZIP)</button>` : ''}
      `;
    } else if (t === 'crop') {
      const cfg = state.crop;
      html = `
        <div class="sidebar-title"><span>✂️ Crop Settings</span></div>
        <div class="field-group">
          <label class="field-label">Aspect Ratio Preset</label>
          <div class="quick-btn-grid">
            ${['free', '1:1', '4:3', '16:9', '9:16', '4:5', '3:2', '35:45'].map((r) => `
              <button type="button" class="mini-pill${cfg.ratio === r ? ' active' : ''}" data-crop-ratio="${r}">
                ${r === 'free' ? 'Free' : r === '35:45' ? 'Passport' : r}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="info-callout">Drag the white box to reposition or pull any corner/side handle to resize your crop area.</div>
        <div class="divider"></div>
        <div class="field-group">
          <label class="field-label" for="cropFormat">Export Format</label>
          <select id="cropFormat" class="select">
            <option value="original" ${cfg.format === 'original' ? 'selected' : ''}>Original Format</option>
            <option value="image/jpeg" ${cfg.format === 'image/jpeg' ? 'selected' : ''}>JPG</option>
            <option value="image/png" ${cfg.format === 'image/png' ? 'selected' : ''}>PNG</option>
            <option value="image/webp" ${cfg.format === 'image/webp' ? 'selected' : ''}>WebP</option>
          </select>
        </div>
      `;
      footer = `
        <button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Cropped Image</button>
        <button type="button" class="btn btn-secondary btn-block" id="applyCropInPlaceBtn">✓ Apply Crop &amp; Continue Editing</button>
      `;
    } else if (t === 'convert') {
      const cfg = state.convert;
      html = `
        <div class="sidebar-title"><span>🔁 Format Converter</span></div>
        <div class="field-group">
          <label class="field-label" for="convFormat">Convert To</label>
          <select id="convFormat" class="select">
            <option value="image/jpeg" ${cfg.format === 'image/jpeg' ? 'selected' : ''}>JPG / JPEG</option>
            <option value="image/png" ${cfg.format === 'image/png' ? 'selected' : ''}>PNG (Lossless)</option>
            <option value="image/webp" ${cfg.format === 'image/webp' ? 'selected' : ''}>WebP (Modern Web)</option>
            <option value="image/bmp" ${cfg.format === 'image/bmp' ? 'selected' : ''}>BMP (Bitmap)</option>
            <option value="image/x-icon" ${cfg.format === 'image/x-icon' ? 'selected' : ''}>ICO (Favicon)</option>
          </select>
        </div>
        ${cfg.format === 'image/x-icon' ? `
          <div class="field-group">
            <label class="field-label" for="icoSize">Icon Size</label>
            <select id="icoSize" class="select">
              ${[16, 32, 48, 64, 128, 256].map((s) => `<option value="${s}" ${cfg.icoSize === s ? 'selected' : ''}>${s} × ${s} px</option>`).join('')}
            </select>
          </div>
        ` : ''}
        ${cfg.format === 'image/jpeg' || cfg.format === 'image/webp' ? `
          <div class="field-group">
            <label class="field-label" for="convQuality">Quality <span class="val" id="convQualityVal">${cfg.quality}%</span></label>
            <input type="range" id="convQuality" min="15" max="100" value="${cfg.quality}">
          </div>
        ` : ''}
        ${cfg.format === 'image/jpeg' || cfg.format === 'image/bmp' ? `
          <div class="field-group">
            <label class="field-label" for="convBg">Background Color (for transparency)</label>
            <div class="color-input-wrap">
              <input type="color" id="convBg" value="${cfg.bgColor}">
              <span style="font-size:0.84rem;color:var(--text-muted);">${cfg.bgColor.toUpperCase()}</span>
            </div>
          </div>
        ` : ''}
      `;
      footer = `
        <button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download .${extFromMime(cfg.format).toUpperCase()}</button>
        ${state.images.length > 1 ? `<button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">📦 Convert &amp; Download All (ZIP)</button>` : ''}
      `;
    } else if (t === 'rotate') {
      const cfg = state.rotate;
      html = `
        <div class="sidebar-title"><span>🔄 Rotate &amp; Flip</span></div>
        <div class="field-group">
          <label class="field-label">Quick Rotate</label>
          <div class="field-row">
            <button type="button" class="btn btn-secondary" id="rotLeft90">↺ 90° Left</button>
            <button type="button" class="btn btn-secondary" id="rotRight90">↻ 90° Right</button>
          </div>
          <div class="field-row">
            <button type="button" class="btn btn-secondary" id="rot180">⟳ 180°</button>
            <button type="button" class="btn btn-secondary" id="rotReset">Reset</button>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Flip / Mirror</label>
          <div class="field-row">
            <button type="button" class="btn btn-secondary${cfg.flipH ? ' btn-primary' : ''}" id="flipHBtn">⇄ Flip H</button>
            <button type="button" class="btn btn-secondary${cfg.flipV ? ' btn-primary' : ''}" id="flipVBtn">⇅ Flip V</button>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label" for="customAngle">Fine Angle <span class="val" id="customAngleVal">${cfg.customAngle}°</span></label>
          <input type="range" id="customAngle" min="-45" max="45" value="${cfg.customAngle}">
        </div>
      `;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Rotated Image</button>`;
    } else if (t === 'pdf') {
      const cfg = state.pdf;
      html = `
        <div class="sidebar-title"><span>📄 PDF Export Settings</span></div>
        <div class="field-group">
          <label class="field-label" for="pdfPageSize">Page Size</label>
          <select id="pdfPageSize" class="select">
            <option value="a4" ${cfg.pageSize === 'a4' ? 'selected' : ''}>A4 (210 × 297 mm)</option>
            <option value="letter" ${cfg.pageSize === 'letter' ? 'selected' : ''}>US Letter (8.5 × 11 in)</option>
            <option value="fit" ${cfg.pageSize === 'fit' ? 'selected' : ''}>Fit to Image Size</option>
          </select>
        </div>
        ${cfg.pageSize !== 'fit' ? `
          <div class="field-group">
            <label class="field-label" for="pdfOrientation">Orientation</label>
            <select id="pdfOrientation" class="select">
              <option value="portrait" ${cfg.orientation === 'portrait' ? 'selected' : ''}>Portrait</option>
              <option value="landscape" ${cfg.orientation === 'landscape' ? 'selected' : ''}>Landscape</option>
            </select>
          </div>
        ` : ''}
        <div class="field-group">
          <label class="field-label" for="pdfMargin">Page Margin</label>
          <select id="pdfMargin" class="select">
            <option value="0" ${cfg.marginMm === 0 ? 'selected' : ''}>No Margin (0 mm)</option>
            <option value="10" ${cfg.marginMm === 10 ? 'selected' : ''}>Small (10 mm)</option>
            <option value="20" ${cfg.marginMm === 20 ? 'selected' : ''}>Large (20 mm)</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="pdfQuality">Image Quality <span class="val" id="pdfQualityVal">${cfg.quality}%</span></label>
          <input type="range" id="pdfQuality" min="40" max="98" value="${cfg.quality}">
        </div>
        <div class="info-callout">Use the ↑ ↓ buttons on the left to reorder pages before creating your PDF. Everything builds offline in your browser!</div>
      `;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadPdfBtn">📄 Create &amp; Download PDF (${state.images.length} page${state.images.length > 1 ? 's' : ''})</button>`;
    } else if (t === 'watermark') {
      const cfg = state.watermark;
      const positions = [['tl','↖'],['tc','↑'],['tr','↗'],['ml','←'],['mc','•'],['mr','→'],['bl','↙'],['bc','↓'],['br','↘']];
      html = `
        <div class="sidebar-title"><span>💧 Watermark Settings</span></div>
        <div class="field-group">
          <label class="field-label" for="wmText">Watermark Text</label>
          <input type="text" id="wmText" class="input" value="${escapeHtml(cfg.text)}" placeholder="Your brand or copyright">
        </div>
        <div class="field-row">
          <div class="field-group">
            <label class="field-label" for="wmSize">Size <span class="val" id="wmSizeVal">${cfg.fontSize}</span></label>
            <input type="range" id="wmSize" min="14" max="110" value="${cfg.fontSize}">
          </div>
          <div class="field-group">
            <label class="field-label" for="wmOpacity">Opacity <span class="val" id="wmOpacityVal">${cfg.opacity}%</span></label>
            <input type="range" id="wmOpacity" min="10" max="100" value="${cfg.opacity}">
          </div>
        </div>
        <div class="field-row">
          <div class="field-group">
            <label class="field-label" for="wmColor">Text Color</label>
            <div class="color-input-wrap">
              <input type="color" id="wmColor" value="${cfg.color}">
              <span style="font-size:0.82rem;color:var(--text-muted);">${cfg.color.toUpperCase()}</span>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="wmAngle">Angle <span class="val" id="wmAngleVal">${cfg.angle}°</span></label>
            <input type="range" id="wmAngle" min="-90" max="90" value="${cfg.angle}">
          </div>
        </div>
        <label class="check-row">
          <input type="checkbox" id="wmTiled" ${cfg.tiled ? 'checked' : ''}>
          Repeat watermark across entire image (tiled)
        </label>
        ${!cfg.tiled ? `
          <div class="field-group">
            <label class="field-label">Position</label>
            <div class="pos-grid">
              ${positions.map(([k, sym]) => `<button type="button" class="pos-btn${cfg.position === k ? ' active' : ''}" data-wmpos="${k}">${sym}</button>`).join('')}
            </div>
          </div>
        ` : ''}
      `;
      footer = `
        <button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Watermarked Image</button>
        ${state.images.length > 1 ? `<button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">📦 Watermark All (ZIP)</button>` : ''}
      `;
    } else if (t === 'filters') {
      const cfg = state.filters;
      html = `
        <div class="sidebar-title">
          <span>🎨 Photo Filters</span>
          <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Reset</button>
        </div>
        <div class="field-group">
          <label class="field-label">Quick Presets</label>
          <div class="quick-btn-grid">
            ${Object.entries(FILTER_PRESETS).map(([k, p]) => `
              <button type="button" class="mini-pill${cfg.preset === k ? ' active' : ''}" data-fpreset="${k}">${p.label}</button>
            `).join('')}
          </div>
        </div>
        ${[
          ['brightness', 'Brightness', 20, 200, '%'],
          ['contrast', 'Contrast', 20, 200, '%'],
          ['saturation', 'Saturation', 0, 250, '%'],
          ['blur', 'Blur', 0, 12, 'px'],
          ['grayscale', 'Grayscale', 0, 100, '%'],
          ['sepia', 'Sepia', 0, 100, '%'],
          ['invert', 'Invert', 0, 100, '%']
        ].map(([key, label, min, max, unit]) => `
          <div class="field-group">
            <label class="field-label" for="flt_${key}">${label} <span class="val" id="fltval_${key}">${cfg[key]}${unit}</span></label>
            <input type="range" id="flt_${key}" data-fkey="${key}" data-funit="${unit}" min="${min}" max="${max}" value="${cfg[key]}">
          </div>
        `).join('')}
      `;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Filtered Image</button>`;
    } else if (t === 'picker') {
      const p = state.picker;
      html = `
        <div class="sidebar-title"><span>🧪 Color Picker</span></div>
        <div class="color-preview-big" style="background:${p.hex};"></div>
        <div class="color-code-row">
          <span>HEX</span>
          <code>${p.hex.toUpperCase()}</code>
          <button type="button" class="mini-pill" data-copy="${p.hex.toUpperCase()}">Copy</button>
        </div>
        <div class="color-code-row">
          <span>RGB</span>
          <code>${p.rgb}</code>
          <button type="button" class="mini-pill" data-copy="${p.rgb}">Copy</button>
        </div>
        <div class="color-code-row">
          <span>HSL</span>
          <code>${p.hsl}</code>
          <button type="button" class="mini-pill" data-copy="${p.hsl}">Copy</button>
        </div>
        <div class="field-group">
          <label class="field-label">Recent Picked Colors</label>
          <div class="palette-swatches">
            ${p.history.map((c) => `<button type="button" class="swatch-dot" style="background:${c};" data-copy="${c.toUpperCase()}" title="Copy ${c.toUpperCase()}"></button>`).join('')}
          </div>
        </div>
        <div class="info-callout">Click anywhere on the image to sample a pixel color. Click any swatch to copy its HEX code!</div>
      `;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" data-copy="${p.hex.toUpperCase()}">Copy ${p.hex.toUpperCase()}</button>`;
    }

    el.sidebarControls.innerHTML = html;
    el.sidebarFooter.innerHTML = footer;
    bindSidebarEvents();
  }

  /* ------------------------------------------------------------------------
     Bind Dynamic Sidebar Control Events
     ------------------------------------------------------------------------ */
  function bindSidebarEvents() {
    const q = (id) => document.getElementById(id);

    // Resize Controls
    el.sidebarControls.querySelectorAll('[data-rmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resize.mode = btn.dataset.rmode;
        if (state.resize.mode === 'kb' && (state.resize.format === 'original' || state.resize.format === 'image/png')) {
          state.resize.format = 'image/jpeg';
        }
        renderSidebar();
        debouncePreview(40);
      });
    });

    if (q('presetSelect')) {
      q('presetSelect').addEventListener('change', (e) => {
        if (e.target.value) applyPreset(e.target.value);
      });
    }

    if (q('resizeUnit')) {
      q('resizeUnit').addEventListener('change', (e) => {
        const oldUnit = state.resize.unit;
        const newUnit = e.target.value;
        const pxW = unitToPx(state.resize.width, oldUnit, state.resize.dpi);
        const pxH = unitToPx(state.resize.height, oldUnit, state.resize.dpi);
        state.resize.unit = newUnit;
        state.resize.width = pxToUnit(pxW, newUnit, state.resize.dpi);
        state.resize.height = pxToUnit(pxH, newUnit, state.resize.dpi);
        renderSidebar();
        debouncePreview(60);
      });
    }

    if (q('resizeDpi')) {
      q('resizeDpi').addEventListener('change', (e) => {
        state.resize.dpi = parseInt(e.target.value, 10) || 300;
        renderSidebar();
        debouncePreview(60);
      });
    }

    if (q('lockRatioBtn')) {
      q('lockRatioBtn').addEventListener('click', () => {
        state.resize.lockRatio = !state.resize.lockRatio;
        renderSidebar();
      });
    }

    if (q('resizeWidth')) {
      q('resizeWidth').addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (!val || val <= 0) return;
        state.resize.width = val;
        const item = activeImage();
        if (state.resize.lockRatio && item) {
          const newH = val * (item.height / item.width);
          state.resize.height = state.resize.unit === 'px' ? Math.max(1, Math.round(newH)) : +newH.toFixed(2);
          if (q('resizeHeight')) q('resizeHeight').value = state.resize.height;
        }
        debouncePreview();
      });
    }

    if (q('resizeHeight')) {
      q('resizeHeight').addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (!val || val <= 0) return;
        state.resize.height = val;
        const item = activeImage();
        if (state.resize.lockRatio && item) {
          const newW = val * (item.width / item.height);
          state.resize.width = state.resize.unit === 'px' ? Math.max(1, Math.round(newW)) : +newW.toFixed(2);
          if (q('resizeWidth')) q('resizeWidth').value = state.resize.width;
        }
        debouncePreview();
      });
    }

    if (q('percentSlider')) {
      q('percentSlider').addEventListener('input', (e) => {
        state.resize.percent = parseInt(e.target.value, 10);
        if (q('percentVal')) q('percentVal').textContent = state.resize.percent + '%';
        debouncePreview();
      });
    }

    el.sidebarControls.querySelectorAll('[data-qpct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resize.percent = parseInt(btn.dataset.qpct, 10);
        renderSidebar();
        debouncePreview(40);
      });
    });

    if (q('targetKbInput')) {
      q('targetKbInput').addEventListener('input', (e) => {
        state.resize.targetKb = Math.max(5, parseInt(e.target.value, 10) || 50);
        debouncePreview(220);
      });
    }

    el.sidebarControls.querySelectorAll('[data-qkb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resize.targetKb = parseInt(btn.dataset.qkb, 10);
        renderSidebar();
        debouncePreview(40);
      });
    });

    if (q('resizeFormat')) {
      q('resizeFormat').addEventListener('change', (e) => {
        state.resize.format = e.target.value;
        renderSidebar();
        debouncePreview(40);
      });
    }

    if (q('resizeQuality')) {
      q('resizeQuality').addEventListener('input', (e) => {
        state.resize.quality = parseInt(e.target.value, 10);
        if (q('resizeQualityVal')) q('resizeQualityVal').textContent = state.resize.quality + '%';
        debouncePreview();
      });
    }

    if (q('resizeBg')) {
      q('resizeBg').addEventListener('input', (e) => {
        state.resize.bgColor = e.target.value;
        debouncePreview();
      });
    }

    // Compress Controls
    el.sidebarControls.querySelectorAll('[data-cmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.compress.mode = btn.dataset.cmode;
        renderSidebar();
        debouncePreview(40);
      });
    });
    if (q('compQuality')) {
      q('compQuality').addEventListener('input', (e) => {
        state.compress.quality = parseInt(e.target.value, 10);
        if (q('compQualityVal')) q('compQualityVal').textContent = state.compress.quality + '%';
        debouncePreview();
      });
    }
    el.sidebarControls.querySelectorAll('[data-qcomp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.compress.quality = parseInt(btn.dataset.qcomp, 10);
        renderSidebar();
        debouncePreview(40);
      });
    });
    if (q('compTargetKb')) {
      q('compTargetKb').addEventListener('input', (e) => {
        state.compress.targetKb = Math.max(5, parseInt(e.target.value, 10) || 100);
        debouncePreview(220);
      });
    }
    el.sidebarControls.querySelectorAll('[data-qckb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.compress.targetKb = parseInt(btn.dataset.qckb, 10);
        renderSidebar();
        debouncePreview(40);
      });
    });
    if (q('compFormat')) {
      q('compFormat').addEventListener('change', (e) => {
        state.compress.format = e.target.value;
        debouncePreview(40);
      });
    }

    // Crop Controls
    el.sidebarControls.querySelectorAll('[data-crop-ratio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyCropAspect(btn.dataset.cropRatio);
        renderSidebar();
      });
    });
    if (q('cropFormat')) {
      q('cropFormat').addEventListener('change', (e) => { state.crop.format = e.target.value; });
    }
    if (q('applyCropInPlaceBtn')) {
      q('applyCropInPlaceBtn').addEventListener('click', async () => {
        const item = activeImage();
        if (!item) return;
        const res = await processImageItem(item, 'crop');
        const url = URL.createObjectURL(res.blob);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(item.src);
          item.img = img;
          item.src = url;
          item.width = img.naturalWidth;
          item.height = img.naturalHeight;
          item.origSize = res.blob.size;
          state.crop.x = 0.08; state.crop.y = 0.08; state.crop.w = 0.84; state.crop.h = 0.84;
          initResizeDimsFromActive();
          setTool('resize');
          toast('Crop applied! Now resize or download.', 'success');
        };
        img.src = url;
      });
    }

    // Convert Controls
    if (q('convFormat')) {
      q('convFormat').addEventListener('change', (e) => {
        state.convert.format = e.target.value;
        renderSidebar();
        debouncePreview(40);
      });
    }
    if (q('icoSize')) {
      q('icoSize').addEventListener('change', (e) => {
        state.convert.icoSize = parseInt(e.target.value, 10) || 64;
        debouncePreview(40);
      });
    }
    if (q('convQuality')) {
      q('convQuality').addEventListener('input', (e) => {
        state.convert.quality = parseInt(e.target.value, 10);
        if (q('convQualityVal')) q('convQualityVal').textContent = state.convert.quality + '%';
        debouncePreview();
      });
    }
    if (q('convBg')) {
      q('convBg').addEventListener('input', (e) => {
        state.convert.bgColor = e.target.value;
        debouncePreview();
      });
    }

    // Rotate Controls
    if (q('rotLeft90')) q('rotLeft90').addEventListener('click', () => { state.rotate.deg = (state.rotate.deg - 90) % 360; debouncePreview(20); });
    if (q('rotRight90')) q('rotRight90').addEventListener('click', () => { state.rotate.deg = (state.rotate.deg + 90) % 360; debouncePreview(20); });
    if (q('rot180')) q('rot180').addEventListener('click', () => { state.rotate.deg = (state.rotate.deg + 180) % 360; debouncePreview(20); });
    if (q('rotReset')) q('rotReset').addEventListener('click', () => { state.rotate.deg = 0; state.rotate.customAngle = 0; state.rotate.flipH = false; state.rotate.flipV = false; renderSidebar(); debouncePreview(20); });
    if (q('flipHBtn')) q('flipHBtn').addEventListener('click', () => { state.rotate.flipH = !state.rotate.flipH; renderSidebar(); debouncePreview(20); });
    if (q('flipVBtn')) q('flipVBtn').addEventListener('click', () => { state.rotate.flipV = !state.rotate.flipV; renderSidebar(); debouncePreview(20); });
    if (q('customAngle')) {
      q('customAngle').addEventListener('input', (e) => {
        state.rotate.customAngle = parseInt(e.target.value, 10);
        if (q('customAngleVal')) q('customAngleVal').textContent = state.rotate.customAngle + '°';
        debouncePreview();
      });
    }

    // PDF Controls
    if (q('pdfPageSize')) q('pdfPageSize').addEventListener('change', (e) => { state.pdf.pageSize = e.target.value; renderSidebar(); updatePreview(); });
    if (q('pdfOrientation')) q('pdfOrientation').addEventListener('change', (e) => { state.pdf.orientation = e.target.value; updatePreview(); });
    if (q('pdfMargin')) q('pdfMargin').addEventListener('change', (e) => { state.pdf.marginMm = parseInt(e.target.value, 10) || 0; });
    if (q('pdfQuality')) {
      q('pdfQuality').addEventListener('input', (e) => {
        state.pdf.quality = parseInt(e.target.value, 10);
        if (q('pdfQualityVal')) q('pdfQualityVal').textContent = state.pdf.quality + '%';
      });
    }
    if (q('downloadPdfBtn')) {
      q('downloadPdfBtn').addEventListener('click', async () => {
        const btn = q('downloadPdfBtn');
        btn.disabled = true;
        btn.textContent = 'Building PDF...';
        try {
          const pdfBlob = await buildPDFFromImages(state.images, state.pdf);
          downloadBlob(pdfBlob, 'next-page-resize-document.pdf');
          toast(`PDF created (${fmtBytes(pdfBlob.size)})!`, 'success');
        } catch (err) {
          console.error(err);
          toast('Failed to generate PDF.', 'error');
        } finally {
          btn.disabled = false;
          btn.textContent = `📄 Create & Download PDF (${state.images.length} page${state.images.length > 1 ? 's' : ''})`;
        }
      });
    }

    // Watermark Controls
    if (q('wmText')) q('wmText').addEventListener('input', (e) => { state.watermark.text = e.target.value; debouncePreview(); });
    if (q('wmSize')) q('wmSize').addEventListener('input', (e) => { state.watermark.fontSize = parseInt(e.target.value, 10); q('wmSizeVal').textContent = state.watermark.fontSize; debouncePreview(); });
    if (q('wmOpacity')) q('wmOpacity').addEventListener('input', (e) => { state.watermark.opacity = parseInt(e.target.value, 10); q('wmOpacityVal').textContent = state.watermark.opacity + '%'; debouncePreview(); });
    if (q('wmColor')) q('wmColor').addEventListener('input', (e) => { state.watermark.color = e.target.value; debouncePreview(); });
    if (q('wmAngle')) q('wmAngle').addEventListener('input', (e) => { state.watermark.angle = parseInt(e.target.value, 10); q('wmAngleVal').textContent = state.watermark.angle + '°'; debouncePreview(); });
    if (q('wmTiled')) q('wmTiled').addEventListener('change', (e) => { state.watermark.tiled = e.target.checked; renderSidebar(); debouncePreview(30); });
    el.sidebarControls.querySelectorAll('[data-wmpos]').forEach((btn) => {
      btn.addEventListener('click', () => { state.watermark.position = btn.dataset.wmpos; renderSidebar(); debouncePreview(30); });
    });

    // Filters Controls
    el.sidebarControls.querySelectorAll('[data-fpreset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.fpreset;
        Object.assign(state.filters, FILTER_PRESETS[key], { preset: key });
        renderSidebar();
        debouncePreview(30);
      });
    });
    el.sidebarControls.querySelectorAll('[data-fkey]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const k = e.target.dataset.fkey;
        const unit = e.target.dataset.funit;
        state.filters[k] = parseInt(e.target.value, 10);
        state.filters.preset = '';
        const lbl = q('fltval_' + k);
        if (lbl) lbl.textContent = state.filters[k] + unit;
        debouncePreview();
      });
    });
    if (q('resetFiltersBtn')) {
      q('resetFiltersBtn').addEventListener('click', () => {
        Object.assign(state.filters, FILTER_PRESETS.original, { preset: 'original' });
        renderSidebar();
        debouncePreview(30);
      });
    }

    // Copy buttons (Color Picker)
    document.querySelectorAll('#sidebarControls [data-copy], #sidebarFooter [data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          toast(`Copied ${val}`, 'success');
        } catch {
          toast(`Color: ${val}`, 'info');
        }
      });
    });

    // Download Single Button
    if (q('downloadCurrentBtn')) {
      q('downloadCurrentBtn').addEventListener('click', async () => {
        const item = activeImage();
        if (!item) return;
        const btn = q('downloadCurrentBtn');
        const oldText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Preparing...';
        try {
          const res = await processImageItem(item, state.tool);
          const fname = `${baseFileName(item.name)}-nextpageresize.${extFromMime(res.mime)}`;
          downloadBlob(res.blob, fname);
          toast(`Downloaded ${fname} (${fmtBytes(res.blob.size)})`, 'success');
        } catch (err) {
          console.error(err);
          toast('Download failed. Please try again.', 'error');
        } finally {
          btn.disabled = false;
          btn.textContent = oldText;
        }
      });
    }

    // Download All (ZIP)
    if (q('downloadAllZipBtn')) {
      q('downloadAllZipBtn').addEventListener('click', async () => {
        const btn = q('downloadAllZipBtn');
        const oldText = btn.textContent;
        btn.disabled = true;
        btn.textContent = `Processing 0/${state.images.length}...`;
        try {
          const hasZip = typeof window.JSZip !== 'undefined';
          const zip = hasZip ? new window.JSZip() : null;

          for (let i = 0; i < state.images.length; i++) {
            const item = state.images[i];
            btn.textContent = `Processing ${i + 1}/${state.images.length}...`;
            const res = await processImageItem(item, state.tool);
            const fname = `${baseFileName(item.name)}-${i + 1}.${extFromMime(res.mime)}`;
            if (zip) {
              zip.file(fname, res.blob);
            } else {
              downloadBlob(res.blob, fname);
            }
          }

          if (zip) {
            const zipBlob = await zip.generateAsync({ type: 'blob' });
            downloadBlob(zipBlob, 'next-page-resize-images.zip');
            toast(`Downloaded ZIP (${state.images.length} images)!`, 'success');
          } else {
            toast(`Downloaded ${state.images.length} images!`, 'success');
          }
        } catch (err) {
          console.error(err);
          toast('Bulk download failed.', 'error');
        } finally {
          btn.disabled = false;
          btn.textContent = oldText;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Modals (About / Privacy / Terms / Contact)
     ------------------------------------------------------------------------ */
  const MODAL_CONTENT = {
    about: {
      title: 'About Next Page Resize',
      html: `
        <p><strong>Next Page Resize</strong> is a fast, free, privacy-first online image toolbox built for students, creators, developers, and everyday users.</p>
        <p>Unlike cloud upload websites, every tool runs 100% locally inside your web browser. You never have to sign up, log in, or worry about watermarks or server retention.</p>
      `
    },
    privacy: {
      title: 'Privacy Policy',
      html: `
        <p><strong>Your files never leave your device.</strong></p>
        <p>All image resizing, compressing, cropping, format converting, watermarking, filtering, color picking, and PDF generation run exclusively in your browser using HTML5 Canvas and JavaScript.</p>
        <p>We do not require accounts, passwords, or logins. Only basic browser preference data (such as your Light/Dark mode choice) is stored locally in your device's <code>localStorage</code>.</p>
      `
    },
    terms: {
      title: 'Terms of Use',
      html: `
        <p>Next Page Resize is provided free of charge, as-is, for personal and commercial image editing.</p>
        <p>You retain 100% ownership and copyright of every image you process. Please ensure you have permission to edit images you work with.</p>
      `
    },
    contact: {
      title: 'Contact Next Page Resize',
      html: `
        <p>Have a suggestion, bug report, or feature request? Reach out to the site owner via email or your GitHub repository issues page.</p>
        <p><strong>Website:</strong> <a href="https://imgresizer.github.io/resizersite/" target="_blank" rel="noopener" style="color:var(--primary);text-decoration:underline;">https://imgresizer.github.io/resizersite/</a></p>
        <p><strong>GitHub:</strong> <a href="https://github.com/imgresizer/resizersite" target="_blank" rel="noopener" style="color:var(--primary);text-decoration:underline;">https://github.com/imgresizer/resizersite</a></p>
        <p><strong>Email:</strong> <em>Replace with your contact email (e.g. contact@yourdomain.com)</em></p>
      `
    }
  };

  function openModal(key) {
    const m = MODAL_CONTENT[key];
    if (!m) return;
    el.modalTitle.textContent = m.title;
    el.modalBody.innerHTML = m.html;
    el.infoModal.classList.remove('hidden');
  }

  function closeModal() {
    el.infoModal.classList.add('hidden');
  }

  function openMobileDrawer() {
    el.mobileDrawer.classList.remove('hidden');
    el.mobileDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeMobileDrawer() {
    el.mobileDrawer.classList.add('hidden');
    el.mobileDrawer.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
    // Theme Toggle
    el.themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Mobile Drawer
    el.mobileMenuBtn.addEventListener('click', openMobileDrawer);
    el.closeMobileDrawerBtn.addEventListener('click', closeMobileDrawer);
    el.mobileDrawer.addEventListener('click', (e) => { if (e.target === el.mobileDrawer) closeMobileDrawer(); });
    el.mobileToolSearch.addEventListener('input', (e) => renderMobileToolList(e.target.value));

    // Modal
    el.closeModalBtn.addEventListener('click', closeModal);
    el.infoModal.addEventListener('click', (e) => { if (e.target === el.infoModal) closeModal(); });

    // Delegated clicks for data-tool, data-preset-id, data-quick-preset, data-quick-kb, data-modal, data-go-home
    document.addEventListener('click', (e) => {
      const toolBtn = e.target.closest('[data-tool]');
      if (toolBtn) {
        e.preventDefault();
        const shouldScroll = !toolBtn.closest('.tool-tabs-bar');
        setTool(toolBtn.dataset.tool, { presetFormat: toolBtn.dataset.presetFormat, scroll: shouldScroll });
        return;
      }

      const presetBtn = e.target.closest('[data-preset-id]');
      if (presetBtn) { applyPreset(presetBtn.dataset.presetId); return; }

      const qPreset = e.target.closest('[data-quick-preset]');
      if (qPreset) { e.stopPropagation(); applyPreset(qPreset.dataset.quickPreset); return; }

      const qKb = e.target.closest('[data-quick-kb]');
      if (qKb) { e.stopPropagation(); applyTargetKbPreset(parseInt(qKb.dataset.quickKb, 10)); return; }

      const modalBtn = e.target.closest('[data-modal]');
      if (modalBtn) { openModal(modalBtn.dataset.modal); return; }

      const homeBtn = e.target.closest('[data-go-home]');
      if (homeBtn) { window.scrollTo({ top: 0, behavior: 'smooth' }); }

      // Close search dropdown when clicking outside
      if (!e.target.closest('#toolSearchWrap')) {
        el.searchResultsDropdown.classList.add('hidden');
      }
    });

    // Header Search
    el.toolSearchInput.addEventListener('input', (e) => runToolSearch(e.target.value));
    el.toolSearchInput.addEventListener('focus', (e) => { if (e.target.value.trim()) runToolSearch(e.target.value); });
    el.searchResultsDropdown.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (!item) return;
      const type = item.dataset.stype;
      if (type === 'tool') setTool(item.dataset.sid, { scroll: true });
      else if (type === 'preset') applyPreset(item.dataset.sid);
      else if (type === 'kb') applyTargetKbPreset(parseInt(item.dataset.skb, 10));
      el.searchResultsDropdown.classList.add('hidden');
      el.toolSearchInput.value = '';
    });

    // Keyboard Shortcuts: '/' or Ctrl+K to focus search, Esc to close modals/drawer
    document.addEventListener('keydown', (e) => {
      if ((e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) ||
          ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        el.toolSearchInput.focus();
      }
      if (e.key === 'Escape') {
        closeModal();
        closeMobileDrawer();
        el.searchResultsDropdown.classList.add('hidden');
      }
    });

    // Upload triggers
    el.selectImagesBtn.addEventListener('click', (e) => { e.stopPropagation(); el.fileInput.click(); });
    el.trySampleBtn.addEventListener('click', (e) => { e.stopPropagation(); generateSampleImage(); });
    el.addMoreBtn.addEventListener('click', () => el.fileInput.click());
    el.dropzone.addEventListener('click', () => el.fileInput.click());
    el.dropzone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.fileInput.click(); } });

    el.fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length) loadFiles(e.target.files);
      el.fileInput.value = '';
    });

    // Drag & Drop
    ['dragenter', 'dragover'].forEach((ev) => {
      el.dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        el.dropzone.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      el.dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        el.dropzone.classList.remove('drag-over');
      });
    });
    el.dropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer && e.dataTransfer.files.length) loadFiles(e.dataTransfer.files);
    });

    // Allow dropping more images onto active workspace too
    el.editorShell.addEventListener('dragover', (e) => e.preventDefault());
    el.editorShell.addEventListener('drop', (e) => {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files.length) loadFiles(e.dataTransfer.files);
    });

    // Paste from clipboard (Ctrl+V)
    document.addEventListener('paste', (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      const imgs = [];
      for (const it of items) {
        if (it.type.startsWith('image/')) {
          const f = it.getAsFile();
          if (f) imgs.push(f);
        }
      }
      if (imgs.length) {
        loadFiles(imgs);
        document.getElementById('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // Stage toolbar quick actions
    el.quickRotateLeftBtn.addEventListener('click', () => bakeTransformOnActive(-90));
    el.quickRotateRightBtn.addEventListener('click', () => bakeTransformOnActive(90));
    el.quickFlipHBtn.addEventListener('click', () => bakeTransformOnActive(0, true));
    el.clearAllBtn.addEventListener('click', () => {
      state.images.forEach((im) => URL.revokeObjectURL(im.src));
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      state.images = [];
      state.activeIdx = 0;
      state.previewBlob = null;
      state.previewUrl = null;
      state.rotate = { ...state.rotate, deg: 0, customAngle: 0, flipH: false, flipV: false };
      renderWorkspace();
      toast('Workspace cleared.');
    });

    // Queue strip & PDF reorder clicks
    el.editorShell.addEventListener('click', (e) => {
      const remBtn = e.target.closest('[data-qremove]');
      if (remBtn) {
        e.stopPropagation();
        const idx = parseInt(remBtn.dataset.qremove, 10);
        const removed = state.images.splice(idx, 1)[0];
        if (removed) URL.revokeObjectURL(removed.src);
        if (state.activeIdx >= state.images.length) state.activeIdx = Math.max(0, state.images.length - 1);
        renderWorkspace();
        return;
      }

      const moveBtn = e.target.closest('[data-pdf-move]');
      if (moveBtn) {
        const idx = parseInt(moveBtn.dataset.pdfMove, 10);
        const dir = parseInt(moveBtn.dataset.dir, 10);
        const target = idx + dir;
        if (target >= 0 && target < state.images.length) {
          const tmp = state.images[idx];
          state.images[idx] = state.images[target];
          state.images[target] = tmp;
          renderWorkspace();
        }
        return;
      }

      const qItem = e.target.closest('[data-qidx]');
      if (qItem) {
        state.activeIdx = parseInt(qItem.dataset.qidx, 10);
        if (state.tool === 'resize') initResizeDimsFromActive();
        renderWorkspace();
      }
    });

    // Hash routing support
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (TOOLS.some((t) => t.id === h)) setTool(h);
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    renderStaticUI();
    bindGlobalEvents();

    const initialHash = window.location.hash.replace('#', '');
    if (TOOLS.some((t) => t.id === initialHash)) {
      setTool(initialHash);
    }
  }

  init();
})();
