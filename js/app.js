    // ===== DATA =====
    // nom = nominees (layout order) · primer / segundo = winners by place
    const CATS = [
      {
        title: "Ctrl + Z humano",
        statue: "img/categorias-sin-fondo/01-ctrl-z-humano.png",
        statueBg: "img/categorias/01-ctrl-z-humano.jpeg",
        sub: "Siempre aparece para revertir lo que alguien acaba de hacer",
        nom: [
          "Aria Sharifi",
          "Jair Murillo",
          "Gerardo Cunya",
          "Steven Pachecho",
        ],
        primer: [],
        segundo: [],
      },

      {
        title: "El fantasma",
        statue: "img/categorias-sin-fondo/02-el-fantasma.png",
        statueBg: "img/categorias/02-el-fantasma.jpeg",
        sub: "Está en el equipo, pero encontrarlo es otra historia",
        nom: [
          "Christopher Aldave",
          "Elver Valverde",
          "Geraldine Quispe",
          "Maximo Apaza",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "El protagonista",
        statue: "img/categorias-sin-fondo/03-el-protagonista.png",
        statueBg: "img/categorias/03-el-protagonista.jpeg",
        sub: "De alguna manera, siempre termina siendo parte de la historia",
        nom: [
          "Elver Valverde",
          "Juan Salazar",
          "Manuel Baella",
          "Marco Velarde",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "El Noé",
        statue: "img/categorias-sin-fondo/04-el-noe.png",
        statueBg: "img/categorias/04-el-noe.jpeg",
        sub: "Carrea a todos los de su mesa",
        nom: ["Andy Luya", "Jair Murillo", "Manuel Baella", "Pamela Rupay"],
        primer: [],
        segundo: [],
      },
      {
        title: "El acumulador de tareas",
        statue: "img/categorias-sin-fondo/05-el-acumulador-de-tareas.png",
        statueBg: "img/categorias/05-el-acumulador-de-tareas.jpeg",
        sub: "Tiene más Hus asignados que horas en el día",
        nom: [
          "Axel Campos",
          "Exon Marcelo",
          "Marco Velarde",
          "Manuel Baella",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "El inspector Gadget",
        statue: "img/categorias-sin-fondo/06-el-inspector-gadget.png",
        statueBg: "img/categorias/06-el-inspector-gadget.jpeg",
        sub: "Encuentra hasta el error que todavía no existe",
        nom: [
          "Geraldine Quispe",
          "Jair Murillo",
          "Jean Rengifo",
          "Jenny Rojas",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "Sol de invierno",
        statue: "img/categorias-sin-fondo/07-sol-de-invierno.png",
        statueBg: "img/categorias/07-sol-de-invierno.jpeg",
        sub: "Aparece tarde, se va temprano y aun así logra iluminar su ausencia",
        nom: [
          "Christopher Aldave",
          "Elver Valverde",
          "Gerardo Cunya",
          "Juan Salazar",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "El exterminador",
        statue: "img/categorias-sin-fondo/08-el-exterminador.png",
        statueBg: "img/categorias/08-el-exterminador.jpeg",
        sub: "No descansa hasta encontrar y reportar el bug",
        nom: [
          "Franco Mariño",
          "Jair Murillo",
          "Stephano Cornejo",
          "Jenny Rojas",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "El Pokémon legendario",
        statue: "img/categorias-sin-fondo/09-el-pokemon-legendario.png",
        statueBg: "img/categorias/09-el-pokemon-legendario.jpeg",
        sub: "Siempre tiene una misión nueva para asignarte",
        nom: ["Carlos Yucra", "Andy Luya", "Pamela Rupay", "Manuel Baella"],
        primer: [],
        segundo: [],
      },
      {
        title: "El eterno retorno",
        statue: "img/categorias-sin-fondo/10-el-eterno-retorno.png",
        statueBg: "img/categorias/10-el-eterno-retorno.jpeg",
        sub: "Ejecuta regresiones tantas veces que ya se sabe los flujos de memoria",
        nom: [
          "Juan Salazar",
          "Jean Rengifo",
          "Jenny Rojas",
          "Geraldine Quispe",
        ],
        primer: [],
        segundo: [],
      },

      {
        title: "El salvavidas",
        statue: "img/categorias-sin-fondo/11-el-salvavidas.png",
        statueBg: "img/categorias/11-el-salvavidas.jpeg",
        sub: "Siempre te ayuda cuando estás a punto de ahogarte con una tarea",
        nom: [
          "Franco Mariño",
          "Carlos Yucra",
          "Gerardo Cunya",
          "Marco Velarde",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "El diplomático",
        statue: "img/categorias-sin-fondo/12-el-diplomatico.png",
        statueBg: "img/categorias/12-el-diplomatico.jpeg",
        sub: "Puede convertir una discusión técnica en una conversación civilizada",
        nom: ["Aria Sharifi", "Exon Marcelo", "Luis Reyes", "Gerardo Cunya"],
        primer: [],
        segundo: [],
      },
      {
        title: "La batería externa",
        statue: "img/categorias-sin-fondo/13-la-bateria-externa.png",
        statueBg: "img/categorias/13-la-bateria-externa.jpeg",
        sub: "Le da energía al equipo cuando todos están en modo ahorro",
        nom: [
          "Andy Luya",
          "Pamela Rupay",
          "Roy Palomino",
          "Stephano Cornejo",
        ],
        primer: [],
        segundo: [],
      },
      {
        title: "Los GPS del Sprint",
        statue: "img/categorias-sin-fondo/14-los-gps-del-sprint.png",
        statueBg: "img/categorias/14-los-gps-del-sprint.jpeg",
        sub: "Siempre recalculando la ruta para que el equipo llegue a la meta sin perder la cordura",
        nom: ["Fabrizio", "Leo", "Walter"],
        todos: true,
        todosLabel: "Criterio, calma y dirección firme para convertir cada sprint en una entrega cumplida.",
        reco: true,
        primer: [],
        segundo: [],
      },
      {
        title: "La Cúpula Dorada",
        statue: "img/categorias-sin-fondo/15-la-cupula-dorada.png",
        statueBg: "img/categorias/15-la-cupula-dorada.jpeg",
        sub: "Por marcar el norte y lograr que Dev & QA remen en la misma dirección y la última palabra antes de que salga a producción.",
        nom: ["Casandra", "Diego"],
        todos: true,
        todosLabel: "El filtro entre ‘funciona en mi máquina’ y ‘ya está en prod’… y el botón rojo que nadie se atreve a tocar sin su visto bueno.",
        reco: true,
        primer: [],
        segundo: [],
      },
      {
        title: "El terapeuta de usuarios",
        statue: "img/categorias-sin-fondo/17-el-terapeuta-de-usuarios.png",
        statueBg: "img/categorias/17-el-terapeuta-de-usuarios.jpeg",
        sub: "Escucha dramas de negocio, traduce urgencias de cliente y lo convierte en un botón azul.",
        nom: ["Dari Patiño", "Alejandro Loo", "Mariel Garcia", "Melissa Cossio"],
        todos: true,
        todosLabel: "Calma ansiedades de negocio, acomoda deseos de cliente",
        reco: true,
        primer: [],
        segundo: [],
      },
      {
        title: "El incondicional",
        statue: "img/categorias-sin-fondo/16-el-incondicional.png",
        statueBg: "img/categorias/16-el-incondicional.jpeg",
        sub: "Por siempre apoyar, responder y hacer todo más sencillo",
        photos: ["img/claude/12.gif", "img/claude/13.webp", "img/claude/14.gif"],
        nom: ["Claude", "Claude", "Claude"],
        todos: true,
        todosLabel: "Siempre presente, siempre resolviendo.",
        reco: true,
        primer: [],
        segundo: [],
      },
    ];

    // ===== GEOMETRY (stage coordinates 1457 × 672) =====
    const PLATE_GAP = 8;
    let PLATE_H = 56;
    let PORTRAIT = false; // portrait screen (phone): the stage reflows into a column
    // Central stage area (to the right of the category column)
    const AREA = { x: 0, w: 1457, cy: 382, top: 150, bottom: 596 };
    const NOM = 320,
      NOM_GAP = 24;
    const NOM_W = 4 * NOM + 3 * NOM_GAP;
    const ROW_GAP = 22; // vertical gap between rows in portrait view
    let GRID = [];
    let nomCount = 4; // nominees in the current category (2 to 4)
    // Lays out card rows (rowCounts: cards per row) in the visible area
    // all at the same size, fitted to the available width and height
    // reserve: px kept free on each side of the rows (room for the floating statues)
    function flowLayout(rowCounts, base, top, bottom, reserve = 0) {
      const r = rowCounts.length;
      const maxK = Math.max(...rowCounts, 1);
      const usableW = AREA.w - 2 * reserve;
      let s = Math.min(base, (usableW - 32 - (maxK - 1) * 16) / maxK);
      s = Math.min(s, (bottom - top - (r - 1) * ROW_GAP) / r - PLATE_GAP - PLATE_H);
      s = Math.max(Math.floor(s), 80);
      const blockH = r * (s + PLATE_GAP + PLATE_H) + (r - 1) * ROW_GAP;
      let y = top + Math.max(0, (bottom - top - blockH) / 2);
      return rowCounts.map((k) => {
        const rowW = k * s + (k - 1) * 16;
        const x0 = AREA.x + reserve + (usableW - rowW) / 2;
        const row = {
          y,
          s,
          xs: Array.from({ length: k }, (_, i) => x0 + i * (s + 16)),
        };
        y += s + PLATE_GAP + PLATE_H + ROW_GAP;
        return row;
      });
    }
    function computeGrid() {
      if (PORTRAIT) {
        // Up to 2 nominees per row: 2 → one row · 3 → 2 + 1 · 4 → 2 + 2
        const n = nomCount;
        const rowCounts = n <= 2 ? [n] : [2, n - 2];
        GRID = [];
        flowLayout(rowCounts, 300, AREA.top, AREA.bottom).forEach((row) =>
          row.xs.forEach((x) => GRID.push({ x, y: row.y, w: row.s, h: row.s })),
        );
        return;
      }
      const W = nomCount * NOM + (nomCount - 1) * NOM_GAP;
      GRID = Array.from({ length: nomCount }, (_, i) => ({
        x: AREA.x + (AREA.w - W) / 2 + i * (NOM + NOM_GAP),
        y: AREA.cy - (NOM + PLATE_GAP + PLATE_H) / 2,
        w: NOM,
        h: NOM,
      }));
    }
    computeGrid();
    // Names of the women (used to pick the feminine title "Ganadora"). Complete this list.
    const MUJERES = new Set(["Pamela Rupay", "Jenny Rojas"]);
    // Winner title word depending on the number of people and their gender
    const ganadorWord = (names, cap) => {
      const f = names.map((n) => MUJERES.has(n));
      let w;
      if (f.length === 1) w = f[0] ? "ganadora" : "ganador";
      else w = f.every(Boolean) ? "ganadoras" : "ganadores";
      return cap ? w.charAt(0).toUpperCase() + w.slice(1) : w;
    };
    const CARD_GAP = 16,
      GROUP_GAP = 36;
    // Sizes a group of cards to fit within maxW
    const fitSize = (n, base, maxW) => {
      let s = base;
      while (s * n + CARD_GAP * (n - 1) > maxW && s > 120) s -= 4;
      return s;
    };
    // Winner positions: first place on the left, second-place tie on the right, all centered
    function winnerLayout(c, withTies) {
      const hasSeg = withTies && c.segundo.length > 0;
      const np = c.primer.length,
        nt = c.segundo.length;
      if (PORTRAIT) {
        // Portrait: first place in one row and the second-place tie below
        // Statues flank the first-place block: keep side room, except when one winner shares a row with a tie
        const reserve = np >= 2 || !hasSeg ? 96 : 0;
        // Up to 2 first-place winners per row; 3+ go 2 + rest so the block stays narrow
        const pRows = np <= 2 ? [Math.max(np, 1)] : [2, np - 2];
        const rows = flowLayout(
          hasSeg ? [...pRows, nt] : pRows,
          np === 1 && !hasSeg ? 180 : 280,
          AREA.top,
          AREA.bottom,
          reserve,
        );
        const pos = [];
        pRows.forEach((k, r) => {
          for (let j = 0; j < k; j++)
            pos.push({ x: rows[r].xs[j], y: rows[r].y, s: rows[r].s });
        });
        const tr = pRows.length;
        return {
          primer: c.primer.map((_, i) => pos[i]),
          tie: hasSeg
            ? c.segundo.map((_, i) => ({
              x: rows[tr].xs[i],
              y: rows[tr].y,
              s: rows[tr].s,
            }))
            : [],
        };
      }
      const pBase = hasSeg ? (np === 1 ? 300 : 240) : np === 1 ? 300 : 260;
      const pS = fitSize(np, pBase, AREA.w);
      const pW = pS * np + CARD_GAP * (np - 1);
      const tS = hasSeg ? fitSize(nt, 240, AREA.w - pW - GROUP_GAP) : 0;
      const tW = hasSeg ? tS * nt + CARD_GAP * (nt - 1) : 0;
      const total = pW + (hasSeg ? GROUP_GAP + tW : 0);
      const x0 = AREA.x + (AREA.w - total) / 2;
      const pTop = AREA.cy - (pS + PLATE_GAP + PLATE_H) / 2;
      const tTop = hasSeg ? AREA.cy - (tS + PLATE_GAP + PLATE_H) / 2 : 0;
      return {
        primer: c.primer.map((_, i) => ({
          x: x0 + i * (pS + CARD_GAP),
          y: pTop,
          s: pS,
        })),
        tie: c.segundo.map((_, i) => ({
          x: x0 + pW + GROUP_GAP + i * (tS + CARD_GAP),
          y: tTop,
          s: tS,
        })),
      };
    }

    // ===== STATE =====
    const $ = (id) => document.getElementById(id);
    let order = []; // random category order
    let ci = 0; // index within order
    let step = 0; // steps revealed in the current category
    let steps = []; // category steps: nominee 1..4, primer, segundo
    let busy = false;
    const slots = []; // 4 reusable cards

    // ===== UTILITIES =====
    const slug = (s) =>
      s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    const photo = (name) => `img/personas/${slug(name)}.jpg`;
    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const cat = () => CATS[order[ci]];

    function showScreen(id) {
      document
        .querySelectorAll(".screen")
        .forEach((s) => s.classList.toggle("active", s.id === id));
      document.body.classList.toggle("in-stage", id === "stage");
    }

    // Portrait: measures the header (by its text) and places the nominees area right below
    function syncHeader() {
      const h = $("catbox").offsetHeight;
      document.documentElement.style.setProperty("--CAT", h + "px");
      AREA.top = h + 56;
      AREA.cy = (AREA.top + AREA.bottom) / 2;
      $("phaseLabel").style.top = h + 14 + "px";
    }

    // Scales the stage to the width and stretches it in height to fill the screen (excluding the bottom bar)
    function fitScene() {
      PORTRAIT = innerHeight > innerWidth;
      document.body.classList.toggle("portrait", PORTRAIT);
      const root = document.documentElement.style;
      let W, s, H, CAT_H, BC_H, barC;
      if (PORTRAIT) {
        // Phone in portrait: unscaled, the stage fills the screen in one column
        W = innerWidth;
        s = 1;
        H = innerHeight;
        CAT_H = $("catbox").offsetHeight || 200; // category header (by its content)
        BC_H = 120; // bottom strip (counter and buttons)
        PLATE_H = 46;
        barC = H - 30; // center of the button bar
        AREA.top = CAT_H + 56;
        AREA.bottom = H - BC_H - 12;
      } else {
        // The stage fills the window height: H * s = innerHeight
        W = 1457;
        s = Math.min((innerWidth - 24) / 1457, 1.6, innerHeight / 560);
        H = innerHeight / s;
        CAT_H = 150;
        BC_H = 76;
        PLATE_H = 56;
        barC = H - 38; // center of the 76-unit strip
        AREA.top = 150;
        AREA.bottom = H - 76;
      }
      AREA.w = W;
      AREA.x = 0;
      AREA.cy = (AREA.top + AREA.bottom) / 2;
      root.setProperty("--W", W + "px");
      root.setProperty("--s", s);
      root.setProperty("--H", H + "px");
      root.setProperty("--CAT", CAT_H + "px");
      root.setProperty("--BC", BC_H + "px");
      root.setProperty("--bar-top", barC * s - 26 + "px");
      computeGrid();
      $("phaseLabel").style.top =
        (PORTRAIT ? CAT_H + 14 : Math.max(GRID[0].y - 30, 164)) + "px";
      document.querySelectorAll(".gframe").forEach((gh, i) => {
        const g = GRID[i];
        if (g)
          Object.assign(gh.style, {
            left: g.x + "px",
            top: g.y + "px",
            width: g.w + "px",
            height: g.h + "px",
          });
      });
      relayout();
    }

    // Repositions the revealed cards with the current geometry (no effects)
    function relayout() {
      if (!steps.length) return;
      const c = cat();
      // Face-down nominees must also follow the current grid
      for (let i = 0; i < c.nom.length; i++) {
        const g = GRID[i];
        if (g) place(slots[i], g.x, g.y, g.w, g.h);
      }
      if (!step) return;
      const segIdx = steps.findIndex((x) => x.type === "segundo");
      const withTies = segIdx >= 0 && step > segIdx;
      if (steps.findIndex((x) => x.type === "primer") < step)
        placeFloatStatue(c, withTies, true);
      for (let k = 0; k < step; k++) {
        const st = steps[k];
        if (st.type === "nom") {
          const g = GRID[st.i];
          place(slots[st.i], g.x, g.y, g.w, g.h);
        } else if (st.type === "primer") {
          const L = winnerLayout(c, withTies);
          L.primer.forEach((p, i) => place(slots[i], p.x, p.y, p.s, p.s));
        } else if (st.type === "segundo") {
          const L = winnerLayout(c, true);
          L.primer.forEach((p, i) => place(slots[i], p.x, p.y, p.s, p.s));
          L.tie.forEach((t, i) =>
            place(slots[c.primer.length + i], t.x, t.y, t.s, t.s),
          );
        }
      }
    }

    function buildSlots() {
      const host = $("slots"),
        ghosts = $("ghosts");
      GRID.forEach((g) => {
        const gh = document.createElement("div");
        gh.className = "gframe";
        Object.assign(gh.style, {
          left: g.x + "px",
          top: g.y + "px",
          width: g.w + "px",
          height: g.h + "px",
        });
        ghosts.appendChild(gh);
      });
      for (let i = 0; i < 4; i++) {
        const el = document.createElement("div");
        el.className = "slot";
        el.innerHTML = `<div class="photo"><div class="face back"></div><div class="face front"><img alt=""><div class="tag"></div></div></div><div class="plate"></div>`;
        host.appendChild(el);
        slots.push({
          el,
          photo: el.querySelector(".photo"),
          img: el.querySelector("img"),
          tag: el.querySelector(".tag"),
          plate: el.querySelector(".plate"),
        });
      }
    }

    // Positions a card. h = photo height; the plate sits right below.
    function place(s, x, y, w, h) {
      Object.assign(s.el.style, {
        left: x + "px",
        top: y + "px",
        width: w + "px",
        height: h + PLATE_GAP + PLATE_H + "px",
      });
      s.photo.style.height = h + "px";
      s.plate.style.top = h + PLATE_GAP + "px";
      s.plate.style.left = "0";
      s.plate.style.right = "0";
    }

    function setPlate(s, name) {
      const parts = name.toUpperCase().split(" ");
      s.plate.innerHTML =
        `<span>${parts[0]}</span>` +
        (parts.length > 1 ? `<span>${parts.slice(1).join(" ")}</span>` : "");
    }

    function setPhoto(s, name, src = photo(name)) {
      s.want = src;
      if (s.img.getAttribute("src") === src) return;
      s.img.classList.add("fade");
      const im = new Image();
      im.onload = () => {
        if (s.want !== src) return; // a newer photo arrived: don't overwrite
        s.photo.classList.remove("noimg");
        s.img.src = src;
        requestAnimationFrame(() => s.img.classList.remove("fade"));
      };
      im.onerror = () => {
        if (s.want !== src) return;
        // No photo: the card shows the stage background, not the statue
        s.img.removeAttribute("src");
        s.photo.classList.add("noimg");
        requestAnimationFrame(() => s.img.classList.remove("fade"));
      };
      im.src = src;
    }

    // Two statues, one on each side of the winners, vertically centered.
    // Desktop: they flank the whole winners block. Tablet and phone: they flank the first-place card(s).
    function hideFloatStatues() {
      $("floatStatueL").classList.remove("show");
      $("floatStatueR").classList.remove("show");
    }

    function showFloatStatue(el, s, x, cy) {
      if (s < 56) {
        el.classList.remove("show");
        return;
      }
      // The visible figure's center sits at 56% of the image height (measured), so align that point to cy
      Object.assign(el.style, { left: x + "px", top: cy - 0.564 * s + "px", width: s + "px" });
      el.classList.add("show");
    }

    // Primer step: the winner cards glide in from the grid (0.55s), so the statues stay hidden
    // until the card has settled, then appear already on its final spot (no visible drift).
    // Tie step and resize: positioned right away from the layout.
    function placeFloatStatue(c, withTies, instant = false) {
      const SW = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--W")) || 1457;
      if (c.statue)
        document.querySelectorAll("#floatStatueL img, #floatStatueR img").forEach((i) => {
          if (i.getAttribute("src") !== c.statue) i.src = c.statue;
        });
      clearTimeout(placeFloatStatue.timer);
      if (instant || withTies) {
        layoutFloatStatues(c, withTies, SW, false);
        return;
      }
      hideFloatStatues();
      placeFloatStatue.timer = setTimeout(() => {
        if (cat() === c) layoutFloatStatues(c, withTies, SW, true);
      }, 650);
    }

    function layoutFloatStatues(c, withTies, SW, useDom) {
      const box = useDom ? measureWinnerBox(c, withTies, SW) : null;
      if (box) {
        placeFloatStatueAt(SW, box.bx0, box.bx1, box.cy);
        return;
      }
      const L = winnerLayout(c, withTies);
      const group = PORTRAIT ? L.primer : [...L.primer, ...L.tie];
      if (!group.length) {
        hideFloatStatues();
        return;
      }
      const bx0 = Math.min(...group.map((p) => p.x));
      const bx1 = Math.max(...group.map((p) => p.x + p.s));
      const by0 = Math.min(...group.map((p) => p.y));
      const by1 = Math.max(...group.map((p) => p.y + p.s + PLATE_GAP + PLATE_H));
      placeFloatStatueAt(SW, bx0, bx1, (by0 + by1) / 2);
    }

    function placeFloatStatueAt(SW, bx0, bx1, cy) {
      const GAP = 24, EDGE = 12, MAX = PORTRAIT ? 150 : 220;
      const roomL = bx0 - GAP - EDGE;
      const roomR = SW - bx1 - GAP - EDGE;
      // Same size on both sides, as large as the tighter side allows
      const s = Math.min(MAX, roomL, roomR);
      showFloatStatue($("floatStatueL"), s, bx0 - GAP - s, cy);
      showFloatStatue($("floatStatueR"), s, bx1 + GAP, cy);
    }

    // Real rendered box of the winner cards, in scene units (null if they are not shown yet)
    function measureWinnerBox(c, withTies, SW) {
      const sc = $("scene").getBoundingClientRect();
      const k = sc.width / SW;
      if (!k) return null;
      const np = c.primer.length;
      const idx = [...Array(np).keys()];
      if (withTies) for (let i = 0; i < c.segundo.length; i++) idx.push(np + i);
      const boxes = idx
        .map((i) => slots[i] && slots[i].el)
        .filter((el) => el && el.classList.contains("win"))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0);
      if (!boxes.length) return null;
      return {
        bx0: (Math.min(...boxes.map((r) => r.left)) - sc.left) / k,
        bx1: (Math.max(...boxes.map((r) => r.right)) - sc.left) / k,
        cy:
          ((Math.min(...boxes.map((r) => r.top)) + Math.max(...boxes.map((r) => r.bottom))) / 2 - sc.top) / k,
      };
    }

    function hideSlot(s) {
      s.el.classList.remove("show", "win", "flash", "tagged");
      s.photo.classList.remove("open");
    }

    function confettiBurst() {
      const box = $("confetti");
      const colors = ["#C8A252", "#E6D39A", "#C8A252", "#E6D39A", "#C8A252"];
      for (let i = 0; i < 80; i++) {
        const p = document.createElement("i");
        p.style.left = Math.random() * 100 + "vw";
        p.style.setProperty("--dx", Math.random() * 260 - 130 + "px");
        p.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
        p.style.background = colors[i % colors.length];
        p.style.animationDuration = 2.6 + Math.random() * 2.2 + "s";
        p.style.animationDelay = Math.random() * 0.4 + "s";
        box.appendChild(p);
        setTimeout(() => p.remove(), 5400);
      }
    }

    // ===== CATEGORY =====
    function loadCategory() {
      const c = cat();
      $("catTitle").textContent = c.title;
      if (c.statue) document.querySelector(".statue").src = c.statue;
      // Absolute URL: a custom property with url() resolves against the stylesheet, not the page (css/)
      if (c.statueBg) $("slots").style.setProperty("--back-img", `url("${new URL(c.statueBg, document.baseURI).href}")`);
      $("catSub").textContent =
        c.sub.charAt(0).toUpperCase() + c.sub.slice(1).toLowerCase();
      // reference links (only in the categories that have them)
      const links = $("catLinks");
      links.innerHTML = "";
      (c.links || []).forEach(l => {
        const a = document.createElement("a");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = l.label;
        links.appendChild(a);
      });
      const box = $("catbox");
      box.classList.remove("enter");
      void box.offsetWidth;
      box.classList.add("enter");
      updateCounter();
      refreshCatSelect();
      // Portrait: the header height changes with each title; reposition the grid below
      if (PORTRAIT) syncHeader();
      nomCount = c.nom.length;
      computeGrid();
      document.querySelectorAll(".gframe").forEach((gh, i) => {
        const g = GRID[i];
        gh.style.display = g ? "" : "none";
        if (g)
          Object.assign(gh.style, {
            left: g.x + "px",
            top: g.y + "px",
            width: g.w + "px",
            height: g.h + "px",
          });
      });

      // steps: 4 nominees, first-place winner and second-place winner (if any)
      steps = c.nom.map((_, i) => ({ type: "nom", i }));
      steps.push({ type: "primer" });
      if (c.segundo.length) steps.push({ type: "segundo" });

      step = 0;
      hideFloatStatues();
      slots.forEach(hideSlot);
      GRID.forEach((g, i) => place(slots[i], g.x, g.y, g.w, g.h));
      // Nominees appear face-down (back shows the stage) until revealed
      for (let i = 0; i < c.nom.length; i++) slots[i].el.classList.add("show");
      document
        .querySelectorAll(".gframe")
        .forEach((g) => g.classList.remove("off"));
      $("phaseLabel").textContent = "Nominados";
      updateButton();
    }

    function applyStep(k) {
      const c = cat();
      const st = steps[k];
      if (st.type === "nom") {
        const s = slots[st.i];
        place(s, GRID[st.i].x, GRID[st.i].y, GRID[st.i].w, GRID[st.i].h);
        setPhoto(s, c.nom[st.i], c.photos && c.photos[st.i]);
        setPlate(s, c.nom[st.i]);
        s.el.classList.remove("win", "flash", "tagged");
        void s.el.offsetWidth;
        s.el.classList.add("show");
        s.photo.classList.add("open"); // flips the card and shows the photo
        $("phaseLabel").textContent = `Nominado ${st.i + 1} de ${nomCount}`;
      }

      if (st.type === "primer") {
        const names = c.primer;
        const n = names.length;
        const L = winnerLayout(c, false);
        slots.forEach(hideSlot);
        names.forEach((name, i) => {
          const s = slots[i];
          const p = L.primer[i];
          place(s, p.x, p.y, p.s, p.s);
          setPhoto(s, name, c.photos && c.photos[i]);
          setPlate(s, name);
          s.tag.textContent = c.todos
            ? "Reconocimiento"
            : n > 1
              ? "Primer lugar · Empate"
              : "Primer lugar";
          s.el.classList.add("show", "win", "tagged");
          s.photo.classList.add("open");
          setTimeout(() => s.el.classList.add("flash"), 350);
        });
        document
          .querySelectorAll(".gframe")
          .forEach((g) => g.classList.add("off"));
        $("phaseLabel").textContent = c.todos
          ? c.todosLabel || "Todos ganan"
          : ganadorWord(names, true);
        placeFloatStatue(c, false);
        const statue = document.querySelector(".statue");
        statue.classList.remove("celebrate");
        void statue.offsetWidth;
        statue.classList.add("celebrate");
        confettiBurst();
      }

      if (st.type === "segundo") {
        const names = c.segundo;
        const n = names.length;
        const L = winnerLayout(c, true);
        const base = c.primer.length;
        // First place slides to its final position to make room for the tie
        L.primer.forEach((p, i) => place(slots[i], p.x, p.y, p.s, p.s));
        names.forEach((name, i) => {
          const s = slots[base + i];
          const t = L.tie[i];
          place(s, t.x, t.y, t.s, t.s);
          setPhoto(s, name);
          setPlate(s, name);
          s.tag.textContent =
            n > 1 ? "Segundo lugar · Empate" : "Segundo lugar";
          s.el.classList.add("show", "win", "tagged");
          s.photo.classList.add("open");
          setTimeout(() => s.el.classList.add("flash"), 350);
        });
        placeFloatStatue(c, true);
        $("phaseLabel").textContent = "";
        confettiBurst();
      }
    }

    function updateButton() {
      const last = nextCi() < 0;
      const nb = $("nextBtn");
      nb.classList.toggle(
        "neutral",
        step < steps.length && steps[step].type === "primer" && unlocked,
      );
      if (step < steps.length) {
        const st = steps[step];
        nb.textContent =
          st.type === "nom"
            ? `Revelar nominado\u00a0${st.i + 1}`
            : st.type === "primer"
              ? !unlocked
                ? "Continuar"
                : cat().todos
                  ? "Revelar ganadores"
                  : "Revelar ganador"
              : "Revelar segundo lugar";
      } else {
        nb.textContent = last ? "Ver final" : "Siguiente categoría\u00a0→";
      }
      $("prevBtn").disabled = ci === 0 && step === 0;
    }

    // Advances one step (or moves to the next category)
    function next() {
      if (busy) return;
      if (step < steps.length) {
        if (steps[step].type === "primer" && !unlocked) {
          advanceCategory();
          return;
        }
        const st = steps[step];
        // Revealing winners plays the Academy audio on loop, until "Next category"
        if (st.type === "primer" || st.type === "segundo") AudioManager.playWinner(ci);
        applyStep(step);
        step++;
        updateButton();
        return;
      }
      advanceCategory();
    }

    function advanceCategory() {
      AudioManager.stopWinner();
      const j = nextCi();
      if (j < 0) {
        showScreen("end");
        AudioManager.playEnd();
        return;
      }
      transitionTo(j, 0);
    }

    // Visible categories: recognition ones only appear with the passcode
    const isVisible = (idx) => unlocked || !CATS[order[idx]].reco;
    function visibleCount() {
      return CATS.filter((c) => unlocked || !c.reco).length;
    }
    function updateCounter() {
      $("counterBig").innerHTML =
        `${String(ci + 1).padStart(2, "0")}<small>/${visibleCount()}</small>`;
    }
    function nextCi() {
      for (let j = ci + 1; j < order.length; j++) if (isVisible(j)) return j;
      return -1;
    }
    function prevCi() {
      for (let j = ci - 1; j >= 0; j--) if (isVisible(j)) return j;
      return -1;
    }

    // Goes back: to the previous category fully revealed, or undoes the last step
    function prev() {
      if (busy) return;
      if (step > 0 && step <= steps.length) {
        // resets the current category and reveals again up to the previous step
        const target = step - 1;
        transitionTo(ci, target);
        return;
      }
      const pj = prevCi();
      if (pj >= 0) transitionTo(pj, "full");
    }

    function transitionTo(newCi, target) {
      AudioManager.stopWinner();
      busy = true;
      $("nextBtn").disabled = true;
      $("prevBtn").disabled = true;
      const scene = $("scene");
      slots.forEach(hideSlot);
      scene.style.transition = "opacity .35s";
      scene.style.opacity = "0";
      setTimeout(() => {
        ci = newCi;
        loadCategory();
        AudioManager.playCategory(newCi);
        if (target === "full") {
          const lim = unlocked
            ? steps.length
            : steps.findIndex((x) => x.type === "primer");
          for (let k = 0; k < lim; k++) applyStep(k);
          step = lim;
        } else {
          for (let k = 0; k < target; k++) applyStep(k);
          step = target;
        }
        updateButton();
        scene.style.opacity = "1";
        setTimeout(() => {
          busy = false;
          $("nextBtn").disabled = false;
          updateButton();
        }, 500);
      }, 380);
    }

    // ===== PASSCODE TO REVEAL WINNERS =====
    // Winners are encrypted with AES-256-GCM. The encryption key comes from the
    // passcode via PBKDF2-SHA256; without the passcode there is no way to read them.
    const WIN = {
      salt: "Wq5bj1MWzA1shBXVLsBG8A==",
      iv: "lN7FOLi0BbcCNhj8",
      ct: "V3OvEq6fmtNWpA5JHt6U/T3HqaAjS48NmeW7rPWaE3zqOce7qT42qD8kCuhDpf2VmMH7iSUYc+ztDINNJF5nJZfY6AVqzM8cGmRPnDLTZhVitB+zMY0wlpl2GQUCh2lHnlQ/UTruv5pKmZSwqNt2Jn10O4xt8cYsC5nRXTaaxyHaHNB91hxQqFmUyLd4WmcBdj9WfSuP/BHt0pOFC5BhwxlWTyhi60Jdp52Jmtn7Cr3xF7tqgwOUh5GZhtllNGg40xG+k9QSPWBgNjDlqc7DXTGo4MNdSmDLR3WKtmGw7tZM/8WIxGOnCLjhTFT2B4GAdRLRQ4CCbfiXAUrTHrmJnJe4qa0bygBkthnHY+Oqnn0hPPFOOr5ZRG2eVtZ3lgY2XmGm4rqwu8XaUIO/y5jImC+Uqo/V503th/6Ka27FtXylYdR+b6OmslDKsXljXxXnTMokAJ7A6AYRCoDbkewTf++utiSRf5St9Lqd1LbSsJ+Exwid7SM6zUX9lra6u9zsD0ExSDz/VyZrHxzS3i61aKpgCkGmyISbVQMo8OnuONJrqHmGuP9enihSdbfJsw8iR1XjBi2t9kUDDXCNOC0+IkzYgTszbPnTQGpQoWx7X/lrTEQwSfJxOCS6CEf2Lz1QDFvgJM/gzEJt7awRZ8XgdrT/xz47iIdkyitK5jS3d7XCKmEr/2ASO/Sx7KNpR0OiMCMNQ5s5lW7P4F4Zoq9wmutyF922qIl8FSaASRRARJukJb5oALnObe9zwuatHmShJCzA5DQ4+SuDAegtZ0JynJ/+nUKb6MdIRl4wntBvjJqDOJVnn/lU/5/v6OTgJ1Mlk5tqNzJyWhXG5c9Ixtq9MsgIktyEWPLfPKkLQ4Xu48eKdhlcXteSyKN7vW6IMN0ejgWn1w33CMokneJs5yR5vTTGXnysOYbVvp86UOXGVAP4UH3239EXZDQgyjT902Q3AQrmFsnEWw9y6ONgpybtgfZBji9n2NAcVyQblhF4vt/8dP6vYBeDQJuCtffnQJeNplNH/N/R0IsmayhJsEVEVwT2C9TvyBrVNpxhNqcgCG8XbmdBkKUKT3BVz/Ja+9804PaYUtFQsT9g48VkWz+OA5zw7FIvCos3IAirdhmKqLzbUhPJMHnjKZAOoDHp/DZC3MdVDoV6JgCa+b1jq/g1gc+O89PheVQJ7ksezJoogIWMwu9pJoKpKyNgm4fEbpcFYfAYE2uLItzWIFVbobKQgGvU6IOiAA5pkRNDprJX5tpcYVn+yikq0rZobOqLLhwdVxqFZ1MRJ7T5HHewGSmKkM+WM8VA",
      iter: 210000,
    };
    let unlocked = false;
    const b64ToBytes = (b) =>
      Uint8Array.from(atob(b), (c) => c.charCodeAt(0));

    // Decrypts the winners list; throws if the passcode is wrong
    async function decryptWinners(pw) {
      const base = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(pw),
        "PBKDF2",
        false,
        ["deriveKey"],
      );
      const aes = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: b64ToBytes(WIN.salt), iterations: WIN.iter, hash: "SHA-256" },
        base,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"],
      );
      const plain = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: b64ToBytes(WIN.iv) },
        aes,
        b64ToBytes(WIN.ct),
      );
      return JSON.parse(new TextDecoder().decode(plain));
    }

    function openGate() {
      $("gate").hidden = false;
      $("gateInput").value = "";
      $("gateErr").textContent = "";
      setTimeout(() => $("gateInput").focus(), 0);
    }
    function closeGate() {
      $("gate").hidden = true;
    }

    async function submitGate() {
      let win;
      try {
        win = await decryptWinners($("gateInput").value);
      } catch (e) {
        win = null;
      }
      if (win) {
        CATS.forEach((c, i) => {
          c.primer = win[i].p;
          c.segundo = win[i].s;
        });
        unlocked = true;
        if (typeof cat === "function" && steps && steps.length) {
          const c = cat();
          steps = c.nom.map((_, i) => ({ type: "nom", i }));
          steps.push({ type: "primer" });
          if (c.segundo.length) steps.push({ type: "segundo" });
        }
        closeGate();
        updateCounter();
        refreshCatSelect();
        updateButton();
        // Correct passcode from the intro: enters the same way as "Start"
        if ($("intro").classList.contains("active")) start();
      } else {
        $("gateErr").textContent = "Clave incorrecta";
        $("gateInput").select();
      }
    }

    // ===== START =====
    function start() {
      order = CATS.map((_, i) => i);
      ci = 0;
      AudioManager.unlock();
      AudioManager.playCategory(0);
      showScreen("stage");
      loadCategory();
    }

    // Category selector: shows only visible ones (14 to 17 require the passcode)
    function refreshCatSelect() {
      const sel = $("catSelect");
      sel.innerHTML = "";
      CATS.forEach((c, i) => {
        if (!unlocked && c.reco) return;
        const o = document.createElement("option");
        o.value = i;
        o.textContent = `${String(i + 1).padStart(2, "0")} · ${c.title}`;
        sel.appendChild(o);
      });
      sel.value = String(order[ci]);
    }

    $("catSelect").addEventListener("change", (e) => {
      if (!e.target.selectedOptions.length) return; // no valid option (e.g. no passcode)
      const target = Number(e.target.value);
      if (busy || target === order[ci]) {
        e.target.value = String(order[ci]);
        return;
      }
      showScreen("stage");
      ci = target; // order is the ordered list, so the index matches
      transitionTo(ci, 0);
    });

    // Background particles for the category screen (generated once on load)
    function makeParticles() {
      const host = $("lights");
      const rnd = (a, b) => a + Math.random() * (b - a);
      // Even spread: one cell per particle in a 10 × 5 grid, with variation within each cell
      const cols = 10,
        rows = 5;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const p = document.createElement("span");
          p.className = "light";
          const d = rnd(8, 17); // size in stage units
          const x = ((c + rnd(0.1, 0.9)) / cols) * 100;
          const y = ((r + rnd(0.1, 0.9)) / rows) * 100;
          p.style.cssText = [
            `--x:${x.toFixed(1)}%`,
            `--y:${y.toFixed(1)}%`,
            `--d:${d.toFixed(1)}px`,
            `--mx:${rnd(-60, 60).toFixed(0)}px`,
            `--my:${rnd(-140, -60).toFixed(0)}px`, // rise
            `--t:${rnd(9, 18).toFixed(1)}s`,
            `--delay:${rnd(-18, 0).toFixed(1)}s`,
            `--o:${rnd(0.35, 0.8).toFixed(2)}`,
          ].join(";");
          host.appendChild(p);
        }
    }
    makeParticles();

    $("startBtn").addEventListener("click", start);
    AudioManager.autoplayIntro(); // intro music starts on load (see autoplayIntro)
    $("nextBtn").addEventListener("click", next);
    $("prevBtn").addEventListener("click", prev);
    $("keyBtn").addEventListener("click", openGate);
    $("gateOk").addEventListener("click", submitGate);
    $("gateCancel").addEventListener("click", closeGate);
    $("gateInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitGate();
      if (e.key === "Escape") closeGate();
    });
    $("replayBtn").addEventListener("click", () => {
      showScreen("intro");
      AudioManager.playIntro();
    });
    // Cover carousel: each strip repeats its photos until it covers the full screen height
    // (no gaps on phone and tablet) and keeps the same speed
    function fillStrips() {
      const H = $("intro").clientHeight;
      document.querySelectorAll("#intro .track").forEach((t) => {
        // base photo set (the original first half of each strip)
        if (!t._base)
          t._base = [...t.querySelectorAll("img")]
            .slice(0, Math.ceil(t.querySelectorAll("img").length / 2))
            .map((img) => img.cloneNode());
        const copies = (k) => {
          const frag = document.createDocumentFragment();
          for (let i = 0; i < k; i++)
            t._base.forEach((img) => frag.appendChild(img.cloneNode()));
          return frag;
        };
        t.replaceChildren(copies(1));
        const unit = t.offsetHeight; // height of one photo set
        const k = Math.max(1, Math.ceil(H / unit) + 1);
        // two identical halves: the -50% shift is exact with no jumps
        t.replaceChildren(copies(k), copies(k));
        const half = t.offsetHeight / 2;
        t.style.animationDuration = half / 40 + "s"; // ~40 px per second
      });
    }

    addEventListener("resize", () => {
      fitScene();
      fillStrips();
    });
    fillStrips();

    document.addEventListener("keydown", (e) => {
      if (!$("gate").hidden || e.target.tagName === "SELECT") return;
      const onStage = $("stage").classList.contains("active");
      if (
        !onStage &&
        $("intro").classList.contains("active") &&
        (e.key === "Enter" || e.key === " ")
      ) {
        start();
        e.preventDefault();
        return;
      }
      if (!onStage) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        next();
        e.preventDefault();
      }
      if (e.key === "ArrowLeft") prev();
    });

    // The cover carousel repeats at the end (copy of the same markup)
    $("end").prepend(
      document.querySelector("#intro .strips").cloneNode(true),
    );

    buildSlots();
    fitScene();
