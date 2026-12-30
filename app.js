/* ==========================================================================
   Next Page Resize — Clean Dark Image Tools Engine
   100% Client-Side Processing | Zero Server Uploads | Simple Screenshot UI
   ========================================================================== */
(() => {
  'use strict';

  const TOOLS = [
    {
      id: 'resize',
      name: 'Image Resizer',
      icon: '📐',
      heroTitle: 'Image Resizer',
      heroSub: 'Easily resize images online for free.',
      desc: 'Resize JPG, PNG, or WebP by px, cm, mm, in, %, or target KB.',
      keywords: ['resize', 'resizer', 'width', 'height', 'pixel', 'px', 'cm', 'mm', 'inch', 'dpi', 'percent', 'kb', '20kb', '50kb', '100kb', 'passport', 'png', 'jpg', 'webp']
    },
    {
      id: 'bulk',
      name: 'Bulk Resize',
      icon: '🗂️',
      heroTitle: 'Bulk Image Resizer',
      heroSub: 'Resize multiple images at once and download as ZIP.',
      desc: 'Batch resize & convert multiple photos with ZIP export.',
      keywords: ['bulk', 'batch', 'multiple', 'zip', 'all']
    },
    {
      id: 'compress',
      name: 'Image Compressor',
      icon: '🗜️',
      heroTitle: 'Image Compressor',
      heroSub: 'Reduce image file size with live comparison or target KB.',
      desc: 'Compress JPG & WebP to exact KB without losing clarity.',
      keywords: ['compress', 'compressor', 'reduce', 'kb', '20kb', '50kb', '100kb', '200kb', 'shrink', 'smaller', 'optimize']
    },
    {
      id: 'crop',
      name: 'Crop Image',
      icon: '✂️',
      heroTitle: 'Crop Image',
      heroSub: 'Drag to crop your image with exact aspect ratio presets.',
      desc: 'Crop photos to 1:1, 16:9, 9:16, 4:5, or passport size.',
      keywords: ['crop', 'cropper', 'cut', 'trim', 'square', '1:1', '16:9', '9:16', '4:5', 'passport']
    },
    {
      id: 'convert',
      name: 'Format Converter',
      icon: '🔁',
      heroTitle: 'Image Converter',
      heroSub: 'Convert between JPG, PNG, WebP, BMP, and ICO formats.',
      desc: 'Convert JPG, PNG, WebP, BMP, and ICO instantly.',
      keywords: ['convert', 'converter', 'jpg', 'jpeg', 'png', 'webp', 'bmp', 'ico', 'favicon']
    },
    {
      id: 'rotate',
      name: 'Rotate & Flip',
      icon: '🔄',
      heroTitle: 'Rotate & Flip Image',
      heroSub: 'Rotate 90°, 180°, straighten, or mirror flip your image.',
      desc: 'Turn or mirror any photo horizontally or vertically.',
      keywords: ['rotate', 'flip', 'mirror', 'angle', '90', '180']
    },
    {
      id: 'pdf',
      name: 'Image to PDF',
      icon: '📄',
      heroTitle: 'Image to PDF',
      heroSub: 'Combine one or more photos into a clean PDF document.',
      desc: 'Convert JPG/PNG images to A4, Letter, or Fit PDF.',
      keywords: ['pdf', 'image to pdf', 'jpg to pdf', 'png to pdf', 'merge', 'combine', 'a4']
    },
    {
      id: 'watermark',
      name: 'Add Watermark',
      icon: '💧',
      heroTitle: 'Add Watermark',
      heroSub: 'Place custom text watermarks in any corner or tiled.',
      desc: 'Add copyright text watermark with opacity & angle control.',
      keywords: ['watermark', 'text', 'copyright', 'stamp', 'tile']
    },
    {
      id: 'filters',
      name: 'Photo Filters',
      icon: '🎨',
      heroTitle: 'Photo Filters',
      heroSub: 'Adjust brightness, contrast, saturation, blur, and looks.',
      desc: 'Apply B&W, Vintage, Warm, Cool, and custom adjustments.',
      keywords: ['filter', 'brightness', 'contrast', 'saturation', 'blur', 'grayscale', 'sepia', 'bw']
    },
    {
      id: 'compress-pdf',
      name: 'Compress PDF',
      icon: '📉',
      heroTitle: 'Compress PDF',
      heroSub: 'Shrink PDF file size directly inside your browser (100% private).',
      desc: 'Reduce existing PDF size with quality presets or target KB.',
      keywords: ['pdf compress', 'compress pdf', 'reduce pdf', 'pdf size', 'shrink pdf', 'pdf kb', 'pdf mb', 'optimize pdf']
    },
    {
      id: 'bg-remove',
      name: 'Remove Background',
      icon: '🪄',
      heroTitle: 'Background Remover',
      heroSub: 'Remove solid or studio image backgrounds instantly in your browser.',
      desc: 'Make image background transparent, white, or passport blue.',
      keywords: ['bg', 'bg remove', 'remove bg', 'background', 'background remover', 'transparent', 'cutout', 'erase background', 'white background', 'passport bg']
    },
    {
      id: 'picker',
      name: 'Color Picker',
      icon: '🧪',
      heroTitle: 'Color Picker',
      heroSub: 'Click any pixel in your image to copy HEX, RGB, or HSL.',
      desc: 'Inspect and copy exact color codes from any photo.',
      keywords: ['color', 'colour', 'picker', 'hex', 'rgb', 'hsl', 'eyedropper']
    }
  ];

  const PRESETS = [
    { id: 'ig-post', label: 'Instagram Post', w: 1080, h: 1080, unit: 'px' },
    { id: 'ig-story', label: 'Instagram Story / Reel', w: 1080, h: 1920, unit: 'px' },
    { id: 'yt-thumb', label: 'YouTube Thumbnail', w: 1280, h: 720, unit: 'px' },
    { id: 'fb-cover', label: 'Facebook Cover', w: 820, h: 312, unit: 'px' },
    { id: 'wa-dp', label: 'WhatsApp DP', w: 500, h: 500, unit: 'px' },
    { id: 'passport-in', label: 'Passport Photo (35×45 mm)', w: 35, h: 45, unit: 'mm', dpi: 300 },
    { id: 'passport-us', label: 'US Passport (2×2 in)', w: 2, h: 2, unit: 'in', dpi: 300 },
    { id: 'sig-form', label: 'Exam Signature (140×60)', w: 140, h: 60, unit: 'px' },
    { id: 'hd-1080', label: 'Full HD 1080p', w: 1920, h: 1080, unit: 'px' },
    { id: 'icon-512', label: 'App Icon / Logo', w: 512, h: 512, unit: 'px' }
  ];

  const FILTER_PRESETS = {
    original: { label: 'Original', brightness: 100, contrast: 100, saturation: 100, blur: 0, grayscale: 0, sepia: 0, invert: 0 },
    vivid:    { label: 'Vivid',    brightness: 106, contrast: 118, saturation: 138, blur: 0, grayscale: 0, sepia: 0, invert: 0 },
    bw:       { label: 'B&W',      brightness: 104, contrast: 118, saturation: 0,   blur: 0, grayscale: 100, sepia: 0, invert: 0 },
    vintage:  { label: 'Vintage',  brightness: 104, contrast: 92,  saturation: 85,  blur: 0, grayscale: 0, sepia: 55, invert: 0 },
    warm:     { label: 'Warm',     brightness: 105, contrast: 104, saturation: 116, blur: 0, grayscale: 0, sepia: 24, invert: 0 },
    cool:     { label: 'Cool',     brightness: 103, contrast: 108, saturation: 82,  blur: 0, grayscale: 12, sepia: 0, invert: 0 }
  };

  const state = {
    tool: 'resize',
    images: [],
    activeIdx: 0,
    previewBlob: null,
    previewUrl: null,
    compareSplit: 50,
    pendingPreset: null,
    resize: { mode: 'size', unit: 'px', dpi: 300, width: 0, height: 0, lockRatio: true, percent: 100, targetKb: 50, format: 'original', quality: 90, bgColor: '#ffffff' },
    compress: { mode: 'quality', quality: 72, targetKb: 100, format: 'image/jpeg' },
    crop: { ratio: 'free', x: 0.1, y: 0.1, w: 0.8, h: 0.8, format: 'original', quality: 92 },
    convert: { format: 'image/webp', quality: 92, bgColor: '#ffffff', icoSize: 64 },
    rotate: { deg: 0, customAngle: 0, flipH: false, flipV: false, bgColor: '#ffffff', format: 'original', quality: 92 },
    pdf: { pageSize: 'a4', orientation: 'portrait', marginMm: 10, quality: 86 },
    pdfFile: null, // { name, origSize, buffer, pageCount, previewUrl, compressedBlob }
    compressPdf: { mode: 'quality', quality: 62, scale: 1.15, targetKb: 300 },
    bgRemove: { mode: 'edge', color: null, tolerance: 34, feather: 12, replace: 'transparent', customBg: '#ffffff', pickHint: false },
    watermark: { text: '© Next Page Resize', fontSize: 36, color: '#ffffff', opacity: 60, angle: -20, position: 'br', tiled: false, format: 'original', quality: 92 },
    filters: { preset: 'original', brightness: 100, contrast: 100, saturation: 100, blur: 0, grayscale: 0, sepia: 0, invert: 0, format: 'original', quality: 92 },
    picker: { hex: '#7491f2', rgb: 'rgb(116, 145, 242)', hsl: 'hsl(226, 83%, 70%)', history: ['#7491f2', '#ff0a0a', '#10b981', '#ffffff'] }
  };

  const el = {
    fileInput: document.getElementById('fileInput'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    dropzoneWrapper: document.getElementById('dropzoneWrapper'),
    dropzone: document.getElementById('dropzone'),
    selectImagesBtn: document.getElementById('selectImagesBtn'),
    splitArrowBtn: document.getElementById('splitArrowBtn'),
    splitMenu: document.getElementById('splitMenu'),
    menuFromComputerBtn: document.getElementById('menuFromComputerBtn'),
    menuSampleBtn: document.getElementById('menuSampleBtn'),
    menuPasteHintBtn: document.getElementById('menuPasteHintBtn'),
    editorShell: document.getElementById('editorShell'),
    fileCountBadge: document.getElementById('fileCountBadge'),
    addMoreBtn: document.getElementById('addMoreBtn'),
    quickRotateLeftBtn: document.getElementById('quickRotateLeftBtn'),
    quickRotateRightBtn: document.getElementById('quickRotateRightBtn'),
    quickFlipHBtn: document.getElementById('quickFlipHBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    canvasArea: document.getElementById('canvasArea'),
    statOriginal: document.getElementById('statOriginal'),
    statOutput: document.getElementById('statOutput'),
    statSavings: document.getElementById('statSavings'),
    queueStrip: document.getElementById('queueStrip'),
    sidebarControls: document.getElementById('sidebarControls'),
    sidebarFooter: document.getElementById('sidebarFooter'),
    toolSearchInput: document.getElementById('toolSearchInput'),
    searchResultsDropdown: document.getElementById('searchResultsDropdown'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    closeMobileDrawerBtn: document.getElementById('closeMobileDrawerBtn'),
    mobileToolSearch: document.getElementById('mobileToolSearch'),
    mobileToolList: document.getElementById('mobileToolList'),
    toastContainer: document.getElementById('toastContainer'),
    footerYear: document.getElementById('footerYear')
  };

  let previewTimer = null;
  let lastRenderToken = 0;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function fmtBytes(b) {
    if (!b || b <= 0) return '0 B';
    if (b < 1024) return b + ' B';
    const kb = b / 1024;
    if (kb < 1024) return kb.toFixed(kb >= 100 ? 0 : 1) + ' KB';
    return (kb / 1024).toFixed(2) + ' MB';
  }
  function unitToPx(v, u, dpi) {
    const n = parseFloat(v) || 0;
    if (u === 'in') return Math.round(n * dpi);
    if (u === 'cm') return Math.round((n / 2.54) * dpi);
    if (u === 'mm') return Math.round((n / 25.4) * dpi);
    return Math.round(n);
  }
  function pxToUnit(px, u, dpi) {
    if (u === 'in') return +(px / dpi).toFixed(2);
    if (u === 'cm') return +((px / dpi) * 2.54).toFixed(2);
    if (u === 'mm') return +((px / dpi) * 25.4).toFixed(1);
    return Math.round(px);
  }
  function resolveMime(fmt, orig) {
    if (fmt && fmt !== 'original') return fmt;
    if (orig === 'image/png' || orig === 'image/webp' || orig === 'image/jpeg') return orig;
    return 'image/jpeg';
  }
  function extFromMime(m) {
    return ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/bmp': 'bmp', 'image/x-icon': 'ico', 'application/pdf': 'pdf' })[m] || 'jpg';
  }
  function baseFileName(n) { const i = n.lastIndexOf('.'); return i > 0 ? n.slice(0, i) : n; }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }
  function activeImage() { return state.images[state.activeIdx] || null; }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function toast(msg, type = 'info') {
    if (!el.toastContainer) return;
    const d = document.createElement('div');
    d.className = 'toast' + (type === 'success' ? ' success' : type === 'error' ? ' error' : '');
    d.textContent = msg;
    el.toastContainer.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 250); }, 2800);
  }
  window.nprToast = toast;

  function debouncePreview(delay = 140) {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(updatePreview, delay);
  }

  /* ------------------------------------------------------------------------
     Mobile List & Search
     ------------------------------------------------------------------------ */
  function renderMobileToolList(q = '') {
    if (!el.mobileToolList) return;
    const s = q.trim().toLowerCase();
    const list = TOOLS.filter((t) => !s || t.name.toLowerCase().includes(s) || t.keywords.some((k) => k.includes(s)));
    el.mobileToolList.innerHTML = list.map((t) => `
      <button type="button" class="${t.id === state.tool ? 'active' : ''}" data-tool="${t.id}">
        <span>${t.icon}</span><span>${t.name}</span>
      </button>
    `).join('');
  }

  function runSearch(q) {
    if (!el.searchResultsDropdown) return;
    const s = q.trim().toLowerCase();
    if (!s) { el.searchResultsDropdown.classList.add('hidden'); return; }
    const hits = [];
    TOOLS.forEach((t) => {
      if (t.name.toLowerCase().includes(s) || t.desc.toLowerCase().includes(s) || t.keywords.some((k) => k.includes(s))) {
        hits.push({ type: 'tool', id: t.id, icon: t.icon, title: t.name, sub: t.desc });
      }
    });
    [20, 50, 100, 200].forEach((kb) => {
      if (`${kb}kb ${kb} kb compress`.includes(s)) {
        hits.push({ type: 'kb', kb, icon: '🎯', title: `Compress to ${kb} KB`, sub: 'Target file size optimizer' });
      }
    });
    el.searchResultsDropdown.innerHTML = hits.length
      ? hits.slice(0, 7).map((h) => `
          <button type="button" class="search-result-item" data-stype="${h.type}" data-sid="${h.id || ''}" data-skb="${h.kb || ''}">
            <span>${h.icon}</span>
            <span><strong>${escapeHtml(h.title)}</strong><small>${escapeHtml(h.sub)}</small></span>
          </button>
        `).join('')
      : `<div class="search-no-result">No tools found</div>`;
    el.searchResultsDropdown.classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     Tool Switching & Presets
     ------------------------------------------------------------------------ */
  function setTool(toolId, opts = {}) {
    if (!TOOLS.some((t) => t.id === toolId)) toolId = 'resize';
    state.tool = toolId;
    const tool = TOOLS.find((t) => t.id === toolId);
    if (el.heroTitle) el.heroTitle.textContent = tool.heroTitle;
    if (el.heroSubtitle) el.heroSubtitle.textContent = tool.heroSub;
    if (opts.presetFormat) state.resize.format = opts.presetFormat;
    if (opts.convertFormat) state.convert.format = opts.convertFormat;
    if (opts.cropPreset) {
      state.crop.ratio = opts.cropPreset;
      if (state.images.length) applyCropAspect(opts.cropPreset);
    }
    if (el.mobileDrawer) el.mobileDrawer.classList.add('hidden');
    renderMobileToolList(el.mobileToolSearch ? el.mobileToolSearch.value : '');
    if (toolId === 'compress-pdf') {
      if (el.selectImagesBtn) el.selectImagesBtn.lastChild.textContent = ' Select PDF File';
      if (state.pdfFile) renderWorkspace();
      else { el.dropzoneWrapper.classList.remove('hidden'); el.editorShell.classList.add('hidden'); }
      return;
    }
    if (el.selectImagesBtn) el.selectImagesBtn.lastChild.textContent = ' Select Images';
    if (state.images.length) renderWorkspace();
    else { el.dropzoneWrapper.classList.remove('hidden'); el.editorShell.classList.add('hidden'); }
  }

  function applyTargetKb(kb) {
    state.compress.mode = 'kb';
    state.compress.targetKb = kb;
    state.resize.mode = 'kb';
    state.resize.targetKb = kb;
    setTool('compress');
    toast(`Target size set: Under ${kb} KB`, 'success');
    if (state.images.length) { renderSidebar(); debouncePreview(40); }
  }

  function applyPreset(id) {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return;
    state.resize.mode = 'size';
    state.resize.unit = p.unit;
    if (p.dpi) state.resize.dpi = p.dpi;
    state.resize.width = p.w;
    state.resize.height = p.h;
    state.resize.lockRatio = false;
    state.pendingPreset = p;
    if (state.images.length) { renderSidebar(); debouncePreview(40); }
    toast(`Preset applied: ${p.label}`, 'success');
  }

  /* ------------------------------------------------------------------------
     File Upload (10 MB Guest / 50 MB Signed In)
     ------------------------------------------------------------------------ */
  function maxFileBytes() {
    return (window.nprCurrentUser ? 50 : 10) * 1024 * 1024;
  }

  /* ------------------------------------------------------------------------
     PDF.js Lazy Loader + PDF Compressor Engine
     ------------------------------------------------------------------------ */
  let pdfJsPromise = null;
  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfJsPromise) return pdfJsPromise;
    pdfJsPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      s.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve(window.pdfjsLib);
        } else reject(new Error('PDF.js unavailable'));
      };
      s.onerror = () => reject(new Error('Could not load PDF engine. Check internet connection.'));
      document.head.appendChild(s);
    });
    return pdfJsPromise;
  }

  async function loadPdfFile(file) {
    const limit = maxFileBytes();
    const limitMb = window.nprCurrentUser ? 50 : 10;
    if (file.size > limit) {
      toast(`"${file.name}" exceeds ${limitMb} MB limit.${window.nprCurrentUser ? '' : ' Sign in for up to 50 MB.'}`, 'error');
      return;
    }
    toast('Loading PDF in browser...', 'info');
    try {
      const pdfjs = await ensurePdfJs();
      const buffer = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({ data: buffer.slice(0) }).promise;
      const p1 = await doc.getPage(1);
      const vp = p1.getViewport({ scale: 1.0 });
      const c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height;
      await p1.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      const pUrl = c.toDataURL('image/jpeg', 0.85);
      if (state.pdfFile && state.pdfFile.previewUrl && state.pdfFile.previewUrl.startsWith('blob:')) URL.revokeObjectURL(state.pdfFile.previewUrl);
      state.pdfFile = { name: file.name || 'document.pdf', origSize: file.size, buffer, pageCount: doc.numPages, previewUrl: pUrl, compressedBlob: null };
      await doc.destroy();
      setTool('compress-pdf');
      toast(`PDF loaded (${state.pdfFile.pageCount} page${state.pdfFile.pageCount > 1 ? 's' : ''})`, 'success');
    } catch (err) {
      console.error(err);
      toast(err.message || 'Could not read PDF file.', 'error');
    }
  }

  async function renderCompressedPdf(qualityPct, scale) {
    const pf = state.pdfFile;
    if (!pf) return null;
    const pdfjs = await ensurePdfJs();
    const doc = await pdfjs.getDocument({ data: pf.buffer.slice(0) }).promise;
    const pages = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const vp = page.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(vp.width));
      c.height = Math.max(1, Math.round(vp.height));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      const jb = await new Promise((res) => c.toBlob(res, 'image/jpeg', qualityPct / 100));
      const bytes = new Uint8Array(await jb.arrayBuffer());
      const origVp = page.getViewport({ scale: 1.0 });
      pages.push({ pw: origVp.width, ph: origVp.height, dw: origVp.width, dh: origVp.height, dx: 0, dy: 0, iw: c.width, ih: c.height, bytes });
    }
    await doc.destroy();

    const enc = new TextEncoder(), chunks = [], off = [0]; let pos = 0;
    const push = (b) => { chunks.push(b); pos += b.length; };
    const ps = (s) => push(enc.encode(s));
    ps('%PDF-1.4\n');
    off.push(pos); ps('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    off.push(pos); ps(`2 0 obj\n<< /Type /Pages /Kids [ ${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')} ] /Count ${pages.length} >>\nendobj\n`);
    pages.forEach((p, i) => {
      const po = 3 + i * 3;
      off.push(pos); ps(`${po} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pw.toFixed(2)} ${p.ph.toFixed(2)}] /Resources << /XObject << /Im${i} ${po + 2} 0 R >> >> /Contents ${po + 1} 0 R >>\nendobj\n`);
      const st = `q ${p.dw.toFixed(2)} 0 0 ${p.dh.toFixed(2)} 0 0 cm /Im${i} Do Q`;
      off.push(pos); ps(`${po + 1} 0 obj\n<< /Length ${st.length} >>\nstream\n${st}\nendstream\nendobj\n`);
      off.push(pos); ps(`${po + 2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.iw} /Height ${p.ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`);
      push(p.bytes); ps('\nendstream\nendobj\n');
    });
    const xr = pos;
    ps(`xref\n0 ${off.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < off.length; i++) ps(String(off[i]).padStart(10, '0') + ' 00000 n \n');
    ps(`trailer\n<< /Size ${off.length} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  async function compressPdfWithSettings(onProgress) {
    const cfg = state.compressPdf;
    if (cfg.mode === 'quality') {
      if (onProgress) onProgress('Compressing PDF pages...');
      return renderCompressedPdf(cfg.quality, cfg.scale);
    }
    // Target KB mode: try decreasing scale & quality until under limit
    const targetBytes = Math.max(20, cfg.targetKb) * 1024;
    let scale = cfg.scale;
    let best = null;
    for (let pass = 0; pass < 4; pass++) {
      let lo = 18, hi = 88;
      let hit = null;
      for (let i = 0; i < 4; i++) {
        const mid = Math.round((lo + hi) / 2);
        if (onProgress) onProgress(`Optimizing (${mid}% • ${scale.toFixed(2)}x)...`);
        const b = await renderCompressedPdf(mid, scale);
        if (b.size <= targetBytes) { hit = b; lo = mid + 1; } else { hi = mid - 1; best = b; }
      }
      if (hit) return hit;
      scale = Math.max(0.6, +(scale * 0.78).toFixed(2));
    }
    return best;
  }

  /* ------------------------------------------------------------------------
     Smart Client-Side Background Remover (Instant Zero-Download)
     ------------------------------------------------------------------------ */
  function removeBackgroundToCanvas(item) {
    const cfg = state.bgRemove;
    const w = item.width, h = item.height;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(item.img, 0, 0);
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Pick reference RGB (either user-clicked hex or average of 4 corners)
    let tr, tg, tb;
    if (cfg.color) {
      const m = cfg.color.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
      tr = parseInt(m[1], 16); tg = parseInt(m[2], 16); tb = parseInt(m[3], 16);
    } else {
      const pts = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]];
      tr = tg = tb = 0;
      pts.forEach(([px, py]) => {
        const idx = (py * w + px) * 4;
        tr += d[idx]; tg += d[idx + 1]; tb += d[idx + 2];
      });
      tr = Math.round(tr / 4); tg = Math.round(tg / 4); tb = Math.round(tb / 4);
    }

    const tol = cfg.tolerance * 2.55;
    const soft = Math.max(1, cfg.feather * 2.55);
    const maxDist = tol + soft;
    const colorDist = (idx) => {
      const dr = d[idx] - tr, dg = d[idx + 1] - tg, db = d[idx + 2] - tb;
      return Math.sqrt(dr * dr + dg * dg + db * db);
    };

    const repRgb = cfg.replace === 'white' ? [255, 255, 255]
      : cfg.replace === 'black' ? [17, 19, 24]
      : cfg.replace === 'blue' ? [43, 108, 176]
      : cfg.replace === 'custom' ? (() => {
          const m = (cfg.customBg || '#ffffff').match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
          return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
        })()
      : null;

    const applyMask = (idx, dist) => {
      let removeRatio = 1;
      if (dist > tol) removeRatio = Math.max(0, 1 - (dist - tol) / soft);
      if (repRgb) {
        d[idx]     = Math.round(d[idx]     * (1 - removeRatio) + repRgb[0] * removeRatio);
        d[idx + 1] = Math.round(d[idx + 1] * (1 - removeRatio) + repRgb[1] * removeRatio);
        d[idx + 2] = Math.round(d[idx + 2] * (1 - removeRatio) + repRgb[2] * removeRatio);
      } else {
        d[idx + 3] = Math.round(d[idx + 3] * (1 - removeRatio));
      }
    };

    if (cfg.mode === 'global') {
      for (let i = 0; i < d.length; i += 4) {
        const dist = colorDist(i);
        if (dist <= maxDist) applyMask(i, dist);
      }
    } else {
      // Edge flood-fill (keeps subject's matching inner pixels safe!)
      const visited = new Uint8Array(w * h);
      const stack = [];
      const pushIf = (x, y) => {
        const p = y * w + x;
        if (visited[p]) return;
        const dist = colorDist(p * 4);
        if (dist <= maxDist) { visited[p] = 1; stack.push(p); }
      };
      for (let x = 0; x < w; x++) { pushIf(x, 0); pushIf(x, h - 1); }
      for (let y = 0; y < h; y++) { pushIf(0, y); pushIf(w - 1, y); }
      while (stack.length) {
        const p = stack.pop();
        const i = p * 4;
        const dist = colorDist(i);
        applyMask(i, dist);
        const x = p % w, y = (p - x) / w;
        if (x > 0) pushIf(x - 1, y);
        if (x < w - 1) pushIf(x + 1, y);
        if (y > 0) pushIf(x, y - 1);
        if (y < h - 1) pushIf(x, y + 1);
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return c;
  }

  function loadFiles(fileList) {
    const allFiles = Array.from(fileList || []);
    const pdfFiles = allFiles.filter((f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
    if (pdfFiles.length && (state.tool === 'compress-pdf' || !allFiles.some((f) => f.type.startsWith('image/')))) {
      loadPdfFile(pdfFiles[0]);
      return;
    }

    const limit = maxFileBytes();
    const limitMb = window.nprCurrentUser ? 50 : 10;
    const valid = [];
    allFiles.forEach((f) => {
      if (!(f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|svg|avif)$/i.test(f.name))) return;
      if (f.size > limit) {
        toast(`"${f.name}" exceeds ${limitMb} MB limit.${window.nprCurrentUser ? '' : ' Sign in for up to 50 MB.'}`, 'error');
        return;
      }
      valid.push(f);
    });
    if (!valid.length) return;
    if (state.tool === 'compress-pdf') state.tool = 'resize';

    const first = state.images.length === 0;
    let done = 0;
    valid.forEach((file) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        state.images.push({ id: Math.random().toString(36).slice(2, 10), name: file.name || 'image.png', origSize: file.size || 0, origType: file.type || 'image/jpeg', width: img.naturalWidth, height: img.naturalHeight, img, src: url });
        done++;
        if (done === valid.length) {
          if (first) { state.activeIdx = 0; initResizeDims(); }
          renderWorkspace();
          toast(`Loaded ${done} image${done > 1 ? 's' : ''}`, 'success');
        }
      };
      img.onerror = () => { URL.revokeObjectURL(url); done++; };
      img.src = url;
    });
  }

  function initResizeDims() {
    const im = activeImage();
    if (!im || state.pendingPreset) { state.pendingPreset = null; return; }
    state.resize.width = pxToUnit(im.width, state.resize.unit, state.resize.dpi);
    state.resize.height = pxToUnit(im.height, state.resize.unit, state.resize.dpi);
  }

  function generateSampleImage() {
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1000;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 1000);
    g.addColorStop(0, '#1e1b4b'); g.addColorStop(0.55, '#4f46e5'); g.addColorStop(1, '#38bdf8');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1600, 1000);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.font = 'bold 62px Inter, Segoe UI, sans-serif';
    ctx.fillText('Next Page Resize', 90, 180);
    ctx.fillStyle = 'rgba(226,232,240,0.88)'; ctx.font = '500 32px Inter, Segoe UI, sans-serif';
    ctx.fillText('Sample Image • 1600 × 1000 px', 90, 236);
    ['#ff0a0a', '#f59e0b', '#10b981', '#7491f2', '#ffffff'].forEach((col, i) => {
      ctx.fillStyle = col; ctx.fillRect(90 + i * 76, 840, 56, 56);
    });
    c.toBlob((blob) => { if (blob) loadFiles([new File([blob], 'sample-photo.jpg', { type: 'image/jpeg' })]); }, 'image/jpeg', 0.94);
  }

  /* ------------------------------------------------------------------------
     Encoders (BMP, ICO, PDF, Target KB)
     ------------------------------------------------------------------------ */
  function canvasToBlob(c, mime, q) {
    return new Promise((res) => {
      if (mime === 'image/bmp') { res(encodeBMP(c)); return; }
      if (mime === 'image/x-icon') { encodeICO(c, state.convert.icoSize || 64).then(res); return; }
      c.toBlob(res, mime, q);
    });
  }

  function encodeBMP(c) {
    const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data;
    const rs = Math.ceil((w * 3) / 4) * 4, ps = rs * h, fs = 54 + ps;
    const buf = new ArrayBuffer(fs), dv = new DataView(buf);
    dv.setUint8(0, 0x42); dv.setUint8(1, 0x4d); dv.setUint32(2, fs, true); dv.setUint32(10, 54, true);
    dv.setUint32(14, 40, true); dv.setInt32(18, w, true); dv.setInt32(22, h, true);
    dv.setUint16(26, 1, true); dv.setUint16(28, 24, true); dv.setUint32(34, ps, true);
    let o = 54;
    for (let y = h - 1; y >= 0; y--) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, a = d[i + 3] / 255;
        dv.setUint8(o++, Math.round(d[i + 2] * a + 255 * (1 - a)));
        dv.setUint8(o++, Math.round(d[i + 1] * a + 255 * (1 - a)));
        dv.setUint8(o++, Math.round(d[i] * a + 255 * (1 - a)));
      }
      o += rs - w * 3;
    }
    return new Blob([buf], { type: 'image/bmp' });
  }

  async function encodeICO(src, size = 64) {
    const s = Math.min(256, Math.max(16, size)), c = document.createElement('canvas');
    c.width = s; c.height = s;
    const ctx = c.getContext('2d'), r = Math.min(s / src.width, s / src.height);
    const dw = src.width * r, dh = src.height * r;
    ctx.drawImage(src, (s - dw) / 2, (s - dh) / 2, dw, dh);
    const pb = await new Promise((res) => c.toBlob(res, 'image/png'));
    const bytes = new Uint8Array(await pb.arrayBuffer());
    const buf = new ArrayBuffer(22 + bytes.length), dv = new DataView(buf);
    dv.setUint16(2, 1, true); dv.setUint16(4, 1, true);
    dv.setUint8(6, s >= 256 ? 0 : s); dv.setUint8(7, s >= 256 ? 0 : s);
    dv.setUint16(10, 1, true); dv.setUint16(12, 32, true);
    dv.setUint32(14, bytes.length, true); dv.setUint32(18, 22, true);
    new Uint8Array(buf, 22).set(bytes);
    return new Blob([buf], { type: 'image/x-icon' });
  }

  async function buildPDF(images, opts) {
    const mm = (v) => v * 2.83464567;
    const margin = mm(opts.marginMm || 0);
    const specs = { a4: [595.28, 841.89], letter: [612, 792] };
    const pages = [];
    for (const im of images) {
      const sc = Math.min(1, 2000 / Math.max(im.width, im.height));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc));
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(im.img, 0, 0, c.width, c.height);
      const jb = await new Promise((r) => c.toBlob(r, 'image/jpeg', opts.quality / 100));
      const bytes = new Uint8Array(await jb.arrayBuffer());
      let pw, ph;
      if (opts.pageSize === 'fit') { pw = c.width * 0.75 + margin * 2; ph = c.height * 0.75 + margin * 2; }
      else { const [bw, bh] = specs[opts.pageSize] || specs.a4; [pw, ph] = opts.orientation === 'landscape' ? [bh, bw] : [bw, bh]; }
      const f = Math.min(Math.max(10, pw - margin * 2) / c.width, Math.max(10, ph - margin * 2) / c.height);
      const dw = c.width * f, dh = c.height * f;
      pages.push({ pw, ph, dw, dh, dx: (pw - dw) / 2, dy: (ph - dh) / 2, iw: c.width, ih: c.height, bytes });
    }
    const enc = new TextEncoder(), chunks = [], off = [0]; let pos = 0;
    const push = (b) => { chunks.push(b); pos += b.length; };
    const ps = (s) => push(enc.encode(s));
    ps('%PDF-1.4\n');
    off.push(pos); ps('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    off.push(pos); ps(`2 0 obj\n<< /Type /Pages /Kids [ ${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')} ] /Count ${pages.length} >>\nendobj\n`);
    pages.forEach((p, i) => {
      const po = 3 + i * 3;
      off.push(pos); ps(`${po} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pw.toFixed(2)} ${p.ph.toFixed(2)}] /Resources << /XObject << /Im${i} ${po + 2} 0 R >> >> /Contents ${po + 1} 0 R >>\nendobj\n`);
      const st = `q ${p.dw.toFixed(2)} 0 0 ${p.dh.toFixed(2)} ${p.dx.toFixed(2)} ${p.dy.toFixed(2)} cm /Im${i} Do Q`;
      off.push(pos); ps(`${po + 1} 0 obj\n<< /Length ${st.length} >>\nstream\n${st}\nendstream\nendobj\n`);
      off.push(pos); ps(`${po + 2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.iw} /Height ${p.ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`);
      push(p.bytes); ps('\nendstream\nendobj\n');
    });
    const xr = pos;
    ps(`xref\n0 ${off.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < off.length; i++) ps(String(off[i]).padStart(10, '0') + ' 00000 n \n');
    ps(`trailer\n<< /Size ${off.length} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  async function compressToTargetKb(item, targetBytes, mime, initW, initH, bg) {
    const outMime = (mime === 'image/png' || mime === 'image/bmp' || mime === 'image/x-icon') ? 'image/jpeg' : mime;
    let w = Math.max(16, Math.round(initW)), h = Math.max(16, Math.round(initH)), best = null;
    for (let pass = 0; pass < 7; pass++) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      if (outMime === 'image/jpeg') { ctx.fillStyle = bg || '#fff'; ctx.fillRect(0, 0, w, h); }
      ctx.drawImage(item.img, 0, 0, w, h);
      let lo = 0.08, hi = 0.96, cand = null;
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2, b = await canvasToBlob(c, outMime, mid);
        if (b && b.size <= targetBytes) { cand = b; lo = mid; } else hi = mid;
      }
      if (cand) { best = cand; break; }
      best = await canvasToBlob(c, outMime, 0.08);
      if (Math.max(w, h) <= 80) break;
      w = Math.max(16, Math.round(w * 0.78)); h = Math.max(16, Math.round(h * 0.78));
    }
    return { blob: best, width: w, height: h, mime: outMime };
  }

  async function processItem(item, toolId = state.tool) {
    if (toolId === 'resize' || toolId === 'bulk') {
      const cfg = state.resize, mime = resolveMime(cfg.format, item.origType);
      let tw = item.width, th = item.height;
      if (cfg.mode === 'size') {
        tw = Math.max(1, unitToPx(cfg.width, cfg.unit, cfg.dpi) || item.width);
        th = Math.max(1, unitToPx(cfg.height, cfg.unit, cfg.dpi) || item.height);
      } else if (cfg.mode === 'percent') {
        const sc = Math.max(1, cfg.percent) / 100;
        tw = Math.max(1, Math.round(item.width * sc)); th = Math.max(1, Math.round(item.height * sc));
      } else {
        return compressToTargetKb(item, Math.max(4, cfg.targetKb) * 1024, mime, item.width, item.height, cfg.bgColor);
      }
      const c = document.createElement('canvas'); c.width = tw; c.height = th;
      const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      if (mime === 'image/jpeg') { ctx.fillStyle = cfg.bgColor || '#fff'; ctx.fillRect(0, 0, tw, th); }
      ctx.drawImage(item.img, 0, 0, tw, th);
      return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: tw, height: th, mime };
    }
    if (toolId === 'compress') {
      const cfg = state.compress, mime = resolveMime(cfg.format, item.origType);
      if (cfg.mode === 'kb') return compressToTargetKb(item, Math.max(4, cfg.targetKb) * 1024, mime, item.width, item.height, '#fff');
      const c = document.createElement('canvas'); c.width = item.width; c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
      ctx.drawImage(item.img, 0, 0);
      return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: c.width, height: c.height, mime };
    }
    if (toolId === 'crop') {
      const cfg = state.crop, mime = resolveMime(cfg.format, item.origType);
      const sx = Math.round(cfg.x * item.width), sy = Math.round(cfg.y * item.height);
      const sw = Math.max(1, Math.round(cfg.w * item.width)), sh = Math.max(1, Math.round(cfg.h * item.height));
      const c = document.createElement('canvas'); c.width = sw; c.height = sh;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, sw, sh); }
      ctx.drawImage(item.img, sx, sy, sw, sh, 0, 0, sw, sh);
      return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: sw, height: sh, mime };
    }
    if (toolId === 'convert') {
      const cfg = state.convert, mime = cfg.format;
      const c = document.createElement('canvas'); c.width = item.width; c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg' || mime === 'image/bmp') { ctx.fillStyle = cfg.bgColor || '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
      ctx.drawImage(item.img, 0, 0);
      return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: c.width, height: c.height, mime };
    }
    if (toolId === 'rotate') {
      const cfg = state.rotate, mime = resolveMime(cfg.format, item.origType);
      const rad = ((cfg.deg + cfg.customAngle) * Math.PI) / 180;
      const nw = Math.max(1, Math.round(item.width * Math.abs(Math.cos(rad)) + item.height * Math.abs(Math.sin(rad))));
      const nh = Math.max(1, Math.round(item.width * Math.abs(Math.sin(rad)) + item.height * Math.abs(Math.cos(rad))));
      const c = document.createElement('canvas'); c.width = nw; c.height = nh;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg' || cfg.customAngle !== 0) { ctx.fillStyle = cfg.bgColor || '#fff'; ctx.fillRect(0, 0, nw, nh); }
      ctx.translate(nw / 2, nh / 2); ctx.rotate(rad); ctx.scale(cfg.flipH ? -1 : 1, cfg.flipV ? -1 : 1);
      ctx.drawImage(item.img, -item.width / 2, -item.height / 2);
      return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: nw, height: nh, mime };
    }
    if (toolId === 'watermark') {
      const cfg = state.watermark, mime = resolveMime(cfg.format, item.origType);
      const c = document.createElement('canvas'); c.width = item.width; c.height = item.height;
      const ctx = c.getContext('2d');
      if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
      ctx.drawImage(item.img, 0, 0);
      if ((cfg.text || '').trim()) {
        const px = Math.round(cfg.fontSize * Math.max(0.5, item.width / 1000));
        ctx.save(); ctx.globalAlpha = Math.max(0.05, Math.min(1, cfg.opacity / 100));
        ctx.font = `700 ${px}px Inter, Segoe UI, sans-serif`; ctx.fillStyle = cfg.color || '#fff';
        ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = Math.max(2, px * 0.14);
        const rad = (cfg.angle * Math.PI) / 180;
        if (cfg.tiled) {
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const sx = Math.max(120, ctx.measureText(cfg.text).width + px * 2.2), sy = Math.max(100, px * 3.8);
          for (let y = -c.height * 0.3; y < c.height * 1.3; y += sy)
            for (let x = -c.width * 0.3; x < c.width * 1.3; x += sx) {
              ctx.save(); ctx.translate(x, y); ctx.rotate(rad); ctx.fillText(cfg.text, 0, 0); ctx.restore();
            }
        } else {
          const pad = Math.max(24, px * 1.1);
          const m = { tl:[pad,pad,'left','top'], tc:[c.width/2,pad,'center','top'], tr:[c.width-pad,pad,'right','top'], ml:[pad,c.height/2,'left','middle'], mc:[c.width/2,c.height/2,'center','middle'], mr:[c.width-pad,c.height/2,'right','middle'], bl:[pad,c.height-pad,'left','bottom'], bc:[c.width/2,c.height-pad,'center','bottom'], br:[c.width-pad,c.height-pad,'right','bottom'] };
          const [tx, ty, al, bl] = m[cfg.position] || m.br;
          ctx.translate(tx, ty); ctx.rotate(rad); ctx.textAlign = al; ctx.textBaseline = bl; ctx.fillText(cfg.text, 0, 0);
        }
        ctx.restore();
      }
      return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: c.width, height: c.height, mime };
    }
    if (toolId === 'bg-remove') {
      const c = removeBackgroundToCanvas(item);
      const mime = state.bgRemove.replace === 'transparent' ? 'image/png' : 'image/jpeg';
      return { blob: await canvasToBlob(c, mime, 0.94), width: c.width, height: c.height, mime };
    }
    const cfg = state.filters, mime = resolveMime(cfg.format, item.origType);
    const c = document.createElement('canvas'); c.width = item.width; c.height = item.height;
    const ctx = c.getContext('2d');
    if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.filter = `brightness(${cfg.brightness}%) contrast(${cfg.contrast}%) saturate(${cfg.saturation}%) blur(${cfg.blur}px) grayscale(${cfg.grayscale}%) sepia(${cfg.sepia}%) invert(${cfg.invert}%)`;
    ctx.drawImage(item.img, 0, 0);
    return { blob: await canvasToBlob(c, mime, cfg.quality / 100), width: c.width, height: c.height, mime };
  }

  async function bakeTransform(deg, flipH = false) {
    const item = activeImage(); if (!item) return;
    const swap = Math.abs(deg) % 180 === 90;
    const c = document.createElement('canvas'); c.width = swap ? item.height : item.width; c.height = swap ? item.width : item.height;
    const ctx = c.getContext('2d');
    ctx.translate(c.width / 2, c.height / 2); ctx.rotate((deg * Math.PI) / 180); ctx.scale(flipH ? -1 : 1, 1);
    ctx.drawImage(item.img, -item.width / 2, -item.height / 2);
    const blob = await canvasToBlob(c, item.origType === 'image/png' ? 'image/png' : 'image/jpeg', 0.95);
    const url = URL.createObjectURL(blob), img = new Image();
    img.onload = () => { URL.revokeObjectURL(item.src); item.img = img; item.src = url; item.width = img.naturalWidth; item.height = img.naturalHeight; item.origSize = blob.size; initResizeDims(); renderWorkspace(); };
    img.src = url;
  }

  /* ------------------------------------------------------------------------
     Workspace & Stage Views
     ------------------------------------------------------------------------ */
  function renderWorkspace() {
    if (state.tool === 'compress-pdf') {
      if (!state.pdfFile) {
        el.dropzoneWrapper.classList.remove('hidden');
        el.editorShell.classList.add('hidden');
        return;
      }
      el.dropzoneWrapper.classList.add('hidden');
      el.editorShell.classList.remove('hidden');
      el.fileCountBadge.textContent = `${state.pdfFile.pageCount} PDF page${state.pdfFile.pageCount > 1 ? 's' : ''}`;
      el.queueStrip.classList.add('hidden');
      el.queueStrip.innerHTML = '';
      renderSidebar();
      updatePreview();
      return;
    }
    if (!state.images.length) {
      el.dropzoneWrapper.classList.remove('hidden');
      el.editorShell.classList.add('hidden');
      return;
    }
    el.dropzoneWrapper.classList.add('hidden');
    el.editorShell.classList.remove('hidden');
    el.fileCountBadge.textContent = `${state.images.length} image${state.images.length > 1 ? 's' : ''}`;
    renderQueue();
    renderSidebar();
    updatePreview();
  }

  function renderQueue() {
    if (state.images.length <= 1) { el.queueStrip.classList.add('hidden'); el.queueStrip.innerHTML = ''; return; }
    el.queueStrip.classList.remove('hidden');
    el.queueStrip.innerHTML = state.images.map((im, i) => `
      <div class="queue-item${i === state.activeIdx ? ' active' : ''}" data-qidx="${i}">
        <img src="${im.src}" alt="${escapeHtml(im.name)}">
        <button type="button" class="queue-item-remove" data-qremove="${i}">×</button>
        <span class="queue-item-badge">${im.width}×${im.height}</span>
      </div>
    `).join('');
  }

  async function updatePreview() {
    if (state.tool === 'compress-pdf') {
      const pf = state.pdfFile;
      if (!pf) return;
      el.canvasArea.innerHTML = `<div class="preview-container"><img src="${pf.previewUrl}" alt="PDF page 1 preview"></div>`;
      el.statOriginal.textContent = `${pf.pageCount} page${pf.pageCount > 1 ? 's' : ''} • ${fmtBytes(pf.origSize)}`;
      if (pf.compressedBlob) {
        const diff = pf.origSize - pf.compressedBlob.size;
        const pct = pf.origSize > 0 ? Math.round((diff / pf.origSize) * 100) : 0;
        el.statOutput.textContent = fmtBytes(pf.compressedBlob.size);
        el.statSavings.textContent = diff > 0 ? `−${pct}% saved` : `+${Math.abs(pct)}%`;
      } else {
        el.statOutput.textContent = 'Ready to compress';
        el.statSavings.textContent = 'Click button →';
      }
      return;
    }
    const item = activeImage(); if (!item) return;
    const token = ++lastRenderToken;

    if (state.tool === 'pdf') {
      el.canvasArea.innerHTML = `<div class="pdf-page-list">${state.images.map((im, i) => `
        <div class="pdf-page-row">
          <strong style="color:#9db4ff;min-width:26px;">#${i + 1}</strong>
          <img src="${im.src}" alt="${escapeHtml(im.name)}">
          <div class="pdf-page-info"><strong>${escapeHtml(im.name)}</strong><small>${im.width}×${im.height} • ${fmtBytes(im.origSize)}</small></div>
          <button type="button" class="btn btn-secondary btn-sm" data-pdf-move="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="btn btn-secondary btn-sm" data-pdf-move="${i}" data-dir="1" ${i === state.images.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn btn-danger-soft btn-sm" data-qremove="${i}">×</button>
        </div>`).join('')}</div>`;
      el.statOriginal.textContent = `${state.images.length} page${state.images.length > 1 ? 's' : ''}`;
      el.statOutput.textContent = state.pdf.pageSize.toUpperCase();
      el.statSavings.textContent = 'Ready';
      return;
    }

    if (state.tool === 'crop') {
      renderCropStage(item);
      el.statOriginal.textContent = `${item.width}×${item.height}`;
      el.statOutput.textContent = `${Math.round(state.crop.w * item.width)}×${Math.round(state.crop.h * item.height)}`;
      el.statSavings.textContent = `${Math.round(state.crop.w * state.crop.h * 100)}% kept`;
      return;
    }

    if (state.tool === 'picker') {
      renderPickerStage(item);
      el.statOriginal.textContent = `${item.width}×${item.height}`;
      el.statOutput.textContent = state.picker.hex.toUpperCase();
      el.statSavings.textContent = 'Click image';
      return;
    }

    const res = await processItem(item, state.tool);
    if (token !== lastRenderToken || !res || !res.blob) return;
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewBlob = res.blob;
    state.previewUrl = URL.createObjectURL(res.blob);

    if (state.tool === 'compress') {
      el.canvasArea.innerHTML = `<div class="compare-box" id="compareBox">
        <img src="${item.src}" alt="Original">
        <div class="compare-after-wrap" id="compareAfterWrap" style="clip-path:inset(0 0 0 ${state.compareSplit}%);"><img src="${state.previewUrl}" alt="Compressed"></div>
        <div class="compare-divider" id="compareDivider" style="left:${state.compareSplit}%;"><div class="compare-knob">⇄</div></div>
        <span class="compare-tag left">Original</span><span class="compare-tag right">Compressed</span>
      </div>`;
      const box = document.getElementById('compareBox'), aw = document.getElementById('compareAfterWrap'), dv = document.getElementById('compareDivider');
      let drag = false;
      const move = (cx) => { const r = box.getBoundingClientRect(), p = Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100)); state.compareSplit = p; aw.style.clipPath = `inset(0 0 0 ${p}%)`; dv.style.left = `${p}%`; };
      box.addEventListener('pointerdown', (e) => { drag = true; move(e.clientX); box.setPointerCapture(e.pointerId); });
      box.addEventListener('pointermove', (e) => { if (drag) move(e.clientX); });
      box.addEventListener('pointerup', () => drag = false);
    } else if (state.tool === 'bg-remove') {
      el.canvasArea.innerHTML = `<div class="preview-container"><img id="bgPreviewImg" src="${state.previewUrl}" alt="Background removed preview" style="cursor:crosshair;"></div>`;
      const imgEl = document.getElementById('bgPreviewImg');
      if (imgEl) {
        imgEl.addEventListener('click', (e) => {
          const r = imgEl.getBoundingClientRect();
          const c = document.createElement('canvas'); c.width = item.width; c.height = item.height;
          const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(item.img, 0, 0);
          const px = Math.min(item.width - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * item.width)));
          const py = Math.min(item.height - 1, Math.max(0, Math.floor(((e.clientY - r.top) / r.height) * item.height)));
          const [rr, gg, bb] = ctx.getImageData(px, py, 1, 1).data;
          const hx = (n) => n.toString(16).padStart(2, '0');
          state.bgRemove.color = `#${hx(rr)}${hx(gg)}${hx(bb)}`;
          toast(`Removing color ${state.bgRemove.color.toUpperCase()}`, 'info');
          renderSidebar(); debouncePreview(30);
        });
      }
    } else {
      el.canvasArea.innerHTML = `<div class="preview-container"><img src="${state.previewUrl}" alt="Preview"></div>`;
    }

    el.statOriginal.textContent = `${item.width}×${item.height} • ${fmtBytes(item.origSize)}`;
    el.statOutput.textContent = `${res.width}×${res.height} • ${fmtBytes(res.blob.size)}`;
    const diff = item.origSize - res.blob.size;
    const pct = item.origSize > 0 ? Math.round((diff / item.origSize) * 100) : 0;
    el.statSavings.textContent = diff > 0 ? `−${pct}% saved` : diff < 0 ? `+${Math.abs(pct)}%` : 'Same';
  }

  function renderCropStage(item) {
    el.canvasArea.innerHTML = `<div class="crop-wrapper" id="cropWrapper">
      <img src="${item.src}" id="cropImg" alt="Crop source">
      <div class="crop-box" id="cropBox"><div class="crop-grid"></div>
        ${['nw','ne','sw','se','n','s','e','w'].map((h) => `<div class="crop-handle ${h}" data-h="${h}"></div>`).join('')}
        <div class="crop-dims-tag" id="cropDimsTag"></div>
      </div></div>`;
    const img = document.getElementById('cropImg'), box = document.getElementById('cropBox'), tag = document.getElementById('cropDimsTag'), wrap = document.getElementById('cropWrapper');
    const sync = () => {
      const c = state.crop;
      box.style.left = c.x * 100 + '%'; box.style.top = c.y * 100 + '%'; box.style.width = c.w * 100 + '%'; box.style.height = c.h * 100 + '%';
      const cw = Math.round(c.w * item.width), ch = Math.round(c.h * item.height);
      tag.textContent = `${cw} × ${ch} px`; el.statOutput.textContent = `${cw}×${ch}`;
    };
    sync();
    let d = null;
    box.addEventListener('pointerdown', (e) => {
      e.preventDefault(); const r = img.getBoundingClientRect();
      d = { h: e.target.dataset.h || 'move', sx: e.clientX, sy: e.clientY, rw: r.width, rh: r.height, o: { ...state.crop } };
      wrap.setPointerCapture(e.pointerId);
    });
    wrap.addEventListener('pointermove', (e) => {
      if (!d) return;
      const dx = (e.clientX - d.sx) / d.rw, dy = (e.clientY - d.sy) / d.rh;
      let { x, y, w, h } = d.o;
      if (d.h === 'move') { x = Math.max(0, Math.min(1 - w, d.o.x + dx)); y = Math.max(0, Math.min(1 - h, d.o.y + dy)); }
      else {
        if (d.h.includes('e')) w = Math.max(0.06, Math.min(1 - d.o.x, d.o.w + dx));
        if (d.h.includes('s')) h = Math.max(0.06, Math.min(1 - d.o.y, d.o.h + dy));
        if (d.h.includes('w')) { const nw = Math.max(0.06, Math.min(d.o.x + d.o.w, d.o.w - dx)); x = d.o.x + d.o.w - nw; w = nw; }
        if (d.h.includes('n')) { const nh = Math.max(0.06, Math.min(d.o.y + d.o.h, d.o.h - dy)); y = d.o.y + d.o.h - nh; h = nh; }
      }
      Object.assign(state.crop, { x, y, w, h }); sync();
    });
    wrap.addEventListener('pointerup', () => d = null);
  }

  function applyCropAspect(k) {
    state.crop.ratio = k; const item = activeImage(); if (!item) return;
    const map = { '1:1':1, '4:3':4/3, '16:9':16/9, '9:16':9/16, '4:5':4/5, '3:2':3/2, '35:45':35/45 };
    const tr = map[k];
    if (!tr) { Object.assign(state.crop, { x:0.08, y:0.08, w:0.84, h:0.84 }); updatePreview(); return; }
    const ir = item.width / item.height;
    let cw = tr > ir ? 0.9 : (0.9 * tr) / ir;
    let ch = tr > ir ? (0.9 * ir) / tr : 0.9;
    Object.assign(state.crop, { w: cw, h: ch, x: (1 - cw) / 2, y: (1 - ch) / 2 });
    updatePreview();
  }

  function renderPickerStage(item) {
    el.canvasArea.innerHTML = `<div class="preview-container"><canvas id="pickerCanvas" class="picker-canvas"></canvas></div>`;
    const c = document.getElementById('pickerCanvas'); c.width = item.width; c.height = item.height;
    const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(item.img, 0, 0);
    c.addEventListener('click', (e) => {
      const r = c.getBoundingClientRect();
      const px = Math.min(item.width - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * item.width)));
      const py = Math.min(item.height - 1, Math.max(0, Math.floor(((e.clientY - r.top) / r.height) * item.height)));
      const [red, grn, blu] = ctx.getImageData(px, py, 1, 1).data;
      const hx = (n) => n.toString(16).padStart(2, '0');
      const hex = `#${hx(red)}${hx(grn)}${hx(blu)}`;
      const rn = red/255, gn = grn/255, bn = blu/255, mx = Math.max(rn,gn,bn), mn = Math.min(rn,gn,bn);
      let hh = 0, ss = 0; const ll = (mx + mn) / 2;
      if (mx !== mn) {
        const d = mx - mn; ss = ll > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        hh = mx === rn ? ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6 : mx === gn ? ((bn - rn) / d + 2) / 6 : ((rn - gn) / d + 4) / 6;
      }
      state.picker.hex = hex; state.picker.rgb = `rgb(${red}, ${grn}, ${blu})`;
      state.picker.hsl = `hsl(${Math.round(hh*360)}, ${Math.round(ss*100)}%, ${Math.round(ll*100)}%)`;
      if (!state.picker.history.includes(hex)) state.picker.history = [hex, ...state.picker.history].slice(0, 10);
      el.statOutput.textContent = hex.toUpperCase();
      renderSidebar();
    });
  }

  /* ------------------------------------------------------------------------
     Sidebar Controls
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const t = state.tool, item = activeImage();
    let html = '', footer = '';

    if (t === 'resize' || t === 'bulk') {
      const c = state.resize, bulk = t === 'bulk' || state.images.length > 1;
      html = `
        <div class="sidebar-title"><span>${t === 'bulk' ? 'Bulk Resize' : 'Resize Settings'}</span></div>
        <div class="seg-tabs">
          <button type="button" class="seg-tab${c.mode==='size'?' active':''}" data-rmode="size">By Size</button>
          <button type="button" class="seg-tab${c.mode==='percent'?' active':''}" data-rmode="percent">Percent</button>
          <button type="button" class="seg-tab${c.mode==='kb'?' active':''}" data-rmode="kb">Target KB</button>
        </div>
        ${c.mode === 'size' ? `
          <div class="field-group"><label class="field-label">Preset</label>
            <select id="presetSelect" class="select"><option value="">— Optional preset —</option>${PRESETS.map((p) => `<option value="${p.id}">${p.label} (${p.w}×${p.h} ${p.unit})</option>`).join('')}</select></div>
          <div class="field-row">
            <div class="field-group"><label class="field-label">Unit</label><select id="resizeUnit" class="select">${['px','in','cm','mm'].map((u)=>`<option value="${u}" ${c.unit===u?'selected':''}>${u.toUpperCase()}</option>`).join('')}</select></div>
            <div class="field-group"><label class="field-label">DPI</label><select id="resizeDpi" class="select" ${c.unit==='px'?'disabled':''}>${[72,96,150,300].map((d)=>`<option value="${d}" ${c.dpi===d?'selected':''}>${d}</option>`).join('')}</select></div>
          </div>
          <div class="field-row-lock">
            <div class="field-group"><label class="field-label">Width (${c.unit})</label><input type="number" id="resizeWidth" class="input" min="1" step="${c.unit==='px'?'1':'0.1'}" value="${c.width}"></div>
            <button type="button" id="lockRatioBtn" class="lock-btn${c.lockRatio?' active':''}" title="Lock ratio">${c.lockRatio?'🔒':'🔓'}</button>
            <div class="field-group"><label class="field-label">Height (${c.unit})</label><input type="number" id="resizeHeight" class="input" min="1" step="${c.unit==='px'?'1':'0.1'}" value="${c.height}"></div>
          </div>
        ` : c.mode === 'percent' ? `
          <div class="field-group"><label class="field-label">Scale <span class="val" id="percentVal">${c.percent}%</span></label><input type="range" id="percentSlider" min="5" max="250" value="${c.percent}"></div>
          <div class="quick-btn-grid">${[25,50,75,100,125,150,200].map((p)=>`<button type="button" class="mini-pill${c.percent===p?' active':''}" data-qpct="${p}">${p}%</button>`).join('')}</div>
        ` : `
          <div class="field-group"><label class="field-label">Max Size (KB)</label><input type="number" id="targetKbInput" class="input" min="5" max="10240" value="${c.targetKb}"></div>
          <div class="quick-btn-grid">${[20,30,50,100,200,500].map((k)=>`<button type="button" class="mini-pill${c.targetKb===k?' active':''}" data-qkb="${k}">${k} KB</button>`).join('')}</div>
        `}
        <div class="divider"></div>
        <div class="field-group"><label class="field-label">Format</label>
          <select id="resizeFormat" class="select">
            <option value="original" ${c.format==='original'?'selected':''}>Original Format</option>
            <option value="image/jpeg" ${c.format==='image/jpeg'?'selected':''}>JPG</option>
            <option value="image/png" ${c.format==='image/png'?'selected':''}>PNG</option>
            <option value="image/webp" ${c.format==='image/webp'?'selected':''}>WebP</option>
          </select></div>
        ${c.mode!=='kb' && c.format!=='image/png' ? `<div class="field-group"><label class="field-label">Quality <span class="val" id="resizeQualityVal">${c.quality}%</span></label><input type="range" id="resizeQuality" min="10" max="100" value="${c.quality}"></div>` : ''}
      `;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Image</button>` +
        (bulk && state.images.length > 1 ? `<button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">📦 Download All (ZIP)</button>` : '');
    } else if (t === 'compress') {
      const c = state.compress;
      html = `
        <div class="sidebar-title"><span>Compress Settings</span></div>
        <div class="seg-tabs two-col">
          <button type="button" class="seg-tab${c.mode==='quality'?' active':''}" data-cmode="quality">Quality</button>
          <button type="button" class="seg-tab${c.mode==='kb'?' active':''}" data-cmode="kb">Target KB</button>
        </div>
        ${c.mode === 'quality'
          ? `<div class="field-group"><label class="field-label">Quality <span class="val" id="compQualityVal">${c.quality}%</span></label><input type="range" id="compQuality" min="10" max="98" value="${c.quality}"></div>`
          : `<div class="field-group"><label class="field-label">Max Size (KB)</label><input type="number" id="compTargetKb" class="input" min="5" max="10240" value="${c.targetKb}"></div>
             <div class="quick-btn-grid">${[20,50,100,200,500].map((k)=>`<button type="button" class="mini-pill${c.targetKb===k?' active':''}" data-qckb="${k}">${k} KB</button>`).join('')}</div>`}
        <div class="field-group"><label class="field-label">Format</label><select id="compFormat" class="select"><option value="image/jpeg" ${c.format==='image/jpeg'?'selected':''}>JPG</option><option value="image/webp" ${c.format==='image/webp'?'selected':''}>WebP</option></select></div>
        <div class="info-callout">Drag the <strong>⇄ slider</strong> to compare original vs compressed live.</div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Compressed</button>` +
        (state.images.length > 1 ? `<button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">📦 Compress All (ZIP)</button>` : '');
    } else if (t === 'crop') {
      html = `<div class="sidebar-title"><span>Crop Settings</span></div>
        <div class="field-group"><label class="field-label">Aspect Ratio</label><div class="quick-btn-grid">
          ${['free','1:1','4:3','16:9','9:16','4:5','3:2','35:45'].map((r)=>`<button type="button" class="mini-pill${state.crop.ratio===r?' active':''}" data-crop-ratio="${r}">${r==='free'?'Free':r==='35:45'?'Passport':r}</button>`).join('')}
        </div></div>
        <div class="info-callout">Drag box or pull corner handles to adjust crop area.</div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Cropped</button>
        <button type="button" class="btn btn-secondary btn-block" id="applyCropInPlaceBtn">✓ Apply &amp; Resize</button>`;
    } else if (t === 'convert') {
      const c = state.convert;
      html = `<div class="sidebar-title"><span>Convert Format</span></div>
        <div class="field-group"><label class="field-label">Output Format</label><select id="convFormat" class="select">
          <option value="image/jpeg" ${c.format==='image/jpeg'?'selected':''}>JPG</option>
          <option value="image/png" ${c.format==='image/png'?'selected':''}>PNG</option>
          <option value="image/webp" ${c.format==='image/webp'?'selected':''}>WebP</option>
          <option value="image/bmp" ${c.format==='image/bmp'?'selected':''}>BMP</option>
          <option value="image/x-icon" ${c.format==='image/x-icon'?'selected':''}>ICO (Favicon)</option>
        </select></div>
        ${c.format==='image/x-icon' ? `<div class="field-group"><label class="field-label">Icon Size</label><select id="icoSize" class="select">${[16,32,48,64,128,256].map((s)=>`<option value="${s}" ${c.icoSize===s?'selected':''}>${s}×${s} px</option>`).join('')}</select></div>` : ''}
        ${c.format==='image/jpeg'||c.format==='image/webp' ? `<div class="field-group"><label class="field-label">Quality <span class="val" id="convQualityVal">${c.quality}%</span></label><input type="range" id="convQuality" min="15" max="100" value="${c.quality}"></div>` : ''}
        ${c.format==='image/jpeg'||c.format==='image/bmp' ? `<div class="field-group"><label class="field-label">Background Color</label><div class="color-input-wrap"><input type="color" id="convBg" value="${c.bgColor}"><span>${c.bgColor.toUpperCase()}</span></div></div>` : ''}`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download .${extFromMime(c.format).toUpperCase()}</button>` +
        (state.images.length > 1 ? `<button type="button" class="btn btn-success btn-block" id="downloadAllZipBtn">📦 Convert All (ZIP)</button>` : '');
    } else if (t === 'rotate') {
      const c = state.rotate;
      html = `<div class="sidebar-title"><span>Rotate &amp; Flip</span></div>
        <div class="field-row"><button type="button" class="btn btn-secondary" id="rotLeft90">↺ 90°</button><button type="button" class="btn btn-secondary" id="rotRight90">↻ 90°</button></div>
        <div class="field-row"><button type="button" class="btn btn-secondary" id="rot180">⟳ 180°</button><button type="button" class="btn btn-secondary" id="rotReset">Reset</button></div>
        <div class="field-row"><button type="button" class="btn ${c.flipH?'btn-primary':'btn-secondary'}" id="flipHBtn">⇄ Flip H</button><button type="button" class="btn ${c.flipV?'btn-primary':'btn-secondary'}" id="flipVBtn">⇅ Flip V</button></div>
        <div class="field-group"><label class="field-label">Custom Angle <span class="val" id="customAngleVal">${c.customAngle}°</span></label><input type="range" id="customAngle" min="-45" max="45" value="${c.customAngle}"></div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Image</button>`;
    } else if (t === 'pdf') {
      const c = state.pdf;
      html = `<div class="sidebar-title"><span>PDF Settings</span></div>
        <div class="field-group"><label class="field-label">Page Size</label><select id="pdfPageSize" class="select"><option value="a4" ${c.pageSize==='a4'?'selected':''}>A4</option><option value="letter" ${c.pageSize==='letter'?'selected':''}>Letter</option><option value="fit" ${c.pageSize==='fit'?'selected':''}>Fit Image</option></select></div>
        ${c.pageSize!=='fit' ? `<div class="field-group"><label class="field-label">Orientation</label><select id="pdfOrientation" class="select"><option value="portrait" ${c.orientation==='portrait'?'selected':''}>Portrait</option><option value="landscape" ${c.orientation==='landscape'?'selected':''}>Landscape</option></select></div>` : ''}
        <div class="field-group"><label class="field-label">Margin</label><select id="pdfMargin" class="select"><option value="0" ${c.marginMm===0?'selected':''}>0 mm</option><option value="10" ${c.marginMm===10?'selected':''}>10 mm</option><option value="20" ${c.marginMm===20?'selected':''}>20 mm</option></select></div>
        <div class="field-group"><label class="field-label">Quality <span class="val" id="pdfQualityVal">${c.quality}%</span></label><input type="range" id="pdfQuality" min="40" max="98" value="${c.quality}"></div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadPdfBtn">📄 Download PDF</button>`;
    } else if (t === 'watermark') {
      const c = state.watermark;
      html = `<div class="sidebar-title"><span>Watermark</span></div>
        <div class="field-group"><label class="field-label">Text</label><input type="text" id="wmText" class="input" value="${escapeHtml(c.text)}"></div>
        <div class="field-row">
          <div class="field-group"><label class="field-label">Size <span class="val" id="wmSizeVal">${c.fontSize}</span></label><input type="range" id="wmSize" min="14" max="110" value="${c.fontSize}"></div>
          <div class="field-group"><label class="field-label">Opacity <span class="val" id="wmOpacityVal">${c.opacity}%</span></label><input type="range" id="wmOpacity" min="10" max="100" value="${c.opacity}"></div>
        </div>
        <div class="field-row">
          <div class="field-group"><label class="field-label">Color</label><div class="color-input-wrap"><input type="color" id="wmColor" value="${c.color}"></div></div>
          <div class="field-group"><label class="field-label">Angle <span class="val" id="wmAngleVal">${c.angle}°</span></label><input type="range" id="wmAngle" min="-90" max="90" value="${c.angle}"></div>
        </div>
        <label class="check-row"><input type="checkbox" id="wmTiled" ${c.tiled?'checked':''}> Repeat tiled pattern</label>
        ${!c.tiled ? `<div class="pos-grid">${[['tl','↖'],['tc','↑'],['tr','↗'],['ml','←'],['mc','•'],['mr','→'],['bl','↙'],['bc','↓'],['br','↘']].map(([k,s])=>`<button type="button" class="pos-btn${c.position===k?' active':''}" data-wmpos="${k}">${s}</button>`).join('')}</div>` : ''}`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Watermarked</button>`;
    } else if (t === 'filters') {
      const c = state.filters;
      html = `<div class="sidebar-title"><span>Photo Filters</span><button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Reset</button></div>
        <div class="quick-btn-grid">${Object.entries(FILTER_PRESETS).map(([k,p])=>`<button type="button" class="mini-pill${c.preset===k?' active':''}" data-fpreset="${k}">${p.label}</button>`).join('')}</div>
        ${[['brightness','Brightness',20,200,'%'],['contrast','Contrast',20,200,'%'],['saturation','Saturation',0,250,'%'],['blur','Blur',0,12,'px'],['grayscale','Grayscale',0,100,'%'],['sepia','Sepia',0,100,'%']].map(([k,l,mn,mx,u])=>`
          <div class="field-group"><label class="field-label">${l} <span class="val" id="fltval_${k}">${c[k]}${u}</span></label><input type="range" data-fkey="${k}" data-funit="${u}" min="${mn}" max="${mx}" value="${c[k]}"></div>`).join('')}`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download Filtered</button>`;
    } else if (t === 'compress-pdf') {
      const c = state.compressPdf;
      html = `<div class="sidebar-title"><span>Compress PDF</span></div>
        <div class="seg-tabs two-col">
          <button type="button" class="seg-tab${c.mode==='quality'?' active':''}" data-pdfmode="quality">Quality</button>
          <button type="button" class="seg-tab${c.mode==='kb'?' active':''}" data-pdfmode="kb">Target KB</button>
        </div>
        ${c.mode === 'quality' ? `
          <div class="quick-btn-grid">
            <button type="button" class="mini-pill${c.quality===42?' active':''}" data-pdfpreset="strong">Strong</button>
            <button type="button" class="mini-pill${c.quality===62?' active':''}" data-pdfpreset="balanced">Balanced</button>
            <button type="button" class="mini-pill${c.quality===82?' active':''}" data-pdfpreset="high">High</button>
          </div>
          <div class="field-group"><label class="field-label">JPEG Quality <span class="val" id="cpdfQualVal">${c.quality}%</span></label><input type="range" id="cpdfQual" min="20" max="95" value="${c.quality}"></div>
        ` : `
          <div class="field-group"><label class="field-label">Target Max Size (KB)</label><input type="number" id="cpdfTargetKb" class="input" min="20" max="20480" value="${c.targetKb}"></div>
          <div class="quick-btn-grid">${[100,200,300,500,1024].map((k)=>`<button type="button" class="mini-pill${c.targetKb===k?' active':''}" data-cpdfkb="${k}">${k>=1024?'1 MB':k+' KB'}</button>`).join('')}</div>
        `}
        <div class="field-group"><label class="field-label">Resolution Scale</label>
          <select id="cpdfScale" class="select">
            <option value="0.85" ${c.scale===0.85?'selected':''}>0.85× (Smallest file)</option>
            <option value="1.15" ${c.scale===1.15?'selected':''}>1.15× (Balanced)</option>
            <option value="1.5" ${c.scale===1.5?'selected':''}>1.5× (Sharp text)</option>
            <option value="1.85" ${c.scale===1.85?'selected':''}>1.85× (High Detail)</option>
          </select>
        </div>
        <div class="info-callout">Runs 100% inside your browser — PDFs are never uploaded. Best for scanned &amp; image-heavy PDFs.</div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="runCompressPdfBtn">📉 Compress &amp; Download PDF</button>`;
    } else if (t === 'bg-remove') {
      const c = state.bgRemove;
      html = `<div class="sidebar-title"><span>Remove Background</span><button type="button" class="btn btn-secondary btn-sm" id="resetBgRemoveBtn">Auto</button></div>
        <div class="seg-tabs two-col">
          <button type="button" class="seg-tab${c.mode==='edge'?' active':''}" data-bgmode="edge">Edges Only</button>
          <button type="button" class="seg-tab${c.mode==='global'?' active':''}" data-bgmode="global">All Matching</button>
        </div>
        <div class="field-group"><label class="field-label">Tolerance <span class="val" id="bgTolVal">${c.tolerance}</span></label><input type="range" id="bgTol" min="5" max="100" value="${c.tolerance}"></div>
        <div class="field-group"><label class="field-label">Edge Softness <span class="val" id="bgFeatVal">${c.feather}</span></label><input type="range" id="bgFeat" min="0" max="35" value="${c.feather}"></div>
        <div class="field-group"><label class="field-label">Replace Background With</label>
          <div class="quick-btn-grid">
            ${[['transparent','Transparent'],['white','White'],['black','Black'],['blue','Passport Blue'],['custom','Custom']].map(([k,l])=>`<button type="button" class="mini-pill${c.replace===k?' active':''}" data-bgrep="${k}">${l}</button>`).join('')}
          </div>
        </div>
        ${c.replace==='custom' ? `<div class="field-group"><label class="field-label">Custom Color</label><div class="color-input-wrap"><input type="color" id="bgCustomColor" value="${c.customBg}"><span>${c.customBg.toUpperCase()}</span></div></div>` : ''}
        <div class="info-callout"><strong>Tip:</strong> Click anywhere on the photo to pick the exact background color to erase. Best for logos, solid walls, studio &amp; passport photos.</div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" id="downloadCurrentBtn">⬇ Download ${c.replace==='transparent'?'Transparent PNG':'JPG'}</button>`;
    } else if (t === 'picker') {
      const p = state.picker;
      html = `<div class="sidebar-title"><span>Color Picker</span></div>
        <div class="color-preview-big" style="background:${p.hex};"></div>
        <div class="color-code-row"><span>HEX</span><code>${p.hex.toUpperCase()}</code><button type="button" class="mini-pill" data-copy="${p.hex.toUpperCase()}">Copy</button></div>
        <div class="color-code-row"><span>RGB</span><code>${p.rgb}</code><button type="button" class="mini-pill" data-copy="${p.rgb}">Copy</button></div>
        <div class="color-code-row"><span>HSL</span><code>${p.hsl}</code><button type="button" class="mini-pill" data-copy="${p.hsl}">Copy</button></div>
        <div class="palette-swatches">${p.history.map((col)=>`<button type="button" class="swatch-dot" style="background:${col};" data-copy="${col.toUpperCase()}"></button>`).join('')}</div>`;
      footer = `<button type="button" class="btn btn-primary btn-lg btn-block" data-copy="${p.hex.toUpperCase()}">Copy ${p.hex.toUpperCase()}</button>`;
    }

    el.sidebarControls.innerHTML = html;
    el.sidebarFooter.innerHTML = footer;
    bindSidebar(item);
  }

  function bindSidebar(item) {
    const q = (id) => document.getElementById(id);
    const on = (id, ev, fn) => { const n = q(id); if (n) n.addEventListener(ev, fn); };

    el.sidebarControls.querySelectorAll('[data-rmode]').forEach((b) => b.addEventListener('click', () => { state.resize.mode = b.dataset.rmode; renderSidebar(); debouncePreview(40); }));
    on('presetSelect', 'change', (e) => { if (e.target.value) applyPreset(e.target.value); });
    on('resizeUnit', 'change', (e) => {
      const pw = unitToPx(state.resize.width, state.resize.unit, state.resize.dpi);
      const ph = unitToPx(state.resize.height, state.resize.unit, state.resize.dpi);
      state.resize.unit = e.target.value;
      state.resize.width = pxToUnit(pw, state.resize.unit, state.resize.dpi);
      state.resize.height = pxToUnit(ph, state.resize.unit, state.resize.dpi);
      renderSidebar(); debouncePreview(40);
    });
    on('resizeDpi', 'change', (e) => { state.resize.dpi = parseInt(e.target.value, 10) || 300; debouncePreview(40); });
    on('lockRatioBtn', 'click', () => { state.resize.lockRatio = !state.resize.lockRatio; renderSidebar(); });
    on('resizeWidth', 'input', (e) => {
      const v = parseFloat(e.target.value); if (!v || v <= 0) return; state.resize.width = v;
      if (state.resize.lockRatio && item) { const nh = v * (item.height / item.width); state.resize.height = state.resize.unit === 'px' ? Math.max(1, Math.round(nh)) : +nh.toFixed(2); if (q('resizeHeight')) q('resizeHeight').value = state.resize.height; }
      debouncePreview();
    });
    on('resizeHeight', 'input', (e) => {
      const v = parseFloat(e.target.value); if (!v || v <= 0) return; state.resize.height = v;
      if (state.resize.lockRatio && item) { const nw = v * (item.width / item.height); state.resize.width = state.resize.unit === 'px' ? Math.max(1, Math.round(nw)) : +nw.toFixed(2); if (q('resizeWidth')) q('resizeWidth').value = state.resize.width; }
      debouncePreview();
    });
    on('percentSlider', 'input', (e) => { state.resize.percent = +e.target.value; if (q('percentVal')) q('percentVal').textContent = state.resize.percent + '%'; debouncePreview(); });
    el.sidebarControls.querySelectorAll('[data-qpct]').forEach((b) => b.addEventListener('click', () => { state.resize.percent = +b.dataset.qpct; renderSidebar(); debouncePreview(40); }));
    on('targetKbInput', 'input', (e) => { state.resize.targetKb = Math.max(5, +e.target.value || 50); debouncePreview(200); });
    el.sidebarControls.querySelectorAll('[data-qkb]').forEach((b) => b.addEventListener('click', () => { state.resize.targetKb = +b.dataset.qkb; renderSidebar(); debouncePreview(40); }));
    on('resizeFormat', 'change', (e) => { state.resize.format = e.target.value; renderSidebar(); debouncePreview(40); });
    on('resizeQuality', 'input', (e) => { state.resize.quality = +e.target.value; if (q('resizeQualityVal')) q('resizeQualityVal').textContent = state.resize.quality + '%'; debouncePreview(); });

    el.sidebarControls.querySelectorAll('[data-cmode]').forEach((b) => b.addEventListener('click', () => { state.compress.mode = b.dataset.cmode; renderSidebar(); debouncePreview(40); }));
    on('compQuality', 'input', (e) => { state.compress.quality = +e.target.value; if (q('compQualityVal')) q('compQualityVal').textContent = state.compress.quality + '%'; debouncePreview(); });
    on('compTargetKb', 'input', (e) => { state.compress.targetKb = Math.max(5, +e.target.value || 100); debouncePreview(200); });
    el.sidebarControls.querySelectorAll('[data-qckb]').forEach((b) => b.addEventListener('click', () => { state.compress.targetKb = +b.dataset.qckb; renderSidebar(); debouncePreview(40); }));
    on('compFormat', 'change', (e) => { state.compress.format = e.target.value; debouncePreview(40); });

    el.sidebarControls.querySelectorAll('[data-crop-ratio]').forEach((b) => b.addEventListener('click', () => { applyCropAspect(b.dataset.cropRatio); renderSidebar(); }));
    on('applyCropInPlaceBtn', 'click', async () => {
      if (!item) return; const res = await processItem(item, 'crop'); const url = URL.createObjectURL(res.blob), img = new Image();
      img.onload = () => { URL.revokeObjectURL(item.src); item.img = img; item.src = url; item.width = img.naturalWidth; item.height = img.naturalHeight; item.origSize = res.blob.size; initResizeDims(); setTool('resize'); toast('Crop applied!', 'success'); };
      img.src = url;
    });

    on('convFormat', 'change', (e) => { state.convert.format = e.target.value; renderSidebar(); debouncePreview(40); });
    on('icoSize', 'change', (e) => { state.convert.icoSize = +e.target.value || 64; debouncePreview(40); });
    on('convQuality', 'input', (e) => { state.convert.quality = +e.target.value; if (q('convQualityVal')) q('convQualityVal').textContent = state.convert.quality + '%'; debouncePreview(); });
    on('convBg', 'input', (e) => { state.convert.bgColor = e.target.value; debouncePreview(); });

    on('rotLeft90', 'click', () => { state.rotate.deg = (state.rotate.deg - 90) % 360; debouncePreview(20); });
    on('rotRight90', 'click', () => { state.rotate.deg = (state.rotate.deg + 90) % 360; debouncePreview(20); });
    on('rot180', 'click', () => { state.rotate.deg = (state.rotate.deg + 180) % 360; debouncePreview(20); });
    on('rotReset', 'click', () => { Object.assign(state.rotate, { deg:0, customAngle:0, flipH:false, flipV:false }); renderSidebar(); debouncePreview(20); });
    on('flipHBtn', 'click', () => { state.rotate.flipH = !state.rotate.flipH; renderSidebar(); debouncePreview(20); });
    on('flipVBtn', 'click', () => { state.rotate.flipV = !state.rotate.flipV; renderSidebar(); debouncePreview(20); });
    on('customAngle', 'input', (e) => { state.rotate.customAngle = +e.target.value; if (q('customAngleVal')) q('customAngleVal').textContent = state.rotate.customAngle + '°'; debouncePreview(); });

    on('pdfPageSize', 'change', (e) => { state.pdf.pageSize = e.target.value; renderSidebar(); updatePreview(); });
    on('pdfOrientation', 'change', (e) => { state.pdf.orientation = e.target.value; });
    on('pdfMargin', 'change', (e) => { state.pdf.marginMm = +e.target.value || 0; });
    on('pdfQuality', 'input', (e) => { state.pdf.quality = +e.target.value; if (q('pdfQualityVal')) q('pdfQualityVal').textContent = state.pdf.quality + '%'; });
    on('downloadPdfBtn', 'click', async () => {
      const btn = q('downloadPdfBtn'); btn.disabled = true; btn.textContent = 'Creating PDF...';
      try { const b = await buildPDF(state.images, state.pdf); downloadBlob(b, 'next-page-resize.pdf'); toast(`PDF downloaded (${fmtBytes(b.size)})`, 'success'); }
      catch { toast('PDF creation failed.', 'error'); }
      finally { btn.disabled = false; btn.textContent = '📄 Download PDF'; }
    });

    on('wmText', 'input', (e) => { state.watermark.text = e.target.value; debouncePreview(); });
    on('wmSize', 'input', (e) => { state.watermark.fontSize = +e.target.value; if (q('wmSizeVal')) q('wmSizeVal').textContent = state.watermark.fontSize; debouncePreview(); });
    on('wmOpacity', 'input', (e) => { state.watermark.opacity = +e.target.value; if (q('wmOpacityVal')) q('wmOpacityVal').textContent = state.watermark.opacity + '%'; debouncePreview(); });
    on('wmColor', 'input', (e) => { state.watermark.color = e.target.value; debouncePreview(); });
    on('wmAngle', 'input', (e) => { state.watermark.angle = +e.target.value; if (q('wmAngleVal')) q('wmAngleVal').textContent = state.watermark.angle + '°'; debouncePreview(); });
    on('wmTiled', 'change', (e) => { state.watermark.tiled = e.target.checked; renderSidebar(); debouncePreview(30); });
    el.sidebarControls.querySelectorAll('[data-wmpos]').forEach((b) => b.addEventListener('click', () => { state.watermark.position = b.dataset.wmpos; renderSidebar(); debouncePreview(30); }));

    el.sidebarControls.querySelectorAll('[data-fpreset]').forEach((b) => b.addEventListener('click', () => { Object.assign(state.filters, FILTER_PRESETS[b.dataset.fpreset], { preset: b.dataset.fpreset }); renderSidebar(); debouncePreview(30); }));
    el.sidebarControls.querySelectorAll('[data-fkey]').forEach((inp) => inp.addEventListener('input', (e) => { state.filters[inp.dataset.fkey] = +e.target.value; state.filters.preset = ''; const lbl = q('fltval_' + inp.dataset.fkey); if (lbl) lbl.textContent = e.target.value + inp.dataset.funit; debouncePreview(); }));
    on('resetFiltersBtn', 'click', () => { Object.assign(state.filters, FILTER_PRESETS.original, { preset: 'original' }); renderSidebar(); debouncePreview(30); });

    // Compress PDF controls
    el.sidebarControls.querySelectorAll('[data-pdfmode]').forEach((b) => b.addEventListener('click', () => { state.compressPdf.mode = b.dataset.pdfmode; renderSidebar(); }));
    el.sidebarControls.querySelectorAll('[data-pdfpreset]').forEach((b) => b.addEventListener('click', () => {
      const m = { strong: [42, 0.85], balanced: [62, 1.15], high: [82, 1.5] }[b.dataset.pdfpreset];
      if (m) { state.compressPdf.quality = m[0]; state.compressPdf.scale = m[1]; renderSidebar(); }
    }));
    on('cpdfQual', 'input', (e) => { state.compressPdf.quality = +e.target.value; if (q('cpdfQualVal')) q('cpdfQualVal').textContent = state.compressPdf.quality + '%'; });
    on('cpdfTargetKb', 'input', (e) => { state.compressPdf.targetKb = Math.max(20, +e.target.value || 300); });
    el.sidebarControls.querySelectorAll('[data-cpdfkb]').forEach((b) => b.addEventListener('click', () => { state.compressPdf.targetKb = +b.dataset.cpdfkb; renderSidebar(); }));
    on('cpdfScale', 'change', (e) => { state.compressPdf.scale = parseFloat(e.target.value) || 1.15; });
    on('runCompressPdfBtn', 'click', async () => {
      if (!state.pdfFile) return;
      const btn = q('runCompressPdfBtn'), txt = btn.textContent;
      btn.disabled = true;
      try {
        const blob = await compressPdfWithSettings((msg) => { btn.textContent = msg; });
        if (!blob) throw new Error('Compression failed');
        state.pdfFile.compressedBlob = blob;
        updatePreview();
        const fn = `${baseFileName(state.pdfFile.name)}-compressed.pdf`;
        downloadBlob(blob, fn);
        toast(`Compressed: ${fmtBytes(state.pdfFile.origSize)} → ${fmtBytes(blob.size)}`, 'success');
      } catch (err) {
        console.error(err);
        toast('PDF compression failed.', 'error');
      } finally {
        btn.disabled = false; btn.textContent = txt;
      }
    });

    // Background Remover controls
    el.sidebarControls.querySelectorAll('[data-bgmode]').forEach((b) => b.addEventListener('click', () => { state.bgRemove.mode = b.dataset.bgmode; renderSidebar(); debouncePreview(30); }));
    on('bgTol', 'input', (e) => { state.bgRemove.tolerance = +e.target.value; if (q('bgTolVal')) q('bgTolVal').textContent = e.target.value; debouncePreview(60); });
    on('bgFeat', 'input', (e) => { state.bgRemove.feather = +e.target.value; if (q('bgFeatVal')) q('bgFeatVal').textContent = e.target.value; debouncePreview(60); });
    el.sidebarControls.querySelectorAll('[data-bgrep]').forEach((b) => b.addEventListener('click', () => { state.bgRemove.replace = b.dataset.bgrep; renderSidebar(); debouncePreview(30); }));
    on('bgCustomColor', 'input', (e) => { state.bgRemove.customBg = e.target.value; debouncePreview(60); });
    on('resetBgRemoveBtn', 'click', () => { state.bgRemove.color = null; state.bgRemove.tolerance = 34; state.bgRemove.feather = 12; renderSidebar(); debouncePreview(30); toast('Auto-detected corners!'); });

    document.querySelectorAll('#sidebarControls [data-copy], #sidebarFooter [data-copy]').forEach((b) => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); toast(`Copied ${b.dataset.copy}`, 'success'); } catch { toast(b.dataset.copy); }
    }));

    on('downloadCurrentBtn', 'click', async () => {
      if (!item) return; const btn = q('downloadCurrentBtn'), txt = btn.textContent;
      btn.disabled = true; btn.textContent = 'Preparing...';
      try { const res = await processItem(item, state.tool); const fn = `${baseFileName(item.name)}-resized.${extFromMime(res.mime)}`; downloadBlob(res.blob, fn); toast(`Downloaded ${fn}`, 'success'); }
      catch { toast('Download failed.', 'error'); }
      finally { btn.disabled = false; btn.textContent = txt; }
    });

    on('downloadAllZipBtn', 'click', async () => {
      const btn = q('downloadAllZipBtn'), txt = btn.textContent; btn.disabled = true;
      try {
        const zip = typeof window.JSZip !== 'undefined' ? new window.JSZip() : null;
        for (let i = 0; i < state.images.length; i++) {
          const im = state.images[i]; btn.textContent = `Processing ${i + 1}/${state.images.length}...`;
          const res = await processItem(im, state.tool);
          const fn = `${baseFileName(im.name)}-${i + 1}.${extFromMime(res.mime)}`;
          if (zip) zip.file(fn, res.blob); else downloadBlob(res.blob, fn);
        }
        if (zip) downloadBlob(await zip.generateAsync({ type: 'blob' }), 'next-page-resize.zip');
        toast(`Done (${state.images.length} images)!`, 'success');
      } catch { toast('Bulk download failed.', 'error'); }
      finally { btn.disabled = false; btn.textContent = txt; }
    });
  }

  /* ------------------------------------------------------------------------
     Global Events
     ------------------------------------------------------------------------ */
  function bindEvents() {
    if (el.footerYear) el.footerYear.textContent = String(new Date().getFullYear());

    document.addEventListener('click', (e) => {
      const tbtn = e.target.closest('[data-tool]');
      if (tbtn) {
        e.preventDefault();
        setTool(tbtn.dataset.tool, { presetFormat: tbtn.dataset.presetFormat, convertFormat: tbtn.dataset.convertFormat, cropPreset: tbtn.dataset.cropPreset });
        return;
      }
      const kbBtn = e.target.closest('[data-quick-kb]');
      if (kbBtn) { applyTargetKb(+kbBtn.dataset.quickKb); return; }
      if (!e.target.closest('#splitBtnWrap') && el.splitMenu) el.splitMenu.classList.add('hidden');
      if (!e.target.closest('#toolSearchWrap') && el.searchResultsDropdown) el.searchResultsDropdown.classList.add('hidden');
    });

    if (el.toolSearchInput) el.toolSearchInput.addEventListener('input', (e) => runSearch(e.target.value));
    if (el.searchResultsDropdown) el.searchResultsDropdown.addEventListener('click', (e) => {
      const r = e.target.closest('.search-result-item'); if (!r) return;
      if (r.dataset.stype === 'tool') setTool(r.dataset.sid);
      else if (r.dataset.stype === 'kb') applyTargetKb(+r.dataset.skb);
      el.searchResultsDropdown.classList.add('hidden'); el.toolSearchInput.value = '';
    });

    if (el.mobileMenuBtn) el.mobileMenuBtn.addEventListener('click', () => el.mobileDrawer.classList.remove('hidden'));
    if (el.closeMobileDrawerBtn) el.closeMobileDrawerBtn.addEventListener('click', () => el.mobileDrawer.classList.add('hidden'));
    if (el.mobileDrawer) el.mobileDrawer.addEventListener('click', (e) => { if (e.target === el.mobileDrawer) el.mobileDrawer.classList.add('hidden'); });
    if (el.mobileToolSearch) el.mobileToolSearch.addEventListener('input', (e) => renderMobileToolList(e.target.value));

    if (el.selectImagesBtn) el.selectImagesBtn.addEventListener('click', (e) => { e.stopPropagation(); el.fileInput.click(); });
    if (el.splitArrowBtn) el.splitArrowBtn.addEventListener('click', (e) => { e.stopPropagation(); el.splitMenu.classList.toggle('hidden'); });
    if (el.menuFromComputerBtn) el.menuFromComputerBtn.addEventListener('click', (e) => { e.stopPropagation(); el.splitMenu.classList.add('hidden'); el.fileInput.click(); });
    if (el.menuSampleBtn) el.menuSampleBtn.addEventListener('click', (e) => { e.stopPropagation(); el.splitMenu.classList.add('hidden'); generateSampleImage(); });
    if (el.menuPasteHintBtn) el.menuPasteHintBtn.addEventListener('click', (e) => { e.stopPropagation(); el.splitMenu.classList.add('hidden'); toast('Press Ctrl + V to paste an image!'); });

    if (el.dropzone) {
      el.dropzone.addEventListener('click', (e) => {
        if (e.target.closest('#splitBtnWrap') || e.target.closest('#dropSignInLink')) return;
        el.fileInput.click();
      });
      el.dropzone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.fileInput.click(); } });
    }
    if (el.fileInput) el.fileInput.addEventListener('change', (e) => { if (e.target.files.length) loadFiles(e.target.files); el.fileInput.value = ''; });
    if (el.addMoreBtn) el.addMoreBtn.addEventListener('click', () => el.fileInput.click());

    ['dragenter', 'dragover'].forEach((ev) => el.dropzoneWrapper.addEventListener(ev, (e) => { e.preventDefault(); el.dropzoneWrapper.classList.add('drag-over'); }));
    ['dragleave', 'drop'].forEach((ev) => el.dropzoneWrapper.addEventListener(ev, (e) => { e.preventDefault(); el.dropzoneWrapper.classList.remove('drag-over'); }));
    el.dropzoneWrapper.addEventListener('drop', (e) => { if (e.dataTransfer.files.length) loadFiles(e.dataTransfer.files); });
    el.editorShell.addEventListener('dragover', (e) => e.preventDefault());
    el.editorShell.addEventListener('drop', (e) => { e.preventDefault(); if (e.dataTransfer.files.length) loadFiles(e.dataTransfer.files); });

    document.addEventListener('paste', (e) => {
      const items = e.clipboardData && e.clipboardData.items; if (!items) return;
      const imgs = []; for (const it of items) if (it.type.startsWith('image/')) { const f = it.getAsFile(); if (f) imgs.push(f); }
      if (imgs.length) loadFiles(imgs);
    });

    if (el.quickRotateLeftBtn) el.quickRotateLeftBtn.addEventListener('click', () => bakeTransform(-90));
    if (el.quickRotateRightBtn) el.quickRotateRightBtn.addEventListener('click', () => bakeTransform(90));
    if (el.quickFlipHBtn) el.quickFlipHBtn.addEventListener('click', () => bakeTransform(0, true));
    if (el.clearAllBtn) el.clearAllBtn.addEventListener('click', () => {
      state.images.forEach((im) => URL.revokeObjectURL(im.src));
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      state.images = []; state.activeIdx = 0; state.previewBlob = null; state.previewUrl = null;
      state.pdfFile = null;
      renderWorkspace();
    });

    el.editorShell.addEventListener('click', (e) => {
      const rem = e.target.closest('[data-qremove]');
      if (rem) { e.stopPropagation(); const i = +rem.dataset.qremove; const [r] = state.images.splice(i, 1); if (r) URL.revokeObjectURL(r.src); if (state.activeIdx >= state.images.length) state.activeIdx = Math.max(0, state.images.length - 1); renderWorkspace(); return; }
      const mv = e.target.closest('[data-pdf-move]');
      if (mv) { const i = +mv.dataset.pdfMove, t = i + (+mv.dataset.dir); if (t >= 0 && t < state.images.length) { [state.images[i], state.images[t]] = [state.images[t], state.images[i]]; renderWorkspace(); } return; }
      const qi = e.target.closest('[data-qidx]');
      if (qi) { state.activeIdx = +qi.dataset.qidx; if (state.tool === 'resize') initResizeDims(); renderWorkspace(); }
    });
  }

  renderMobileToolList('');
  bindEvents();
  const h = window.location.hash.replace('#', '');
  if (TOOLS.some((t) => t.id === h)) setTool(h);
})();
