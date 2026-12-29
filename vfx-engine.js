/* ==========================================================================
   4K (3840x2160) · 60FPS Sakuga Anime Renderer & VFX Engine
   - Crisp 4K / 1080p internal canvas pipeline with real-time FPS telemetry
   - Smooth 60fps per-beat anime camera cuts (whip-zoom, Dutch tilt, recoil)
   - Ufotable-style B&W / Crimson Impact Frames on heavy strikes
   - Dynamic Anime Radial Speedlines & Chromatic Aberration Slash Shockwaves
   - Depth-sorted 180+ Breathing Technique particles & Brush Kanji Callouts
   ========================================================================== */

class AnimeVfxEngine {
  constructor(sakugaCanvas, vfxCanvas) {
    this.stageCanvas = sakugaCanvas; // Main 4K/HD 60fps anime frame + camera renderer
    this.vfxCanvas = vfxCanvas;      // High-frequency VFX overlay (speedlines, particles, kanji)
    this.sCtx = sakugaCanvas.getContext('2d', { alpha: false });
    this.vCtx = vfxCanvas.getContext('2d');

    this.qualityMode = '4k'; // '4k' (3840x2160) or 'hd' (1920x1080)
    this.width = 3840;
    this.height = 2160;

    this.currentImg = null;
    this.prevImg = null;
    this.fadeAlpha = 1;
    this.imageCache = new Map();

    // Camera choreography state (60fps interpolated)
    this.shot = { sx: 0.5, sy: 0.5, zoomFrom: 1.04, zoomTo: 1.14, tilt: 0 };
    this.shotStartTime = 0;
    this.shotDuration = 5.5;
    this.shakeMag = 0;
    this.chromaMag = 0;
    this.impactFramesLeft = 0;

    // VFX state
    this.currentVfx = 'moon';
    this.speedlinesEnabled = false;
    this.particles = [];
    this.slashBursts = [];
    this.kanjiCallout = null;

    // Timing & Live FPS counter
    this.time = 0;
    this.lastFrameTs = performance.now();
    this.fpsSamples = [];
    this.currentFps = 60;
    this.onFpsUpdate = null;
    this.lastFpsEmit = 0;

    this.stageCanvas.classList.add('active');
    this.applyResolution();
    window.addEventListener('resize', () => this.applyResolution());
    this.seedParticles();
    this.start();
  }

  setQuality(mode) {
    this.qualityMode = mode === 'hd' ? 'hd' : '4k';
    this.applyResolution();
  }

  applyResolution() {
    const targetW = this.qualityMode === '4k' ? 3840 : 1920;
    const targetH = this.qualityMode === '4k' ? 2160 : 1080;
    if (this.stageCanvas.width !== targetW || this.stageCanvas.height !== targetH) {
      this.stageCanvas.width = targetW;
      this.stageCanvas.height = targetH;
      this.vfxCanvas.width = targetW;
      this.vfxCanvas.height = targetH;
      this.width = targetW;
      this.height = targetH;
      this.sCtx.imageSmoothingEnabled = true;
      this.sCtx.imageSmoothingQuality = 'high';
      this.vCtx.imageSmoothingEnabled = true;
      this.vCtx.imageSmoothingQuality = 'high';
    }
  }

  preloadImage(url) {
    if (!url) return Promise.resolve(null);
    if (this.imageCache.has(url)) return Promise.resolve(this.imageCache.get(url));
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.imageCache.set(url, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  setScene(vfxPreset, imageUrl, speedlines) {
    this.currentVfx = vfxPreset || 'moon';
    this.speedlinesEnabled = Boolean(speedlines);
    this.seedParticles();

    if (imageUrl) {
      this.preloadImage(imageUrl).then((img) => {
        if (!img) return;
        if (this.currentImg !== img) {
          this.prevImg = this.currentImg;
          this.currentImg = img;
          this.fadeAlpha = 0;
        }
      });
    }
  }

  setShot(shotConfig) {
    this.shot = Object.assign({ sx: 0.5, sy: 0.5, zoomFrom: 1.04, zoomTo: 1.14, tilt: 0 }, shotConfig || {});
    this.shotStartTime = this.time;
    this.shotDuration = 5.4;
  }

  triggerImpactFrames(kanjiChar, style) {
    this.impactFramesLeft = 5; // 5 crisp high-contrast B&W / crimson ufotable impact frames!
    this.shakeMag = this.width * 0.014;
    this.chromaMag = this.width * 0.008;
    if (kanjiChar) {
      this.triggerKanji(kanjiChar, style);
    }
    this.triggerTechniqueBurst(style);
  }

  triggerKanji(char, style) {
    this.kanjiCallout = {
      char,
      style: style || this.currentVfx,
      life: 1.0,
      scale: 1.65
    };
  }

  triggerTechniqueBurst(style) {
    const cx = this.width * 0.5;
    const cy = this.height * 0.47;
    const burstStyle = style || this.currentVfx;
    this.shakeMag = Math.max(this.shakeMag, this.width * 0.009);
    this.chromaMag = Math.max(this.chromaMag, this.width * 0.006);

    for (let k = 0; k < 2; k++) {
      this.slashBursts.push({
        style: burstStyle,
        life: 1.0,
        cx: cx + (Math.random() - 0.5) * this.width * 0.14,
        cy: cy + (Math.random() - 0.5) * this.height * 0.12,
        angle: (Math.random() - 0.5) * 1.1 - 0.25,
        radius: Math.min(this.width, this.height) * (0.42 + k * 0.12)
      });
    }

    const scale = this.width / 1280;
    for (let i = 0; i < 65; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (4 + Math.random() * 14) * scale;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 260 * scale,
        y: cy + (Math.random() - 0.5) * 180 * scale,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2 * scale,
        size: (3 + Math.random() * 9) * scale,
        depth: 0.6 + Math.random() * 1.1,
        alpha: 1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        kind: this.pickParticleKind(burstStyle),
        burst: true
      });
    }
  }

  pickParticleKind(preset) {
    if (preset === 'moon' || preset === 'wind_moon') return Math.random() < 0.5 ? 'crescent' : 'emerald';
    if (preset === 'transparent_chain' || preset === 'sun_memory') return 'gold_spark';
    if (preset === 'crimson_blade' || preset === 'sun_13th' || preset === 'muzan_whip') return 'flame';
    if (preset === 'tamayo_poison') return Math.random() < 0.55 ? 'wisteria' : 'lightning';
    if (preset === 'dawn_hold' || preset === 'muzan_burn') return 'ash_gold';
    if (preset === 'tanjiro_light') return 'light_orb';
    if (preset === 'epilogue_sakura') return Math.random() < 0.65 ? 'sakura' : 'wisteria';
    return 'ember';
  }

  seedParticles() {
    this.particles = [];
    const count = 135;
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createAmbientParticle(true));
    }
  }

  createAmbientParticle(randomY) {
    const scale = this.width / 1280;
    const p = this.currentVfx;
    const kind = this.pickParticleKind(p);
    const falling = kind === 'sakura' || kind === 'wisteria' || p === 'moon_ash';
    const depth = 0.45 + Math.random() * 1.15;
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : (falling ? -30 * scale : this.height + 30 * scale),
      vx: (falling ? (Math.random() * 2.0 - 0.5) : (Math.random() * 2.2 - 1.1)) * scale * depth,
      vy: (falling ? (0.9 + Math.random() * 1.8) : -(1.1 + Math.random() * 2.8)) * scale * depth,
      size: (2.4 + Math.random() * 6.8) * scale * depth,
      depth,
      alpha: 0.32 + Math.random() * 0.62,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.09,
      kind,
      burst: false
    };
  }

  start() {
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTs) / 1000));
      this.lastFrameTs = now;
      this.time += dt;

      // Track live FPS
      this.fpsSamples.push(1 / dt);
      if (this.fpsSamples.length > 24) this.fpsSamples.shift();
      if (now - this.lastFpsEmit > 450 && this.onFpsUpdate) {
        const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
        this.currentFps = Math.min(120, Math.round(avg));
        this.onFpsUpdate(this.currentFps, this.width, this.height);
        this.lastFpsEmit = now;
      }

      this.render4KStage(dt);
      this.renderVfxOverlay(dt);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     4K / 60FPS ANIME CAMERA, CUTS, CHROMATIC SPLIT & IMPACT FRAMES
     ======================================================================== */
  drawImageWithCamera(ctx, img, alpha, zoom, sx, sy, tiltDeg, shakeX, shakeY) {
    if (!img) return;
    const w = this.width;
    const h = this.height;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;

    const coverScale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * coverScale;
    const dh = ih * coverScale;
    // Focus pivot around (sx, sy) with bounds clamping
    const maxShiftX = Math.max(0, (dw - w) * 0.5);
    const maxShiftY = Math.max(0, (dh - h) * 0.5);
    const offsetX = (0.5 - sx) * (dw - w);
    const offsetY = (0.5 - sy) * (dh - h);
    const clampedX = Math.max(-maxShiftX, Math.min(maxShiftX, offsetX));
    const clampedY = Math.max(-maxShiftY, Math.min(maxShiftY, offsetY));

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(w * 0.5 + shakeX, h * 0.5 + shakeY);
    if (tiltDeg) ctx.rotate((tiltDeg * Math.PI) / 180);
    ctx.drawImage(img, -dw * 0.5 + clampedX, -dh * 0.5 + clampedY, dw, dh);
    ctx.restore();
  }

  render4KStage(dt) {
    const ctx = this.sCtx;
    const w = this.width;
    const h = this.height;

    // Crossfade transition
    if (this.fadeAlpha < 1) {
      this.fadeAlpha = Math.min(1, this.fadeAlpha + dt * 2.4);
    }

    // Smooth camera interpolation with micro breathing motion
    const p = Math.min(1, (this.time - this.shotStartTime) / this.shotDuration);
    const eased = 1 - Math.pow(1 - p, 2.4);
    const breathe = Math.sin(this.time * 1.4) * 0.008;
    const zoom = this.shot.zoomFrom + (this.shot.zoomTo - this.shot.zoomFrom) * eased + breathe;
    const tilt = (this.shot.tilt || 0) * (1 - eased * 0.35) + Math.sin(this.time * 0.9) * 0.18;

    // Decay impact shake & chromatic aberration
    const shakeX = this.shakeMag > 0.5 ? (Math.random() - 0.5) * 2 * this.shakeMag : 0;
    const shakeY = this.shakeMag > 0.5 ? (Math.random() - 0.5) * 2 * this.shakeMag : 0;
    this.shakeMag *= Math.pow(0.06, dt);
    this.chromaMag *= Math.pow(0.04, dt);

    ctx.fillStyle = '#060508';
    ctx.fillRect(0, 0, w, h);

    if (this.prevImg && this.fadeAlpha < 1) {
      this.drawImageWithCamera(ctx, this.prevImg, 1, 1.06, 0.5, 0.5, 0, shakeX, shakeY);
    }
    if (this.currentImg) {
      this.drawImageWithCamera(ctx, this.currentImg, this.fadeAlpha, zoom, this.shot.sx, this.shot.sy, tilt, shakeX, shakeY);

      // Chromatic aberration RGB ghost split during sword strikes
      if (this.chromaMag > 1.2) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        this.drawImageWithCamera(ctx, this.currentImg, 0.28, zoom * 1.01, this.shot.sx, this.shot.sy, tilt, shakeX + this.chromaMag, shakeY - this.chromaMag * 0.4);
        ctx.restore();
      }
    }

    // Ufotable B&W / Crimson Impact Frames!
    if (this.impactFramesLeft > 0) {
      const frame = this.impactFramesLeft;
      this.impactFramesLeft -= 1;
      ctx.save();
      if (frame % 2 === 1) {
        ctx.globalCompositeOperation = 'difference';
        ctx.fillStyle = frame === 5 ? '#ffffff' : '#ef4444';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.globalCompositeOperation = 'saturation';
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = 'rgba(255, 245, 220, 0.35)';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
    }
  }

  /* ========================================================================
     60FPS SPEEDLINES, BREATHING PARTICLES, SLASHES & CALLIGRAPHY KANJI
     ======================================================================== */
  renderVfxOverlay(dt) {
    const ctx = this.vCtx;
    const w = this.width;
    const h = this.height;
    const scale = w / 1280;
    ctx.clearRect(0, 0, w, h);

    // 1. Dynamic Anime Radial Speedlines during intense battles
    if (this.speedlinesEnabled || this.shakeMag > 2) {
      this.drawAnimeSpeedlines(ctx, w, h, scale);
    }

    // 2. Breathing Atmospheric Aura Glow
    if (this.currentVfx === 'sun_13th' || this.currentVfx === 'crimson_blade' || this.currentVfx === 'muzan_burn') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 0.09 + Math.sin(this.time * 5) * 0.04;
      const rg = ctx.createRadialGradient(w * 0.5, h * 0.48, 40 * scale, w * 0.5, h * 0.48, w * 0.6);
      rg.addColorStop(0, `rgba(255, 210, 95, ${pulse})`);
      rg.addColorStop(0.55, `rgba(220, 38, 38, ${pulse * 0.65})`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else if (this.currentVfx === 'dawn_hold') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(254, 240, 138, 0.14)');
      g.addColorStop(0.45, 'rgba(245, 158, 11, 0.08)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 3. Depth-sorted 60fps Particles
    const frameScale = dt * 60;
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += (pt.vx + Math.sin(this.time * 2.1 + pt.rot) * 0.45 * scale) * frameScale;
      pt.y += pt.vy * frameScale;
      pt.rot += pt.vrot * frameScale;
      if (pt.burst) {
        pt.alpha -= 0.024 * frameScale;
        pt.vx *= Math.pow(0.95, frameScale);
        pt.vy *= Math.pow(0.95, frameScale);
        if (pt.alpha <= 0.02) {
          this.particles.splice(i, 1);
          continue;
        }
      } else if (pt.y < -50 * scale || pt.y > h + 50 * scale || pt.x < -50 * scale || pt.x > w + 50 * scale) {
        this.particles[i] = this.createAmbientParticle(false);
        continue;
      }
      this.drawParticle(ctx, pt);
    }

    // 4. Sweeping Breathing Technique Slash Bursts
    for (let i = this.slashBursts.length - 1; i >= 0; i--) {
      const b = this.slashBursts[i];
      b.life -= 0.03 * frameScale;
      if (b.life <= 0) {
        this.slashBursts.splice(i, 1);
        continue;
      }
      this.drawSlashBurst(ctx, b, scale);
    }

    // 5. Dramatic Brush-Calligraphy Battle Kanji Stamp
    if (this.kanjiCallout) {
      this.kanjiCallout.life -= 0.018 * frameScale;
      this.kanjiCallout.scale += (1.0 - this.kanjiCallout.scale) * 0.22 * frameScale;
      if (this.kanjiCallout.life <= 0) {
        this.kanjiCallout = null;
      } else {
        this.drawKanjiStamp(ctx, w, h, scale, this.kanjiCallout);
      }
    }
  }

  drawAnimeSpeedlines(ctx, w, h, scale) {
    const cx = w * 0.5;
    const cy = h * 0.48;
    const outerR = Math.hypot(w, h) * 0.62;
    const innerR = Math.min(w, h) * 0.36;
    const count = 48;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const intensity = this.shakeMag > 3 ? 0.34 : 0.14;
    ctx.strokeStyle = this.currentVfx === 'moon' || this.currentVfx === 'wind_moon'
      ? `rgba(232, 121, 249, ${intensity})`
      : this.currentVfx === 'tamayo_poison'
        ? `rgba(250, 204, 21, ${intensity})`
        : `rgba(255, 244, 224, ${intensity})`;

    const phase = Math.floor(this.time * 24); // Crisp 24fps sakuga line jitter!
    for (let i = 0; i < count; i++) {
      const hash = Math.sin(i * 12.9898 + phase * 78.233) * 43758.5453;
      const frac = hash - Math.floor(hash);
      const ang = (i / count) * Math.PI * 2 + frac * 0.08;
      const r0 = innerR + frac * innerR * 0.45;
      ctx.lineWidth = (1.2 + frac * 3.5) * scale;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * outerR, cy + Math.sin(ang) * outerR);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawKanjiStamp(ctx, w, h, scale, k) {
    ctx.save();
    const x = w * 0.87;
    const y = h * 0.34;
    ctx.translate(x, y);
    ctx.scale(k.scale, k.scale);
    ctx.globalAlpha = Math.min(0.88, k.life * 1.4);
    ctx.font = `700 ${Math.round(135 * scale)}px "Cormorant Garamond", "Noto Serif", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 10 * scale;
    ctx.strokeStyle = 'rgba(10, 6, 8, 0.88)';
    ctx.strokeText(k.char, 0, 0);
    ctx.fillStyle = k.style === 'moon' || k.style === 'wind_moon' ? '#f0abfc' : '#fde68a';
    ctx.shadowColor = '#dc2626';
    ctx.shadowBlur = 28 * scale;
    ctx.fillText(k.char, 0, 0);
    ctx.restore();
  }

  drawParticle(ctx, pt) {
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, pt.alpha));

    if (pt.kind === 'crescent') {
      ctx.fillStyle = '#e879f9';
      ctx.shadowColor = '#c026d3';
      ctx.shadowBlur = pt.size * 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 1.4, 0.3, Math.PI * 1.7);
      ctx.arc(pt.size * 0.55, 0, pt.size * 1.05, Math.PI * 1.65, 0.35, true);
      ctx.closePath();
      ctx.fill();
    } else if (pt.kind === 'emerald') {
      ctx.strokeStyle = '#4ade80';
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = pt.size;
      ctx.lineWidth = Math.max(2, pt.size * 0.36);
      ctx.beginPath();
      ctx.moveTo(-pt.size * 2.3, 0);
      ctx.quadraticCurveTo(0, -pt.size, pt.size * 2.3, 0);
      ctx.stroke();
    } else if (pt.kind === 'flame' || pt.kind === 'ember') {
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, pt.size * 1.7);
      grad.addColorStop(0, '#fef08a');
      grad.addColorStop(0.45, '#f97316');
      grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 1.7, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.kind === 'sakura' || pt.kind === 'wisteria') {
      ctx.fillStyle = pt.kind === 'sakura' ? '#fbcfe8' : '#d8b4fe';
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size * 1.35, pt.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.kind === 'lightning') {
      ctx.strokeStyle = '#fde047';
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = pt.size * 1.4;
      ctx.lineWidth = Math.max(2, pt.size * 0.34);
      ctx.beginPath();
      ctx.moveTo(-pt.size * 2.4, -pt.size);
      ctx.lineTo(0, pt.size * 0.35);
      ctx.lineTo(pt.size * 2.4, -pt.size * 0.45);
      ctx.stroke();
    } else {
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, pt.size * 1.8);
      grad.addColorStop(0, '#fffbeb');
      grad.addColorStop(0.5, '#fbbf24');
      grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawSlashBurst(ctx, b, scale) {
    const progress = 1 - b.life;
    ctx.save();
    ctx.translate(b.cx, b.cy);
    ctx.rotate(b.angle);
    ctx.globalCompositeOperation = 'screen';

    let primary = '#f97316';
    let glow = '#ef4444';
    if (b.style === 'moon' || b.style === 'wind_moon') {
      primary = '#e879f9';
      glow = '#a855f7';
    } else if (b.style === 'tamayo_poison') {
      primary = '#facc15';
      glow = '#a855f7';
    } else if (b.style === 'dawn_hold' || b.style === 'muzan_burn' || b.style === 'tanjiro_light') {
      primary = '#fef08a';
      glow = '#f59e0b';
    } else if (b.style === 'epilogue_sakura') {
      primary = '#fbcfe8';
      glow = '#f472b6';
    }

    const r = b.radius * (0.62 + progress * 0.58);
    ctx.strokeStyle = primary;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 32 * scale;
    ctx.globalAlpha = b.life * 0.95;
    ctx.lineWidth = 26 * scale * b.life;
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI * 0.72 + progress * 0.5, Math.PI * 0.18 + progress * 0.4);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8 * scale * b.life;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.98, -Math.PI * 0.68 + progress * 0.5, Math.PI * 0.14 + progress * 0.4);
    ctx.stroke();

    // Expanding shockwave ring
    ctx.strokeStyle = primary;
    ctx.globalAlpha = b.life * 0.45;
    ctx.lineWidth = 4 * scale * b.life;
    ctx.beginPath();
    ctx.arc(0, 0, r * (0.4 + progress * 0.85), 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }
}

window.AnimeVfxEngine = AnimeVfxEngine;
