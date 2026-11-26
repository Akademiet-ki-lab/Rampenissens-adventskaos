/* ==========================================================================
   Rampenissens Adventskaos – spillmotor
   --------------------------------------------------------------------------
   Alt innhold (luker, gåter, replikker) ligger i data.js.
   Denne filen inneholder logikken: dato, lagring, kalender, juletre,
   rampenissen, lyd og de fire minispillene.
   ========================================================================== */

(function () {
  "use strict";

  const D = window.RAMPENISSE_DATA;
  if (!D) {
    document.body.textContent = "Fant ikke data.js. Sjekk at filen ligger ved siden av index.html.";
    return;
  }

  const R = D.replikker;
  const MAANEDER = ["januar", "februar", "mars", "april", "mai", "juni", "juli",
    "august", "september", "oktober", "november", "desember"];
  const NOKKEL_MODUS = "rampenisse-modus";
  const NOKKEL_LYD = "rampenisse-lyd";

  /* ------------------------------------------------------------------------
     Hjelpefunksjoner
     ------------------------------------------------------------------------ */

  const $ = (velger, rot) => (rot || document).querySelector(velger);

  function el(tag, valg, barn) {
    const e = document.createElement(tag);
    if (valg) {
      Object.keys(valg).forEach(function (k) {
        const v = valg[k];
        if (v === undefined || v === null || v === false) return;
        if (k === "class") e.className = v;
        else if (k === "text") e.textContent = v;
        else e.setAttribute(k, v === true ? "" : v);
      });
    }
    (barn || []).forEach(function (b) { e.append(b); });
    return e;
  }

  function tilfeldig(liste) {
    return liste[Math.floor(Math.random() * liste.length)];
  }

  function bland(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Setter inn {maler} i en tekst */
  function fyll(tekst, vars) {
    return String(tekst).replace(/\{(\w+)\}/g, function (treff, navn) {
      return vars && vars[navn] !== undefined ? vars[navn] : treff;
    });
  }

  /* Velger tilfeldig tekst fra en liste (eller bruker en enkelt tekst) og fyller inn maler */
  function velg(kilde, vars) {
    if (kilde === undefined || kilde === null) return "";
    return fyll(Array.isArray(kilde) ? tilfeldig(kilde) : kilde, vars);
  }

  const reduserBevegelse = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function startAnimasjon(node, klasse) {
    node.classList.remove(klasse);
    void node.offsetWidth;
    node.classList.add(klasse);
  }

  /* ------------------------------------------------------------------------
     Lagring (localStorage med reserve i minnet hvis nettleseren blokkerer det)
     ------------------------------------------------------------------------ */

  const minne = {};
  const Lager = {
    les: function (nokkel, standard) {
      try {
        const r = window.localStorage.getItem(nokkel);
        if (r !== null) return JSON.parse(r);
      } catch (e) { /* blokkert eller ugyldig – bruk reserve */ }
      return Object.prototype.hasOwnProperty.call(minne, nokkel) ? minne[nokkel] : standard;
    },
    skriv: function (nokkel, verdi) {
      minne[nokkel] = verdi;
      try { window.localStorage.setItem(nokkel, JSON.stringify(verdi)); } catch (e) { /* ignorer */ }
    }
  };

  /* ------------------------------------------------------------------------
     Lyd (WebAudio – ingen lydfiler, av som standard)
     ------------------------------------------------------------------------ */

  const LYDER = {
    // [frekvens, start (s), varighet (s), bølgeform, volum]
    klikk: [[660, 0, 0.06, "triangle", 0.1]],
    kort: [[880, 0, 0.05, "triangle", 0.09]],
    par: [[784, 0, 0.1, "sine", 0.14], [988, 0.09, 0.16, "sine", 0.14]],
    plukk: [[960, 0, 0.06, "square", 0.05]],
    kull: [[130, 0, 0.22, "sawtooth", 0.1]],
    laast: [[200, 0, 0.12, "square", 0.06], [150, 0.1, 0.16, "square", 0.06]],
    feil: [[220, 0, 0.16, "sawtooth", 0.08], [160, 0.12, 0.24, "sawtooth", 0.08]],
    riktig: [[523, 0, 0.12, "sine", 0.15], [659, 0.1, 0.12, "sine", 0.15], [784, 0.2, 0.22, "sine", 0.15]],
    seier: [[523, 0, 0.14, "triangle", 0.16], [659, 0.13, 0.14, "triangle", 0.16],
      [784, 0.26, 0.14, "triangle", 0.16], [1047, 0.39, 0.4, "triangle", 0.16]]
  };

  const Lyd = {
    paa: false,
    ctx: null,
    start: function () {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try { this.ctx = new AC(); } catch (e) { return false; }
      }
      if (this.ctx.state === "suspended") this.ctx.resume();
      return true;
    },
    tone: function (frekvens, start, varighet, type, volum) {
      const c = this.ctx;
      const t0 = c.currentTime + start;
      const osc = c.createOscillator();
      const forsterker = c.createGain();
      osc.type = type;
      osc.frequency.value = frekvens;
      forsterker.gain.setValueAtTime(0.0001, t0);
      forsterker.gain.exponentialRampToValueAtTime(volum, t0 + 0.01);
      forsterker.gain.exponentialRampToValueAtTime(0.0001, t0 + varighet);
      osc.connect(forsterker).connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + varighet + 0.05);
    },
    spill: function (navn) {
      if (!Lyd.paa || !LYDER[navn] || !Lyd.start()) return;
      LYDER[navn].forEach(function (n) { Lyd.tone(n[0], n[1], n[2], n[3], n[4]); });
    }
  };

  /* ------------------------------------------------------------------------
     Dato  (?dato=2026-12-08 i adressen overstyrer dagens dato – for testing)
     ------------------------------------------------------------------------ */

  function hentDato() {
    const param = new URLSearchParams(window.location.search).get("dato");
    if (param) {
      const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(param.trim());
      if (m) {
        const aar = +m[1], mnd = +m[2] - 1, dag = +m[3];
        const d = new Date(aar, mnd, dag);
        if (d.getFullYear() === aar && d.getMonth() === mnd && d.getDate() === dag) {
          return { dato: d, overstyrt: true };
        }
      }
    }
    return { dato: new Date(), overstyrt: false };
  }

  const formaterDato = (d) => d.getDate() + ". " + MAANEDER[d.getMonth()];
  const dagNokkel = (d) => d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();

  /* ------------------------------------------------------------------------
     Tilstand
     ------------------------------------------------------------------------ */

  let modus = "desember";
  let fullfort = new Set();
  let aktivLuke = null;
  let ventende = null;      // ny luke som venter på å vises på treet når vinduet lukkes
  let aktivtSpill = null;   // opprydningsfunksjon for pågående minispill
  let timere = [];
  let spillId = 0;
  let sisteDagSett = "";
  let sover = false;
  let sisteAktivitet = Date.now();

  const luker = () => D.luker[modus];

  function erLukeAapen(dag) {
    if (modus === "test") return true;
    const d = hentDato().dato;
    return d.getMonth() === 11 && dag <= d.getDate();
  }

  function lastFremgang() {
    const liste = Lager.les(D.moduser[modus].lagringsnokkel, []);
    fullfort = new Set((Array.isArray(liste) ? liste : []).filter(Number.isInteger));
  }

  function lagreFremgang() {
    Lager.skriv(D.moduser[modus].lagringsnokkel, Array.from(fullfort).sort(function (a, b) { return a - b; }));
  }

  /* ------------------------------------------------------------------------
     Rampenissen (SVG + snakkeboble)
     ------------------------------------------------------------------------ */

  /* «utsnitt» (valgfritt) viser bare en del av nissen, f.eks. hode og skuldre i vinduet */
  function lagNisse(nisseBoks, bobleBoks, utsnitt) {
    const svg = $("#nisse-mal").content.firstElementChild.cloneNode(true);
    if (utsnitt) {
      svg.setAttribute("viewBox", utsnitt);
      svg.classList.add("utsnitt");
    }
    nisseBoks.append(svg);
    const tekstEl = $(".boble-tekst", bobleBoks);
    let tilbakeTimer = 0;

    const nisse = {
      standardTilbake: 0,
      humor: function (h) { svg.dataset.humor = h || "glad"; },
      naa: function () { return svg.dataset.humor; },

      /* Sier noe. Er «tilbakeMs» satt, går ansiktet tilbake til glad etterpå. */
      si: function (tekst, humor, tilbakeMs) {
        tekstEl.textContent = tekst;
        startAnimasjon(bobleBoks, "pop");
        // Hovednissen går tilbake til rolig ansikt etter en stund (unntatt når han sover)
        const ms = tilbakeMs || (humor !== "sover" ? nisse.standardTilbake : 0);
        if (ms) nisse.humorKort(humor, ms);
        else { clearTimeout(tilbakeTimer); nisse.humor(humor); }
      },

      /* Midlertidig ansiktsuttrykk uten tekst */
      humorKort: function (humor, ms) {
        clearTimeout(tilbakeTimer);
        nisse.humor(humor);
        tilbakeTimer = setTimeout(function () {
          if (svg.dataset.humor === humor) nisse.humor("glad");
        }, ms);
      },

      tilbehor: function (liste) { svg.dataset.tilbehor = liste.join(" "); },

      /* Pupillene følger pekeren (koordinater i nettleservinduet) */
      blikk: function (x, y) {
        const r = svg.getBoundingClientRect();
        if (!r.width) return;
        const vb = svg.viewBox.baseVal;
        const hx = r.left + ((63 - vb.x) / vb.width) * r.width;
        const hy = r.top + ((85 - vb.y) / vb.height) * r.height;
        const dx = x - hx, dy = y - hy;
        const avstand = Math.hypot(dx, dy) || 1;
        const styrke = Math.min(1, avstand / 220);
        svg.style.setProperty("--px", ((dx / avstand) * 2.2 * styrke).toFixed(2) + "px");
        svg.style.setProperty("--py", ((dy / avstand) * 1.6 * styrke).toFixed(2) + "px");
      }
    };
    return nisse;
  }

  let nisseHoved, nisseModal;

  /* ------------------------------------------------------------------------
     Snø
     ------------------------------------------------------------------------ */

  function lagSnoe() {
    const boks = $("#snoe");
    const antall = window.innerWidth < 600 ? 28 : 55;
    for (let i = 0; i < antall; i++) {
      const f = el("span", { class: "flak" });
      f.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      f.style.setProperty("--s", (2 + Math.random() * 5).toFixed(1) + "px");
      f.style.setProperty("--t", (9 + Math.random() * 11).toFixed(1) + "s");
      f.style.setProperty("--d", (-Math.random() * 20).toFixed(1) + "s");
      f.style.setProperty("--o", (0.4 + Math.random() * 0.6).toFixed(2));
      f.style.setProperty("--drift", (Math.random() * 90 - 45).toFixed(0) + "px");
      f.style.setProperty("--b", Math.random() < 0.3 ? "1px" : "0px");
      boks.append(f);
    }
  }

  /* ------------------------------------------------------------------------
     Toast (kort melding nederst – sikrer at man ser nissen på mobil)
     ------------------------------------------------------------------------ */

  let toastTimer = 0;
  function toast(tekst) {
    const t = $("#toast");
    t.textContent = tekst;
    t.classList.add("synlig");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("synlig"); }, 4200);
  }

  /* ------------------------------------------------------------------------
     Kalender, status og juletre
     ------------------------------------------------------------------------ */

  function tegnKalender(nyDag) {
    const boks = $("#kalender");
    boks.replaceChildren();
    boks.dataset.modus = modus;

    luker().forEach(function (luke) {
      const aapen = erLukeAapen(luke.dag);
      const ferdig = fullfort.has(luke.dag);
      const klasser = ["luke", aapen ? "aapen" : "last"];
      if (ferdig) klasser.push("fullfort");
      if (ferdig && luke.dag === nyDag) klasser.push("nyfullfort");

      const tilstandTekst = ferdig ? "fullført – spill igjen" : aapen ? "åpen" : "låst";
      const knapp = el("button", {
        type: "button",
        class: klasser.join(" "),
        "data-dag": luke.dag,
        "aria-disabled": aapen ? "false" : "true",
        "aria-label": "Luke " + luke.dag + ", " + tilstandTekst
      }, [
        el("span", { class: "luke-inni", "aria-hidden": "true" }, [
          ferdig ? el("span", { class: "luke-stjerne", text: "⭐" }) : "",
          ferdig ? el("span", { class: "luke-inni-nr", text: luke.dag }) : ""
        ]),
        el("span", { class: "luke-dor", "aria-hidden": "true" }, [
          el("span", { class: "luke-nr", text: luke.dag }),
          aapen ? "" : el("span", { class: "luke-laas", text: "🔒" })
        ])
      ]);
      boks.append(knapp);
    });
  }

  function oppdaterStatus() {
    const info = hentDato();
    const d = info.dato;
    let tekst;

    if (modus === "test") {
      tekst = "Test-verkstedet: alle prøveluker er åpne, uansett dato.";
    } else if (d.getMonth() === 11) {
      const dag = d.getDate();
      if (dag >= 24) tekst = "Alle luker er åpne. God jul!";
      else if (dag === 1) tekst = "I dag er det 1. desember. Luke 1 er åpen.";
      else tekst = "I dag er det " + dag + ". desember. Luke 1–" + dag + " er åpne.";
    } else {
      const midnatt = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const dager = Math.round((new Date(d.getFullYear(), 11, 1) - midnatt) / 86400000);
      tekst = "Alle luker er låst. Kalenderen åpner 1. desember (om " + dager + (dager === 1 ? " dag)." : " dager).");
    }
    $("#status").textContent = tekst;

    const antall = luker().length;
    $("#fremgang").textContent = "⭐ " + fullfort.size + " av " + antall + " luker fullført";

    const td = $("#testdato");
    if (info.overstyrt) {
      td.replaceChildren("🧪 Testdato aktiv: " + formaterDato(d) + " " + d.getFullYear() + " – ",
        el("a", { href: window.location.pathname, text: "bruk ekte dato" }));
      td.hidden = false;
    } else {
      td.hidden = true;
    }
    sisteDagSett = dagNokkel(d);
  }

  /* Plassering av pynt: rader med pynt som fyller selve treformen (prosent av treet) */
  const PYNT_POS = (function () {
    const rader = [[52, 2], [78, 3], [104, 4], [134, 4], [168, 5], [205, 6]]; // [y, antall]
    const pos = [];
    rader.forEach(function (rad) {
      const y = rad[0], n = rad[1];
      const halv = (y - 18) * 0.418 * 0.78;
      for (let i = 0; i < n; i++) {
        const x = n === 1 ? 100 : 100 - halv + (2 * halv) * (i / (n - 1));
        pos.push({ x: (x / 200) * 100, y: (y / 260) * 100 });
      }
    });
    return pos;
  })();

  function pyntFor(indeks) {
    return D.pynt[indeks % D.pynt.length];
  }

  function tegnTre(nyDag) {
    const lag = $("#pynt-lag");
    lag.replaceChildren();
    luker().forEach(function (luke, i) {
      if (!fullfort.has(luke.dag)) return;
      const p = PYNT_POS[(i * 7) % PYNT_POS.length];
      const node = el("span", { class: "pynt" + (luke.dag === nyDag ? " ny" : ""), text: pyntFor(i).emoji });
      node.style.setProperty("--x", p.x.toFixed(1) + "%");
      node.style.setProperty("--y", p.y.toFixed(1) + "%");
      lag.append(node);
    });
    const alle = fullfort.size >= luker().length;
    $("#tre-stjerne").classList.toggle("lyser", alle);
    $("#tre").setAttribute("aria-label", "Juletre med " + fullfort.size + " pynt" + (alle ? " og lysende stjerne" : ""));
  }

  /* ---------- Tilbehør som låses opp ---------- */

  const tilbehorListe = () => (D.tilbehor && D.tilbehor[modus]) || [];
  const opplaast = (antall) => tilbehorListe().filter(function (t) { return antall >= t.krever; });

  function oppdaterTilbehor() {
    const ider = opplaast(fullfort.size).map(function (t) { return t.id; });
    nisseHoved.tilbehor(ider);
    nisseModal.tilbehor(ider);

    const info = $("#tilbehor-info");
    const neste = tilbehorListe().find(function (t) { return fullfort.size < t.krever; });
    if (neste) {
      const igjen = neste.krever - fullfort.size;
      info.textContent = neste.emoji + " Neste tilbehør til nissen: " + neste.navn +
        " – løs " + igjen + (igjen === 1 ? " luke til" : " luker til");
    } else if (tilbehorListe().length) {
      info.textContent = "✨ Nissen har alle tilbehørene!";
    } else {
      info.textContent = "";
    }
  }

  function tegnAlt(nyDag) {
    document.body.dataset.modus = modus;
    $("#modus-desember").setAttribute("aria-pressed", String(modus === "desember"));
    $("#modus-test").setAttribute("aria-pressed", String(modus === "test"));
    tegnKalender(nyDag);
    tegnTre(nyDag);
    oppdaterStatus();
    oppdaterTilbehor();
  }

  function settModus(nyttModus, kommenter) {
    if (!D.luker[nyttModus]) return;
    modus = nyttModus;
    Lager.skriv(NOKKEL_MODUS, modus);
    lastFremgang();
    tegnAlt();
    if (kommenter) {
      nisseHoved.si(velg(modus === "test" ? R.byttetTilTest : R.byttetTilDesember), "glad");
    }
  }

  /* ------------------------------------------------------------------------
     Klikk på luke
     ------------------------------------------------------------------------ */

  function klikkLuke(dag, knapp) {
    if (!erLukeAapen(dag)) {
      Lyd.spill("laast");
      if (!reduserBevegelse()) startAnimasjon(knapp, "rister");
      const d = hentDato().dato;
      const vars = { dag: dag, idag: d.getDate(), dato: formaterDato(d) };
      const tekst = d.getMonth() === 11 ? velg(R.forTidlig, vars) : velg(R.utenforDesember, vars);
      nisseHoved.si(tekst, d.getMonth() === 11 ? "skeptisk" : tilfeldig(["lur", "skeptisk", "rull"]));
      toast(tekst);
      return;
    }
    Lyd.spill("klikk");
    apneModal(luker().find(function (l) { return l.dag === dag; }));
  }

  /* ------------------------------------------------------------------------
     Modal og spillmotor
     ------------------------------------------------------------------------ */

  const SPILL = {};   // fylles av minispillene lenger ned

  function varsFor(luke) {
    return {
      dag: luke.dag,
      tittel: luke.tittel,
      mal: luke.mal || 10,
      tid: luke.tid || 15,
      straff: luke.tidsstraff !== undefined ? luke.tidsstraff : 2,
      maks: luke.maksForsok || 10
    };
  }

  function apneModal(luke) {
    aktivLuke = luke;
    $("#modal-tittel").textContent = "Luke " + luke.dag + ": " + luke.tittel;
    startSpill(luke);
    $("#modal").showModal();
  }

  function stoppSpill() {
    spillId++;
    timere.forEach(clearTimeout);
    timere = [];
    if (aktivtSpill) {
      try { aktivtSpill(); } catch (e) { /* ignorer */ }
    }
    aktivtSpill = null;
  }

  function startSpill(luke) {
    stoppSpill();
    const boks = $("#spill-boks");
    boks.replaceChildren();

    const mal = SPILL[luke.type];
    const tekster = R[luke.type];
    if (!mal || !tekster) {
      boks.textContent = "Ukjent spilltype «" + luke.type + "» i data.js (luke " + luke.dag + ").";
      nisseModal.si("Oi! Jeg finner ikke dette spillet. Sjekk data.js.", "overrasket");
      return;
    }

    const min = spillId;
    const vars = varsFor(luke);
    const ctx = {
      R: tekster,
      si: function (kilde, humor, ekstra, tilbakeMs) {
        nisseModal.si(velg(kilde, Object.assign({}, vars, ekstra)), humor, tilbakeMs);
      },
      humorKort: function (humor, ms) { nisseModal.humorKort(humor, ms); },
      lyd: Lyd.spill,
      etter: function (ms, fn) {
        timere.push(setTimeout(function () { if (min === spillId) fn(); }, ms));
      },
      vunnet: function () { if (min === spillId) visSeier(luke); }
    };

    nisseModal.si(velg(luke.intro || tekster.intro, vars), "sjokk", 1100);
    aktivtSpill = mal(boks, luke, ctx) || null;
  }

  function visSeier(luke) {
    stoppSpill();
    const ny = !fullfort.has(luke.dag);
    const foer = opplaast(fullfort.size).map(function (t) { return t.id; });
    if (ny) {
      fullfort.add(luke.dag);
      lagreFremgang();
    }
    const alle = fullfort.size >= luker().length;
    const nyttTilbehor = ny
      ? opplaast(fullfort.size).filter(function (t) { return foer.indexOf(t.id) === -1; })
      : [];
    if (ny) {
      ventende = { dag: luke.dag, alle: alle, tilbehor: nyttTilbehor };
      nisseModal.tilbehor(opplaast(fullfort.size).map(function (t) { return t.id; }));
    }

    Lyd.spill("seier");
    const vars = varsFor(luke);
    const indeks = luker().indexOf(luke);
    const pynt = pyntFor(indeks);

    let tekst = luke.seier || velg(R.seier, vars);
    if (!ny) tekst = velg(R.igjenFullfort, vars);
    if (ny && alle) tekst += " " + velg(R.alleFullfort);
    else if (nyttTilbehor.length) tekst += " " + nyttTilbehor[nyttTilbehor.length - 1].melding;
    nisseModal.si(tekst, nyttTilbehor.length || alle ? "blunk" : "jubel");

    const boks = $("#spill-boks");
    boks.replaceChildren(
      el("div", { class: "seier" }, [
        el("div", { class: "seier-ikon", "aria-hidden": "true", text: "🎉" }),
        el("h3", { text: ny ? "Luke " + luke.dag + " er åpnet!" : "Luke " + luke.dag + " er løst igjen!" }),
        ny
          ? el("p", { class: "seier-pynt" }, ["Ny julepynt på treet: ", el("span", { text: pynt.emoji }), " (" + pynt.navn + ")"])
          : el("p", { text: "Du har allerede fått pynten fra denne luken – men du kan spille så mange ganger du vil." }),
        nyttTilbehor.length
          ? el("p", { class: "seier-pynt", text: "🎁 Nissen låste opp: " + nyttTilbehor.map(function (t) { return t.emoji + " " + t.navn; }).join(", ") + "!" })
          : "",
        alle && ny ? el("p", { class: "seier-pynt", text: "⭐ Stjernen på toppen av treet lyser nå!" }) : "",
        el("div", { class: "knapperad" }, [
          el("button", { type: "button", class: "knapp sekundaer", id: "spill-igjen", text: "Spill igjen" }),
          el("button", { type: "button", class: "knapp", id: "seier-lukk", text: "Tilbake til kalenderen" })
        ])
      ])
    );
    $("#seier-lukk").focus();
    $("#spill-igjen").addEventListener("click", function () { startSpill(luke); });
    $("#seier-lukk").addEventListener("click", function () { $("#modal").close(); });
  }

  function modalLukket() {
    // «close»-hendelsen kan komme forsinket. Er vinduet allerede åpnet på nytt,
    // må vi ikke rydde bort det nye spillet.
    if (!$("#modal").open) {
      stoppSpill();
      $("#spill-boks").replaceChildren();
      aktivLuke = null;
    }

    const v = ventende;
    ventende = null;
    tegnAlt(v ? v.dag : null);

    if (v) {
      if (v.alle) nisseHoved.si(velg(R.alleFullfort), "jubel");
      else if (v.tilbehor && v.tilbehor.length) nisseHoved.si(v.tilbehor[v.tilbehor.length - 1].melding, "blunk");
      else nisseHoved.si(velg(R.etterSeier), tilfeldig(["glad", "blunk"]));
      if (window.matchMedia("(max-width: 860px)").matches) {
        $(".stue").scrollIntoView({ block: "start", behavior: reduserBevegelse() ? "auto" : "smooth" });
      }
    }
  }

  /* ------------------------------------------------------------------------
     MINISPILL
     Hvert spill får (boks, luke, ctx) og kan returnere en opprydningsfunksjon.
     ------------------------------------------------------------------------ */

  /* ---------- Type A: Gåte ---------- */

  function normaliser(tekst) {
    return String(tekst)
      .toLowerCase()
      .replace(/[.,!?;:"'«»()]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(en|ei|et|den|det|ein) /, "")
      .replace(/æ/g, "ae")
      .replace(/ø/g, "o")
      .replace(/å|aa/g, "a");
  }

  SPILL.gate = function (boks, luke, ctx) {
    const svarListe = Array.isArray(luke.svar) ? luke.svar : [luke.svar];
    const godkjente = svarListe.map(normaliser);
    let feil = 0;

    const innfelt = el("input", {
      type: "text", id: "gate-svar", class: "felt", autocomplete: "off",
      autocapitalize: "none", spellcheck: "false", placeholder: "Skriv svaret ditt her …",
      "aria-describedby": "gate-hint"
    });
    const svarKnapp = el("button", { type: "submit", class: "knapp", text: "Svar" });
    const hint = el("p", { id: "gate-hint", class: "hint", hidden: true });
    const visKnapp = el("button", { type: "button", class: "knapp sekundaer gate-visSvar", text: "Vis svaret", hidden: true });
    const fasit = el("p", { class: "fasit", hidden: true });
    const skjema = el("form", { class: "gate-skjema", autocomplete: "off" }, [
      el("label", { for: "gate-svar", class: "skjult", text: "Ditt svar" }),
      innfelt,
      svarKnapp
    ]);

    skjema.addEventListener("submit", function (e) {
      e.preventDefault();
      const verdi = normaliser(innfelt.value);
      if (!verdi) {
        ctx.si(ctx.R.tomt, "skeptisk");
        innfelt.focus();
        return;
      }
      if (godkjente.indexOf(verdi) !== -1) {
        innfelt.disabled = true;
        svarKnapp.disabled = true;
        visKnapp.hidden = true;
        ctx.lyd("riktig");
        ctx.si(ctx.R.riktig, feil === 0 ? "blunk" : "jubel");
        ctx.etter(900, ctx.vunnet);
        return;
      }
      feil++;
      ctx.lyd("feil");
      ctx.si(ctx.R.feil, tilfeldig(["skeptisk", "rull"]));
      hint.textContent = "💡 Hint: " + (luke.hint || "Tenk på julen, så kommer du langt.");
      hint.hidden = false;
      if (feil >= 3) visKnapp.hidden = false;
      if (!reduserBevegelse()) startAnimasjon(innfelt, "skudd");
      innfelt.select();
    });

    visKnapp.addEventListener("click", function () {
      fasit.textContent = "Svaret er: «" + svarListe[0] + "». Skriv det inn for å åpne luken.";
      fasit.hidden = false;
      visKnapp.hidden = true;
      ctx.si(ctx.R.visSvar, "rull");
      innfelt.focus();
    });

    boks.append(el("p", { class: "gate-sporsmal", text: luke.sporsmal }), skjema, hint, visKnapp, fasit);
    if (window.matchMedia("(hover: hover)").matches) innfelt.focus();
  };

  /* ---------- Type B: Memory ---------- */

  SPILL.memory = function (boks, luke, ctx) {
    const rader = luke.rader || 3;
    const kolonner = luke.kolonner || 4;
    const antallPar = Math.floor((rader * kolonner) / 2);
    const bibliotek = luke.emojier
      ? luke.emojier.map(function (e) { return typeof e === "string" ? { emoji: e, navn: e } : e; })
      : D.memoryEmojier;
    const valgte = bland(bibliotek).slice(0, antallPar);
    const kortData = bland(valgte.concat(valgte));

    let trekk = 0, funnet = 0, laast = false, aapne = [];

    const trekkEl = el("span", { text: "Trekk: 0" });
    const parEl = el("span", { text: "Par: 0 / " + valgte.length });
    const brett = el("div", { class: "memory-brett" });
    brett.style.gridTemplateColumns = "repeat(" + kolonner + ", minmax(0, 1fr))";

    function settEtikett(kort) {
      kort.node.setAttribute("aria-label", kort.vendt || kort.klar ? kort.data.navn : "Skjult kort " + (kort.nr + 1));
    }

    const kort = kortData.map(function (data, nr) {
      const node = el("button", { type: "button", class: "kort" }, [
        el("span", { class: "kort-inni" }, [
          el("span", { class: "kort-bak", "aria-hidden": "true", text: "❄️" }),
          el("span", { class: "kort-front", "aria-hidden": "true", text: data.emoji })
        ])
      ]);
      const k = { nr: nr, data: data, node: node, vendt: false, klar: false };
      settEtikett(k);
      node.addEventListener("click", function () { vend(k); });
      brett.append(node);
      return k;
    });

    function skjul(k) {
      k.vendt = false;
      k.node.classList.remove("vendt");
      settEtikett(k);
    }

    function vend(k) {
      if (laast || k.vendt || k.klar) return;
      k.vendt = true;
      k.node.classList.add("vendt");
      settEtikett(k);
      ctx.lyd("kort");
      aapne.push(k);
      if (aapne.length < 2) return;

      trekk++;
      trekkEl.textContent = "Trekk: " + trekk;
      const a = aapne[0], b = aapne[1];

      if (a.data.emoji === b.data.emoji) {
        a.klar = b.klar = true;
        settEtikett(a); settEtikett(b);
        aapne = [];
        funnet++;
        parEl.textContent = "Par: " + funnet + " / " + valgte.length;
        if (funnet === valgte.length) {
          ctx.lyd("riktig");
          ctx.si(ctx.R.riktig, trekk <= valgte.length + 3 ? "blunk" : "jubel", { trekk: trekk });
          ctx.etter(900, ctx.vunnet);
        } else {
          ctx.etter(250, function () { ctx.lyd("par"); });
          ctx.si(ctx.R.par, "glad");
        }
      } else {
        laast = true;
        if (Math.random() < 0.5) ctx.si(ctx.R.feil, "skeptisk");
        ctx.etter(950, function () {
          skjul(a); skjul(b);
          aapne = [];
          laast = false;
        });
      }
    }

    boks.append(el("div", { class: "memory-info" }, [parEl, trekkEl]), brett);
  };

  /* ---------- Type C: Fang gjenstandene ---------- */

  SPILL.fang = function (boks, luke, ctx) {
    const mal = luke.mal || 10;
    const tid = luke.tid || 15;
    const fart = luke.fart || 140;
    const intervall = luke.intervall || 650;
    const kullAndel = luke.kullAndel !== undefined ? luke.kullAndel : 0.25;
    const straff = luke.tidsstraff !== undefined ? luke.tidsstraff : 2;
    const kaker = luke.kaker || ["🍪"];
    const vars = { mal: mal, tid: tid, straff: straff };

    const poengEl = el("span", { text: "🍪 0 / " + mal });
    const tidEl = el("span", { text: "⏱ " + tid.toFixed(1) + " s" });
    const linje = el("span");
    const felt = el("div", { class: "fang-felt" });
    const dekk = el("div", { class: "fang-dekk" });

    let objekter = [], fanget = 0, tidIgjen = tid, spawn = 0, sist = 0, raf = 0;
    let kjorer = false, avsluttet = false;

    function oppdaterUI() {
      const t = Math.max(0, tidIgjen);
      poengEl.textContent = "🍪 " + fanget + " / " + mal;
      tidEl.textContent = "⏱ " + t.toFixed(1) + " s";
      linje.style.transform = "scaleX(" + (t / tid).toFixed(3) + ")";
      linje.style.backgroundPosition = ((1 - t / tid) * 100).toFixed(0) + "% 0";
    }

    function posisjon(o) {
      o.node.style.transform = "translate3d(" + o.x.toFixed(1) + "px," + o.y.toFixed(1) + "px,0)";
    }

    function fjernAlle() {
      objekter.forEach(function (o) { o.node.remove(); });
      objekter = [];
      felt.querySelectorAll(".fang-obj, .fang-straff").forEach(function (n) { n.remove(); });
    }

    function lagObjekt() {
      const kull = Math.random() < kullAndel;
      const stor = 48;
      const o = {
        kull: kull,
        x: Math.random() * Math.max(10, felt.clientWidth - stor),
        y: -stor,
        vy: fart * (0.85 + Math.random() * 0.4),
        tatt: false, borte: false, node: null
      };
      o.node = el("div", { class: "fang-obj", "aria-hidden": "true" }, [
        el("span", { text: kull ? "🪨" : tilfeldig(kaker) })
      ]);
      o.node._o = o;
      felt.append(o.node);
      objekter.push(o);
      posisjon(o);
    }

    function straffTekst(o) {
      const t = el("div", { class: "fang-straff", text: "−" + straff + " s" });
      t.style.left = Math.max(4, o.x) + "px";
      t.style.top = Math.max(4, o.y) + "px";
      t.addEventListener("animationend", function () { t.remove(); }, { once: true });
      felt.append(t);
    }

    function treff(o) {
      o.tatt = true;
      const indre = o.node.firstChild;
      indre.classList.add("plukket");
      indre.addEventListener("animationend", function () { o.node.remove(); o.borte = true; }, { once: true });

      if (o.kull) {
        tidIgjen -= straff;
        ctx.lyd("kull");
        startAnimasjon(felt, "treff-kull");
        straffTekst(o);
        if (Math.random() < 0.5) ctx.si(ctx.R.kull, "smerte", vars, 1000);
        else ctx.humorKort("smerte", 1000);
      } else {
        fanget++;
        ctx.lyd("plukk");
      }
      oppdaterUI();
      if (fanget >= mal) slutt(true);
      else if (tidIgjen <= 0) slutt(false);
    }

    function loop(naa) {
      if (!kjorer || avsluttet) return;
      const dt = Math.min(naa - sist, 100);   // begrenser hopp hvis fanen har vært skjult
      sist = naa;
      tidIgjen -= dt / 1000;

      spawn += dt;
      if (spawn >= intervall) {
        spawn -= intervall;
        lagObjekt();
      }

      const hoyde = felt.clientHeight;
      objekter.forEach(function (o) {
        if (o.tatt || o.borte) return;
        o.y += (o.vy * dt) / 1000;
        if (o.y > hoyde) { o.node.remove(); o.borte = true; }
        else posisjon(o);
      });
      objekter = objekter.filter(function (o) { return !o.borte; });

      oppdaterUI();
      if (tidIgjen <= 0) { slutt(false); return; }
      raf = requestAnimationFrame(loop);
    }

    function visDekk(tekst, knappTekst) {
      dekk.replaceChildren(
        el("p", { text: tekst }),
        el("button", { type: "button", class: "knapp", text: knappTekst })
      );
      $("button", dekk).addEventListener("click", start);
      felt.append(dekk);
      $("button", dekk).focus();
    }

    function slutt(vant) {
      kjorer = false;
      cancelAnimationFrame(raf);
      if (vant) {
        fjernAlle();
        ctx.lyd("riktig");
        ctx.si(ctx.R.riktig, "jubel", vars);
        ctx.etter(700, ctx.vunnet);
      } else {
        tidIgjen = 0;
        oppdaterUI();
        fjernAlle();
        ctx.lyd("feil");
        ctx.si(ctx.R.tapt, "tunge", Object.assign({ fanget: fanget }, vars));
        visDekk("Tiden er ute! Du fikk " + fanget + " av " + mal + " kaker.", "Prøv igjen");
      }
    }

    function start() {
      dekk.remove();
      fjernAlle();
      fanget = 0;
      tidIgjen = tid;
      spawn = intervall;   // første gjenstand kommer med en gang
      kjorer = true;
      oppdaterUI();
      ctx.si(ctx.R.intro, "glad", vars);
      sist = performance.now();
      raf = requestAnimationFrame(loop);
    }

    felt.addEventListener("pointerdown", function (e) {
      if (!kjorer) return;
      const node = e.target.closest ? e.target.closest(".fang-obj") : null;
      if (!node || !node._o || node._o.tatt) return;
      e.preventDefault();
      treff(node._o);
    });

    boks.append(
      el("div", { class: "fang-topp" }, [poengEl, tidEl]),
      el("div", { class: "fang-tidslinje", "aria-hidden": "true" }, [linje]),
      felt
    );
    oppdaterUI();
    visDekk("Fang " + mal + " julekaker 🍪 på " + tid + " sekunder. Unngå kullbitene 🪨!", "Start");

    return function () {
      avsluttet = true;
      kjorer = false;
      cancelAnimationFrame(raf);
    };
  };

  /* ---------- Type D: Kodeknekker ---------- */

  SPILL.kode = function (boks, luke, ctx) {
    const kode = String(luke.kode);
    const maks = luke.maksForsok || 10;
    let brukt = 0;
    let ferdig = false;

    const laas = el("div", { class: "kode-laas", "aria-hidden": "true", text: "🔒" });
    const innfelt = el("input", {
      type: "text", id: "kode-svar", class: "felt kode-felt", inputmode: "numeric",
      pattern: "[0-9]*", maxlength: "3", autocomplete: "off", placeholder: "000",
      "aria-label": "Tresifret kode"
    });
    const knapp = el("button", { type: "submit", class: "knapp", text: "Prøv koden" });
    const forsokEl = el("span");
    const historie = el("ol", { class: "kode-historie", "aria-label": "Tidligere forsøk" });
    const nyttForsok = el("button", { type: "button", class: "knapp sekundaer", text: "Prøv på nytt", hidden: true });
    const skjema = el("form", { class: "kode-skjema", autocomplete: "off" }, [innfelt, knapp]);

    function oppdaterForsok() {
      forsokEl.textContent = "Forsøk igjen: " + (maks - brukt) + " av " + maks;
    }

    innfelt.addEventListener("input", function () {
      innfelt.value = innfelt.value.replace(/\D/g, "").slice(0, 3);
    });

    skjema.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ferdig) return;
      const gjett = innfelt.value.trim();
      if (!/^\d{3}$/.test(gjett)) {
        ctx.lyd("feil");
        ctx.si(ctx.R.ugyldig, "skeptisk");
        if (!reduserBevegelse()) startAnimasjon(innfelt, "skudd");
        innfelt.focus();
        return;
      }
      brukt++;
      oppdaterForsok();

      if (gjett === kode) {
        ferdig = true;
        laas.textContent = "🔓";
        laas.classList.add("apen");
        innfelt.disabled = true;
        knapp.disabled = true;
        historie.prepend(el("li", {}, [el("strong", { text: gjett }), "✔ Riktig!"]));
        ctx.lyd("riktig");
        ctx.si(ctx.R.riktig, "jubel");
        ctx.etter(1100, ctx.vunnet);
        return;
      }

      const forHoyt = Number(gjett) > Number(kode);
      historie.prepend(el("li", { class: forHoyt ? "hoy" : "lav" }, [
        el("strong", { text: gjett }),
        forHoyt ? "▼ for høyt" : "▲ for lavt"
      ]));
      ctx.lyd("feil");
      if (!reduserBevegelse()) startAnimasjon(innfelt, "skudd");
      innfelt.value = "";

      if (brukt >= maks) {
        ferdig = true;
        innfelt.disabled = true;
        knapp.disabled = true;
        nyttForsok.hidden = false;
        ctx.si(ctx.R.tomForForsok, "tunge");
        nyttForsok.focus();
      } else {
        ctx.si(forHoyt ? ctx.R.forHoyt : ctx.R.forLavt, tilfeldig(["skeptisk", "rull"]));
        innfelt.focus();
      }
    });

    nyttForsok.addEventListener("click", function () {
      brukt = 0;
      ferdig = false;
      historie.replaceChildren();
      innfelt.disabled = false;
      knapp.disabled = false;
      innfelt.value = "";
      nyttForsok.hidden = true;
      oppdaterForsok();
      ctx.si(ctx.R.intro, "glad");
      innfelt.focus();
    });

    const ledetraader = (luke.ledetraader || []).map(function (t) { return el("li", { text: t }); });
    oppdaterForsok();
    boks.append(
      laas,
      el("ul", { class: "kode-ledetraader", "aria-label": "Ledetråder" }, ledetraader),
      skjema,
      el("div", { class: "kode-status" }, [forsokEl]),
      historie,
      el("div", { class: "knapperad" }, [nyttForsok])
    );
    if (window.matchMedia("(hover: hover)").matches) innfelt.focus();
  };

  /* ------------------------------------------------------------------------
     Kontroll av data.js – skriver tydelige advarsler i konsollen
     ------------------------------------------------------------------------ */

  function validerData() {
    const feil = [];
    Object.keys(D.moduser).forEach(function (m) {
      const liste = D.luker[m];
      if (!liste) { feil.push("Mangler luker for modus «" + m + "»."); return; }
      if (liste.length !== D.moduser[m].antall) {
        feil.push(m + ": forventet " + D.moduser[m].antall + " luker, fant " + liste.length + ".");
      }
      liste.forEach(function (l, i) {
        const navn = m + " luke " + (i + 1);
        if (l.dag !== i + 1) feil.push(navn + ": «dag» må være " + (i + 1) + ".");
        if (!l.tittel) feil.push(navn + ": mangler «tittel».");
        if (l.type === "gate") {
          if (!l.sporsmal) feil.push(navn + ": mangler «sporsmal».");
          if (!l.svar || (Array.isArray(l.svar) && !l.svar.length)) feil.push(navn + ": mangler «svar».");
        } else if (l.type === "memory") {
          const antall = (l.rader || 3) * (l.kolonner || 4);
          const bibliotek = l.emojier || D.memoryEmojier;
          if (antall % 2 !== 0) feil.push(navn + ": rader × kolonner må være et partall.");
          if (bibliotek.length < antall / 2) feil.push(navn + ": trenger minst " + antall / 2 + " emojier.");
        } else if (l.type === "kode") {
          if (!/^\d{3}$/.test(String(l.kode))) feil.push(navn + ": «kode» må være nøyaktig tre sifre, f.eks. \"247\".");
          if (!l.ledetraader || !l.ledetraader.length) feil.push(navn + ": mangler «ledetraader».");
        } else if (l.type !== "fang") {
          feil.push(navn + ": ukjent type «" + l.type + "» (bruk gate, memory, fang eller kode).");
        }
      });
    });
    if (feil.length) console.warn("[Rampenissen] Mulige feil i data.js:\n- " + feil.join("\n- "));
  }

  /* ------------------------------------------------------------------------
     Oppstart
     ------------------------------------------------------------------------ */

  function init() {
    validerData();
    lagSnoe();

    nisseHoved = lagNisse($("#nisse-hoved"), $("#boble-hoved"));
    nisseModal = lagNisse($("#nisse-modal"), $("#boble-modal"), "18 -28 110 162");
    nisseHoved.standardTilbake = 5000;

    const lagret = Lager.les(NOKKEL_MODUS, "desember");
    modus = D.luker[lagret] ? lagret : "desember";
    $("#modus-desember").textContent = D.moduser.desember.navn;
    $("#modus-test").textContent = D.moduser.test.navn;
    lastFremgang();
    tegnAlt();

    // Velkomstreplikk
    const d = hentDato().dato;
    if (modus === "test") nisseHoved.si(velg(R.velkommenTest), "glad");
    else if (d.getMonth() !== 11) nisseHoved.si(velg(R.velkommenFoerDesember), "lur");
    else nisseHoved.si(velg(R.velkommen), "glad");

    // Modusknapper
    $("#modus-desember").addEventListener("click", function () {
      if (modus !== "desember") settModus("desember", true);
    });
    $("#modus-test").addEventListener("click", function () {
      if (modus !== "test") settModus("test", true);
    });

    // Luker (delegert klikk)
    $("#kalender").addEventListener("click", function (e) {
      const knapp = e.target.closest(".luke");
      if (!knapp) return;
      klikkLuke(Number(knapp.dataset.dag), knapp);
    });

    // Vinduet
    const modal = $("#modal");
    $("#modal-lukk").addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
    modal.addEventListener("close", modalLukket);

    // Lyd
    const lydKnapp = $("#lyd-knapp");
    function visLydKnapp() {
      lydKnapp.setAttribute("aria-pressed", String(Lyd.paa));
      lydKnapp.textContent = Lyd.paa ? "🔊 Lyd på" : "🔇 Lyd av";
    }
    Lyd.paa = Lager.les(NOKKEL_LYD, false) === true;
    visLydKnapp();
    lydKnapp.addEventListener("click", function () {
      Lyd.paa = !Lyd.paa;
      Lager.skriv(NOKKEL_LYD, Lyd.paa);
      visLydKnapp();
      if (Lyd.paa) Lyd.spill("riktig");
      nisseHoved.si(velg(Lyd.paa ? R.lydPaa : R.lydAv), "glad");
    });
    document.addEventListener("pointerdown", function () { if (Lyd.paa) Lyd.start(); }, { passive: true });

    // Nullstilling med bekreftelse
    const bekreft = $("#bekreft");
    $("#nullstill-knapp").addEventListener("click", function () {
      $("#bekreft-tekst").textContent =
        "Dette sletter fremgangen din i «" + D.moduser[modus].navn + "»: alle gullstjerner og all pynt på treet. Den andre kalenderen blir ikke berørt.";
      bekreft.showModal();
    });
    $("#bekreft-nei").addEventListener("click", function () { bekreft.close(); });
    $("#bekreft-ja").addEventListener("click", function () {
      fullfort = new Set();
      lagreFremgang();
      bekreft.close();
      tegnAlt();
      nisseHoved.si(velg(R.nullstilt), "overrasket");
    });

    // Pupillene følger pekeren, og nissen våkner av all aktivitet
    let peker = null;
    let pekerRaf = 0;
    function aktivitet(e) {
      sisteAktivitet = Date.now();
      if (sover) vaakneNissen();
      if (!e || e.clientX === undefined || reduserBevegelse()) return;
      peker = { x: e.clientX, y: e.clientY };
      if (pekerRaf) return;
      pekerRaf = requestAnimationFrame(function () {
        pekerRaf = 0;
        nisseHoved.blikk(peker.x, peker.y);
        nisseModal.blikk(peker.x, peker.y);
      });
    }
    document.addEventListener("pointermove", aktivitet, { passive: true });
    document.addEventListener("pointerdown", aktivitet, { passive: true });
    document.addEventListener("keydown", function () { aktivitet(null); });

    function vaakneNissen() {
      sover = false;
      nisseHoved.si(velg(R.vaakner), "sjokk", 1400);
    }

    // Nissen sovner hvis ingen rører noe på ett minutt
    setInterval(function () {
      if (sover || document.hidden || modal.open || bekreft.open) return;
      if (Date.now() - sisteAktivitet < 60000) return;
      sover = true;
      nisseHoved.si(velg(R.sover), "sover");
    }, 5000);

    // Små kommentarer fra nissen når det er stille
    setInterval(function () {
      if (document.hidden || sover || modal.open || bekreft.open) return;
      nisseHoved.si(velg(R.tomgang), tilfeldig(["glad", "lur", "skeptisk"]));
    }, 40000);

    // Oppdater kalenderen hvis siden står åpen over midnatt
    setInterval(function () {
      if (modal.open || dagNokkel(hentDato().dato) === sisteDagSett) return;
      tegnAlt();
    }, 60000);
  }

  init();
})();
