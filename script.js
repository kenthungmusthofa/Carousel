/* ==========================================================================
   KACACAROUSEL — STUDIO 8 TEMPLATE CAROUSEL FOTO & MESIN LIQUID GLASS
   3 Template (4 Foto) + 2 Template (5 Foto) + 3 Template (6 Foto) = 8 Template
   Mendukung unggah foto, drag-to-pan, scroll-to-zoom, filter warna, teks, & PNG.
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const STORAGE_KEY = "hf-tampilan";
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  const mediaFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  // =========================================================================
  // 1. DEFINISI PALET TEMA KANVAS CAROUSEL
  // =========================================================================
  const CANVAS_THEMES = [
    {
      id: "samudra",
      name: "Samudra",
      bg: "#091b26",
      bg2: "#133b4a",
      card: "rgba(255, 255, 255, 0.09)",
      ink: "#f2f8fb",
      muted: "rgba(232, 245, 252, 0.72)",
      accent: "#8fdfee",
      line: "rgba(143, 223, 238, 0.25)",
    },
    {
      id: "kertas",
      name: "Editorial",
      bg: "#f5f2eb",
      bg2: "#e7e1d5",
      card: "rgba(255, 255, 255, 0.74)",
      ink: "#162026",
      muted: "rgba(22, 32, 38, 0.66)",
      accent: "#0f5f72",
      line: "rgba(22, 32, 38, 0.16)",
    },
    {
      id: "rimba",
      name: "Hutan",
      bg: "#0e1d14",
      bg2: "#1d3d28",
      card: "rgba(255, 255, 255, 0.08)",
      ink: "#eff7f0",
      muted: "rgba(225, 242, 227, 0.7)",
      accent: "#a8e2a2",
      line: "rgba(168, 226, 162, 0.24)",
    },
    {
      id: "senja",
      name: "Terakota",
      bg: "#21110e",
      bg2: "#4d231a",
      card: "rgba(255, 255, 255, 0.09)",
      ink: "#fdf3ee",
      muted: "rgba(253, 232, 222, 0.72)",
      accent: "#ffbf9e",
      line: "rgba(255, 191, 158, 0.25)",
    },
    {
      id: "kosmik",
      name: "Malam",
      bg: "#0c0c1e",
      bg2: "#232156",
      card: "rgba(255, 255, 255, 0.08)",
      ink: "#f2f1ff",
      muted: "rgba(225, 223, 255, 0.7)",
      accent: "#c4c1ff",
      line: "rgba(196, 193, 255, 0.25)",
    },
    {
      id: "monolit",
      name: "Monokrom",
      bg: "#111315",
      bg2: "#24282c",
      card: "rgba(255, 255, 255, 0.08)",
      ink: "#f7f8f9",
      muted: "rgba(235, 238, 242, 0.66)",
      accent: "#e2e8f0",
      line: "rgba(255, 255, 255, 0.2)",
    },
  ];

  // =========================================================================
  // 2. DEFINISI 8 TEMPLATE CAROUSEL (3x 4 FOTO, 2x 5 FOTO, 3x 6 FOTO)
  //    Koordinat dinormalisasi (0..1) dalam ruang slide tunggal; jika x + w > 1
  //    atau x < 0 pada slide bersebelahan, foto menyambung mulus lintas batas!
  // =========================================================================
  const TEMPLATES = [
    // -------------------- KELOMPOK 4 FOTO (3 TEMPLATE) --------------------
    {
      id: "4p-panorama",
      photoCount: 4,
      slideCount: 4,
      badge: "4 FOTO · 01",
      name: "Editorial Panorama",
      desc: "4 slide dengan foto lintas batas (seamless split) yang menyambung mulus saat digeser.",
      defaultTheme: "samudra",
      defaultText: {
        kicker: "JURNAL VISUAL · SERI 01",
        title: "Rangkaian Momen dalam Cahaya",
        subtitle: "Geser perlahan untuk melihat sambungan cerita utuh di setiap pergantian bingkai.",
      },
      // Penempatan foto dalam koordinat panorama global: X dalam satuan lebar slide (0..slideCount), Y dalam 0..1
      globalFrames: [
        { slot: 0, x: 0.54, y: 0.16, w: 0.82, h: 0.66, tilt: 0, captionPos: "bottom" }, // Menyambung Slide 1 -> Slide 2!
        { slot: 1, x: 1.44, y: 0.22, w: 0.78, h: 0.58, tilt: 0, captionPos: "top" },    // Menyambung Slide 2 -> Slide 3!
        { slot: 2, x: 2.30, y: 0.14, w: 0.62, h: 0.68, tilt: 0, captionPos: "bottom" }, // Fokus penuh Slide 3
        { slot: 3, x: 3.07, y: 0.15, w: 0.86, h: 0.62, tilt: 0, captionPos: "bottom" }, // Penutup megah Slide 4
      ],
      decorType: "editorial-wave",
      coverAlign: "left",
    },
    {
      id: "4p-polaroid",
      photoCount: 4,
      slideCount: 4,
      badge: "4 FOTO · 02",
      name: "Kaca Polaroid",
      desc: "Tiap slide menyorot 1 bingkai foto bergaya kartu kaca polaroid miring halus dengan ruang catatan.",
      defaultTheme: "kertas",
      defaultText: {
        kicker: "CATATAN HARIAN · 4 BINGKAI",
        title: "Potongan Cerita yang Tersimpan",
        subtitle: "Satu foto pilihan di setiap halaman dengan ruang napas bersih.",
      },
      globalFrames: [
        { slot: 0, x: 0.11, y: 0.34, w: 0.78, h: 0.53, tilt: -2.2, polaroid: true, captionPos: "polaroid" },
        { slot: 1, x: 1.11, y: 0.14, w: 0.78, h: 0.64, tilt: 1.8, polaroid: true, captionPos: "polaroid" },
        { slot: 2, x: 2.11, y: 0.17, w: 0.78, h: 0.62, tilt: -1.6, polaroid: true, captionPos: "polaroid" },
        { slot: 3, x: 3.11, y: 0.14, w: 0.78, h: 0.58, tilt: 1.4, polaroid: true, captionPos: "polaroid" },
      ],
      decorType: "polaroid-dots",
      coverAlign: "top",
    },
    {
      id: "4p-majalah",
      photoCount: 4,
      slideCount: 3,
      badge: "4 FOTO · 03",
      name: "Majalah Minimalis",
      desc: "3 slide padat: sampul hero, kolase ganda asimetris di tengah, dan penutup layar lebar.",
      defaultTheme: "monolit",
      defaultText: {
        kicker: "EDISI PILIHAN · 03 HALAMAN",
        title: "Komposisi Ruang & Perspektif",
        subtitle: "Empat sudut pandang terpilih dalam tiga halaman majalah ringkas.",
      },
      globalFrames: [
        { slot: 0, x: 0.08, y: 0.38, w: 0.84, h: 0.52, tilt: 0, captionPos: "bottom" },
        { slot: 1, x: 1.07, y: 0.12, w: 0.54, h: 0.48, tilt: 0, captionPos: "bottom" },
        { slot: 2, x: 1.44, y: 0.45, w: 0.49, h: 0.44, tilt: 0, captionPos: "bottom" },
        { slot: 3, x: 2.08, y: 0.13, w: 0.84, h: 0.61, tilt: 0, captionPos: "bottom" },
      ],
      decorType: "grid-lines",
      coverAlign: "top",
    },

    // -------------------- KELOMPOK 5 FOTO (2 TEMPLATE) --------------------
    {
      id: "5p-sinematik",
      photoCount: 5,
      slideCount: 4,
      badge: "5 FOTO · 04",
      name: "Pita Sinematik",
      desc: "Alur pita film menyambung 4 slide dengan perpaduan foto melebar lintas slide dan aksen sproket halus.",
      defaultTheme: "senja",
      defaultText: {
        kicker: "REKAMAN VISUAL · 35MM",
        title: "Lima Adegan Tanpa Jeda",
        subtitle: "Mengalir seperti gulungan seluloid dari adegan pembuka hingga akhir.",
      },
      globalFrames: [
        { slot: 0, x: 0.48, y: 0.19, w: 0.80, h: 0.62, tilt: 0, captionPos: "bottom" }, // Lintas 1->2
        { slot: 1, x: 1.34, y: 0.16, w: 0.58, h: 0.36, tilt: 0, captionPos: "top" },
        { slot: 2, x: 1.42, y: 0.55, w: 0.84, h: 0.31, tilt: 0, captionPos: "bottom" }, // Lintas 2->3
        { slot: 3, x: 2.34, y: 0.16, w: 0.78, h: 0.62, tilt: 0, captionPos: "bottom" }, // Lintas 3->4
        { slot: 4, x: 3.18, y: 0.18, w: 0.74, h: 0.54, tilt: 0, captionPos: "bottom" },
      ],
      decorType: "film-strip",
      coverAlign: "left",
    },
    {
      id: "5p-mosaik",
      photoCount: 5,
      slideCount: 4,
      badge: "5 FOTO · 05",
      name: "Mosaik Asimetris",
      desc: "Tata letak galeri seni kontemporer 4 slide dengan pasangan foto bertingkat & fokus penutup.",
      defaultTheme: "rimba",
      defaultText: {
        kicker: "KURASI GALERI · 5 KARYA",
        title: "Harmoni Bentuk & Tekstur",
        subtitle: "Susunan ritmis lima tangkapan visual dalam ruang kaca berlapis.",
      },
      globalFrames: [
        { slot: 0, x: 0.08, y: 0.39, w: 0.84, h: 0.50, tilt: 0, captionPos: "bottom" },
        { slot: 1, x: 1.08, y: 0.13, w: 0.84, h: 0.37, tilt: 0, captionPos: "top" },
        { slot: 2, x: 1.08, y: 0.53, w: 0.84, h: 0.37, tilt: 0, captionPos: "bottom" },
        { slot: 3, x: 2.08, y: 0.14, w: 0.84, h: 0.74, tilt: 0, captionPos: "bottom" },
        { slot: 4, x: 3.08, y: 0.14, w: 0.84, h: 0.58, tilt: 0, captionPos: "bottom" },
      ],
      decorType: "editorial-wave",
      coverAlign: "top",
    },

    // -------------------- KELOMPOK 6 FOTO (3 TEMPLATE) --------------------
    {
      id: "6p-bento",
      photoCount: 6,
      slideCount: 4,
      badge: "6 FOTO · 06",
      name: "Bento Kaca",
      desc: "Grid bento modern 4 slide: sampul pembuka, 2 halaman kolase kembar presisi, & slide penutup.",
      defaultTheme: "samudra",
      defaultText: {
        kicker: "REKAP VISUAL · 6 MOMEN",
        title: "Enam Sorotan Terbaik Minggu Ini",
        subtitle: "Tertata rapi dalam kisi Bento Liquid Glass yang jernih dan seimbang.",
      },
      globalFrames: [
        { slot: 0, x: 0.08, y: 0.39, w: 0.84, h: 0.50, tilt: 0, captionPos: "bottom" },
        { slot: 1, x: 1.08, y: 0.13, w: 0.84, h: 0.37, tilt: 0, captionPos: "top" },
        { slot: 2, x: 1.08, y: 0.53, w: 0.40, h: 0.37, tilt: 0, captionPos: "bottom" },
        { slot: 3, x: 1.52, y: 0.53, w: 0.40, h: 0.37, tilt: 0, captionPos: "bottom" },
        { slot: 4, x: 2.08, y: 0.13, w: 0.84, h: 0.76, tilt: 0, captionPos: "bottom" },
        { slot: 5, x: 3.08, y: 0.14, w: 0.84, h: 0.58, tilt: 0, captionPos: "bottom" },
      ],
      decorType: "grid-lines",
      coverAlign: "top",
    },
    {
      id: "6p-galeri",
      photoCount: 6,
      slideCount: 5,
      badge: "6 FOTO · 07",
      name: "Galeri Menyambung",
      desc: "5 slide pameran panorama panjang: foto-foto melintasi batas slide menciptakan efek dinding galeri.",
      defaultTheme: "kosmik",
      defaultText: {
        kicker: "PAMERAN PANORAMA · 6 FOTO",
        title: "Jejak Cahaya Lintas Ruang",
        subtitle: "Geser terus ke kanan untuk menyusuri bentangan galeri tanpa putus.",
      },
      globalFrames: [
        { slot: 0, x: 0.52, y: 0.17, w: 0.78, h: 0.64, tilt: 0, captionPos: "bottom" }, // 1->2
        { slot: 1, x: 1.38, y: 0.14, w: 0.54, h: 0.38, tilt: 0, captionPos: "top" },
        { slot: 2, x: 1.44, y: 0.55, w: 0.80, h: 0.33, tilt: 0, captionPos: "bottom" }, // 2->3
        { slot: 3, x: 2.34, y: 0.15, w: 0.82, h: 0.68, tilt: 0, captionPos: "bottom" }, // 3->4
        { slot: 4, x: 3.24, y: 0.22, w: 0.68, h: 0.62, tilt: 0, captionPos: "bottom" },
        { slot: 5, x: 4.08, y: 0.14, w: 0.84, h: 0.58, tilt: 0, captionPos: "bottom" },
      ],
      decorType: "editorial-wave",
      coverAlign: "left",
    },
    {
      id: "6p-lookbook",
      photoCount: 6,
      slideCount: 4,
      badge: "6 FOTO · 08",
      name: "Lookbook Editorial",
      desc: "Gaya katalog lookbook 4 slide dengan komposisi bertumpuk dinamis dan tipografi tajam.",
      defaultTheme: "kertas",
      defaultText: {
        kicker: "KOLEKSI STUDIO · EDISI 08",
        title: "Eksplorasi Warna & Siluet",
        subtitle: "Enam potret terkurasi dalam tata letak katalog editorial modern.",
      },
      globalFrames: [
        { slot: 0, x: 0.48, y: 0.14, w: 0.45, h: 0.72, tilt: 1.4, captionPos: "bottom" },
        { slot: 1, x: 1.07, y: 0.13, w: 0.41, h: 0.75, tilt: 0, captionPos: "bottom" },
        { slot: 2, x: 1.52, y: 0.13, w: 0.41, h: 0.75, tilt: 0, captionPos: "bottom" },
        { slot: 3, x: 2.07, y: 0.13, w: 0.86, h: 0.41, tilt: 0, captionPos: "top" },
        { slot: 4, x: 2.07, y: 0.57, w: 0.86, h: 0.32, tilt: 0, captionPos: "bottom" },
        { slot: 5, x: 3.08, y: 0.14, w: 0.84, h: 0.58, tilt: 0, captionPos: "bottom" },
      ],
      decorType: "polaroid-dots",
      coverAlign: "left",
    },
  ];

  const FILTER_PRESETS = {
    normal: { brightness: 100, contrast: 100, saturate: 100, grayscale: 0, sepia: 0 },
    hangat: { brightness: 104, contrast: 105, saturate: 118, grayscale: 0, sepia: 16 },
    film:   { brightness: 102, contrast: 114, saturate: 86,  grayscale: 0, sepia: 12 },
    sejuk:  { brightness: 102, contrast: 106, saturate: 110, grayscale: 0, sepia: 0, hue: -8 },
    bw:     { brightness: 104, contrast: 118, saturate: 0,   grayscale: 100, sepia: 0 },
  };

  // =========================================================================
  // 3. STATE UTAMA APLIKASI CAROUSEL
  // =========================================================================
  const createDefaultSlot = (idx) => ({
    img: null,
    srcUrl: "",
    name: "",
    zoom: 1,
    panX: 0, // -100 .. 100
    panY: 0, // -100 .. 100
    rotation: 0, // 0, 90, 180, 270
    flipH: false,
    preset: "normal",
    brightness: 100,
    contrast: 100,
    saturate: 100,
    caption: "",
    index: idx,
  });

  const state = {
    templateFilter: "all",
    templateId: TEMPLATES[0].id,
    currentSlide: 0,
    selectedSlot: 0,
    viewMode: "single", // "single" | "strip"
    ratio: "4:5",       // "4:5" (1080x1350) | "1:1" (1080x1080)
    slots: Array.from({ length: 6 }, (_, i) => createDefaultSlot(i)),
    text: {
      kicker: TEMPLATES[0].defaultText.kicker,
      title: TEMPLATES[0].defaultText.title,
      subtitle: TEMPLATES[0].defaultText.subtitle,
      author: "@haikalfadhili",
      cta: "Simpan & Bagikan",
      showSlideNum: true,
      showSwipeHint: true,
    },
    style: {
      themeId: TEMPLATES[0].defaultTheme,
      customBg: "",
      customAccent: "",
      fontMode: "modern", // "modern" | "editorial" | "mono"
      radius: 26,
      marginScale: 54,
      shadow: true,
      grain: true,
    },
  };

  const getActiveTemplate = () =>
    TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];

  const getCanvasDimensions = () =>
    state.ratio === "1:1" ? { w: 1080, h: 1080 } : { w: 1080, h: 1350 };

  const getResolvedCanvasTheme = () => {
    const base = CANVAS_THEMES.find((t) => t.id === state.style.themeId) || CANVAS_THEMES[0];
    return {
      ...base,
      bg: state.style.customBg || base.bg,
      bg2: state.style.customBg ? shadeHex(state.style.customBg, 18) : base.bg2,
      accent: state.style.customAccent || base.accent,
    };
  };

  function shadeHex(hex, percent) {
    const num = parseInt(hex.replace("#", ""), 16);
    if (Number.isNaN(num)) return hex;
    const amt = Math.round(2.55 * percent);
    const r = Math.min(255, Math.max(0, (num >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
    const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  // =========================================================================
  // 4. TOAST & SISTEM TAMPILAN LIQUID GLASS (SINKRON PORTOFOLIO)
  // =========================================================================
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2500);
  };

  const dukungRefraksi = () => {
    if (typeof CSS === "undefined" || !CSS.supports?.("backdrop-filter", "url(#refraksi)")) {
      return false;
    }
    const ua = navigator.userAgent || "";
    if (/Firefox\/|FxiOS\//.test(ua)) return false;
    return Boolean(window.chrome) || /Chrome\/|Chromium\/|CriOS\/|Edg\//.test(ua);
  };

  const perangkatLemah = () => {
    const cores = navigator.hardwareConcurrency;
    const mem = navigator.deviceMemory;
    return (typeof cores === "number" && cores <= 4) || (typeof mem === "number" && mem <= 4);
  };

  const loadPrefs = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        tema: ["otomatis", "terang", "gelap"].includes(parsed.tema) ? parsed.tema : "otomatis",
        kaca: ["otomatis", "clear", "frosted", "blur"].includes(parsed.kaca) ? parsed.kaca : "otomatis",
        latar: ["lautan", "hutan", "senja", "malam"].includes(parsed.latar) ? parsed.latar : "lautan",
        gerak: parsed.gerak === "jeda" ? "jeda" : "aktif",
      };
    } catch {
      return { tema: "otomatis", kaca: "otomatis", latar: "lautan", gerak: "aktif" };
    }
  };

  let prefs = loadPrefs();

  const savePrefs = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {}
  };

  const formatInfoKaca = (pilihan, aktif, refraksi, lemah) => {
    if (pilihan === "otomatis") {
      if (lemah) return "Mode hemat daya: memakai kaca Blur ringan.";
      return refraksi
        ? "Aktif: Clear bening dengan refraksi cahaya di tepi kaca."
        : "Aktif: Blur lembut (refraksi SVG khusus browser Chromium).";
    }
    if (pilihan === "clear" && !refraksi) {
      return "Browser non-Chromium: Clear memakai kaca bening blur halus.";
    }
    if (aktif === "clear") return "Aktif: Clear bening dengan refraksi optik tepi.";
    if (aktif === "frosted") return "Aktif: Frosted buram pekat berbutir halus.";
    return "Aktif: Blur lembut bernuansa hangat.";
  };

  const syncStudioInputs = () => {
    document.querySelectorAll('input[name="hf-tema"]').forEach((el) => {
      el.checked = el.value === prefs.tema;
    });
    document.querySelectorAll('input[name="hf-kaca"]').forEach((el) => {
      el.checked = el.value === prefs.kaca;
    });
    document.querySelectorAll('input[name="hf-latar"]').forEach((el) => {
      el.checked = el.value === prefs.latar;
    });
    const motionBtn = document.getElementById("toggleMotionBtn");
    if (motionBtn) {
      motionBtn.textContent = prefs.gerak === "jeda" ? "Lanjutkan animasi latar" : "Jeda animasi latar";
    }
  };

  const applyAppearance = () => {
    const isManualTheme = prefs.tema === "terang" || prefs.tema === "gelap";
    const resolvedTema = isManualTheme ? prefs.tema : mediaDark.matches ? "gelap" : "terang";
    const lemah = perangkatLemah();
    const refraksi = dukungRefraksi();

    root.dataset.tema = resolvedTema;
    root.dataset.latar = prefs.latar;
    if (lemah) root.dataset.ringan = "ya";
    else delete root.dataset.ringan;

    const kacaAktif =
      prefs.kaca === "otomatis"
        ? lemah
          ? "blur"
          : refraksi
            ? "clear"
            : "blur"
        : prefs.kaca;

    root.dataset.kaca = kacaAktif;
    root.dataset.refraksi = refraksi && !(lemah && prefs.kaca === "otomatis") ? "ya" : "tidak";
    if (prefs.gerak === "jeda") root.dataset.gerak = "jeda";
    else delete root.dataset.gerak;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const bgVal = getComputedStyle(root).getPropertyValue("--bg").trim();
      if (bgVal) metaTheme.content = bgVal;
    }

    const infoEl = document.getElementById("info-kaca");
    if (infoEl) infoEl.textContent = formatInfoKaca(prefs.kaca, kacaAktif, refraksi, lemah);
    syncStudioInputs();
  };

  mediaDark.addEventListener?.("change", () => {
    if (prefs.tema === "otomatis") applyAppearance();
  });

  document.getElementById("themeQuickBtn")?.addEventListener("click", () => {
    const currentResolved = root.dataset.tema === "gelap" ? "gelap" : "terang";
    prefs.tema = currentResolved === "gelap" ? "terang" : "gelap";
    savePrefs();
    applyAppearance();
    showToast(`Mode ${prefs.tema === "gelap" ? "Gelap" : "Terang"} diaktifkan`);
  });

  const studioToggleBtn = document.getElementById("studioToggleBtn");
  const studioPopover = document.getElementById("studioPopover");
  const studioCloseBtn = document.getElementById("studioCloseBtn");

  const setStudioOpen = (open) => {
    if (!studioPopover || !studioToggleBtn) return;
    studioPopover.hidden = !open;
    studioToggleBtn.setAttribute("aria-expanded", String(open));
  };

  studioToggleBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setStudioOpen(studioPopover.hidden);
  });
  studioCloseBtn?.addEventListener("click", () => setStudioOpen(false));
  document.addEventListener("click", (e) => {
    if (!studioPopover || studioPopover.hidden) return;
    if (!studioPopover.contains(e.target) && !studioToggleBtn?.contains(e.target)) {
      setStudioOpen(false);
    }
  });

  document.querySelectorAll('input[name="hf-tema"]').forEach((input) => {
    input.addEventListener("change", () => {
      prefs.tema = input.value;
      savePrefs();
      applyAppearance();
    });
  });
  document.querySelectorAll('input[name="hf-kaca"]').forEach((input) => {
    input.addEventListener("change", () => {
      prefs.kaca = input.value;
      savePrefs();
      applyAppearance();
    });
  });
  document.querySelectorAll('input[name="hf-latar"]').forEach((input) => {
    input.addEventListener("change", () => {
      prefs.latar = input.value;
      savePrefs();
      applyAppearance();
    });
  });

  document.getElementById("toggleMotionBtn")?.addEventListener("click", () => {
    prefs.gerak = prefs.gerak === "jeda" ? "aktif" : "jeda";
    savePrefs();
    applyAppearance();
    showToast(prefs.gerak === "jeda" ? "Animasi latar dijeda" : "Animasi latar dilanjutkan");
  });

  // Sorotan cahaya spekular pointer pada panel .glass + Parallax Latar Halus Bebas Repaint
  const mediaReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const parallaxLayers = document.querySelectorAll(".parallax-layer");

  let rafScroll = 0;
  const applyParallax = () => {
    rafScroll = 0;
    if (mediaReduceMotion.matches || prefs.gerak === "jeda") {
      parallaxLayers.forEach((layer) => {
        layer.style.transform = "";
      });
      return;
    }
    const sy = window.scrollY;
    parallaxLayers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || "0");
      layer.style.transform = `translate3d(0, ${(sy * depth).toFixed(1)}px, 0)`;
    });
  };

  window.addEventListener(
    "scroll",
    () => {
      if (rafScroll) return;
      rafScroll = requestAnimationFrame(applyParallax);
    },
    { passive: true }
  );

  if (mediaFinePointer.matches) {
    let activeGlass = null;
    let rafPointer = 0;
    let px = 0;
    let py = 0;
    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.buttons !== 0) return;
        const panel = e.target.closest?.(".glass");
        if (!panel) return;
        activeGlass = panel;
        px = e.clientX;
        py = e.clientY;
        if (rafPointer) return;
        rafPointer = requestAnimationFrame(() => {
          rafPointer = 0;
          if (!activeGlass) return;
          const r = activeGlass.getBoundingClientRect();
          activeGlass.style.setProperty("--mx", `${(px - r.left).toFixed(1)}px`);
          activeGlass.style.setProperty("--my", `${(py - r.top).toFixed(1)}px`);
        });
      },
      { passive: true }
    );
  }

  applyAppearance();

  // =========================================================================
  // 5. GENERATOR TEKSTUR GRAIN & FOTO CONTOH LOKAL (100% OFFLINE CANVAS)
  // =========================================================================
  let grainPatternCanvas = null;
  const getGrainCanvas = () => {
    if (grainPatternCanvas) return grainPatternCanvas;
    const c = document.createElement("canvas");
    c.width = 140;
    c.height = 140;
    const gctx = c.getContext("2d");
    const imgData = gctx.createImageData(140, 140);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = Math.random() * 255;
      imgData.data[i] = v;
      imgData.data[i + 1] = v;
      imgData.data[i + 2] = v;
      imgData.data[i + 3] = 16;
    }
    gctx.putImageData(imgData, 0, 0);
    grainPatternCanvas = c;
    return c;
  };

  // Membuat gambar artistik contoh beresolusi tinggi langsung di browser
  const generateDemoImage = (idx) =>
    new Promise((resolve) => {
      const palettes = [
        ["#0c4a6e", "#22d3ee", "#f0f9ff", "Cahaya Pagi"],
        ["#134e4a", "#34d399", "#ecfdf5", "Jejak Rimba"],
        ["#7c2d12", "#fb923c", "#fff7ed", "Senja Kota"],
        ["#312e81", "#a78bfa", "#f5f3ff", "Malam Tenang"],
        ["#1e293b", "#38bdf8", "#f8fafc", "Arsitektur Kaca"],
        ["#4c1d95", "#f472b6", "#fdf2f8", "Horizon Baru"],
      ];
      const [c1, c2, c3, label] = palettes[idx % palettes.length];
      const cv = document.createElement("canvas");
      cv.width = 1200;
      cv.height = 1500;
      const ctx = cv.getContext("2d");

      const grad = ctx.createLinearGradient(0, 0, cv.width, cv.height);
      grad.addColorStop(0, c1);
      grad.addColorStop(0.62, c2);
      grad.addColorStop(1, c1);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cv.width, cv.height);

      // Bola cahaya lembut & siluet gunung / arsitektur editorial
      const rad = ctx.createRadialGradient(840, 380, 40, 840, 380, 520);
      rad.addColorStop(0, c3);
      rad.addColorStop(0.45, `${c2}88`);
      rad.addColorStop(1, "transparent");
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, cv.width, cv.height);

      // Bentuk siluet organik berlapis
      ctx.fillStyle = "rgba(7, 18, 26, 0.28)";
      ctx.beginPath();
      ctx.moveTo(0, 1060);
      ctx.bezierCurveTo(320, 860, 680, 1180, 1200, 910);
      ctx.lineTo(1200, 1500);
      ctx.lineTo(0, 1500);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(7, 18, 26, 0.45)";
      ctx.beginPath();
      ctx.moveTo(0, 1210);
      ctx.bezierCurveTo(420, 1080, 790, 1310, 1200, 1120);
      ctx.lineTo(1200, 1500);
      ctx.lineTo(0, 1500);
      ctx.closePath();
      ctx.fill();

      // Lingkaran kaca tipis
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(840, 380, 170, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.font = '700 38px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`CONTOH 0${idx + 1}`, 84, 130);
      ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.68)";
      ctx.fillText(label, 84, 174);

      const url = cv.toDataURL("image/jpeg", 0.9);
      const im = new Image();
      im.onload = () => resolve({ img: im, url, label });
      im.src = url;
    });

  // =========================================================================
  // 6. MESIN PENGGAMBARAN KANVAS CAROUSEL (1080x1350 / 1080x1080)
  // =========================================================================
  const slideCanvases = [];
  // Menyimpan kotak hit foto per slide agar pengguna bisa klik / drag langsung di kanvas!
  let slideHitBoxes = [];

  const getFontFamily = (role) => {
    if (state.style.fontMode === "mono") {
      return '"JetBrains Mono", monospace';
    }
    if (state.style.fontMode === "editorial" && role === "display") {
      return 'Georgia, "Times New Roman", serif';
    }
    return '"Plus Jakarta Sans", system-ui, sans-serif';
  };

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    if (!text) return [];
    const paragraphs = String(text).split("\n");
    const lines = [];
    paragraphs.forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) return;
      let current = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = `${current} ${words[i]}`;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      lines.push(current);
    });
    return lines;
  }

  function drawPhotoInsideFrame(ctx, slotData, fx, fy, fw, fh, radius, theme, isSelected) {
    const padScale = (state.style.marginScale - 54) * 0.35;
    const x = fx + padScale;
    const y = fy + padScale;
    const w = Math.max(80, fw - padScale * 2);
    const h = Math.max(80, fh - padScale * 2);

    ctx.save();

    // Bayangan lembut di bawah foto
    if (state.style.shadow) {
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.34)";
      ctx.shadowBlur = 38;
      ctx.shadowOffsetY = 16;
      roundRectPath(ctx, x, y, w, h, radius);
      ctx.fillStyle = theme.card;
      ctx.fill();
      ctx.restore();
    }

    // Clip ke bingkai foto membulat
    roundRectPath(ctx, x, y, w, h, radius);
    ctx.clip();

    if (slotData && slotData.img) {
      const img = slotData.img;
      const rot = ((slotData.rotation % 360) + 360) % 360;
      const isSideways = rot === 90 || rot === 270;
      const iw = isSideways ? img.naturalHeight : img.naturalWidth;
      const ih = isSideways ? img.naturalWidth : img.naturalHeight;

      const baseScale = Math.max(w / iw, h / ih);
      const totalScale = baseScale * slotData.zoom;
      const drawW = iw * totalScale;
      const drawH = ih * totalScale;

      // Ruang gerak pan maksimum (plus ruang ekstra saat zoom = 1 pun masih bisa digeser sedikit bila rasio berbeda)
      const overflowX = Math.max(0, (drawW - w) / 2);
      const overflowY = Math.max(0, (drawH - h) / 2);
      const offsetX = (slotData.panX / 100) * (overflowX + w * 0.12);
      const offsetY = (slotData.panY / 100) * (overflowY + h * 0.12);

      const cx = x + w / 2 + offsetX;
      const cy = y + h / 2 + offsetY;

      ctx.save();
      // Filter warna CSS Canvas
      const presetObj = FILTER_PRESETS[slotData.preset] || FILTER_PRESETS.normal;
      const filterParts = [
        `brightness(${slotData.brightness}%)`,
        `contrast(${slotData.contrast}%)`,
        `saturate(${slotData.saturate}%)`,
      ];
      if (presetObj.grayscale) filterParts.push(`grayscale(${presetObj.grayscale}%)`);
      if (presetObj.sepia) filterParts.push(`sepia(${presetObj.sepia}%)`);
      if (presetObj.hue) filterParts.push(`hue-rotate(${presetObj.hue}deg)`);
      ctx.filter = filterParts.join(" ");

      ctx.translate(cx, cy);
      if (rot !== 0) ctx.rotate((rot * Math.PI) / 180);
      if (slotData.flipH) ctx.scale(-1, 1);

      const rawW = img.naturalWidth * totalScale;
      const rawH = img.naturalHeight * totalScale;
      ctx.drawImage(img, -rawW / 2, -rawH / 2, rawW, rawH);
      ctx.restore();

      // Overlay keterangan foto bila diisi
      if (slotData.caption) {
        const grad = ctx.createLinearGradient(0, y + h - 130, 0, y + h);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(1, "rgba(0,0,0,0.68)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y + h - 130, w, 130);

        ctx.fillStyle = "#ffffff";
        ctx.font = `600 24px ${getFontFamily("body")}`;
        ctx.textAlign = "left";
        ctx.fillText(slotData.caption, x + 26, y + h - 28, w - 52);
      }
    } else {
      // Placeholder Kaca Taktil saat slot belum diisi foto
      const pGrad = ctx.createLinearGradient(x, y, x + w, y + h);
      pGrad.addColorStop(0, theme.card);
      pGrad.addColorStop(1, theme.line);
      ctx.fillStyle = pGrad;
      ctx.fillRect(x, y, w, h);

      // Lingkaran ikon tambah foto
      const cx = x + w / 2;
      const cy = y + h / 2;
      ctx.fillStyle = theme.line;
      ctx.beginPath();
      ctx.arc(cx, cy - 18, 42, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 18);
      ctx.lineTo(cx + 16, cy - 18);
      ctx.moveTo(cx, cy - 34);
      ctx.lineTo(cx, cy - 2);
      ctx.stroke();

      ctx.fillStyle = theme.ink;
      ctx.textAlign = "center";
      ctx.font = `700 26px ${getFontFamily("body")}`;
      ctx.fillText(`Foto #${(slotData?.index ?? 0) + 1}`, cx, cy + 52);
      ctx.fillStyle = theme.muted;
      ctx.font = `500 20px ${getFontFamily("body")}`;
      ctx.fillText("Klik untuk masukkan foto", cx, cy + 84);
    }

    ctx.restore();

    // Rim cahaya spekular 1.5px ala Liquid Glass di sekeliling bingkai foto
    ctx.save();
    roundRectPath(ctx, x, y, w, h, radius);
    ctx.lineWidth = isSelected ? 4 : 2;
    ctx.strokeStyle = isSelected ? theme.accent : "rgba(255, 255, 255, 0.28)";
    ctx.stroke();
    ctx.restore();

    return { x, y, w, h };
  }

  // Render satu slide (0 .. slideCount-1) ke sebuah canvas (digunakan untuk preview maupun ekspor PNG 1080p)
  function renderSingleSlideToCanvas(canvas, slideIdx, forExport = false) {
    const tpl = getActiveTemplate();
    const { w: W, h: H } = getCanvasDimensions();
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;

    const ctx = canvas.getContext("2d");
    const theme = getResolvedCanvasTheme();
    const totalSlides = tpl.slideCount;

    // 1. Latar Belakang Gradien Halus Menyambung Lintas Slide
    const globalW = W * totalSlides;
    const offsetX = slideIdx * W;
    const bgGrad = ctx.createLinearGradient(-offsetX, 0, globalW - offsetX, H);
    bgGrad.addColorStop(0, theme.bg);
    bgGrad.addColorStop(0.5, theme.bg2);
    bgGrad.addColorStop(1, theme.bg);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Cahaya atmosferik lembut lintas slide
    const orbX = W * 0.85 - offsetX * 0.35;
    const orbGrad = ctx.createRadialGradient(orbX, H * 0.18, 20, orbX, H * 0.18, W * 0.9);
    orbGrad.addColorStop(0, `${theme.accent}24`);
    orbGrad.addColorStop(1, "transparent");
    ctx.fillStyle = orbGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Dekorasi Lintas Slide Khas Template
    ctx.save();
    if (tpl.decorType === "editorial-wave") {
      ctx.strokeStyle = theme.line;
      ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        const baseY = H * (0.76 + k * 0.03);
        ctx.moveTo(-offsetX, baseY);
        ctx.bezierCurveTo(
          globalW * 0.32 - offsetX,
          baseY - 190,
          globalW * 0.66 - offsetX,
          baseY + 180,
          globalW - offsetX,
          baseY - 70
        );
        ctx.stroke();
      }
    } else if (tpl.decorType === "grid-lines") {
      ctx.strokeStyle = theme.line;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(56, 56, W - 112, H - 112);
    } else if (tpl.decorType === "film-strip") {
      // Lubang sproket pita sinematik di tepi atas & bawah
      ctx.fillStyle = theme.line;
      for (let sx = 34; sx < W; sx += 76) {
        roundRectPath(ctx, sx, 26, 38, 22, 6);
        ctx.fill();
        roundRectPath(ctx, sx, H - 48, 38, 22, 6);
        ctx.fill();
      }
    } else if (tpl.decorType === "polaroid-dots") {
      ctx.fillStyle = theme.line;
      for (let gx = 80; gx < W; gx += 120) {
        for (let gy = 110; gy < H; gy += 120) {
          ctx.beginPath();
          ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    // 3. Gambar Semua Bingkai Foto yang Beririsan dengan Slide Ini
    const hitList = [];
    tpl.globalFrames.forEach((frame) => {
      const gx = frame.x * W - offsetX;
      const gy = frame.y * H;
      const gw = frame.w * W;
      const gh = frame.h * H;

      // Skip jika sama sekali di luar slide aktif
      if (gx + gw < -40 || gx > W + 40) return;

      const slotData = state.slots[frame.slot];
      const isSelected = !forExport && state.selectedSlot === frame.slot;

      ctx.save();
      if (frame.tilt) {
        const cx = gx + gw / 2;
        const cy = gy + gh / 2;
        ctx.translate(cx, cy);
        ctx.rotate((frame.tilt * Math.PI) / 180);
        ctx.translate(-cx, -cy);
      }

      // Kartu Polaroid Kaca Pembungkus (khusus template polaroid)
      const isSquare = state.ratio === "1:1";
      if (frame.polaroid) {
        const cardPad = isSquare ? 22 : 26;
        const bottomExtra = isSquare ? 72 : 86;
        roundRectPath(
          ctx,
          gx - cardPad,
          gy - cardPad,
          gw + cardPad * 2,
          gh + cardPad + bottomExtra,
          state.style.radius + 10
        );
        ctx.fillStyle = theme.card;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = theme.line;
        ctx.stroke();

        // Teks catatan di dagu polaroid
        ctx.fillStyle = theme.ink;
        ctx.font = `600 ${isSquare ? 22 : 25}px ${getFontFamily("body")}`;
        ctx.textAlign = "left";
        const cap = slotData?.caption || `Momen Pilihan #0${frame.slot + 1}`;
        ctx.fillText(cap, gx + 6, gy + gh + (isSquare ? 40 : 48), gw - 12);
      }

      const drawnRect = drawPhotoInsideFrame(
        ctx,
        slotData,
        gx,
        gy,
        gw,
        gh,
        state.style.radius,
        theme,
        isSelected
      );
      ctx.restore();

      hitList.push({
        slot: frame.slot,
        x: drawnRect.x,
        y: drawnRect.y,
        w: drawnRect.w,
        h: drawnRect.h,
      });
    });

    // 4. Tipografi Header, Judul Sampul (Slide 1), & Penutup (Slide Terakhir)
    //    Skala adaptif untuk IG Feed Potret 1080×1350 (4:5) maupun IG Persegi 1080×1080 (1:1)
    const isSquare = state.ratio === "1:1";
    const padX = 76;

    // Bar Atas: Handle Kreator & Nomor Halaman (01 / 04)
    ctx.save();
    ctx.fillStyle = theme.muted;
    ctx.font = `600 22px ${getFontFamily("body")}`;
    ctx.textAlign = "left";
    const topY = tpl.decorType === "film-strip" ? (isSquare ? 86 : 96) : (isSquare ? 68 : 78);
    if (state.text.author) {
      ctx.fillText(state.text.author, padX, topY);
    }

    if (state.text.showSlideNum) {
      const numStr = `${String(slideIdx + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;
      ctx.textAlign = "right";
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText(numStr, W - padX, topY);
    }
    ctx.restore();

    // Teks Judul Utama pada Slide Pertama (Slide 0)
    if (slideIdx === 0) {
      ctx.save();
      const isLeftCover = tpl.coverAlign === "left";
      const textMaxW = isLeftCover ? W * 0.41 : W - padX * 2;
      let cursorY = isLeftCover ? H * (isSquare ? 0.25 : 0.28) : (isSquare ? 124 : 148);

      if (state.text.kicker) {
        ctx.fillStyle = theme.accent;
        ctx.font = `700 ${isSquare ? 19 : 21}px "JetBrains Mono", monospace`;
        ctx.textAlign = "left";
        ctx.fillText(state.text.kicker.toUpperCase(), padX, cursorY, textMaxW);
        cursorY += isSquare ? 44 : 54;
      }

      if (state.text.title) {
        const titleSize = isLeftCover ? (isSquare ? 50 : 58) : (isSquare ? 50 : 62);
        ctx.fillStyle = theme.ink;
        ctx.font = `800 ${titleSize}px ${getFontFamily("display")}`;
        const maxTitleLines = !isLeftCover && isSquare ? 2 : 4;
        const titleLines = wrapLines(ctx, state.text.title, textMaxW).slice(0, maxTitleLines);
        titleLines.forEach((ln) => {
          ctx.fillText(ln, padX, cursorY);
          cursorY += titleSize * 1.12;
        });
        cursorY += isSquare ? 6 : 12;
      }

      if (state.text.subtitle) {
        const subSize = isSquare ? 23 : 26;
        ctx.fillStyle = theme.muted;
        ctx.font = `500 ${subSize}px ${getFontFamily("body")}`;
        const maxSubLines = !isLeftCover && isSquare ? 2 : 3;
        const subLines = wrapLines(ctx, state.text.subtitle, textMaxW).slice(0, maxSubLines);
        subLines.forEach((ln) => {
          ctx.fillText(ln, padX, cursorY);
          cursorY += isSquare ? 31 : 36;
        });
      }
      ctx.restore();
    }

    // Kapsul CTA Penutup pada Slide Terakhir
    if (slideIdx === totalSlides - 1 && state.text.cta) {
      ctx.save();
      const pillH = isSquare ? 62 : 68;
      const ctaY = H - (isSquare ? 124 : 150);
      ctx.font = `700 ${isSquare ? 24 : 26}px ${getFontFamily("body")}`;
      const textW = ctx.measureText(state.text.cta).width;
      const pillW = Math.min(W - padX * 2, textW + 84);
      const pillX = (W - pillW) / 2;

      roundRectPath(ctx, pillX, ctaY, pillW, pillH, pillH / 2);
      ctx.fillStyle = theme.accent;
      ctx.fill();

      ctx.fillStyle = "#081821";
      ctx.textAlign = "center";
      ctx.fillText(state.text.cta, W / 2, ctaY + (isSquare ? 39 : 43), pillW - 40);
      ctx.restore();
    }

    // Petunjuk Geser di Kanan Bawah (Selain Slide Terakhir)
    if (state.text.showSwipeHint && slideIdx < totalSlides - 1) {
      ctx.save();
      const footY = tpl.decorType === "film-strip" ? H - (isSquare ? 68 : 76) : H - (isSquare ? 46 : 56);
      ctx.fillStyle = theme.muted;
      ctx.font = `600 ${isSquare ? 19 : 21}px ${getFontFamily("body")}`;
      ctx.textAlign = "right";
      ctx.fillText("Geser →", W - padX, footY);
      ctx.restore();
    }

    // 5. Lapisan Tekstur Butiran Film Halus
    if (state.style.grain) {
      ctx.save();
      const pat = ctx.createPattern(getGrainCanvas(), "repeat");
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();
    }

    return hitList;
  }

  // Render semua slide aktif
  let rafRender = 0;
  const scheduleRender = () => {
    if (rafRender) return;
    rafRender = requestAnimationFrame(() => {
      rafRender = 0;
      renderAllCanvasesNow();
    });
  };

  function renderAllCanvasesNow() {
    const tpl = getActiveTemplate();
    slideHitBoxes = [];
    for (let i = 0; i < tpl.slideCount; i++) {
      const cv = slideCanvases[i];
      if (!cv) continue;
      slideHitBoxes[i] = renderSingleSlideToCanvas(cv, i, false);
    }
  }

  // =========================================================================
  // 7. PEMBANGUN DOM: KARTU 8 TEMPLATE, VIEWPORT SLIDE, & BAKI SLOT FOTO
  // =========================================================================
  const templateGridEl = document.getElementById("templateGrid");
  const activeTemplateMetaEl = document.getElementById("activeTemplateMeta");
  const carouselTrackEl = document.getElementById("carouselTrack");
  const slideDotsEl = document.getElementById("slideDots");
  const slideCounterBadgeEl = document.getElementById("slideCounterBadge");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");
  const photoSlotsRowEl = document.getElementById("photoSlotsRow");
  const inspectorSlotPillsEl = document.getElementById("inspectorSlotPills");
  const uploadBatchLabelEl = document.getElementById("uploadBatchLabel");
  const trayTitleEl = document.getElementById("trayTitle");

  function renderTemplateCards() {
    if (!templateGridEl) return;
    templateGridEl.textContent = "";

    const visibleTemplates = TEMPLATES.filter(
      (t) => state.templateFilter === "all" || String(t.photoCount) === state.templateFilter
    );

    visibleTemplates.forEach((tpl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tpl-card${tpl.id === state.templateId ? " active" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(tpl.id === state.templateId));

      const head = document.createElement("div");
      head.className = "tpl-card-head";
      const badge = document.createElement("span");
      badge.className = "tpl-badge";
      badge.textContent = `${tpl.photoCount} Foto`;
      const slideTag = document.createElement("span");
      slideTag.className = "tpl-slides-tag";
      slideTag.textContent = `${tpl.slideCount} Slide`;
      head.append(badge, slideTag);

      // Miniatur skema slide
      const miniStrip = document.createElement("div");
      miniStrip.className = "tpl-mini-strip";
      for (let s = 0; s < tpl.slideCount; s++) {
        const cell = document.createElement("div");
        cell.className = "tpl-mini-slide";

        if (s === 0) {
          const ln = document.createElement("span");
          ln.className = "tpl-mini-line";
          ln.style.left = "10%";
          ln.style.top = "14%";
          ln.style.width = tpl.coverAlign === "left" ? "36%" : "68%";
          cell.appendChild(ln);
        }

        tpl.globalFrames.forEach((fr) => {
          const relX = fr.x - s;
          if (relX + fr.w <= 0 || relX >= 1) return;
          const ph = document.createElement("span");
          ph.className = "tpl-mini-photo";
          ph.style.left = `${Math.max(0, relX) * 100}%`;
          ph.style.top = `${fr.y * 100}%`;
          const rightEdge = Math.min(1, relX + fr.w);
          ph.style.width = `${Math.max(8, (rightEdge - Math.max(0, relX)) * 100)}%`;
          ph.style.height = `${fr.h * 100}%`;
          cell.appendChild(ph);
        });

        miniStrip.appendChild(cell);
      }

      const title = document.createElement("div");
      title.className = "tpl-card-title";
      title.textContent = tpl.name;

      const desc = document.createElement("div");
      desc.className = "tpl-card-desc";
      desc.textContent = tpl.desc;

      btn.append(head, miniStrip, title, desc);
      btn.addEventListener("click", () => selectTemplate(tpl.id));
      templateGridEl.appendChild(btn);
    });
  }

  function selectTemplate(id) {
    const prevTpl = getActiveTemplate();
    const nextTpl = TEMPLATES.find((t) => t.id === id);
    if (!nextTpl) return;

    const wasDefaultText =
      state.text.title === prevTpl.defaultText.title &&
      state.text.kicker === prevTpl.defaultText.kicker;

    state.templateId = nextTpl.id;
    state.currentSlide = 0;
    if (state.selectedSlot >= nextTpl.photoCount) {
      state.selectedSlot = 0;
    }

    if (wasDefaultText) {
      state.text.kicker = nextTpl.defaultText.kicker;
      state.text.title = nextTpl.defaultText.title;
      state.text.subtitle = nextTpl.defaultText.subtitle;
      syncTextInputs();
    }

    if (!state.style.customBg && !state.style.customAccent) {
      state.style.themeId = nextTpl.defaultTheme;
      renderCanvasThemeButtons();
    }

    rebuildCarouselSlideDom();
    renderTemplateCards();
    renderPhotoSlotsUI();
    syncInspectorToSelectedSlot();
    updateCarouselPosition();
    renderAllCanvasesNow();

    if (activeTemplateMetaEl) {
      activeTemplateMetaEl.innerHTML = `Aktif: <strong>${nextTpl.name} (${nextTpl.photoCount} Foto &middot; ${nextTpl.slideCount} Slide)</strong>`;
    }
    showToast(`Template dipilih: ${nextTpl.name} (${nextTpl.photoCount} Foto)`);
  }

  function rebuildCarouselSlideDom() {
    const tpl = getActiveTemplate();
    carouselTrackEl.textContent = "";
    slideDotsEl.textContent = "";
    slideCanvases.length = 0;

    for (let i = 0; i < tpl.slideCount; i++) {
      const cell = document.createElement("div");
      cell.className = "slide-cell";

      const cv = document.createElement("canvas");
      cv.className = "slide-canvas";
      cv.dataset.slideIndex = String(i);
      attachCanvasInteractions(cv, i);

      cell.appendChild(cv);
      carouselTrackEl.appendChild(cell);
      slideCanvases.push(cv);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `dot-btn${i === state.currentSlide ? " active" : ""}`;
      dot.setAttribute("aria-label", `Lompat ke slide ${i + 1}`);
      dot.addEventListener("click", () => goToSlide(i));
      slideDotsEl.appendChild(dot);
    }
  }

  function goToSlide(idx) {
    const tpl = getActiveTemplate();
    state.currentSlide = Math.max(0, Math.min(tpl.slideCount - 1, idx));
    updateCarouselPosition();
  }

  function updateCarouselPosition() {
    const tpl = getActiveTemplate();
    if (state.viewMode === "single") {
      carouselTrackEl.style.transform = `translate3d(-${state.currentSlide * 100}%, 0, 0)`;
    } else {
      carouselTrackEl.style.transform = "none";
    }

    if (slideCounterBadgeEl) {
      slideCounterBadgeEl.textContent =
        state.viewMode === "strip"
          ? `Panorama ${tpl.slideCount} Slide`
          : `Slide ${state.currentSlide + 1} / ${tpl.slideCount}`;
    }

    if (prevSlideBtn) prevSlideBtn.disabled = state.currentSlide <= 0;
    if (nextSlideBtn) nextSlideBtn.disabled = state.currentSlide >= tpl.slideCount - 1;

    [...slideDotsEl.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === state.currentSlide);
    });
  }

  prevSlideBtn?.addEventListener("click", () => goToSlide(state.currentSlide - 1));
  nextSlideBtn?.addEventListener("click", () => goToSlide(state.currentSlide + 1));

  // =========================================================================
  // 8. INTERAKSI LANGSUNG DI KANVAS (KLIK SLOT, DRAG PAN FOTO, SCROLL ZOOM)
  // =========================================================================
  let pendingUploadSlot = 0;
  const singleSlotInput = document.getElementById("singleSlotInput");

  function findSlotAtCanvasPoint(slideIdx, clientX, clientY, canvas) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (clientX - rect.left) * scaleX;
    const cy = (clientY - rect.top) * scaleY;
    const boxes = slideHitBoxes[slideIdx] || [];
    for (let i = boxes.length - 1; i >= 0; i--) {
      const b = boxes[i];
      if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
        return b.slot;
      }
    }
    return -1;
  }

  function jumpToSlideContainingSlot(slotIdx) {
    const tpl = getActiveTemplate();
    const frame = tpl.globalFrames.find((f) => f.slot === slotIdx);
    if (!frame) return;
    const targetSlide = Math.min(tpl.slideCount - 1, Math.max(0, Math.floor(frame.x + 0.05)));
    if (targetSlide !== state.currentSlide) {
      goToSlide(targetSlide);
    }
  }

  function attachCanvasInteractions(canvas, slideIdx) {
    let dragging = false;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let startPanX = 0;
    let startPanY = 0;
    let activeSlot = -1;
    let moved = 0;

    canvas.addEventListener("pointerdown", (e) => {
      const hitSlot = findSlotAtCanvasPoint(slideIdx, e.clientX, e.clientY, canvas);
      if (hitSlot < 0) return;

      activeSlot = hitSlot;
      state.selectedSlot = hitSlot;
      if (state.viewMode === "strip") state.currentSlide = slideIdx;
      renderPhotoSlotsUI();
      syncInspectorToSelectedSlot();
      scheduleRender();

      const slotData = state.slots[hitSlot];
      dragging = true;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startPanX = slotData.panX;
      startPanY = slotData.panY;
      moved = 0;
      canvas.setPointerCapture?.(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== pointerId || activeSlot < 0) return;
      const slotData = state.slots[activeSlot];
      if (!slotData?.img) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      moved = Math.max(moved, Math.hypot(dx, dy));

      const sensitivity = 0.55;
      slotData.panX = Math.max(-100, Math.min(100, Math.round(startPanX + dx * sensitivity)));
      slotData.panY = Math.max(-100, Math.min(100, Math.round(startPanY + dy * sensitivity)));
      syncInspectorSlidersOnly();
      scheduleRender();
    });

    const finishDrag = (e) => {
      if (!dragging || (e.pointerId !== undefined && e.pointerId !== pointerId)) return;
      dragging = false;
      const slotData = state.slots[activeSlot];
      // Jika slot masih kosong dan pengguna mengetuk bingkai di kanvas -> langsung buka pemilih file!
      if (moved < 6 && slotData && !slotData.img) {
        pendingUploadSlot = activeSlot;
        singleSlotInput?.click();
      }
      activeSlot = -1;
    };

    canvas.addEventListener("pointerup", finishDrag);
    canvas.addEventListener("pointercancel", finishDrag);

    // Scroll roda mouse di atas foto untuk zoom cepat
    canvas.addEventListener(
      "wheel",
      (e) => {
        const hitSlot = findSlotAtCanvasPoint(slideIdx, e.clientX, e.clientY, canvas);
        if (hitSlot < 0 || !state.slots[hitSlot]?.img) return;
        e.preventDefault();
        state.selectedSlot = hitSlot;
        const slot = state.slots[hitSlot];
        const delta = e.deltaY < 0 ? 0.08 : -0.08;
        slot.zoom = Math.max(1, Math.min(2.6, Number((slot.zoom + delta).toFixed(2))));
        renderPhotoSlotsUI();
        syncInspectorToSelectedSlot();
        scheduleRender();
      },
      { passive: false }
    );
  }

  // =========================================================================
  // 9. UNGGAH FOTO (BATCH, PER-SLOT, DRAG & DROP, PASTE CTRL+V, & CONTOH)
  // =========================================================================
  const multiUploadInput = document.getElementById("multiUploadInput");
  const uploadBatchBtn = document.getElementById("uploadBatchBtn");
  const fillDemoBtn = document.getElementById("fillDemoBtn");
  const clearPhotosBtn = document.getElementById("clearPhotosBtn");

  function loadFileIntoSlot(file, slotIdx) {
    return new Promise((resolve) => {
      if (!file || !file.type.startsWith("image/")) {
        resolve(false);
        return;
      }
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        const prev = state.slots[slotIdx];
        if (prev?.srcUrl && prev.srcUrl.startsWith("blob:")) {
          URL.revokeObjectURL(prev.srcUrl);
        }
        state.slots[slotIdx] = {
          ...createDefaultSlot(slotIdx),
          img: im,
          srcUrl: url,
          name: file.name,
          caption: prev?.caption || "",
        };
        resolve(true);
      };
      im.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(false);
      };
      im.src = url;
    });
  }

  async function handleBatchFiles(fileList) {
    const files = [...fileList].filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    const tpl = getActiveTemplate();
    // Cari slot kosong lebih dulu; bila semua sudah terisi, mulai timpa dari slot 0
    let emptyIndices = [];
    for (let i = 0; i < tpl.photoCount; i++) {
      if (!state.slots[i].img) emptyIndices.push(i);
    }
    if (emptyIndices.length === 0) {
      emptyIndices = Array.from({ length: tpl.photoCount }, (_, i) => i);
    }

    let loadedCount = 0;
    for (let i = 0; i < files.length && i < emptyIndices.length; i++) {
      const targetIdx = emptyIndices[i];
      const ok = await loadFileIntoSlot(files[i], targetIdx);
      if (ok) loadedCount++;
    }

    if (loadedCount > 0) {
      state.selectedSlot = emptyIndices[0];
      renderPhotoSlotsUI();
      syncInspectorToSelectedSlot();
      scheduleRender();
      showToast(`${loadedCount} foto berhasil dimasukkan ke carousel`);
    }
  }

  uploadBatchBtn?.addEventListener("click", () => multiUploadInput?.click());
  multiUploadInput?.addEventListener("change", async () => {
    if (multiUploadInput.files?.length) {
      await handleBatchFiles(multiUploadInput.files);
      multiUploadInput.value = "";
    }
  });

  singleSlotInput?.addEventListener("change", async () => {
    const file = singleSlotInput.files?.[0];
    if (file) {
      const ok = await loadFileIntoSlot(file, pendingUploadSlot);
      if (ok) {
        state.selectedSlot = pendingUploadSlot;
        renderPhotoSlotsUI();
        syncInspectorToSelectedSlot();
        jumpToSlideContainingSlot(pendingUploadSlot);
        scheduleRender();
        showToast(`Foto #${pendingUploadSlot + 1} diperbarui`);
      }
      singleSlotInput.value = "";
    }
  });

  // Tempel gambar langsung dengan Ctrl+V
  document.addEventListener("paste", async (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const files = [...(e.clipboardData?.files || [])].filter((f) => f.type.startsWith("image/"));
    if (files.length > 0) {
      await loadFileIntoSlot(files[0], state.selectedSlot);
      renderPhotoSlotsUI();
      syncInspectorToSelectedSlot();
      scheduleRender();
      showToast(`Gambar ditempel ke Foto #${state.selectedSlot + 1}`);
    }
  });

  // Isi otomatis foto contoh beresolusi tinggi
  fillDemoBtn?.addEventListener("click", async () => {
    const tpl = getActiveTemplate();
    for (let i = 0; i < tpl.photoCount; i++) {
      const demo = await generateDemoImage(i);
      state.slots[i] = {
        ...createDefaultSlot(i),
        img: demo.img,
        srcUrl: demo.url,
        name: `contoh-${i + 1}.jpg`,
        caption: demo.label,
      };
    }
    renderPhotoSlotsUI();
    syncInspectorToSelectedSlot();
    scheduleRender();
    showToast(`${tpl.photoCount} foto contoh dimuat — silakan geser & edit`);
  });

  clearPhotosBtn?.addEventListener("click", () => {
    state.slots.forEach((s, i) => {
      if (s.srcUrl && s.srcUrl.startsWith("blob:")) URL.revokeObjectURL(s.srcUrl);
      state.slots[i] = createDefaultSlot(i);
    });
    renderPhotoSlotsUI();
    syncInspectorToSelectedSlot();
    scheduleRender();
    showToast("Semua slot foto dikosongkan");
  });

  function renderPhotoSlotsUI() {
    const tpl = getActiveTemplate();
    const count = tpl.photoCount;
    let filled = 0;
    for (let i = 0; i < count; i++) {
      if (state.slots[i]?.img) filled++;
    }

    if (uploadBatchLabelEl) {
      uploadBatchLabelEl.textContent =
        filled < count
          ? `Masukkan Foto (${filled}/${count})`
          : `Ganti Foto Sekaligus (${filled}/${count})`;
    }
    if (trayTitleEl) {
      trayTitleEl.textContent = `Slot Foto Template (${filled} / ${count} Terisi)`;
    }

    // Kartu baki bawah kanvas
    if (photoSlotsRowEl) {
      photoSlotsRowEl.textContent = "";
      for (let i = 0; i < count; i++) {
        const slot = state.slots[i];
        const card = document.createElement("div");
        card.className = `slot-card${slot.img ? " has-photo" : ""}${state.selectedSlot === i ? " selected" : ""}`;
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Slot foto ${i + 1}`);

        const badge = document.createElement("span");
        badge.className = "slot-num-badge";
        badge.textContent = `#${i + 1}`;
        card.appendChild(badge);

        if (slot.img) {
          const thumb = document.createElement("img");
          thumb.className = "slot-thumb";
          thumb.src = slot.srcUrl;
          thumb.alt = `Foto ${i + 1}`;
          card.appendChild(thumb);

          const repBtn = document.createElement("button");
          repBtn.type = "button";
          repBtn.className = "slot-quick-replace";
          repBtn.textContent = "Ganti";
          repBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            pendingUploadSlot = i;
            singleSlotInput?.click();
          });
          card.appendChild(repBtn);
        } else {
          const emptyTxt = document.createElement("span");
          emptyTxt.className = "slot-empty-label";
          emptyTxt.textContent = "+ Pilih Foto";
          card.appendChild(emptyTxt);
        }

        card.addEventListener("click", () => {
          state.selectedSlot = i;
          renderPhotoSlotsUI();
          syncInspectorToSelectedSlot();
          jumpToSlideContainingSlot(i);
          scheduleRender();
          if (!slot.img) {
            pendingUploadSlot = i;
            singleSlotInput?.click();
          }
        });

        // Drag & drop gambar langsung ke kartu slot
        card.addEventListener("dragover", (e) => {
          e.preventDefault();
          card.classList.add("dragover");
        });
        card.addEventListener("dragleave", () => card.classList.remove("dragover"));
        card.addEventListener("drop", async (e) => {
          e.preventDefault();
          card.classList.remove("dragover");
          const files = e.dataTransfer?.files;
          if (files?.length) {
            if (files.length > 1) {
              await handleBatchFiles(files);
            } else {
              await loadFileIntoSlot(files[0], i);
              state.selectedSlot = i;
              renderPhotoSlotsUI();
              syncInspectorToSelectedSlot();
              jumpToSlideContainingSlot(i);
              scheduleRender();
            }
          }
        });

        photoSlotsRowEl.appendChild(card);
      }
    }

    // Pil pemilih cepat di inspektor kanan
    if (inspectorSlotPillsEl) {
      inspectorSlotPillsEl.textContent = "";
      for (let i = 0; i < count; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `slot-pill-btn${state.slots[i].img ? " filled" : ""}${state.selectedSlot === i ? " active" : ""}`;
        b.textContent = `#${i + 1}`;
        b.addEventListener("click", () => {
          state.selectedSlot = i;
          renderPhotoSlotsUI();
          syncInspectorToSelectedSlot();
          jumpToSlideContainingSlot(i);
          scheduleRender();
        });
        inspectorSlotPillsEl.appendChild(b);
      }
    }
  }

  // =========================================================================
  // 10. INSPEKTOR KONTROL EDIT FOTO, TEKS, & GAYA KANVAS
  // =========================================================================
  const setupSegmentedTabs = (containerId, onSelect) => {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const btns = [...wrap.querySelectorAll(".seg-btn")];
    btns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        wrap.style.setProperty("--indeks", String(idx));
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          if (b.hasAttribute("aria-selected")) b.setAttribute("aria-selected", String(active));
        });
        onSelect(btn, idx);
      });
    });
  };

  // Filter 8 template berdasarkan jumlah foto (Semua / 4 / 5 / 6)
  setupSegmentedTabs("templateFilter", (btn) => {
    state.templateFilter = btn.dataset.count || "all";
    renderTemplateCards();
  });

  // Mode tampilan Geser Slide vs Panorama Utuh Menyambung
  const viewportWrapEl = document.getElementById("viewportWrap");
  setupSegmentedTabs("viewModeSeg", (btn) => {
    state.viewMode = btn.dataset.view || "single";
    viewportWrapEl?.classList.toggle("is-strip", state.viewMode === "strip");
    updateCarouselPosition();
  });

  // Rasio Standar Instagram: 4:5 Feed Potret (1080×1350 px) vs 1:1 Feed Persegi (1080×1080 px)
  const exportResInfoEl = document.getElementById("exportResInfo");
  const igSizeBadgeEl = document.getElementById("igSizeBadge");

  const syncRatioUi = () => {
    const { w, h } = getCanvasDimensions();
    const isSq = state.ratio === "1:1";
    if (viewportWrapEl) {
      viewportWrapEl.dataset.ratio = state.ratio;
    }
    if (igSizeBadgeEl) {
      igSizeBadgeEl.innerHTML = isSq
        ? `IG Feed Persegi &middot; ${w} &times; ${h} px`
        : `IG Feed Potret &middot; ${w} &times; ${h} px`;
    }
    if (exportResInfoEl) {
      exportResInfoEl.innerHTML = isSq
        ? `Standar Instagram Persegi (1:1): <strong>${w} &times; ${h} piksel</strong> / slide (PNG)`
        : `Standar Instagram Potret (4:5): <strong>${w} &times; ${h} piksel</strong> / slide (PNG)`;
    }
  };

  setupSegmentedTabs("ratioSeg", (btn) => {
    state.ratio = btn.dataset.ratio || "4:5";
    syncRatioUi();
    renderAllCanvasesNow();
    showToast(
      state.ratio === "1:1"
        ? "Ukuran diubah ke IG Persegi 1:1 (1080 × 1080 piksel)"
        : "Ukuran diubah ke IG Feed Potret 4:5 (1080 × 1350 piksel)"
    );
  });

  // Tab Inspektor (Foto / Teks / Gaya)
  const panes = {
    foto: document.getElementById("paneFoto"),
    teks: document.getElementById("paneTeks"),
    gaya: document.getElementById("paneGaya"),
  };
  setupSegmentedTabs("inspectorTabs", (btn) => {
    const target = btn.dataset.pane || "foto";
    Object.entries(panes).forEach(([k, el]) => {
      if (el) el.hidden = k !== target;
    });
  });

  // Kontrol Edit Foto
  const zoomRange = document.getElementById("zoomRange");
  const zoomVal = document.getElementById("zoomVal");
  const panXRange = document.getElementById("panXRange");
  const panXVal = document.getElementById("panXVal");
  const panYRange = document.getElementById("panYRange");
  const panYVal = document.getElementById("panYVal");
  const brightRange = document.getElementById("brightRange");
  const brightVal = document.getElementById("brightVal");
  const contrastRange = document.getElementById("contrastRange");
  const contrastVal = document.getElementById("contrastVal");
  const satRange = document.getElementById("satRange");
  const satVal = document.getElementById("satVal");
  const replaceSlotLabel = document.getElementById("replaceSlotLabel");
  const captionFieldLabel = document.getElementById("captionFieldLabel");
  const photoCaptionInput = document.getElementById("photoCaptionInput");

  function syncInspectorSlidersOnly() {
    const slot = state.slots[state.selectedSlot];
    if (!slot) return;
    if (zoomRange) zoomRange.value = String(slot.zoom);
    if (zoomVal) zoomVal.textContent = `${slot.zoom.toFixed(2)}×`;
    if (panXRange) panXRange.value = String(slot.panX);
    if (panXVal) panXVal.textContent = `${slot.panX}%`;
    if (panYRange) panYRange.value = String(slot.panY);
    if (panYVal) panYVal.textContent = `${slot.panY}%`;
    if (brightRange) brightRange.value = String(slot.brightness);
    if (brightVal) brightVal.textContent = `${slot.brightness}%`;
    if (contrastRange) contrastRange.value = String(slot.contrast);
    if (contrastVal) contrastVal.textContent = `${slot.contrast}%`;
    if (satRange) satRange.value = String(slot.saturate);
    if (satVal) satVal.textContent = `${slot.saturate}%`;
  }

  function syncInspectorToSelectedSlot() {
    const idx = state.selectedSlot;
    const slot = state.slots[idx];
    if (!slot) return;

    syncInspectorSlidersOnly();

    if (replaceSlotLabel) {
      replaceSlotLabel.textContent = slot.img ? `Ganti Foto #${idx + 1}` : `Pilih Foto #${idx + 1}`;
    }
    if (captionFieldLabel) {
      captionFieldLabel.textContent = `Catatan Foto #${idx + 1} (Opsional)`;
    }
    if (photoCaptionInput) {
      photoCaptionInput.value = slot.caption || "";
    }

    document.querySelectorAll("#filterPresetChips .chip-btn").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.preset === slot.preset);
    });
  }

  document.getElementById("replaceSlotPhotoBtn")?.addEventListener("click", () => {
    pendingUploadSlot = state.selectedSlot;
    singleSlotInput?.click();
  });

  document.getElementById("rotatePhotoBtn")?.addEventListener("click", () => {
    const slot = state.slots[state.selectedSlot];
    slot.rotation = (slot.rotation + 90) % 360;
    scheduleRender();
  });

  document.getElementById("flipPhotoBtn")?.addEventListener("click", () => {
    const slot = state.slots[state.selectedSlot];
    slot.flipH = !slot.flipH;
    scheduleRender();
  });

  zoomRange?.addEventListener("input", () => {
    const slot = state.slots[state.selectedSlot];
    slot.zoom = parseFloat(zoomRange.value);
    if (zoomVal) zoomVal.textContent = `${slot.zoom.toFixed(2)}×`;
    scheduleRender();
  });

  panXRange?.addEventListener("input", () => {
    const slot = state.slots[state.selectedSlot];
    slot.panX = parseInt(panXRange.value, 10);
    if (panXVal) panXVal.textContent = `${slot.panX}%`;
    scheduleRender();
  });

  panYRange?.addEventListener("input", () => {
    const slot = state.slots[state.selectedSlot];
    slot.panY = parseInt(panYRange.value, 10);
    if (panYVal) panYVal.textContent = `${slot.panY}%`;
    scheduleRender();
  });

  brightRange?.addEventListener("input", () => {
    const slot = state.slots[state.selectedSlot];
    slot.brightness = parseInt(brightRange.value, 10);
    if (brightVal) brightVal.textContent = `${slot.brightness}%`;
    scheduleRender();
  });

  contrastRange?.addEventListener("input", () => {
    const slot = state.slots[state.selectedSlot];
    slot.contrast = parseInt(contrastRange.value, 10);
    if (contrastVal) contrastVal.textContent = `${slot.contrast}%`;
    scheduleRender();
  });

  satRange?.addEventListener("input", () => {
    const slot = state.slots[state.selectedSlot];
    slot.saturate = parseInt(satRange.value, 10);
    if (satVal) satVal.textContent = `${slot.saturate}%`;
    scheduleRender();
  });

  document.querySelectorAll("#filterPresetChips .chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      const presetKey = chip.dataset.preset || "normal";
      const preset = FILTER_PRESETS[presetKey] || FILTER_PRESETS.normal;
      const slot = state.slots[state.selectedSlot];
      slot.preset = presetKey;
      slot.brightness = preset.brightness;
      slot.contrast = preset.contrast;
      slot.saturate = preset.saturate;
      syncInspectorToSelectedSlot();
      scheduleRender();
    });
  });

  document.getElementById("swapNextPhotoBtn")?.addEventListener("click", () => {
    const tpl = getActiveTemplate();
    const a = state.selectedSlot;
    const b = (a + 1) % tpl.photoCount;
    const temp = { ...state.slots[a], index: b };
    state.slots[a] = { ...state.slots[b], index: a };
    state.slots[b] = temp;
    state.selectedSlot = b;
    renderPhotoSlotsUI();
    syncInspectorToSelectedSlot();
    scheduleRender();
    showToast(`Urutan Foto #${a + 1} ditukar dengan Foto #${b + 1}`);
  });

  document.getElementById("resetPhotoEditBtn")?.addEventListener("click", () => {
    const slot = state.slots[state.selectedSlot];
    slot.zoom = 1;
    slot.panX = 0;
    slot.panY = 0;
    slot.rotation = 0;
    slot.flipH = false;
    slot.preset = "normal";
    slot.brightness = 100;
    slot.contrast = 100;
    slot.saturate = 100;
    syncInspectorToSelectedSlot();
    scheduleRender();
    showToast(`Pengaturan Foto #${state.selectedSlot + 1} direset`);
  });

  // Kontrol Input Teks
  const kickerInput = document.getElementById("kickerInput");
  const titleInput = document.getElementById("titleInput");
  const subtitleInput = document.getElementById("subtitleInput");
  const authorInput = document.getElementById("authorInput");
  const ctaInput = document.getElementById("ctaInput");
  const showSlideNumCheck = document.getElementById("showSlideNumCheck");
  const showSwipeHintCheck = document.getElementById("showSwipeHintCheck");

  function syncTextInputs() {
    if (kickerInput) kickerInput.value = state.text.kicker;
    if (titleInput) titleInput.value = state.text.title;
    if (subtitleInput) subtitleInput.value = state.text.subtitle;
    if (authorInput) authorInput.value = state.text.author;
    if (ctaInput) ctaInput.value = state.text.cta;
    if (showSlideNumCheck) showSlideNumCheck.checked = state.text.showSlideNum;
    if (showSwipeHintCheck) showSwipeHintCheck.checked = state.text.showSwipeHint;
  }

  kickerInput?.addEventListener("input", () => {
    state.text.kicker = kickerInput.value;
    scheduleRender();
  });
  titleInput?.addEventListener("input", () => {
    state.text.title = titleInput.value;
    scheduleRender();
  });
  subtitleInput?.addEventListener("input", () => {
    state.text.subtitle = subtitleInput.value;
    scheduleRender();
  });
  authorInput?.addEventListener("input", () => {
    state.text.author = authorInput.value;
    scheduleRender();
  });
  ctaInput?.addEventListener("input", () => {
    state.text.cta = ctaInput.value;
    scheduleRender();
  });
  photoCaptionInput?.addEventListener("input", () => {
    state.slots[state.selectedSlot].caption = photoCaptionInput.value;
    scheduleRender();
  });
  showSlideNumCheck?.addEventListener("change", () => {
    state.text.showSlideNum = showSlideNumCheck.checked;
    scheduleRender();
  });
  showSwipeHintCheck?.addEventListener("change", () => {
    state.text.showSwipeHint = showSwipeHintCheck.checked;
    scheduleRender();
  });

  // Kontrol Gaya Kanvas & Palet Tema
  const canvasThemeGrid = document.getElementById("canvasThemeGrid");
  const customBgColor = document.getElementById("customBgColor");
  const customBgDot = document.getElementById("customBgDot");
  const customAccentColor = document.getElementById("customAccentColor");
  const customAccentDot = document.getElementById("customAccentDot");

  function renderCanvasThemeButtons() {
    if (!canvasThemeGrid) return;
    canvasThemeGrid.textContent = "";
    CANVAS_THEMES.forEach((th) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = state.style.themeId === th.id && !state.style.customBg;
      btn.className = `theme-swatch-btn${isActive ? " active" : ""}`;

      const dot = document.createElement("span");
      dot.className = "theme-preview-dot";
      dot.style.background = `linear-gradient(135deg, ${th.bg}, ${th.accent})`;

      const lbl = document.createElement("span");
      lbl.textContent = th.name;

      btn.append(dot, lbl);
      btn.addEventListener("click", () => {
        state.style.themeId = th.id;
        state.style.customBg = "";
        state.style.customAccent = "";
        syncCustomColorDots();
        renderCanvasThemeButtons();
        scheduleRender();
      });
      canvasThemeGrid.appendChild(btn);
    });
    syncCustomColorDots();
  }

  function syncCustomColorDots() {
    const resolved = getResolvedCanvasTheme();
    if (customBgDot) customBgDot.style.background = resolved.bg;
    if (customAccentDot) customAccentDot.style.background = resolved.accent;
    if (customBgColor) customBgColor.value = resolved.bg;
    if (customAccentColor) customAccentColor.value = resolved.accent;
  }

  customBgColor?.addEventListener("input", () => {
    state.style.customBg = customBgColor.value;
    syncCustomColorDots();
    renderCanvasThemeButtons();
    scheduleRender();
  });

  customAccentColor?.addEventListener("input", () => {
    state.style.customAccent = customAccentColor.value;
    syncCustomColorDots();
    scheduleRender();
  });

  setupSegmentedTabs("fontStyleSeg", (btn) => {
    state.style.fontMode = btn.dataset.font || "modern";
    scheduleRender();
  });

  const radiusRange = document.getElementById("radiusRange");
  const radiusVal = document.getElementById("radiusVal");
  radiusRange?.addEventListener("input", () => {
    state.style.radius = parseInt(radiusRange.value, 10);
    if (radiusVal) radiusVal.textContent = `${state.style.radius} px`;
    scheduleRender();
  });

  const gapRange = document.getElementById("gapRange");
  const gapVal = document.getElementById("gapVal");
  gapRange?.addEventListener("input", () => {
    state.style.marginScale = parseInt(gapRange.value, 10);
    if (gapVal) gapVal.textContent = `${state.style.marginScale} px`;
    scheduleRender();
  });

  const photoShadowCheck = document.getElementById("photoShadowCheck");
  photoShadowCheck?.addEventListener("change", () => {
    state.style.shadow = photoShadowCheck.checked;
    scheduleRender();
  });

  const canvasGrainCheck = document.getElementById("canvasGrainCheck");
  canvasGrainCheck?.addEventListener("change", () => {
    state.style.grain = canvasGrainCheck.checked;
    scheduleRender();
  });

  // Navigasi panah keyboard untuk geser slide
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowLeft") {
      goToSlide(state.currentSlide - 1);
    } else if (e.key === "ArrowRight") {
      goToSlide(state.currentSlide + 1);
    } else if (e.key === "Escape" && studioPopover && !studioPopover.hidden) {
      setStudioOpen(false);
    }
  });

  // =========================================================================
  // 11. EKSPOR PNG RESOLUSI PENUH (PER SLIDE, SEMUA SLIDE, ATAU PANORAMA UTUH)
  // =========================================================================
  function triggerCanvasDownload(canvas, filename) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve();
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        resolve();
      }, "image/png");
    });
  }

  document.getElementById("downloadCurrentSlideBtn")?.addEventListener("click", async () => {
    const tpl = getActiveTemplate();
    const { w, h } = getCanvasDimensions();
    const outCanvas = document.createElement("canvas");
    renderSingleSlideToCanvas(outCanvas, state.currentSlide, true);
    const fname = `ig-${w}x${h}-${tpl.id}-slide-0${state.currentSlide + 1}.png`;
    await triggerCanvasDownload(outCanvas, fname);
    showToast(`Slide ${state.currentSlide + 1} (${w}×${h} px) diunduh!`);
  });

  document.getElementById("downloadAllSlidesBtn")?.addEventListener("click", async () => {
    const tpl = getActiveTemplate();
    const { w, h } = getCanvasDimensions();
    showToast(`Menyiapkan ${tpl.slideCount} slide IG (${w}×${h} px)...`);
    const outCanvas = document.createElement("canvas");
    for (let i = 0; i < tpl.slideCount; i++) {
      renderSingleSlideToCanvas(outCanvas, i, true);
      await triggerCanvasDownload(outCanvas, `ig-${w}x${h}-${tpl.id}-slide-0${i + 1}.png`);
      await new Promise((r) => setTimeout(r, 260));
    }
    showToast(`Seluruh ${tpl.slideCount} slide (${w}×${h} px) selesai diunduh!`);
  });

  document.getElementById("downloadStripBtn")?.addEventListener("click", async () => {
    const tpl = getActiveTemplate();
    const { w, h } = getCanvasDimensions();
    const stripCanvas = document.createElement("canvas");
    stripCanvas.width = w * tpl.slideCount;
    stripCanvas.height = h;
    const sctx = stripCanvas.getContext("2d");

    const single = document.createElement("canvas");
    for (let i = 0; i < tpl.slideCount; i++) {
      renderSingleSlideToCanvas(single, i, true);
      sctx.drawImage(single, i * w, 0);
    }

    await triggerCanvasDownload(stripCanvas, `ig-${w * tpl.slideCount}x${h}-${tpl.id}-panorama.png`);
    showToast(`Panorama utuh (${w * tpl.slideCount}×${h} px) berhasil diunduh!`);
  });

  // =========================================================================
  // 12. INISIALISASI AWAL STUDIO
  // =========================================================================
  syncRatioUi();
  syncTextInputs();
  renderCanvasThemeButtons();
  rebuildCarouselSlideDom();
  renderTemplateCards();
  renderPhotoSlotsUI();
  syncInspectorToSelectedSlot();
  updateCarouselPosition();
  renderAllCanvasesNow();
})();
