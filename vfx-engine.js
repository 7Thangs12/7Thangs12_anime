/* ==========================================================================
   60fps Breathing Technique VFX Overlay + Sakuga Anime Canvas Engine
   Renders live particles & interactive slashes on ALL 15 scenes, plus
   full painterly animated sakuga cinematography for Scenes 10-15.
   ========================================================================== */

class AnimeVfxEngine {
  constructor(sakugaCanvas, vfxCanvas) {
    this.sakugaCanvas = sakugaCanvas;
    this.vfxCanvas = vfxCanvas;
    this.sCtx = sakugaCanvas.getContext('2d');
    this.vCtx = vfxCanvas.getContext('2d');
    this.currentVfx = 'moon';
    this.currentSakuga = null;
    this.particles = [];
    this.slashBursts = [];
    this.time = 0;
    this.width = 1280;
    this.height = 720;
    this.rafId = null;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.seedParticles();
    this.start();
  }

  resize() {
    const rect = this.vfxCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(180, Math.floor(rect.height));

    [this.sakugaCanvas, this.vfxCanvas].forEach((canvas) => {
      canvas.width = Math.floor(this.width * dpr);
      canvas.height = Math.floor(this.height * dpr);
    });
    this.sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.vCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setScene(vfxPreset, sakugaScene) {
    this.currentVfx = vfxPreset || 'moon';
    this.currentSakuga = sakugaScene || null;
    if (this.currentSakuga) {
      this.sakugaCanvas.classList.add('active');
    } else {
      this.sakugaCanvas.classList.remove('active');
    }
    this.seedParticles();
  }

  triggerTechniqueBurst(style) {
    const cx = this.width * 0.5;
    const cy = this.height * 0.46;
    const burstStyle = style || this.currentVfx;
    this.slashBursts.push({
      style: burstStyle,
      life: 1.0,
      cx,
      cy,
      angle: (Math.random() - 0.5) * 0.7 - 0.25,
      radius: Math.min(this.width, this.height) * 0.48
    });

    // Spawn dramatic extra embers/petals
    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 8.5;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 120,
        y: cy + (Math.random() - 0.5) * 90,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.2,
        size: 3 + Math.random() * 7,
        alpha: 1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        kind: this.pickParticleKind(burstStyle),
        burst: true
      });
    }
  }

  pickParticleKind(preset) {
    if (preset === 'moon' || preset === 'wind_moon') return Math.random() < 0.48 ? 'crescent' : 'emerald';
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
    const count = 58;
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createAmbientParticle(true));
    }
  }

  createAmbientParticle(randomY) {
    const p = this.currentVfx;
    const kind = this.pickParticleKind(p);
    const falling = kind === 'sakura' || kind === 'wisteria' || p === 'moon_ash';
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : (falling ? -15 : this.height + 15),
      vx: falling ? (Math.random() * 1.4 - 0.4) : (Math.random() * 1.8 - 0.9),
      vy: falling ? (0.6 + Math.random() * 1.4) : -(0.7 + Math.random() * 2.1),
      size: 2.5 + Math.random() * 6.5,
      alpha: 0.35 + Math.random() * 0.6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.08,
      kind,
      burst: false
    };
  }

  start() {
    const tick = () => {
      this.time += 0.016;
      if (this.currentSakuga) {
        this.renderSakugaBackdrop(this.currentSakuga);
      }
      this.renderVfxOverlay();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     OVER-STAGE PARTICLE & SLASH VFX LAYER (ALL 15 SCENES)
     ======================================================================== */
  renderVfxOverlay() {
    const ctx = this.vCtx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle atmospheric Breathing aura bands
    if (this.currentVfx === 'wind_moon') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const g = ctx.createLinearGradient(0, h, w, 0);
      g.addColorStop(0, 'rgba(63, 185, 132, 0.08)');
      g.addColorStop(0.5, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(186, 62, 232, 0.12)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else if (this.currentVfx === 'sun_13th' || this.currentVfx === 'crimson_blade') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 0.08 + Math.sin(this.time * 4) * 0.03;
      const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.65);
      rg.addColorStop(0, `rgba(245, 158, 11, ${pulse})`);
      rg.addColorStop(0.6, `rgba(201, 42, 49, ${pulse * 0.6})`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Update & draw particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx + Math.sin(this.time * 1.8 + pt.rot) * 0.35;
      pt.y += pt.vy;
      pt.rot += pt.vrot;
      if (pt.burst) {
        pt.alpha -= 0.022;
        pt.vx *= 0.96;
        pt.vy *= 0.96;
        if (pt.alpha <= 0.02) {
          this.particles.splice(i, 1);
          continue;
        }
      } else if (pt.y < -30 || pt.y > h + 30 || pt.x < -40 || pt.x > w + 40) {
        this.particles[i] = this.createAmbientParticle(false);
        continue;
      }

      this.drawParticle(ctx, pt);
    }

    // Interactive Technique Slash Bursts
    for (let i = this.slashBursts.length - 1; i >= 0; i--) {
      const b = this.slashBursts[i];
      b.life -= 0.026;
      if (b.life <= 0) {
        this.slashBursts.splice(i, 1);
        continue;
      }
      this.drawSlashBurst(ctx, b);
    }
  }

  drawParticle(ctx, pt) {
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, pt.alpha));

    if (pt.kind === 'crescent') {
      // Glowing Kokushibo crescent moon shard
      ctx.fillStyle = '#e879f9';
      ctx.shadowColor = '#c026d3';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 1.4, 0.3, Math.PI * 1.7);
      ctx.arc(pt.size * 0.55, 0, pt.size * 1.05, Math.PI * 1.65, 0.35, true);
      ctx.closePath();
      ctx.fill();
    } else if (pt.kind === 'emerald') {
      ctx.strokeStyle = '#4ade80';
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-pt.size * 2.2, 0);
      ctx.quadraticCurveTo(0, -pt.size, pt.size * 2.2, 0);
      ctx.stroke();
    } else if (pt.kind === 'flame' || pt.kind === 'ember') {
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, pt.size * 1.6);
      grad.addColorStop(0, '#fef08a');
      grad.addColorStop(0.45, '#f97316');
      grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 1.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.kind === 'sakura' || pt.kind === 'wisteria') {
      ctx.fillStyle = pt.kind === 'sakura' ? '#fbcfe8' : '#d8b4fe';
      ctx.shadowColor = pt.kind === 'sakura' ? '#f472b6' : '#a855f7';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size * 1.25, pt.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.kind === 'lightning') {
      ctx.strokeStyle = '#fde047';
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-pt.size * 2, -pt.size);
      ctx.lineTo(0, pt.size * 0.3);
      ctx.lineTo(pt.size * 2, -pt.size * 0.4);
      ctx.stroke();
    } else {
      // gold_spark / ash_gold / light_orb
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

  drawSlashBurst(ctx, b) {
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

    // Sweeping Nichirin arc
    const r = b.radius * (0.65 + progress * 0.55);
    ctx.strokeStyle = primary;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 28;
    ctx.globalAlpha = b.life * 0.95;
    ctx.lineWidth = 22 * b.life;
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI * 0.72 + progress * 0.5, Math.PI * 0.18 + progress * 0.4);
    ctx.stroke();

    // Inner incandescent white core slash
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6 * b.life;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.98, -Math.PI * 0.68 + progress * 0.5, Math.PI * 0.14 + progress * 0.4);
    ctx.stroke();

    // Cross diagonal strike line
    ctx.lineWidth = 5 * b.life;
    ctx.beginPath();
    ctx.moveTo(-r * 1.15, r * 0.25);
    ctx.lineTo(r * 1.15, -r * 0.25);
    ctx.stroke();

    ctx.restore();
  }

  /* ========================================================================
     BESPOKE 60FPS PAINTERLY SAKUGA ANIME SCENES (SCENES 10 - 15)
     ======================================================================== */
  renderSakugaBackdrop(sceneKey) {
    const ctx = this.sCtx;
    const w = this.width;
    const h = this.height;
    const t = this.time;
    ctx.clearRect(0, 0, w, h);

    if (sceneKey === 'sun_13th') {
      this.drawScene10Sun13th(ctx, w, h, t);
    } else if (sceneKey === 'tamayo_poison') {
      this.drawScene11TamayoPoison(ctx, w, h, t);
    } else if (sceneKey === 'dawn_hold') {
      this.drawScene12DawnHold(ctx, w, h, t);
    } else if (sceneKey === 'muzan_burn') {
      this.drawScene13MuzanBurn(ctx, w, h, t);
    } else if (sceneKey === 'tanjiro_light') {
      this.drawScene14TanjiroLight(ctx, w, h, t);
    } else if (sceneKey === 'epilogue_sakura') {
      this.drawScene15Epilogue(ctx, w, h, t);
    }
  }

  drawTaishoRuinsSilhouette(ctx, w, h, tintColor, floorY) {
    ctx.save();
    ctx.fillStyle = tintColor;
    // Left ruined Taisho gables
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, floorY - h * 0.34);
    ctx.lineTo(w * 0.09, floorY - h * 0.42);
    ctx.lineTo(w * 0.16, floorY - h * 0.3);
    ctx.lineTo(w * 0.21, floorY - h * 0.22);
    ctx.lineTo(w * 0.26, floorY - h * 0.12);
    ctx.lineTo(w * 0.32, floorY - h * 0.03);
    ctx.lineTo(w * 0.68, floorY - h * 0.02);
    ctx.lineTo(w * 0.76, floorY - h * 0.16);
    ctx.lineTo(w * 0.83, floorY - h * 0.28);
    ctx.lineTo(w * 0.91, floorY - h * 0.41);
    ctx.lineTo(w, floorY - h * 0.32);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Jagged debris chunks along the street
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 16) {
      const bump = Math.sin(x * 0.04) * 14 + (x % 3 === 0 ? 18 : 6);
      ctx.lineTo(x, floorY + bump);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* Scene 10: Hinokami Kagura — 13th Form Sun Dragon Spiral vs Muzan Whips */
  drawScene10Sun13th(ctx, w, h, t) {
    // Deep burning night sky
    const bg = ctx.createRadialGradient(w * 0.46, h * 0.48, 30, w * 0.5, h * 0.5, w * 0.78);
    bg.addColorStop(0, '#4a120d');
    bg.addColorStop(0.45, '#19080c');
    bg.addColorStop(1, '#060408');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    this.drawTaishoRuinsSilhouette(ctx, w, h, '#0b070a', h * 0.78);

    // Muzan's dark crimson bone-whips lashing from right
    ctx.save();
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 === 0 ? '#7f1d1d' : '#dc2626';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 16;
      ctx.lineWidth = 7 - i * 0.6;
      ctx.beginPath();
      const sy = h * (0.2 + i * 0.11);
      ctx.moveTo(w * 0.96, sy);
      ctx.bezierCurveTo(
        w * 0.76, sy + Math.sin(t * 4 + i) * 75,
        w * 0.62, h * 0.45 + Math.cos(t * 3.5 + i) * 65,
        w * 0.48 + Math.sin(t * 5 + i) * 35, h * (0.34 + i * 0.05)
      );
      ctx.stroke();
    }
    ctx.restore();

    // 12 Interconnected Solar Flame Rings swirling in 3D perspective (13th Form!)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const cx = w * 0.47;
    const cy = h * 0.46;
    for (let ring = 0; ring < 12; ring++) {
      const angle = t * 1.4 + (ring / 12) * Math.PI * 2;
      const orbitR = Math.min(w, h) * (0.22 + Math.sin(t * 2 + ring) * 0.03);
      const rx = cx + Math.cos(angle) * orbitR * 1.45;
      const ry = cy + Math.sin(angle) * orbitR * 0.68;
      const rSize = 26 + Math.sin(t * 5 + ring) * 6;

      const grad = ctx.createRadialGradient(rx, ry, rSize * 0.35, rx, ry, rSize * 1.55);
      grad.addColorStop(0, 'rgba(255, 251, 220, 0.05)');
      grad.addColorStop(0.55, 'rgba(251, 146, 60, 0.85)');
      grad.addColorStop(0.8, 'rgba(220, 38, 38, 0.65)');
      grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(rx, ry, rSize * 1.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx, ry, rSize * 0.78, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Continuous blazing Hinokami Dragon ribbon
    ctx.strokeStyle = '#fb923c';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 24;
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let s = 0; s <= 90; s++) {
      const p = s / 90;
      const a = t * 2.2 + p * Math.PI * 4;
      const rr = Math.min(w, h) * (0.08 + p * 0.34);
      const px = cx + Math.cos(a) * rr * 1.55;
      const py = cy + Math.sin(a) * rr * 0.72;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Stylized Tanjiro leaping silhouette with checkered haori glint & blazing Crimson Blade
    ctx.save();
    const tx = w * 0.43;
    const ty = h * 0.52 + Math.sin(t * 3.5) * 6;
    ctx.translate(tx, ty);

    // Flowing emerald-checkered haori cape
    ctx.fillStyle = '#0f2922';
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-18, -22);
    ctx.quadraticCurveTo(-92, -10 + Math.sin(t * 6) * 8, -118, 42);
    ctx.lineTo(-26, 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Swordsman body & head silhouette
    ctx.fillStyle = '#120b0e';
    ctx.beginPath();
    ctx.arc(0, -34, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-18, -18);
    ctx.lineTo(20, -14);
    ctx.lineTo(36, 46);
    ctx.lineTo(-24, 54);
    ctx.closePath();
    ctx.fill();

    // Glowing Crimson Scar & Hanafuda Earring
    ctx.fillStyle = '#f87171';
    ctx.fillRect(-10, -24, 5, 11);

    // Blazing Red Nichirin Katana (Hách Đao)
    ctx.strokeStyle = '#fff7ed';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 22;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(14, -4);
    ctx.lineTo(145, -72);
    ctx.stroke();
    ctx.restore();
  }

  /* Scene 11: Tamayo's 4-Stage Wisteria Poison + Ancient Yoriichi Scars + Trio Rush */
  drawScene11TamayoPoison(ctx, w, h, t) {
    const bg = ctx.createRadialGradient(w * 0.52, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, '#36124d');
    bg.addColorStop(0.5, '#160922');
    bg.addColorStop(1, '#07050b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    this.drawTaishoRuinsSilhouette(ctx, w, h, '#0a0610', h * 0.8);

    // Looming recoiling silhouette of Muzan at center
    const mx = w * 0.52;
    const my = h * 0.5;
    ctx.save();
    ctx.translate(mx, my);
    // White flowing hair aura
    ctx.fillStyle = 'rgba(226, 232, 240, 0.22)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(
        Math.sin(t * 2 + i) * 18,
        -112 + i * 7,
        52 + i * 4,
        14,
        (i - 4) * 0.14,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    // Torso silhouette
    ctx.fillStyle = '#120814';
    ctx.beginPath();
    ctx.moveTo(-64, 145);
    ctx.lineTo(-46, -65);
    ctx.quadraticCurveTo(0, -108, 48, -62);
    ctx.lineTo(72, 145);
    ctx.closePath();
    ctx.fill();

    // Glowing Ancient Yoriichi Burning Scars pulsing crimson across Muzan!
    ctx.strokeStyle = '#ff4d4d';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 20;
    ctx.lineWidth = 3.5 + Math.sin(t * 8) * 1.4;
    const scars = [
      [-32, -45, 36, 12],
      [34, -52, -38, 18],
      [-28, 22, 40, 62],
      [25, -10, -24, 78]
    ];
    scars.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(0, (y1 + y2) * 0.5 - 12, x2, y2);
      ctx.stroke();
    });

    // Coiling luminous purple wisteria poison rings (4 Stages of Tamayo's Drug)
    ctx.globalCompositeOperation = 'screen';
    for (let ring = 0; ring < 4; ring++) {
      ctx.strokeStyle = ring % 2 === 0 ? '#c084fc' : '#f472b6';
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 18;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, -20 + ring * 34, 92 + ring * 12, 24, Math.sin(t * 2 + ring) * 0.25, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Zenitsu Golden Thunder Zigzag Slash across left-to-center
    ctx.save();
    ctx.strokeStyle = '#fef08a';
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 24;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.05, h * 0.68);
    ctx.lineTo(w * 0.22, h * 0.56 + Math.sin(t * 14) * 8);
    ctx.lineTo(w * 0.34, h * 0.61);
    ctx.lineTo(w * 0.58, h * 0.35 + Math.cos(t * 14) * 8);
    ctx.stroke();

    // Inosuke Jagged Beast Slashes (blue-silver)
    ctx.strokeStyle = '#7dd3fc';
    ctx.shadowColor = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.92, h * 0.65);
    ctx.lineTo(w * 0.72, h * 0.52);
    ctx.lineTo(w * 0.56, h * 0.44);
    ctx.stroke();

    // Kanao Flower Breathing Pink Arc
    ctx.strokeStyle = '#f9a8d4';
    ctx.shadowColor = '#ec4899';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(w * 0.52, h * 0.46, Math.min(w, h) * 0.33, Math.PI * 0.75, Math.PI * 1.45);
    ctx.stroke();
    ctx.restore();
  }

  /* Scene 12: Dawn Countdown (00:05) — First Sunlight Breaking Over Ruined Tokyo */
  drawScene12DawnHold(ctx, w, h, t) {
    // Dramatic dawn sky gradient: dark indigo top -> deep crimson -> blinding amber horizon
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
    sky.addColorStop(0, '#0c1026');
    sky.addColorStop(0.42, '#2d1630');
    sky.addColorStop(0.74, '#9a2e1f');
    sky.addColorStop(0.92, '#f59e0b');
    sky.addColorStop(1, '#fef3c7');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Rising crescent edge of the sun peeking above mountain ridge
    const sunX = w * 0.5;
    const sunY = h * 0.72;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, w * 0.55);
    sunGlow.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
    sunGlow.addColorStop(0.22, 'rgba(251, 191, 36, 0.65)');
    sunGlow.addColorStop(0.55, 'rgba(234, 88, 12, 0.22)');
    sunGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, w, h);

    // Volumetric dawn rays fanning upward
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI + (i / 10) * Math.PI + Math.sin(t * 0.6 + i) * 0.02;
      ctx.fillStyle = `rgba(254, 240, 138, ${0.06 + (i % 2) * 0.04})`;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + Math.cos(a - 0.045) * w, sunY + Math.sin(a - 0.045) * w);
      ctx.lineTo(sunX + Math.cos(a + 0.045) * w, sunY + Math.sin(a + 0.045) * w);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Distant mountain range silhouette
    ctx.fillStyle = '#18111c';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.74);
    ctx.lineTo(w * 0.18, h * 0.64);
    ctx.lineTo(w * 0.36, h * 0.7);
    ctx.lineTo(w * 0.5, h * 0.67);
    ctx.lineTo(w * 0.69, h * 0.62);
    ctx.lineTo(w * 0.87, h * 0.69);
    ctx.lineTo(w, h * 0.65);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    this.drawTaishoRuinsSilhouette(ctx, w, h, '#0d090f', h * 0.82);

    // Looming monstrous dark silhouette of giant Muzan shielded in center, pinned by warriors & glowing crimson blades
    ctx.save();
    ctx.fillStyle = '#14080d';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.63, w * 0.15, h * 0.19, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Hách Đao crimson blades pinning Muzan from left & right
    ctx.strokeStyle = '#ff6b6b';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 18;
    ctx.lineWidth = 4;
    const blades = [
      [w * 0.28, h * 0.78, w * 0.43, h * 0.58],
      [w * 0.72, h * 0.78, w * 0.57, h * 0.58],
      [w * 0.34, h * 0.82, w * 0.46, h * 0.66],
      [w * 0.66, h * 0.82, w * 0.54, h * 0.66]
    ];
    blades.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });
    ctx.restore();
  }

  /* Scene 13: Full Blinding Sunrise — Muzan Disintegrating into Golden Ash */
  drawScene13MuzanBurn(ctx, w, h, t) {
    // Radiant golden-blue morning sky
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#1e40af');
    sky.addColorStop(0.32, '#f59e0b');
    sky.addColorStop(0.65, '#fef08a');
    sky.addColorStop(1, '#fffbeb');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Full blazing sun disc
    const sx = w * 0.5;
    const sy = h * 0.42;
    const pulse = 1 + Math.sin(t * 2.5) * 0.04;
    const halo = ctx.createRadialGradient(sx, sy, 20, sx, sy, w * 0.55 * pulse);
    halo.addColorStop(0, '#ffffff');
    halo.addColorStop(0.18, 'rgba(255, 251, 210, 0.96)');
    halo.addColorStop(0.45, 'rgba(251, 191, 36, 0.52)');
    halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Rotating radiant sunbeams
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(t * 0.08);
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 16; i++) {
      ctx.rotate((Math.PI * 2) / 16);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-22, -w * 0.7);
      ctx.lineTo(22, -w * 0.7);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Disintegrating ash silhouette of Muzan dissolving upward in the sunlight
    ctx.save();
    for (let i = 0; i < 110; i++) {
      const seed = i * 19.73;
      const frac = ((t * 0.35 + (i % 17) * 0.06) % 1);
      const px = sx + Math.sin(seed) * (70 + frac * 160);
      const py = h * 0.76 - frac * h * 0.56;
      const sz = (1 - frac) * 10 + 2;
      ctx.fillStyle = frac < 0.35 ? 'rgba(42, 18, 22, 0.75)' : `rgba(251, 146, 60, ${(1 - frac) * 0.9})`;
      ctx.beginPath();
      ctx.arc(px, py, sz, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    this.drawTaishoRuinsSilhouette(ctx, w, h, 'rgba(48, 28, 22, 0.82)', h * 0.84);
  }

  /* Scene 14: Demon King Tanjiro Saved — Luminous Spirit Realm & Outstretched Hands */
  drawScene14TanjiroLight(ctx, w, h, t) {
    // Transition from dark abyss at bottom to blinding warm golden-sakura heaven at top
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#fffbeb');
    bg.addColorStop(0.28, '#fde68a');
    bg.addColorStop(0.56, '#be185d');
    bg.addColorStop(0.82, '#2b0a18');
    bg.addColorStop(1, '#090509');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Radiant pillar of salvation light from the sky
    const beam = ctx.createRadialGradient(w * 0.5, h * 0.14, 10, w * 0.5, h * 0.45, w * 0.52);
    beam.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    beam.addColorStop(0.42, 'rgba(253, 224, 71, 0.36)');
    beam.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = beam;
    ctx.fillRect(0, 0, w, h);

    // Warm luminous spirit light ribbons lifting Tanjiro from the shadows
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 9; i++) {
      const startX = w * (0.14 + i * 0.09);
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.65)' : 'rgba(251, 207, 232, 0.62)';
      ctx.lineWidth = 3 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(startX, h);
      ctx.bezierCurveTo(
        startX + Math.sin(t * 1.5 + i) * 65, h * 0.68,
        w * 0.5 + (startX - w * 0.5) * 0.35, h * 0.42,
        w * 0.5 + Math.cos(t + i) * 28, h * 0.12
      );
      ctx.stroke();
    }
    ctx.restore();

    // Central silhouette of Nezuko embracing & lifting Tanjiro upward into light
    ctx.save();
    const cx = w * 0.5;
    const cy = h * 0.52 + Math.sin(t * 1.8) * 6;
    ctx.fillStyle = 'rgba(28, 12, 22, 0.85)';
    ctx.shadowColor = '#fde68a';
    ctx.shadowBlur = 24;

    // Tanjiro silhouette reaching upward
    ctx.beginPath();
    ctx.arc(cx - 12, cy - 36, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy - 16);
    ctx.lineTo(cx + 8, cy - 16);
    ctx.lineTo(cx + 18, cy + 72);
    ctx.lineTo(cx - 42, cy + 72);
    ctx.closePath();
    ctx.fill();

    // Nezuko embracing gently beside him (long flowing hair)
    ctx.beginPath();
    ctx.arc(cx + 18, cy - 24, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 4, cy - 10);
    ctx.quadraticCurveTo(cx + 48, cy + 20, cx + 52, cy + 78);
    ctx.lineTo(cx + 4, cy + 74);
    ctx.closePath();
    ctx.fill();

    // Outstretched hand reaching into pure white-gold light above
    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 22);
    ctx.lineTo(cx - 2, cy - 92);
    ctx.stroke();
    ctx.restore();
  }

  /* Scene 15: Peaceful Morning Epilogue — Kamado Mountain Home, Wisteria & Sakura */
  drawScene15Epilogue(ctx, w, h, t) {
    // Crisp clear morning sky
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(0.55, '#bae6fd');
    sky.addColorStop(0.85, '#fef3c7');
    sky.addColorStop(1, '#fde68a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Warm morning sun
    const sun = ctx.createRadialGradient(w * 0.72, h * 0.24, 8, w * 0.72, h * 0.24, w * 0.34);
    sun.addColorStop(0, '#ffffff');
    sun.addColorStop(0.24, 'rgba(254, 249, 195, 0.92)');
    sun.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Layered emerald-blue Japanese mountains
    const drawMountain = (yBase, amp, freq, color, phase) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 24) {
        const y = yBase + Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 0.5) * amp * 0.5;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    };
    drawMountain(h * 0.56, 36, 0.004, '#60879e', 0.4);
    drawMountain(h * 0.64, 30, 0.0055, '#3b6b5c', 1.7);
    drawMountain(h * 0.74, 22, 0.006, '#234a3c', 3.1);

    // Traditional Kamado wooden mountain house silhouette on sunlit hill
    const hx = w * 0.64;
    const hy = h * 0.66;
    ctx.save();
    ctx.fillStyle = '#3b261d';
    ctx.fillRect(hx - 48, hy - 18, 96, 44);
    ctx.fillStyle = '#251712';
    ctx.beginPath();
    ctx.moveTo(hx - 66, hy - 14);
    ctx.lineTo(hx, hy - 54);
    ctx.lineTo(hx + 66, hy - 14);
    ctx.closePath();
    ctx.fill();
    // Warm glowing shoji window
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(hx - 16, hy - 4, 32, 22);
    ctx.restore();

    // Four warm silhouettes (Tanjiro, Nezuko, Zenitsu, Inosuke) standing on the hill looking at the sunrise
    const figs = [
      { x: w * 0.36, s: 1.0, c: '#112a24' },
      { x: w * 0.42, s: 0.88, c: '#4a192c' },
      { x: w * 0.48, s: 0.96, c: '#5c420e' },
      { x: w * 0.54, s: 1.02, c: '#1e293b' }
    ];
    figs.forEach((f) => {
      const fy = h * 0.77;
      ctx.fillStyle = f.c;
      ctx.beginPath();
      ctx.arc(f.x, fy - 42 * f.s, 9 * f.s, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(f.x - 13 * f.s, fy - 30 * f.s);
      ctx.lineTo(f.x + 13 * f.s, fy - 30 * f.s);
      ctx.lineTo(f.x + 16 * f.s, fy + 16 * f.s);
      ctx.lineTo(f.x - 16 * f.s, fy + 16 * f.s);
      ctx.closePath();
      ctx.fill();
    });

    // Hanging blooming purple Wisteria canopies framing the top left & right corners
    ctx.save();
    for (let i = 0; i < 18; i++) {
      const wx = i < 9 ? (i * w * 0.036) : (w - (i - 9) * w * 0.036);
      const sway = Math.sin(t * 1.4 + i * 0.7) * 8;
      const len = 78 + (i % 4) * 34;
      for (let b = 0; b < 7; b++) {
        const frac = b / 7;
        ctx.fillStyle = b % 2 === 0 ? 'rgba(192, 132, 252, 0.86)' : 'rgba(233, 213, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(wx + sway * frac, frac * len + 10, (1 - frac * 0.45) * 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}

window.AnimeVfxEngine = AnimeVfxEngine;
