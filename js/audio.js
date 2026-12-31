    // ===== AUDIO MANAGER =====
    // Academy Awards audio only: home and end screens, and winner reveals.
    // Audio unlocks on the first click (Start or the sound button).
    const AudioManager = (() => {
      const KEY = "tech-awards-audio-muted";
      const MASTER = 0.8;
      const CLOSING = "audio/academy-closing.m4a"; // home and end (16 s, loop)
      const CATEGORIAS = "audio/academy-categorias.m4a"; // winner reveals in categories 14 and 16 (12 s, loop)
      // CATS index -> track: categories 1 to 17 alternate between the two tracks (see below).
      const CATEGORIAS2 = "audio/academy-categorias2.m4a"; // alternates with CLOSING in categories 1 to 13 (21 s)
      const CAT_FILES = {};
      // Categories 1 to 13 alternate: 1, 3, 5… with academy-categorias2; 2, 4, 6… with academy-closing
      for (let i = 0; i < 13; i++) CAT_FILES[i] = i % 2 === 0 ? CATEGORIAS2 : CLOSING;
      // Categories 14 to 17 alternate: 14 and 16 with academy-categorias; 15 and 17 with academy-categorias2
      CAT_FILES[13] = CATEGORIAS;
      CAT_FILES[14] = CATEGORIAS2;
      CAT_FILES[15] = CATEGORIAS;
      CAT_FILES[16] = CATEGORIAS2;
      const ICON_ON =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
      const ICON_OFF =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6M17 9l6 6"/></svg>';

      const bed = { el: null, vol: 0.475, key: null }; // current background music
      const winner = { el: null }; // winner audio (loop)
      let unlocked = false;
      let muted = false;
      try {
        muted = localStorage.getItem(KEY) === "1";
      } catch (e) {}

      function setVolume(el, v) {
        el.volume = Math.max(0, Math.min(1, v * MASTER * (muted ? 0 : 1)));
      }

      // Fade an element between from and to (relative volume), in ms
      function fade(el, from, to, ms, done) {
        cancelAnimationFrame(el._raf);
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / ms);
          setVolume(el, from + (to - from) * p);
          if (p < 1) el._raf = requestAnimationFrame(step);
          else if (done) done();
        };
        el._raf = requestAnimationFrame(step);
      }

      // Crossfade the background music; src null = silence
      function crossfadeTo(key, src, { loop = true, vol = 0.475, ms = 1200 } = {}) {
        if (!unlocked || bed.key === key) return;
        // Same file already playing: don't restart, only update the key
        if (src && bed.el && bed.src === src) {
          bed.key = key;
          return;
        }
        const prev = bed.el;
        if (prev) fade(prev, prev.volume / MASTER, 0, ms, () => prev.pause());
        bed.key = key;
        bed.el = null;
        bed.src = src;
        if (src) {
          const next = new Audio(src);
          next.loop = loop;
          next.volume = 0;
          next.play().catch(() => {
            next._blocked = true; // the browser blocked autoplay; retry on the first gesture
          });
          fade(next, 0, vol, ms);
          bed.el = next;
          bed.vol = vol;
        }
      }

      function playIntro() {
        crossfadeTo("intro", CLOSING, { vol: 0.475, ms: 2000 });
      }
      function playEnd() {
        crossfadeTo("end", CLOSING, { vol: 0.475, ms: 2000 });
      }
      // Moving between categories is silent: music plays only when winners are revealed
      function playCategory(i) {
        crossfadeTo("cat" + i, null, { ms: 1200 });
      }

      // Winner: loops from the reveal until "Next category"
      function playWinner(i) {
        if (!unlocked || muted || winner.el || !CAT_FILES[i]) return;
        const a = new Audio(CAT_FILES[i]);
        a.loop = true;
        setVolume(a, 0.7);
        a.play().catch(() => {});
        winner.el = a;
      }
      function stopWinner() {
        if (winner.el) {
          winner.el.pause();
          winner.el = null;
          if (bed.el) fade(bed.el, bed.el.volume / MASTER, bed.vol, 300);
        }
      }

      function updateIndicator() {
        const b = document.getElementById("audioBtn");
        if (!b) return;
        const on = unlocked && !muted;
        b.innerHTML = on ? ICON_ON : ICON_OFF;
        b.setAttribute("aria-pressed", String(on));
        b.setAttribute("aria-label", on ? "Silenciar sonido" : "Activar sonido");
        b.title = on ? "Silenciar" : "Activar sonido";
      }

      function toggleMute() {
        // First click: the gesture itself unlocks audio and starts the intro
        if (!unlocked) {
          unlock();
          playIntro();
          return;
        }
        muted = !muted;
        try {
          localStorage.setItem(KEY, muted ? "1" : "0");
        } catch (e) {}
        if (bed.el) setVolume(bed.el, bed.vol);
        if (winner.el) setVolume(winner.el, 0.7);
        updateIndicator();
      }

      // Intro music starts as soon as the page loads. Browsers may block autoplay until
      // the visitor interacts with the page, so the first click, tap or key press starts it.
      function autoplayIntro() {
        unlocked = true;
        updateIndicator();
        crossfadeTo("intro", CLOSING, { vol: 0.475, ms: 2000 });
        const resume = () => {
          if (bed.el && bed.el._blocked) {
            bed.el._blocked = false;
            bed.el.play().catch(() => {});
          }
        };
        ["pointerdown", "keydown", "touchstart"].forEach((t) =>
          document.addEventListener(t, resume, { passive: true })
        );
      }

      // Call inside the "Start" click or the sound button click
      function unlock() {
        if (unlocked) return;
        unlocked = true;
        updateIndicator();
      }

      document.getElementById("audioBtn").addEventListener("click", toggleMute);
      updateIndicator();

      return { autoplayIntro, unlock, playIntro, playEnd, playCategory, playWinner, stopWinner, toggleMute };
    })();

