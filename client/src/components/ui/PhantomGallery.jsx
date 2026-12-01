import React, { useEffect, useRef } from 'react';

export const DEMO_BUS_ITEMS = [
  {
    title: 'Scania Crimson Aero',
    src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80',
    year: 2026,
    category: 'bus-exterior',
    desc: 'Full-body 3D aerodynamic sleeper coach livery with high-contrast racing stripes and reflective vinyl accents.',
  },
  {
    title: 'Volvo B11R Obsidian',
    src: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80',
    year: 2026,
    category: 'bus-exterior',
    desc: 'Stealth onyx black and metallic red multi-axle touring wrap engineered for interstate overnight fleets.',
  },
  {
    title: 'Metro LED Matrix Pro',
    src: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=1000&q=80',
    year: 2025,
    category: 'digital-name-board',
    desc: 'Daylight-visible RGB destination name board integrated seamlessly into a custom smoked acrylic front cowl.',
  },
  {
    title: 'BharatBenz Apex Sleeper',
    src: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=1000&q=80',
    year: 2026,
    category: 'bus-exterior',
    desc: 'Precision 1:1 blueprint-mapped exterior graphics with sweeping side-body contours and chrome trim highlights.',
  },
  {
    title: 'Grand Tourer Edition',
    src: 'https://images.unsplash.com/photo-1509749837427-ac94a2553d0e?auto=format&fit=crop&w=1000&q=80',
    year: 2025,
    category: 'bus-exterior',
    desc: 'Signature luxury coach wrap featuring dynamic speed-line geometry and weather-sealed 7-year cast vinyl.',
  },
  {
    title: 'Nightline Express 3D',
    src: 'https://images.unsplash.com/photo-1562619371-b67725b6fde2?auto=format&fit=crop&w=1000&q=80',
    year: 2026,
    category: 'bus-exterior',
    desc: 'High-visibility nocturnal fleet branding with neon red pin-striping and illuminated route insignia.',
  },
  {
    title: 'Skyline Coach Concept',
    src: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=1000&q=80',
    year: 2025,
    category: 'bus-exterior',
    desc: 'Panoramic glass-line integration with brushed titanium graphics and bold rear-hood typography.',
  },
  {
    title: 'Hyperion Digital Cowl',
    src: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1000&q=80',
    year: 2026,
    category: 'digital-name-board',
    desc: 'Programmable dual-zone LED route display paired with laser-cut backlit operator emblem.',
  },
  {
    title: 'Vanguard Fleet Series',
    src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80',
    year: 2025,
    category: 'bus-exterior',
    desc: 'Modular fleet identity system standardized across 15+ luxury AC sleeper coaches.',
  },
  {
    title: 'Titanium Transit Wrap',
    src: 'https://images.unsplash.com/photo-1520105072000-f44fc083e508?auto=format&fit=crop&w=1000&q=80',
    year: 2026,
    category: 'bus-exterior',
    desc: 'Clean architectural livery lines built for maximum highway presence and effortless fleet recognition.',
  },
  {
    title: 'WH Studio Flagship',
    src: '/assets/background.png',
    year: 2026,
    category: 'bus-exterior',
    desc: 'Custom WH Designs Automotive Studio showcase — Work Hits Different.',
  },
];

const CFG = {
  cellSize: 210,
  hoverColor: '#E10600',
  cellPadding: 10,
  gap: 10,
  arcAmount: 0.55,
  arcMaxAngleDeg: 26,
  arcAxis: 'horizontal',
  edgeFade: 0.25,
  parallaxEnabled: true,
  parallaxStrength: 0.1,
  parallaxEase: 0.12,
  parallaxWhileDragging: false,
  inertiaEnabled: true,
  throwFriction: 0.92,
  throwVelocityScale: 1,
  throwMinSpeed: 80,
  throwMaxSpeed: 2500,
  zoomValue: 0.72,
  DRAG_THRESHOLD: 4,
  PRESS_ZOOM_DELAY: 120,
  GRID_SIZE: 16,
};

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function computePinnedOffset(prevSize, nextSize, pivot, prevOffset) {
  const worldX = (pivot.x - prevOffset.x) / prevSize;
  const worldY = (pivot.y - prevOffset.y) / prevSize;
  return { x: pivot.x - worldX * nextSize, y: pivot.y - worldY * nextSize };
}

const toRad = (d) => (d * Math.PI) / 180;

function calcArcTransform({ cellCenterX, cellCenterY, viewportW, viewportH, arcAxis, arcMaxAngleDeg, arcAmount }) {
  const maxAngle = toRad(arcMaxAngleDeg) * clamp(arcAmount, 0, 1);
  if (maxAngle === 0 || viewportW === 0 || viewportH === 0) {
    return { z: 0, yawDeg: 0, pitchDeg: 0, edgeFactor: 0 };
  }
  if (arcAxis === 'horizontal') {
    const dx = (cellCenterX - viewportW / 2) / (viewportW / 2);
    const angle = dx * maxAngle;
    const radius = viewportW / (2 * Math.sin(Math.max(0.001, maxAngle)));
    const z = -radius * (Math.cos(angle) - 1);
    const yawDeg = -(angle * 180) / Math.PI;
    return { z, yawDeg, pitchDeg: 0, edgeFactor: Math.min(1, Math.abs(dx)) };
  } else {
    const dy = (cellCenterY - viewportH / 2) / (viewportH / 2);
    const angle = dy * maxAngle;
    const radius = viewportH / (2 * Math.sin(Math.max(0.001, maxAngle)));
    const z = -radius * (Math.cos(angle) - 1);
    const pitchDeg = (angle * 180) / Math.PI;
    return { z, yawDeg: 0, pitchDeg, edgeFactor: Math.min(1, Math.abs(dy)) };
  }
}

export default function PhantomGallery({ items = DEMO_BUS_ITEMS }) {
  const stageRef = useRef(null);
  const gridRef = useRef(null);
  const spotlightRef = useRef(null);
  const focusCardRef = useRef(null);
  const focusDimRef = useRef(null);
  const focusImgRef = useRef(null);
  const focusTitleRef = useRef(null);
  const focusYearRef = useRef(null);
  const focusDescRef = useRef(null);
  const focusCaretRef = useRef(null);

  const activeItems = items && items.length > 0 ? items : DEMO_BUS_ITEMS;

  useEffect(() => {
    const stage = stageRef.current;
    const grid = gridRef.current;
    const spotlightEl = spotlightRef.current;
    const focusDim = focusDimRef.current;
    const focusCard = focusCardRef.current;
    const focusImg = focusImgRef.current;
    const focusTitle = focusTitleRef.current;
    const focusYear = focusYearRef.current;
    const focusDesc = focusDescRef.current;
    const focusCaret = focusCaretRef.current;

    if (!stage || !grid || !spotlightEl) return;

    const getCellBaseSize = () => (window.innerWidth < 640 ? 155 : CFG.cellSize);

    let baseSize = getCellBaseSize();
    let offset = { x: 0, y: 0 };
    let targetOffset = { x: 0, y: 0 };
    let inertia = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };
    let mouseOffset = { x: 0, y: 0 };
    let targetMouseOff = { x: 0, y: 0 };
    let currentCellSize = baseSize;
    let targetCellSize = baseSize;
    let viewport = { w: stage.clientWidth || window.innerWidth, h: stage.clientHeight || window.innerHeight };
    let isPressing = false;
    let isDragging = false;
    let inertiaActive = false;
    let pressPos = { x: 0, y: 0 };
    let startOffset = { x: 0, y: 0 };
    let lastMove = { x: 0, y: 0, t: performance.now() };
    let pressTimer = null;
    let lastTime = performance.now();
    let rafId = 0;

    const cellCache = {};

    function ensureCell(gx, gy) {
      const key = `${gx}-${gy}`;
      let el = cellCache[key];
      if (!el) {
        el = document.createElement('div');
        el.className = 'pg-cell';
        const thumb = document.createElement('div');
        thumb.className = 'pg-thumb';
        const meta = document.createElement('div');
        meta.className = 'pg-meta';
        const title = document.createElement('span');
        title.className = 'pg-title';
        const year = document.createElement('span');
        year.className = 'pg-year';
        meta.appendChild(title);
        meta.appendChild(year);
        el.appendChild(thumb);
        el.appendChild(meta);
        el.addEventListener('mouseenter', () => {
          el.style.backgroundColor = CFG.hoverColor;
        });
        el.addEventListener('mouseleave', () => {
          el.style.backgroundColor = 'rgba(0,0,0,0.25)';
        });
        grid.appendChild(el);
        cellCache[key] = el;
      }
      return el;
    }

    function render() {
      const cellWithGap = currentCellSize;
      const startX = Math.floor(-offset.x / cellWithGap) - 4;
      const startY = Math.floor(-offset.y / cellWithGap) - 4;
      const active = new Set();

      for (let y = startY; y < startY + CFG.GRID_SIZE; y++) {
        for (let x = startX; x < startX + CFG.GRID_SIZE; x++) {
          const idx = Math.abs((x + y * 3) % activeItems.length);
          const item = activeItems[idx];
          const key = `${x}-${y}`;
          active.add(key);
          const el = ensureCell(x, y);

          const tileLeft = x * cellWithGap + offset.x + mouseOffset.x + inertia.x;
          const tileTop = y * cellWithGap + offset.y + mouseOffset.y + inertia.y;
          const cx = tileLeft + currentCellSize / 2;
          const cy = tileTop + currentCellSize / 2;

          const { z, yawDeg, pitchDeg, edgeFactor } = calcArcTransform({
            cellCenterX: cx,
            cellCenterY: cy,
            viewportW: viewport.w,
            viewportH: viewport.h,
            arcAxis: CFG.arcAxis,
            arcMaxAngleDeg: CFG.arcMaxAngleDeg,
            arcAmount: CFG.arcAmount,
          });
          const scale = 1 - CFG.edgeFade * (edgeFactor * edgeFactor);
          const opacity = 1 - 0.4 * (edgeFactor * CFG.arcAmount);

          el.style.left = tileLeft + 'px';
          el.style.top = tileTop + 'px';
          el.style.width = currentCellSize + 'px';
          el.style.height = currentCellSize + 'px';
          el.style.padding = CFG.cellPadding + 'px';
          el.style.transform = `translate3d(0, 0, ${z}px) rotateY(${yawDeg}deg) rotateX(${pitchDeg}deg) scale(${scale})`;
          el.style.opacity = String(opacity);

          el.dataset.src = item.src;
          el.dataset.title = item.title;
          el.dataset.year = String(item.year || 2026);
          el.dataset.desc = item.desc || '';

          const thumb = el.querySelector('.pg-thumb');
          if (thumb) {
            thumb.style.backgroundImage = `url(${item.src})`;
            thumb.style.marginBottom = CFG.gap + 'px';
          }
          const spans = el.querySelectorAll('.pg-meta span');
          if (spans[0]) spans[0].textContent = item.title;
          if (spans[1]) spans[1].textContent = String(item.year || 2026);
        }
      }
      for (const key in cellCache) {
        if (!active.has(key)) {
          cellCache[key].remove();
          delete cellCache[key];
        }
      }
    }

    function tick() {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      currentCellSize += (targetCellSize - currentCellSize) * 0.15;
      if (Math.abs(currentCellSize - targetCellSize) < 0.05) currentCellSize = targetCellSize;

      if (!isDragging) {
        offset.x += (targetOffset.x - offset.x) * 0.15;
        offset.y += (targetOffset.y - offset.y) * 0.15;
        if (Math.abs(offset.x - targetOffset.x) < 0.1) offset.x = targetOffset.x;
        if (Math.abs(offset.y - targetOffset.y) < 0.1) offset.y = targetOffset.y;
      }
      if (CFG.inertiaEnabled && inertiaActive) {
        const f = Math.pow(CFG.throwFriction, dt * 60);
        velocity.x *= f;
        velocity.y *= f;
        const speed = Math.hypot(velocity.x, velocity.y);
        if (speed < 1) {
          const dir = Math.atan2(velocity.y, velocity.x);
          velocity.x = Math.cos(dir) * 1e-4;
          velocity.y = Math.sin(dir) * 1e-4;
        }
        inertia.x += velocity.x * dt;
        inertia.y += velocity.y * dt;
      }
      const applyPa = CFG.parallaxEnabled && (CFG.parallaxWhileDragging || !isDragging);
      const paTx = applyPa ? targetMouseOff.x : 0;
      const paTy = applyPa ? targetMouseOff.y : 0;
      mouseOffset.x += (paTx - mouseOffset.x) * CFG.parallaxEase;
      mouseOffset.y += (paTy - mouseOffset.y) * CFG.parallaxEase;

      render();
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    function commitInertiaToBase() {
      offset = { x: offset.x + inertia.x, y: offset.y + inertia.y };
      targetOffset = { ...offset };
      inertia = { x: 0, y: 0 };
      inertiaActive = false;
    }

    function updateSpotlight(x, y) {
      spotlightEl.style.setProperty('--mx', x + 'px');
      spotlightEl.style.setProperty('--my', y + 'px');
    }
    updateSpotlight(viewport.w / 2, viewport.h / 2);

    const onPointerDown = (e) => {
      if (inertiaActive || inertia.x !== 0 || inertia.y !== 0) commitInertiaToBase();
      stage.setPointerCapture(e.pointerId);
      isPressing = true;
      isDragging = false;
      stage.classList.remove('dragging');
      lastMove = { x: e.clientX, y: e.clientY, t: performance.now() };
      velocity = { x: 0, y: 0 };
      pressPos = { x: e.clientX, y: e.clientY };
      startOffset = { ...offset };

      if (pressTimer) clearTimeout(pressTimer);
      pressTimer = window.setTimeout(() => {
        if (!isDragging && isPressing) {
          const rect = stage.getBoundingClientRect();
          const pivot = { x: rect.width / 2, y: rect.height / 2 };
          const newSize = baseSize * CFG.zoomValue;
          const visibleOff = { x: offset.x + inertia.x, y: offset.y + inertia.y };
          const pinned = computePinnedOffset(currentCellSize, newSize, pivot, visibleOff);
          targetCellSize = newSize;
          targetOffset = pinned;
        }
      }, CFG.PRESS_ZOOM_DELAY);
    };

    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      updateSpotlight(localX, localY);

      if (isPressing) {
        const now = performance.now();
        const dt = Math.max(0.001, (now - lastMove.t) / 1000);
        const dx = e.clientX - lastMove.x;
        const dy = e.clientY - lastMove.y;
        const vx = clamp((dx / dt) * CFG.throwVelocityScale, -CFG.throwMaxSpeed, CFG.throwMaxSpeed);
        const vy = clamp((dy / dt) * CFG.throwVelocityScale, -CFG.throwMaxSpeed, CFG.throwMaxSpeed);
        velocity.x = vx * 0.6 + velocity.x * 0.4;
        velocity.y = vy * 0.6 + velocity.y * 0.4;
        lastMove = { x: e.clientX, y: e.clientY, t: now };
      }
      const suppressPa = isPressing || isDragging;
      if (CFG.parallaxEnabled && (CFG.parallaxWhileDragging || !isDragging) && !suppressPa) {
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        targetMouseOff.x = (cx - localX) * CFG.parallaxStrength;
        targetMouseOff.y = (cy - localY) * CFG.parallaxStrength;
      }
      if (!isPressing) return;
      const dx = e.clientX - pressPos.x;
      const dy = e.clientY - pressPos.y;
      if (!isDragging && Math.hypot(dx, dy) > CFG.DRAG_THRESHOLD) {
        isDragging = true;
        stage.classList.add('dragging');
        startOffset = { ...offset };
      }
      if (isDragging) {
        offset.x = startOffset.x + dx;
        offset.y = startOffset.y + dy;
        targetOffset = { ...offset };
      }
    };

    const endPress = (e) => {
      const wasDragging = isDragging;
      isPressing = false;
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      const speed = Math.hypot(velocity.x, velocity.y);
      if (CFG.inertiaEnabled && speed >= CFG.throwMinSpeed) inertiaActive = true;
      else {
        inertiaActive = false;
        inertia = { x: 0, y: 0 };
      }
      isDragging = false;
      stage.classList.remove('dragging');

      const rect = stage.getBoundingClientRect();
      const pivot = { x: rect.width / 2, y: rect.height / 2 };
      const visibleOff = { x: offset.x + inertia.x, y: offset.y + inertia.y };
      const pinnedBack = computePinnedOffset(currentCellSize, baseSize, pivot, visibleOff);
      targetMouseOff = { x: 0, y: 0 };
      targetCellSize = baseSize;
      targetOffset = pinnedBack;

      if (!wasDragging && e && e.type === 'pointerup') handleClick(e);
    };

    /* ------- Focus mode + typewriter + 3D tilt ------- */
    let focusOn = false;
    let focusCell = null;
    let typeTimer = null;

    const stopTypewriter = () => {
      if (typeTimer) {
        clearTimeout(typeTimer);
        typeTimer = null;
      }
      focusCaret.hidden = true;
    };

    const typewriter = (snap) => {
      stopTypewriter();
      focusTitle.textContent = '';
      focusYear.textContent = '';
      focusDesc.textContent = '';
      focusCaret.hidden = false;
      const parts = [
        { el: focusTitle, text: snap.title, speed: 55 },
        { el: focusYear, text: snap.year, speed: 40 },
        { el: focusDesc, text: snap.desc, speed: 20 },
      ];
      let pi = 0;
      let ci = 0;
      const step = () => {
        if (pi >= parts.length) {
          typeTimer = window.setTimeout(() => {
            focusCaret.hidden = true;
          }, 400);
          return;
        }
        const p = parts[pi];
        if (ci < p.text.length) {
          p.el.textContent += p.text[ci++];
          typeTimer = window.setTimeout(step, p.speed + Math.random() * 20);
        } else {
          pi++;
          ci = 0;
          typeTimer = window.setTimeout(step, 160);
        }
      };
      step();
    };

    function computeFinalSize() {
      const w = Math.min(Math.max(currentCellSize * 1.65, 290), window.innerWidth * 0.85, 440);
      const h = w * 1.15;
      return { w, h };
    }

    function openFocus(cell) {
      const rect = cell.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const { w: finalW, h: finalH } = computeFinalSize();
      const initScale = rect.width / finalW;

      const snap = {
        src: cell.dataset.src || '',
        title: cell.dataset.title || '',
        year: cell.dataset.year || '',
        desc: cell.dataset.desc || '',
      };
      focusImg.src = snap.src;
      focusTitle.textContent = '';
      focusYear.textContent = '';
      focusDesc.textContent = '';

      focusCard.style.width = finalW + 'px';
      focusCard.style.height = finalH + 'px';
      focusCard.style.transition = 'none';
      focusCard.style.left = cx + 'px';
      focusCard.style.top = cy + 'px';
      focusCard.style.transform = `translate(-50%, -50%) scale(${initScale})`;
      focusCard.style.opacity = '0';
      void focusCard.offsetHeight;
      focusCard.style.transition =
        'left 0.55s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'top 0.55s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'transform 0.6s cubic-bezier(0.34, 1.25, 0.64, 1), ' +
        'opacity 0.3s ease';
      focusCard.style.opacity = '1';
      focusCard.style.left = window.innerWidth / 2 + 'px';
      focusCard.style.top = window.innerHeight / 2 + 'px';
      focusCard.style.transform = 'translate(-50%, -50%) scale(1)';

      focusDim.classList.add('on');
      focusCard.classList.add('on');
      document.body.classList.add('pg-focused');
      focusOn = true;
      focusCell = cell;

      window.setTimeout(() => {
        if (!focusOn) return;
        typewriter(snap);
      }, 500);
    }

    function closeFocus() {
      if (!focusOn) return;
      stopTypewriter();
      const finalW = parseFloat(focusCard.style.width) || 340;
      let toLeft;
      let toTop;
      let toScale;
      if (focusCell && document.body.contains(focusCell)) {
        const rect = focusCell.getBoundingClientRect();
        toLeft = rect.left + rect.width / 2;
        toTop = rect.top + rect.height / 2;
        toScale = rect.width / finalW;
      } else {
        toLeft = window.innerWidth / 2;
        toTop = window.innerHeight / 2;
        toScale = 0.3;
      }
      focusCard.style.left = toLeft + 'px';
      focusCard.style.top = toTop + 'px';
      focusCard.style.transform = `translate(-50%, -50%) scale(${toScale})`;
      focusCard.style.opacity = '0';
      focusDim.classList.remove('on');
      document.body.classList.remove('pg-focused');
      window.setTimeout(() => focusCard.classList.remove('on'), 450);
      focusOn = false;
      focusCell = null;
    }

    function handleClick(e) {
      if (focusOn) {
        closeFocus();
        return;
      }
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const cell = hit && hit.closest && hit.closest('.pg-cell');
      if (cell) openFocus(cell);
    }

    let tiltRX = 0;
    let tiltRY = 0;
    let tiltTX = 0;
    let tiltTY = 0;
    function tiltTick() {
      if (!focusOn) return;
      tiltRX += (tiltTX - tiltRX) * 0.14;
      tiltRY += (tiltTY - tiltRY) * 0.14;
      focusCard.style.transform = `translate(-50%, -50%) rotateX(${tiltRX}deg) rotateY(${tiltRY}deg) scale(1)`;
      requestAnimationFrame(tiltTick);
    }

    const onTiltMove = (e) => {
      if (!focusOn) return;
      const rect = focusCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const cl = (v) => Math.max(-1.4, Math.min(1.4, v));
      tiltTY = cl(dx) * 10;
      tiltTX = -cl(dy) * 10;
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && focusOn) closeFocus();
    };

    window.addEventListener('mousemove', onTiltMove);
    window.addEventListener('keydown', onKeyDown);

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', endPress);
    stage.addEventListener('pointercancel', endPress);
    stage.addEventListener('pointerleave', () => {
      targetMouseOff = { x: 0, y: 0 };
    });
    focusCard.addEventListener('click', closeFocus);
    focusDim.addEventListener('click', closeFocus);

    const onResize = () => {
      baseSize = getCellBaseSize();
      targetCellSize = baseSize;
      viewport = { w: stage.clientWidth || window.innerWidth, h: stage.clientHeight || window.innerHeight };
    };
    window.addEventListener('resize', onResize);

    const focusObserver = new MutationObserver(() => {
      if (focusCard.classList.contains('on') && focusOn) {
        tiltRX = tiltRY = tiltTX = tiltTY = 0;
        requestAnimationFrame(tiltTick);
      }
    });
    focusObserver.observe(focusCard, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(rafId);
      stopTypewriter();
      focusObserver.disconnect();
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', endPress);
      stage.removeEventListener('pointercancel', endPress);
      window.removeEventListener('mousemove', onTiltMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('pg-focused');
      for (const key in cellCache) cellCache[key].remove();
    };
  }, [activeItems]);

  return (
    <div className="relative w-full h-[76vh] min-h-[520px] rounded-3xl overflow-hidden border border-neutral-800 bg-black shadow-[0_0_50px_rgba(225,6,0,0.18)] select-none">
      {/* Interactive 3D Stage */}
      <div id="pg-stage" ref={stageRef}>
        <div id="pg-grid" ref={gridRef}></div>
      </div>
      <div id="pg-dim"></div>
      <div id="pg-spotlight" ref={spotlightRef}></div>
      <div id="pg-vignette"></div>

      {/* Stage HUD Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-neutral-800 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-300 whitespace-nowrap">
        Drag / Throw to Explore • Click Any Bus to Inspect
      </div>

      {/* Focus Modal Overlay */}
      <div id="pg-focus-dim" ref={focusDimRef}></div>
      <div
        id="pg-focus-card"
        ref={focusCardRef}
        onContextMenu={(e) => e.preventDefault()}
      >
        <img
          id="pg-focus-img"
          ref={focusImgRef}
          alt="Focused bus design"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
        />
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 border border-[#E10600]/40 text-[9px] font-mono uppercase tracking-widest text-[#E10600] pointer-events-none">
          WH DESIGNS • PROTECTED
        </div>
        <div className="pg-cap">
          <div className="pg-cap-head">
            <span ref={focusTitleRef}></span>
            <span ref={focusYearRef} className="text-[#E10600] font-bold"></span>
          </div>
          <div className="pg-cap-desc">
            <span ref={focusDescRef}></span>
            <span ref={focusCaretRef} className="pg-caret" hidden></span>
          </div>
        </div>
      </div>

      <style>{`
        #pg-stage {
          position: absolute; inset: 0; z-index: 1;
          background: #000; overflow: hidden;
          touch-action: none; cursor: grab; user-select: none;
          perspective: 1000px; transform-style: preserve-3d;
        }
        #pg-stage.dragging { cursor: grabbing; }
        #pg-grid { position: absolute; width: 100%; height: 100%; transform-style: preserve-3d; }
        .pg-cell {
          position: absolute;
          background-color: rgba(0, 0, 0, 0.25);
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          display: flex; flex-direction: column;
          box-sizing: border-box;
          transform-style: preserve-3d;
          will-change: transform, opacity;
        }
        .pg-thumb {
          flex: 1;
          background-size: cover; background-position: center;
          border-radius: 6px;
        }
        .pg-meta {
          display: flex; justify-content: space-between; align-items: center;
          color: #a3a3a3;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 11px;
        }
        .pg-meta span:first-child { font-weight: 700; text-transform: uppercase; color: #fff; }

        #pg-dim {
          position: absolute; inset: 0; pointer-events: none; z-index: 8;
          background: rgba(0, 0, 0, 0.32);
        }
        #pg-spotlight {
          position: absolute; inset: 0; pointer-events: none; z-index: 9;
          background: radial-gradient(
            circle 340px at var(--mx, 50%) var(--my, 50%),
            rgba(255, 255, 255, 0.50) 0%,
            rgba(255, 255, 255, 0.25) 25%,
            rgba(255, 255, 255, 0.08) 50%,
            rgba(0, 0, 0, 0) 65%,
            rgba(0, 0, 0, 0.35) 100%
          );
          mix-blend-mode: overlay;
          transition: background 0.05s linear;
        }
        #pg-vignette {
          position: absolute; inset: 0; pointer-events: none; z-index: 10;
          background: radial-gradient(ellipse at center,
            transparent 35%,
            rgba(0,0,0,0.25) 65%,
            rgba(0,0,0,0.85) 95%,
            rgba(0,0,0,1) 100%);
        }

        #pg-focus-dim {
          position: fixed; inset: 0; pointer-events: none; z-index: 55;
          background: rgba(0, 0, 0, 0.82);
          opacity: 0;
          transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #pg-focus-dim.on { opacity: 1; pointer-events: auto; cursor: pointer; }

        #pg-focus-card {
          position: fixed; z-index: 60;
          border-radius: 16px; overflow: hidden;
          background: #111;
          border: 1px solid rgba(225, 6, 0, 0.55);
          opacity: 0; pointer-events: none;
          box-shadow: 0 30px 80px -20px rgba(225, 6, 0, 0.35), 0 25px 60px rgba(0, 0, 0, 0.9);
          transform-style: preserve-3d;
        }
        #pg-focus-card.on { pointer-events: auto; cursor: pointer; }
        #pg-focus-card img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transform: translateZ(0);
          pointer-events: none;
          user-select: none;
        }
        .pg-cap {
          position: absolute;
          left: 0; right: 0; bottom: 0;
          padding: 40px 20px 18px;
          background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 60%, transparent 100%);
          display: flex; flex-direction: column; gap: 6px;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          color: rgba(255, 255, 255, 0.95);
          font-size: 13px;
          letter-spacing: 0.02em;
        }
        .pg-cap-head {
          display: flex; justify-content: space-between; align-items: baseline;
          font-weight: 700;
          text-transform: uppercase;
        }
        .pg-cap-desc {
          font-size: 11px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.82);
        }
        .pg-caret {
          display: inline-block;
          width: 6px; height: 12px;
          background: #E10600;
          vertical-align: middle;
          margin-left: 3px;
          animation: pg-caret-blink 0.8s steps(1) infinite;
        }
        @keyframes pg-caret-blink { 50% { opacity: 0; } }

        body.pg-focused #pg-spotlight { opacity: 0; transition: opacity 0.4s ease; }

        @media (prefers-reduced-motion: reduce) {
          .pg-cell { transition: none !important; }
        }
      `}</style>
    </div>
  );
}
