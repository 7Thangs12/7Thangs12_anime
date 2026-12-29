/* ==========================================================================
   Kimetsu no Yaiba: Vô Hạn Thành (Phần 3, 4 & Đếm Ngược Tới Bình Minh)
   4K 60FPS Sakuga Interactive Anime Cinema Director
   ========================================================================== */

(function () {
  const ACTS = window.ANIME_ACTS;
  const SCENES = window.ANIME_SCENES;

  // DOM References
  const stageWrapper = document.getElementById('stageWrapper');
  const sakugaCanvas = document.getElementById('sakugaCanvas');
  const vfxCanvas = document.getElementById('vfxCanvas');
  const impactFlash = document.getElementById('impactFlash');

  const openingCurtain = document.getElementById('openingCurtain');
  const startAnimeBtn = document.getElementById('startAnimeBtn');
  const eyecatchOverlay = document.getElementById('eyecatchOverlay');
  const eyecatchKanji = document.getElementById('eyecatchKanji');
  const eyecatchTitle = document.getElementById('eyecatchTitle');
  const eyecatchSub = document.getElementById('eyecatchSub');

  const hudEpTag = document.getElementById('hudEpTag');
  const hudSceneTitle = document.getElementById('hudSceneTitle');
  const hudSpecBadge = document.getElementById('hudSpecBadge');
  const dawnClock = document.getElementById('dawnClock');
  const dawnClockTime = document.getElementById('dawnClockTime');
  const techniqueBtn = document.getElementById('techniqueBtn');
  const techniqueBtnText = document.getElementById('techniqueBtnText');

  const techniqueBanner = document.getElementById('techniqueBanner');
  const techniqueBannerName = document.getElementById('techniqueBannerName');

  const subtitleCard = document.getElementById('subtitleCard');
  const speakerNameEl = document.getElementById('speakerName');
  const speakerRoleEl = document.getElementById('speakerRole');
  const beatCounterEl = document.getElementById('beatCounter');
  const subtitleTextEl = document.getElementById('subtitleText');
  const beatProgressFill = document.getElementById('beatProgressFill');

  const actNav = document.getElementById('actNav');
  const storyboardStrip = document.getElementById('storyboardStrip');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevBeatBtn = document.getElementById('prevBeatBtn');
  const nextBeatBtn = document.getElementById('nextBeatBtn');
  const sceneScrubber = document.getElementById('sceneScrubber');
  const timelineLabel = document.getElementById('timelineLabel');
  const qualityBtn = document.getElementById('qualityBtn');
  const muteBtn = document.getElementById('muteBtn');
  const voiceBtn = document.getElementById('voiceBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  // Engines
  const audio = new window.AnimeAudioEngine();
  const vfx = new window.AnimeVfxEngine(sakugaCanvas, vfxCanvas);

  // Live 4K / FPS HUD Telemetry
  vfx.onFpsUpdate = (fps, w, h) => {
    if (!hudSpecBadge) return;
    const resLabel = w >= 3840 ? '4K UHD' : '1080p HD';
    hudSpecBadge.textContent = `${resLabel} · ${fps} FPS`;
  };

  // Playback State
  let currentSceneIdx = 0;
  let currentBeatIdx = 0;
  let isPlaying = false;
  let hasStarted = false;
  let lastShownActId = null;

  let typewriterTimer = null;
  let beatAutoTimer = null;
  let beatProgressRaf = null;
  let eyecatchTimer = null;
  let techniqueBannerTimer = null;
  let isTyping = false;
  let currentFullText = '';

  const BEAT_HOLD_MS = 4600;
  const TYPE_SPEED_MS = 20;

  /* ========================================================================
     Initialization: Render Act Tabs & Storyboard Thumbnails (All 15 Artwork!)
     ======================================================================== */
  function buildUI() {
    actNav.innerHTML = '';
    ACTS.forEach((act) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'act-tab';
      btn.dataset.actId = act.id;
      btn.innerHTML = `<span class="act-num">${act.label}</span><span>${act.shortName}</span>`;
      btn.addEventListener('click', () => {
        ensureStarted(false);
        jumpToScene(act.startSceneIndex, 0, true);
      });
      actNav.appendChild(btn);
    });

    storyboardStrip.innerHTML = '';
    SCENES.forEach((scene, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'scene-card';
      card.dataset.sceneIdx = String(idx);

      card.innerHTML = `
        <div class="scene-thumb">
          <img src="${scene.image}" alt="${scene.title}" loading="lazy" />
          <span class="scene-thumb-badge">Cảnh ${idx + 1}</span>
        </div>
        <div class="scene-card-body">
          <div class="scene-card-act">${scene.actLabel}</div>
          <div class="scene-card-title">${scene.title}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        ensureStarted(false);
        jumpToScene(idx, 0, false);
        stageWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      storyboardStrip.appendChild(card);
    });

    sceneScrubber.max = String(SCENES.length - 1);
    sceneScrubber.value = '0';

    // Preload Scene 1 & Scene 2 immediately for instant 4K playback
    applySceneVisuals(SCENES[0]);
    vfx.setShot(SCENES[0].beats[0].shot);
    vfx.preloadImage(SCENES[1].image);
    updateActiveSelectors(0);
  }

  function ensureStarted(showInitialEyecatch) {
    if (hasStarted) return;
    hasStarted = true;
    openingCurtain.classList.add('hidden');
    audio.startBgm(SCENES[currentSceneIdx].mood);
    isPlaying = true;
    updatePlayButton();
    if (showInitialEyecatch) {
      jumpToScene(0, 0, true);
    }
  }

  /* ========================================================================
     Scene & Beat Presentation (with Per-Beat Sakuga Camera Cuts!)
     ======================================================================== */
  function jumpToScene(sceneIdx, beatIdx = 0, allowEyecatch = true) {
    clearTimers();
    currentSceneIdx = Math.max(0, Math.min(SCENES.length - 1, sceneIdx));
    const scene = SCENES[currentSceneIdx];
    currentBeatIdx = Math.max(0, Math.min(scene.beats.length - 1, beatIdx));

    audio.setMood(scene.mood);
    applySceneVisuals(scene);
    updateActiveSelectors(currentSceneIdx);

    // Preload next scene seamlessly
    if (currentSceneIdx + 1 < SCENES.length) {
      vfx.preloadImage(SCENES[currentSceneIdx + 1].image);
    }

    const actObj = ACTS.find((a) => a.id === scene.actId);
    const shouldShowEyecatch =
      allowEyecatch &&
      actObj &&
      scene.actId !== lastShownActId &&
      currentBeatIdx === 0;

    if (shouldShowEyecatch) {
      lastShownActId = scene.actId;
      showEyecatch(actObj, () => {
        presentBeat();
      });
    } else {
      lastShownActId = scene.actId;
      presentBeat();
    }
  }

  function showEyecatch(actObj, onComplete) {
    eyecatchKanji.textContent = actObj.kanji;
    eyecatchTitle.textContent = actObj.title;
    eyecatchSub.textContent = actObj.subtitle;
    eyecatchOverlay.classList.add('visible');
    audio.playSfx('chime');

    eyecatchTimer = setTimeout(() => {
      eyecatchOverlay.classList.remove('visible');
      if (onComplete) onComplete();
    }, 2300);
  }

  function applySceneVisuals(scene) {
    hudEpTag.textContent = scene.actLabel;
    hudSceneTitle.textContent = scene.title;
    techniqueBtnText.textContent = scene.techniqueButtonLabel || 'Khai Mở Hơi Thở';

    if (scene.countdown) {
      dawnClock.classList.add('visible');
      dawnClockTime.textContent = scene.countdown;
      dawnClock.classList.toggle('sunrise-reached', scene.countdown === 'BÌNH MINH');
    } else {
      dawnClock.classList.remove('visible', 'sunrise-reached');
    }

    vfx.setScene(scene.vfx, scene.image, scene.speedlines);
  }

  function presentBeat() {
    clearTimers();
    const scene = SCENES[currentSceneIdx];
    const beat = scene.beats[currentBeatIdx];
    if (!beat) return;

    // Trigger per-beat Sakuga camera cut!
    vfx.setShot(beat.shot);

    subtitleCard.style.setProperty('--speaker-accent', beat.accent || '#c92a31');
    speakerNameEl.textContent = beat.speaker;
    speakerRoleEl.textContent = beat.role || '';
    beatCounterEl.textContent = `Cảnh ${currentSceneIdx + 1}/${SCENES.length} · Cut ${currentBeatIdx + 1}/${scene.beats.length}`;

    if (beat.technique) {
      showTechniqueBanner(beat.technique);
    } else {
      techniqueBanner.classList.remove('show');
    }

    // Impact Frames (B&W / Crimson Sakuga Cut) or standard slash burst
    if (beat.impactFrames) {
      triggerImpactEffects(scene.techniqueBurst, beat.kanji || scene.kanji, true);
    } else if (beat.impact) {
      triggerImpactEffects(scene.techniqueBurst, beat.kanji, false);
    } else if (beat.kanji) {
      vfx.triggerKanji(beat.kanji, scene.techniqueBurst);
    }

    if (beat.sfx && hasStarted) {
      audio.playSfx(beat.sfx);
    }

    if (hasStarted) {
      audio.speakVietnamese(beat.text);
    }

    currentFullText = beat.text;
    subtitleTextEl.textContent = '';
    beatProgressFill.style.width = '0%';
    isTyping = true;

    let charIdx = 0;
    typewriterTimer = setInterval(() => {
      charIdx += 2;
      if (charIdx >= currentFullText.length) {
        subtitleTextEl.textContent = currentFullText;
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        isTyping = false;
        if (isPlaying) scheduleAutoAdvance();
      } else {
        subtitleTextEl.textContent = currentFullText.slice(0, charIdx);
      }
    }, TYPE_SPEED_MS);
  }

  function finishTypingImmediately() {
    if (!isTyping) return;
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    subtitleTextEl.textContent = currentFullText;
    isTyping = false;
    if (isPlaying) scheduleAutoAdvance();
  }

  function scheduleAutoAdvance() {
    const startMs = performance.now();
    const duration = Math.max(BEAT_HOLD_MS, currentFullText.length * 36);

    const stepProgress = (now) => {
      if (!isPlaying) return;
      const pct = Math.min(100, ((now - startMs) / duration) * 100);
      beatProgressFill.style.width = `${pct.toFixed(1)}%`;
      if (pct < 100) beatProgressRaf = requestAnimationFrame(stepProgress);
    };
    beatProgressRaf = requestAnimationFrame(stepProgress);

    beatAutoTimer = setTimeout(() => {
      nextBeat(true);
    }, duration);
  }

  function nextBeat(fromAuto = false) {
    const scene = SCENES[currentSceneIdx];
    if (currentBeatIdx < scene.beats.length - 1) {
      currentBeatIdx += 1;
      presentBeat();
    } else if (currentSceneIdx < SCENES.length - 1) {
      jumpToScene(currentSceneIdx + 1, 0, true);
    } else if (fromAuto) {
      isPlaying = false;
      updatePlayButton();
      beatProgressFill.style.width = '100%';
    }
  }

  function prevBeat() {
    if (currentBeatIdx > 0) {
      currentBeatIdx -= 1;
      presentBeat();
    } else if (currentSceneIdx > 0) {
      const prevScene = SCENES[currentSceneIdx - 1];
      jumpToScene(currentSceneIdx - 1, prevScene.beats.length - 1, false);
    }
  }

  function showTechniqueBanner(text) {
    if (techniqueBannerTimer) clearTimeout(techniqueBannerTimer);
    techniqueBannerName.textContent = text;
    techniqueBanner.classList.add('show');
    techniqueBannerTimer = setTimeout(() => {
      techniqueBanner.classList.remove('show');
    }, 3400);
  }

  function triggerImpactEffects(vfxStyle, kanjiChar, withImpactFrames) {
    impactFlash.classList.remove('trigger');
    stageWrapper.classList.remove('stage-shake');
    void impactFlash.offsetWidth;
    impactFlash.classList.add('trigger');
    stageWrapper.classList.add('stage-shake');
    if (withImpactFrames) {
      vfx.triggerImpactFrames(kanjiChar, vfxStyle);
    } else {
      if (kanjiChar) vfx.triggerKanji(kanjiChar, vfxStyle);
      vfx.triggerTechniqueBurst(vfxStyle);
    }
  }

  function clearTimers() {
    if (typewriterTimer) { clearInterval(typewriterTimer); typewriterTimer = null; }
    if (beatAutoTimer) { clearTimeout(beatAutoTimer); beatAutoTimer = null; }
    if (beatProgressRaf) { cancelAnimationFrame(beatProgressRaf); beatProgressRaf = null; }
    if (eyecatchTimer) { clearTimeout(eyecatchTimer); eyecatchTimer = null; }
    eyecatchOverlay.classList.remove('visible');
  }

  function updateActiveSelectors(sceneIdx) {
    const scene = SCENES[sceneIdx];
    sceneScrubber.value = String(sceneIdx);
    timelineLabel.textContent = `Cảnh ${sceneIdx + 1} / ${SCENES.length}`;

    actNav.querySelectorAll('.act-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.actId === scene.actId);
    });

    storyboardStrip.querySelectorAll('.scene-card').forEach((card) => {
      const isActive = Number(card.dataset.sceneIdx) === sceneIdx;
      card.classList.toggle('active', isActive);
      if (isActive && hasStarted) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  function updatePlayButton() {
    playPauseBtn.innerHTML = isPlaying ? '❚❚ Tạm dừng' : '▶ Phát phim';
  }

  function togglePlayPause() {
    if (!hasStarted) { ensureStarted(true); return; }
    isPlaying = !isPlaying;
    updatePlayButton();
    if (isPlaying) {
      if (!isTyping) scheduleAutoAdvance();
    } else {
      if (beatAutoTimer) clearTimeout(beatAutoTimer);
      if (beatProgressRaf) cancelAnimationFrame(beatProgressRaf);
      audio.stopVoice();
    }
  }

  /* ========================================================================
     Event Listeners & Keyboard Controls
     ======================================================================== */
  startAnimeBtn.addEventListener('click', () => ensureStarted(true));

  subtitleCard.addEventListener('click', () => {
    if (!hasStarted) { ensureStarted(true); return; }
    if (isTyping) finishTypingImmediately();
    else nextBeat(false);
  });

  playPauseBtn.addEventListener('click', togglePlayPause);

  prevBeatBtn.addEventListener('click', () => { ensureStarted(false); prevBeat(); });

  nextBeatBtn.addEventListener('click', () => {
    ensureStarted(false);
    if (isTyping) finishTypingImmediately();
    else nextBeat(false);
  });

  sceneScrubber.addEventListener('input', (e) => {
    ensureStarted(false);
    jumpToScene(Number(e.target.value), 0, false);
  });

  techniqueBtn.addEventListener('click', () => {
    ensureStarted(false);
    const scene = SCENES[currentSceneIdx];
    triggerImpactEffects(scene.techniqueBurst, scene.kanji, true);
    audio.playSfx(scene.vfx === 'tamayo_poison' ? 'thunder' : scene.vfx === 'sun_13th' ? 'fire' : 'slash');
  });

  if (qualityBtn) {
    qualityBtn.addEventListener('click', () => {
      const next = vfx.qualityMode === '4k' ? 'hd' : '4k';
      vfx.setQuality(next);
      qualityBtn.textContent = next === '4k' ? '🎬 4K UHD · 60fps' : '🎬 1080p · 60fps';
      qualityBtn.classList.toggle('toggle-on', next === '4k');
    });
  }

  muteBtn.addEventListener('click', () => {
    audio.init();
    const nextMuted = !audio.isMuted;
    audio.setMuted(nextMuted);
    muteBtn.textContent = nextMuted ? '🔇 Đã tắt tiếng' : '🔊 Nhạc & SFX';
    muteBtn.classList.toggle('toggle-on', !nextMuted);
  });

  voiceBtn.addEventListener('click', () => {
    audio.init();
    const nextVoice = !audio.voiceEnabled;
    audio.setVoiceEnabled(nextVoice);
    voiceBtn.textContent = nextVoice ? '🎙️ Giọng đọc: Bật' : '🎙️ Giọng đọc: Tắt';
    voiceBtn.classList.toggle('toggle-on', nextVoice);
    if (nextVoice && hasStarted && currentFullText) audio.speakVietnamese(currentFullText);
  });

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) stageWrapper.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlayPause(); }
    else if (e.code === 'ArrowRight') { e.preventDefault(); ensureStarted(false); if (isTyping) finishTypingImmediately(); else nextBeat(false); }
    else if (e.code === 'ArrowLeft') { e.preventDefault(); ensureStarted(false); prevBeat(); }
    else if (e.code === 'KeyE') techniqueBtn.click();
    else if (e.code === 'KeyM') muteBtn.click();
    else if (e.code === 'KeyF') fullscreenBtn.click();
  });

  buildUI();
})();
