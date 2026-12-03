'use strict';

/* =====================================================================
   MAMIAGRO — script.js
   Daftar isi:
   1. DATA (mudah diedit)
   2. HELPER & ELEMEN UMUM
   3. NAVIGASI
   4. MODAL
   5. KATALOG PRODUK
   6. TIM
   7. REVEAL SAAT SCROLL
   8. GERAK HERO (GSAP + ScrollTrigger)
   9. 3D TRAKTOR (Three.js)
   ===================================================================== */


/* =====================================================================
   1. DATA (mudah diedit)
   ===================================================================== */

// Teks kartu (nama, kategori, harga, deskripsi) dan GAMBAR sekarang ada di index.html.
// Di sini hanya data tambahan untuk jendela detail.

const CONTACT_EMAIL = 'mamiagro20@gmail.com'; // ganti dengan email kelompok

// kunci = data-id produk di index.html
const PRODUCTS = {
  1: {
    pros: ['Mata pisau tajam dan tahan lama', 'Pegangan anti selip', 'Ringan untuk kerja panjang'],
    specs: [
      ['Bahan', 'Baja karbon, gagang polimer'],
      ['Kegunaan', 'Penyadapan batang karet'],
      ['Perawatan', 'Asah berkala, lap kering']
    ]
  },
  2: {
    pros: ['Baja karbon kuat', 'Sambungan gagang kokoh', 'Jangkauan tinggi'],
    specs: [
      ['Bahan', 'Mata baja, gagang aluminium'],
      ['Kegunaan', 'Panen tandan dan pangkas pelepah'],
      ['Perawatan', 'Asah dan beri pelumas sambungan']
    ]
  },
  3: {
    pros: ['Bilah lebar yang efisien', 'Mudah diasah', 'Cocok untuk pohon muda'],
    specs: [
      ['Bahan', 'Baja tempa, gagang kayu'],
      ['Kegunaan', 'Panen sawit muda, bersih piringan'],
      ['Perawatan', 'Asah, simpan kering']
    ]
  },
  4: {
    pros: ['Bilah seimbang', 'Sarung pelindung', 'Serbaguna'],
    specs: [
      ['Bahan', 'Baja karbon, gagang kayu'],
      ['Kegunaan', 'Membuka jalur, bersih semak'],
      ['Perawatan', 'Asah, olesi minyak tipis']
    ]
  },
  5: {
    pros: ['Potongan rapi', 'Pengunci aman', 'Genggaman nyaman'],
    specs: [
      ['Bahan', 'Baja tahan karat'],
      ['Kegunaan', 'Pangkas ranting dan bibit'],
      ['Perawatan', 'Bersihkan getah setelah dipakai']
    ]
  },
  6: {
    pros: ['Tenaga besar', 'Implemen bisa diganti', 'Cocok untuk lahan luas'],
    specs: [
      ['Jenis', 'Traktor roda empat'],
      ['Kegunaan', 'Olah tanah, angkut, tarik implemen'],
      ['Layanan', 'Konsultasi pemilihan implemen']
    ]
  }
};

// urutan = urutan kartu anggota di index.html (nama, peran, foto ada di HTML)
const TEAM = [
  {
    bio: 'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',
    tasks: ['Menyusun rencana dan pembagian tugas', 'Mengawasi kemajuan proyek'],
    skills: ['Manajemen proyek', 'Komunikasi'],
    links: [] // contoh: [{label: 'LinkedIn', url: 'https://...'}]
  },
  {
    bio: 'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',
    tasks: ['Membangun struktur HTML dan CSS', 'Menghubungkan interaksi JavaScript'],
    skills: ['HTML', 'CSS', 'JavaScript'],
    links: []
  },
  {
    bio: 'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',
    tasks: ['Merancang tata letak dan palet warna', 'Menyiapkan aset gambar'],
    skills: ['UI/UX', 'Desain visual'],
    links: []
  },
  {
    bio: 'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',
    tasks: ['Menulis dokumentasi dan README', 'Mencatat hasil uji dan kontribusi'],
    skills: ['Dokumentasi', 'Pengujian'],
    links: []
  }
];


/* =====================================================================
   2. HELPER & ELEMEN UMUM
   ===================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');

const gmail = (subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// HP -> mailto: (langsung membuka aplikasi email/Gmail di HP); desktop -> Gmail di web
const isMobile = /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent)
  || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));

const askUrl = name => {
  const subject = 'Tanya produk: ' + name;
  const body = `Halo MAMIAGRO,\n\nSaya ingin bertanya tentang produk: ${name}.\n\nTerima kasih.`;
  return isMobile
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : gmail(subject, body);
};

// di desktop dibuka di tab baru; di HP tidak perlu tab baru
const askAttrs = isMobile ? '' : 'target="_blank" rel="noopener"';

const syncLock = () => document.body.classList.toggle('lock', !modal.hidden);


/* =====================================================================
   3. NAVIGASI
   ===================================================================== */

const nav = $('#nav');
const menu = $('#menu');
const burger = $('#burger');

addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), {passive: true});

burger.onclick = () => {
  const o = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', o);
};

menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }
});

// scroll-spy: tandai link menu sesuai section yang sedang tampil
const links = [...menu.querySelectorAll('a:not(.cta)')];

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }
}), {rootMargin: '-45% 0px -50% 0px'});

document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));


/* =====================================================================
   4. MODAL
   ===================================================================== */

const modal = $('#modal');
const mBody = $('#mBody');
let lastFocus;

function showModal(html) {
  lastFocus = document.activeElement;
  mBody.innerHTML = html;
  modal.querySelector('.box').scrollTop = 0;
  modal.hidden = false;
  syncLock();
  requestAnimationFrame(() => modal.classList.add('open'));
  $('#mClose').focus();
}

function closeModal() {
  modal.classList.remove('open');
  setTimeout(() => {
    modal.hidden = true;
    syncLock();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }, 250);
}

$('#mClose').onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });


/* =====================================================================
   5. KATALOG PRODUK
   (kartu dan gambar ada di index.html; JS hanya filter, cari, dan detail)
   ===================================================================== */

const grid = $('#grid');
const q = $('#q');
const chips = $('#chips');
const emptyMsg = $('#empty');
const cards = [...grid.querySelectorAll('.card')];
const cats = ['Semua', ...new Set(cards.map(c => c.dataset.cat))];
let curCat = 'Semua';

chips.innerHTML = cats
  .map(c => `<button class="chip" aria-pressed="${c === 'Semua'}" data-c="${c}">${c}</button>`)
  .join('');

// tautan "Tanya Produk" tiap kartu
cards.forEach(c => {
  const a = c.querySelector('.ask');
  a.href = askUrl(c.querySelector('h3').textContent);
  if (isMobile) a.removeAttribute('target');
});

function render() {
  const t = q.value.trim().toLowerCase();
  let n = 0;

  cards.forEach(c => {
    const teks = c.querySelector('h3').textContent + ' ' + c.querySelector('.desc').textContent;
    const ok = (curCat === 'Semua' || c.dataset.cat === curCat) && teks.toLowerCase().includes(t);
    c.hidden = !ok;
    if (ok) c.style.animationDelay = (n++ * 70) + 'ms';
  });

  chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.c === curCat));
  emptyMsg.hidden = n > 0;
}

chips.onclick = e => {
  const b = e.target.closest('.chip');
  if (b) { curCat = b.dataset.c; render(); }
};

q.oninput = render;

document.querySelectorAll('footer a[data-cat]').forEach(a => a.addEventListener('click', () => {
  curCat = a.dataset.cat;
  q.value = '';
  render();
}));

render();

grid.onclick = e => {
  const b = e.target.closest('[data-d]');
  if (!b) return;

  const card = b.closest('.card');
  const d = PRODUCTS[card.dataset.id];
  const name = card.querySelector('h3').textContent;
  const desc = card.querySelector('.desc').textContent;
  const price = +card.dataset.price;
  const img = card.querySelector('.pimg img');
  const icon = card.querySelector('.pimg svg').outerHTML;

  showModal(`<div class="pm"><div class="pm-visual">${img ? `<img src="${img.getAttribute('src')}" alt="${name}">` : ''}<span class="tag">${card.dataset.cat}</span>${icon}</div>
   <div class="pm-info"><h3 id="mTitle">${name}</h3><p>${desc}</p>
   <h4>Keunggulan</h4><ul class="check">${d.pros.map(x => `<li>${x}</li>`).join('')}</ul>
   <h4>Spesifikasi</h4><dl class="spec">${d.specs.map(s => `<dt>${s[0]}</dt><dd>${s[1]}</dd>`).join('')}</dl>
   <div class="pm-foot"><div><small>Harga simulasi</small><strong>${rupiah(price)}</strong></div>
   <a class="btn primary" href="${askUrl(name)}" ${askAttrs}>Tanya via Email</a></div>
   <p class="note">Harga hanya simulasi dan dapat berubah.</p></div></div>`);
};


/* =====================================================================
   6. TIM
   (kartu, nama, peran, dan foto ada di index.html; JS hanya jendela profil)
   ===================================================================== */

$('#teamGrid').onclick = e => {
  const c = e.target.closest('[data-m]');
  if (!c) return;

  const card = c.closest('.member');
  const i = +card.dataset.m;
  const m = TEAM[i];
  const name = card.querySelector('.mname').textContent;
  const role = card.querySelector('.role').textContent;
  const color = card.querySelector('.ph').style.getPropertyValue('--c');
  const img = card.querySelector('.ph img');

  showModal(`<div class="pm"><div class="pm-visual tp" style="--c:${color}"><span class="big" aria-hidden="true">0${i + 1}</span>
   ${img ? `<img src="${img.getAttribute('src')}" alt="Foto ${name}">` : ''}</div>
   <div class="pm-info"><h3 id="mTitle">${name}</h3><p class="role">${role}</p><p>${m.bio}</p>
   <h4>Fokus kerja</h4><ul class="check">${m.tasks.map(x => `<li>${x}</li>`).join('')}</ul>
   <h4>Keahlian</h4><div class="sk">${m.skills.map(x => `<span>${x}</span>`).join('')}</div>
   ${m.links.length ? `<div class="pm-foot">${m.links.map(l => `<a class="btn ghost" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>` : ''}</div></div>`);
};


/* =====================================================================
   7. REVEAL SAAT SCROLL
   ===================================================================== */

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('in');
  io.unobserve(el);
  setTimeout(() => el.style.transitionDelay = '', 1200);
}), {threshold: .15});

document.querySelectorAll('.reveal').forEach(el => io.observe(el));


/* =====================================================================
   8. GERAK HERO (GSAP + ScrollTrigger; tetap jalan tanpa GSAP)
   ===================================================================== */

const HERO = {intro: reduce ? 1 : 0, cam: reduce ? 1 : 0, scroll: 0};

(function heroMotion() {
  if (reduce) return;

  // refresh di tengah halaman: browser mengembalikan posisi scroll,
  // jadi hero sudah di luar layar. Intro dilewati, langsung ke keadaan akhir.
  const restored = scrollY > 80;

  // cadangan sederhana bila GSAP tidak termuat
  if (!window.gsap) {
    if (restored) {
      HERO.intro = 1;
      HERO.cam = 1;
      return;
    }
    const t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 3000, 1);
      HERO.intro = 1 - Math.pow(1 - Math.min(p * 1.1, 1), 3);
      HERO.cam = HERO.intro;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    return;
  }

  // pecah judul jadi per kata
  const h1 = $('.hero h1');
  h1.innerHTML = h1.textContent.trim().split(/\s+/)
    .map(w => `<span class="w"><span>${w}</span></span>`)
    .join(' ');

  // animasi masuk teks hero
  const tl = gsap.timeline({defaults: {ease: 'power3.out'}, delay: .15});
  tl.from('.hero .kicker', {y: 20, opacity: 0, duration: .7, clearProps: 'all'})
    .from('.hero h1 .w > span', {yPercent: 115, duration: .9, stagger: .07, clearProps: 'all'}, '-=.4')
    .from('.hero .lead', {y: 24, opacity: 0, duration: .8, clearProps: 'all'}, '-=.5')
    .from('.hero .btn', {y: 20, opacity: 0, duration: .7, stagger: .12, clearProps: 'all'}, '-=.5');

  if (restored) {
    // lompat ke akhir animasi, tanpa efek yang setengah jadi
    tl.progress(1);
    HERO.intro = 1;
    HERO.cam = 1;
  } else {
    // progres intro traktor & kamera
    gsap.to(HERO, {intro: 1, duration: 3.2, ease: 'power3.out', delay: .3});
    gsap.to(HERO, {cam: 1, duration: 2.4, ease: 'power3.out'});
  }

  // efek scroll
  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: self => HERO.scroll = self.progress
    });
    gsap.to('.hero-copy', {
      yPercent: -14, opacity: .15, ease: 'none',
      scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}
    });

    // hitung ulang posisi setelah semua gambar/font selesai dimuat
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();


/* =====================================================================
   9. 3D TRAKTOR (Three.js)
   ===================================================================== */

(function hero3D() {
  const stage = $('#stage');
  const loader = $('#loader');
  const fb = $('#fallback');

  const showFallback = msg => {
    loader.classList.add('done');
    fb.hidden = false;
    const p = fb.querySelector('p');
    if (p && msg) p.textContent = msg;
    if (msg) console.warn('[MAMIAGRO 3D]', msg);
  };

  if (!window.THREE) {
    return showFallback('Library Three.js gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.');
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
  } catch (e) {
    return showFallback('Browser atau perangkat ini tidak mendukung WebGL.');
  }

  try {
    init();
  } catch (e) {
    console.error('[MAMIAGRO 3D]', e);
    showFallback('Tampilan 3D gagal disusun (' + e.message + ').');
  }

  function init() {
    const V3 = THREE.Vector3;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    /* ---------- renderer, scene, kamera ---------- */
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .9;
    stage.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(32, 1, .1, 100);

    /* ---------- environment: studio netral, pantulan softbox seperti foto produk ---------- */
    (function env() {
      const pm = new THREE.PMREMGenerator(renderer);
      const es = new THREE.Scene();
      const geo = new THREE.SphereGeometry(20, 32, 16);
      const cols = [];
      const lo = new THREE.Color(0x060606);
      const hi = new THREE.Color(0x4d5258);
      const c = new THREE.Color();
      const pos = geo.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        c.copy(lo).lerp(hi, Math.pow((pos.getY(i) / 20 + 1) / 2, .8));
        cols.push(c.r, c.g, c.b);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      es.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.BackSide})));

      const panel = (w, h, p, k, col) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide})
        );
        m.position.set(...p);
        m.lookAt(0, 0, 0);
        es.add(m);
      };
      panel(16, 7, [0, 13, 0], 5, 0xffffff);
      panel(3, 10, [-12, 4, 2], 3.5, 0xffffff);
      panel(3, 10, [12, 4, 2], 3.5, 0xffffff);
      panel(10, 3, [-6, 3, -12], 2.5, 0xdfeaff);
      panel(12, 4, [0, 5, 13], 1.8, 0xfff2e0);

      scene.environment = pm.fromScene(es, .03).texture;
      pm.dispose();
    })();

    /* ---------- pencahayaan & lantai ---------- */
    scene.add(new THREE.HemisphereLight(0xffffff, 0x101010, .2));

    const sun = new THREE.DirectionalLight(0xfff0dc, 1.5);
    sun.position.set(6, 9, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -.0003;
    sun.shadow.normalBias = .025;
    Object.assign(sun.shadow.camera, {left: -8, right: 8, top: 8, bottom: -8});
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdfe8ff, .35);
    fill.position.set(-7, 4, 6);
    scene.add(fill);

    const rimC = new THREE.DirectionalLight(0xcfe3ff, .9);
    rimC.position.set(-6, 4, -5);
    scene.add(rimC);

    const rimO = new THREE.DirectionalLight(0xE69A42, .45);
    rimO.position.set(6, 2, -6);
    scene.add(rimO);

    const ground = new THREE.Mesh(new THREE.CircleGeometry(10, 48), new THREE.ShadowMaterial({opacity: .55}));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const pivot = new THREE.Group();
    scene.add(pivot);

    /* ---------- tekstur prosedural (canvas, tanpa file gambar) ---------- */
    const cv = (w, h) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h || w;
      return c;
    };

    const tex = (c, srgb) => {
      const t = new THREE.CanvasTexture(c);
      if (srgb) t.encoding = THREE.sRGBEncoding;
      t.anisotropy = maxAniso;
      return t;
    };

    function noiseTex(n, rx, ry, amp) {
      const c = cv(n);
      const x = c.getContext('2d');
      const d = x.createImageData(n, n);
      for (let i = 0; i < n * n; i++) {
        const v = 128 + (Math.random() - .5) * amp * 255;
        d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v;
        d.data[i * 4 + 3] = 255;
      }
      x.putImageData(d, 0, 0);
      const t = tex(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(rx, ry);
      return t;
    }

    function decalTex() {
      const c = cv(1024, 256);
      const x = c.getContext('2d');
      x.font = '800 130px Georgia, serif';
      x.fillStyle = '#F5F5EF';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText('MAMIAGRO', 512, 90);
      x.fillStyle = '#A8D66D';
      x.fillRect(150, 165, 724, 8);
      x.font = '700 42px Arial, sans-serif';
      x.fillStyle = '#F5F5EF';
      x.fillText('POWERING EVERY STEP', 512, 215);
      return tex(c, true);
    }

    function grilleTex() {
      const c = cv(256);
      const x = c.getContext('2d');
      x.fillStyle = '#0a0a0a';
      x.fillRect(0, 0, 256, 256);
      x.strokeStyle = '#2b2b2b';
      x.lineWidth = 3;
      for (let i = 0; i < 256; i += 16) {
        x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke();
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke();
      }
      x.strokeStyle = '#8c9094';
      x.lineWidth = 8;
      x.strokeRect(4, 4, 248, 248);
      return tex(c, true);
    }

    function sidewallTex() {
      const c = cv(1024);
      const x = c.getContext('2d');
      x.translate(512, 512);
      x.fillStyle = 'rgba(150,150,150,.75)';
      x.font = '700 46px Arial, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      const txt = 'MAMIAGRO  RADIAL AGRI  18.4R34  TUBELESS  ';
      const n = txt.length;
      for (let i = 0; i < n; i++) {
        x.save();
        x.rotate(i / n * Math.PI * 2);
        x.fillText(txt[i], 0, -400);
        x.restore();
      }
      x.strokeStyle = 'rgba(150,150,150,.4)';
      x.lineWidth = 5;
      x.beginPath();
      x.arc(0, 0, 330, 0, 7);
      x.stroke();
      return tex(c);
    }

    function warnTex() {
      const c = cv(128);
      const x = c.getContext('2d');
      x.fillStyle = '#f5c400';
      x.beginPath();
      x.moveTo(64, 10);
      x.lineTo(120, 112);
      x.lineTo(8, 112);
      x.closePath();
      x.fill();
      x.fillStyle = '#111';
      x.font = '800 64px Arial';
      x.textAlign = 'center';
      x.fillText('!', 64, 98);
      return new THREE.CanvasTexture(c);
    }

    function blobTex() {
      const c = cv(128);
      const x = c.getContext('2d');
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(0,0,0,.85)');
      g.addColorStop(.6, 'rgba(0,0,0,.35)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }

    /* ---------- helper bentuk ---------- */
    function rrShape(w, h, r) {
      const s = new THREE.Shape();
      const x = -w / 2;
      const y = -h / 2;
      s.moveTo(x + r, y);
      s.lineTo(x + w - r, y);
      s.quadraticCurveTo(x + w, y, x + w, y + r);
      s.lineTo(x + w, y + h - r);
      s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      s.lineTo(x + r, y + h);
      s.quadraticCurveTo(x, y + h, x, y + h - r);
      s.lineTo(x, y + r);
      s.quadraticCurveTo(x, y, x + r, y);
      return s;
    }

    function rbox(w, h, d, r, mat) {
      const b = Math.min(.03, r * .5);
      const geo = new THREE.ExtrudeGeometry(
        rrShape(w - 2 * b, h - 2 * b, Math.max(r - b, .001)),
        {depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 6}
      );
      geo.translate(0, 0, -(d - 2 * b) / 2);
      return new THREE.Mesh(geo, mat);
    }

    /* ---------- traktor modern berkabin ---------- */
    function buildTractor() {
      const tr = new THREE.Group();
      const g = new THREE.Group();
      tr.add(g);
      tr.userData = {body: g, wheels: [], amber: null};

      /* -- material -- */
      const P = o => new THREE.MeshPhysicalMaterial(o);
      const S = o => new THREE.MeshStandardMaterial(o);

      const red = P({color: 0xa8111a, metalness: .15, roughness: .38, clearcoat: .55, clearcoatRoughness: .12, envMapIntensity: .55});
      const redDS = red.clone();
      redDS.side = THREE.DoubleSide;
      const redD = P({color: 0x5e090f, metalness: .2, roughness: .45, clearcoat: .4, envMapIntensity: .5});
      const black = S({color: 0x111111, roughness: .7, metalness: .1});
      const metalB = S({color: 0x1a1a1a, roughness: .45, metalness: .7});
      const grey = S({color: 0x8f9396, roughness: .5, metalness: .6});
      const chrome = S({color: 0xf0f0f0, roughness: .1, metalness: 1});
      const rubber = S({
        color: 0x101012, roughness: .95, metalness: 0, envMapIntensity: .25,
        bumpMap: noiseTex(128, 22, 2, .9), bumpScale: .8, side: THREE.DoubleSide
      });
      const silver = P({
        color: 0xa9aeb3, metalness: 1, roughness: .34, envMapIntensity: .8,
        roughnessMap: noiseTex(64, 4, 4, .25), clearcoat: .3
      });
      const glass = P({
        color: 0x9cc7d6, metalness: 0, roughness: .02, transparent: true, opacity: .18,
        side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.1
      });
      const lamp = S({color: 0xffffff, emissive: 0xfff0c0, emissiveIntensity: 1.6});
      const amber = S({color: 0xff9d2e, emissive: 0xff8a00, emissiveIntensity: 1.5});
      const tail = S({color: 0xff3b1f, emissive: 0xff2a0a, emissiveIntensity: 1.0});
      const lens = P({color: 0xffffff, transparent: true, opacity: .25, roughness: .02, metalness: 0, clearcoat: 1});
      tr.userData.amber = amber;

      /* -- helper penempatan -- */
      const put = (m, x, y, z, par = g) => {
        m.position.set(x, y, z);
        m.castShadow = m.receiveShadow = true;
        par.add(m);
        return m;
      };

      const rb = (w, h, d, r, mat, x, y, z) => put(rbox(w, h, d, r, mat), x, y, z);

      const bx = (w, h, d, mat, x, y, z) =>
        put(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z);

      const cyl = (rt, rb2, h, mat, x, y, z, ax) => {
        const m = put(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb2, h, 28), mat), x, y, z);
        if (ax === 'x') m.rotation.z = Math.PI / 2;
        if (ax === 'z') m.rotation.x = Math.PI / 2;
        return m;
      };

      const bar = (a, b, r, mat) => {
        const va = new V3(...a);
        const d = new V3(...b).sub(va);
        const len = d.length();
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
        m.position.copy(va).addScaledVector(d, .5);
        m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize());
        m.castShadow = true;
        g.add(m);
        return m;
      };

      const plane = (w, h, mat, x, y, z, ry) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        m.position.set(x, y, z);
        m.rotation.y = ry || 0;
        g.add(m);
        return m;
      };

      /* -- sasis & blok mesin -- */
      rb(2.7, .6, .9, .06, metalB, 2.1, 1.2, 0);
      rb(.4, .35, 1.5, .05, metalB, 2.6, .85, 0);
      rb(1.5, .9, .95, .1, red, -.8, 1.2, 0);
      rb(.4, .4, 1.5, .05, metalB, -.8, 1.15, 0);

      [1, -1].forEach(s => {
        rb(.55, .7, .45, .08, black, 1.5, 1.1, s * .72);
        bar([1.9, 1.1, s * .5], [2.4, .95, s * .5], .04, chrome);
        bar([1.7, 1.45, s * .46], [2.2, 1.0, s * .46], .035, black);
        cyl(.09, .09, .3, grey, 2.0, 1.0, s * .55, 'z');
      });

      /* -- kap mesin -- */
      const hs = new THREE.Shape();
      hs.moveTo(1.15, 1.5);
      hs.lineTo(3.1, 1.5);
      hs.lineTo(3.2, 1.8);
      hs.quadraticCurveTo(3.25, 2.15, 3.0, 2.32);
      hs.lineTo(1.25, 2.7);
      hs.lineTo(1.15, 2.7);
      hs.lineTo(1.15, 1.5);
      const hg = new THREE.ExtrudeGeometry(hs, {
        depth: .84, bevelEnabled: true, bevelThickness: .08, bevelSize: .06, bevelSegments: 5, curveSegments: 12
      });
      hg.translate(0, 0, -.42);
      put(new THREE.Mesh(hg, red), 0, 0, 0);

      /* -- decal, ventilasi, dan garis sambungan di sisi kap -- */
      const dm = new THREE.MeshBasicMaterial({
        map: decalTex(), transparent: true, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false
      });
      const seam = S({color: 0x2a0408, roughness: .9});

      [1, -1].forEach(s => {
        const d = plane(1.3, .325, dm, 2.1, 2.05, s * .505);
        if (s < 0) d.rotation.y = Math.PI;
        for (let i = 0; i < 4; i++) {
          const v = bx(.28, .03, .012, black, 2.85 - i * .02, 1.85 + i * .08, s * .505);
          v.rotation.z = .5;
        }
        bx(.012, 1.0, .012, seam, 1.62, 2.1, s * .505);
        bx(1.9, .012, .012, seam, 2.15, 1.64, s * .505);
        bx(1.5, .012, .012, seam, 1.95, 2.45, s * .505).rotation.z = .2;
      });

      /* -- grille depan & lampu kap -- */
      rb(.08, .7, .6, .05, black, 3.19, 1.85, 0);
      plane(.52, .62, new THREE.MeshStandardMaterial({map: grilleTex(), roughness: .5, metalness: .5}), 3.235, 1.85, 0, Math.PI / 2);
      cyl(.08, .08, .02, chrome, 3.26, 2.1, 0, 'x');

      [1, -1].forEach(s => {
        rb(.12, .32, .32, .04, black, 3.08, 2.25, s * .28);
        [-.07, .07].forEach(o => {
          cyl(.045, .045, .02, lamp, 3.13, 2.25 + o, s * .28, 'x');
          cyl(.06, .06, .015, lens, 3.145, 2.25 + o, s * .28, 'x');
        });
      });

      /* -- bumper / pemberat depan -- */
      rb(.3, .55, 1.1, .06, metalB, 3.45, 1.05, 0);
      cyl(.05, .05, .25, chrome, 3.66, 1.0, 0, 'x');
      bar([3.1, 1.0, .4], [3.5, .9, .35], .03, black);
      bar([3.1, 1.0, -.4], [3.5, .9, -.35], .03, black);

      /* -- kabin: lantai, atap, kaca, tiang -- */
      rb(2.2, .35, 1.5, .06, red, -.1, 1.55, 0);
      rb(2.4, .16, 1.72, .08, red, -.1, 3.92, 0);
      put(new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.2, 1.45), glass), -.1, 2.65, 0).castShadow = false;

      [[.97, .72], [.97, -.72], [-1.15, .72], [-1.15, -.72]].forEach(([x, z]) => rb(.09, 2.3, .09, .02, black, x, 2.65, z));
      [.72, -.72].forEach(z => {
        bx(.05, 2.2, .05, black, -.1, 2.6, z);
        bx(2.1, .05, .05, black, -.1, 1.85, z);
      });

      /* -- atap: rak, lampu kerja, lampu kuning, stiker peringatan -- */
      rb(.2, .1, 1.3, .05, black, 1.12, 3.86, 0);
      rb(.2, .1, 1.3, .05, black, -1.32, 3.86, 0);
      rb(.6, .1, .5, .04, black, .3, 4.04, 0);
      [-.5, -.2, .2, .5].forEach(z => {
        cyl(.055, .055, .03, lamp, 1.23, 3.86, z, 'x');
        cyl(.055, .055, .03, lamp, -1.43, 3.86, z, 'x');
      });
      cyl(.07, .09, .12, amber, .8, 4.07, .55);
      plane(.2, .2, new THREE.MeshBasicMaterial({map: warnTex(), transparent: true}), -1.205, 3.3, .55, -Math.PI / 2);

      /* -- interior: kursi, dasbor, setir -- */
      rb(.4, .5, 1.2, .06, black, .8, 2.0, 0);
      rb(.55, .14, .55, .06, black, -.5, 1.9, 0);
      cyl(.05, .05, .3, black, -.5, 1.72, 0);
      rb(.12, .85, .5, .06, black, -.8, 2.4, 0).rotation.z = -.1;
      rb(.6, .1, .2, .04, black, -.4, 2.2, .45);
      bar([.7, 2.05, 0], [.45, 2.5, 0], .028, black);

      const swG = new THREE.Group();
      swG.position.set(.4, 2.56, 0);
      swG.rotation.z = .5 + Math.PI / 2;
      g.add(swG);
      const sw = new THREE.Mesh(new THREE.TorusGeometry(.21, .025, 10, 28), black);
      sw.rotation.y = Math.PI / 2;
      swG.add(sw);

      /* -- tangga, pegangan, dan spion di sisi kabin -- */
      [1, -1].forEach(s => {
        bar([.9, 3.2, s * .78], [.9, 3.2, s * 1.22], .025, black);
        rb(.06, .5, .3, .04, black, .9, 3.15, s * 1.3);
        bx(.18, .03, .03, chrome, .5, 2.35, s * .75);
        [.45, .85, 1.25].forEach(y => rb(.32, .05, .36, .02, black, .85, y, s * .98));
        bar([.7, .4, s * .96], [.7, 1.45, s * .96], .03, metalB);
        bar([1.0, .4, s * .96], [1.0, 1.45, s * .96], .03, metalB);
      });

      /* -- knalpot & kabel -- */
      bar([1.0, 2.05, .55], [1.0, 3.0, -.2], .012, black);
      bar([1.05, 2.2, .7], [1.05, 4.1, .7], .05, black);
      cyl(.065, .065, .08, black, 1.05, 4.12, .7);
      cyl(.075, .075, .6, grey, 1.05, 2.5, .7);

      /* -- roda -- */
      function wheel(x, y, z, r, w, n) {
        const wg = new THREE.Group();
        wg.position.set(x, y, z);
        g.add(wg);

        const add = m => {
          m.castShadow = m.receiveShadow = true;
          wg.add(m);
          return m;
        };
        const ri = r * .62;

        // ban (profil lathe)
        const pts = [
          [ri, -w / 2], [r * .9, -w * .5], [r * .96, -w * .46], [r * .985, -w * .38], [r, -w * .22],
          [r, w * .22], [r * .985, w * .38], [r * .96, w * .46], [r * .9, w * .5], [ri, w / 2]
        ].map(p => new THREE.Vector2(p[0], p[1]));
        const tg = new THREE.LatheGeometry(pts, 72);
        tg.rotateX(Math.PI / 2);
        add(new THREE.Mesh(tg, rubber));

        // velg & hub
        const mk = (rd, h, mat) => {
          const m = add(new THREE.Mesh(new THREE.CylinderGeometry(rd, rd, h, 48), mat));
          m.rotation.x = Math.PI / 2;
          return m;
        };
        mk(ri * .98, w * .7, silver);
        mk(ri * .62, w * .76, grey);
        mk(r * .2, w * .82, metalB);
        mk(r * .1, w * .9, chrome);

        [-1, 1].forEach(sd => {
          const t = add(new THREE.Mesh(new THREE.TorusGeometry(ri * .97, w * .025, 8, 56), silver));
          t.position.z = sd * w * .36;
          const t2 = add(new THREE.Mesh(new THREE.TorusGeometry(ri * .55, w * .015, 8, 48), grey));
          t2.position.z = sd * w * .39;
        });

        // baut
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * Math.PI * 2;
          const b = add(new THREE.Mesh(new THREE.CylinderGeometry(r * .026, r * .026, w * .86, 8), chrome));
          b.position.set(Math.cos(a) * r * .3, Math.sin(a) * r * .3, 0);
          b.rotation.x = Math.PI / 2;
        }

        // kembang ban (instanced)
        const lug = rbox(r * .13, r * .17, w * .48, .025, rubber).geometry;
        const im = new THREE.InstancedMesh(lug, rubber, n * 2);
        const o = new THREE.Object3D();
        o.rotation.order = 'ZXY';
        let k = 0;
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2;
          [-1, 1].forEach(sd => {
            o.position.set(Math.cos(a) * r * 1.012, Math.sin(a) * r * 1.012, sd * w * .24);
            o.rotation.set(sd * .55, 0, a);
            o.updateMatrix();
            im.setMatrixAt(k++, o.matrix);
          });
        }
        im.castShadow = true;
        wg.add(im);

        tr.userData.wheels.push({g: wg, r, x, z, w});
      }

      function fender(x, y, z, r, w, mat) {
        const f = put(
          new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 44, 1, true, Math.PI / 2, Math.PI), mat),
          x, y, z
        );
        f.rotation.x = Math.PI / 2;
      }

      [1, -1].forEach(s => {
        // roda belakang + fender + lampu belakang
        wheel(-.8, 1.15, s * 1.0, 1.15, .8, 30);
        fender(-.8, 1.15, s * 1.0, 1.28, .98, redDS);
        rb(.06, .45, .9, .03, grey, -2.08, 1.25, s * 1.0);
        rb(.1, .2, .22, .04, black, -2.1, 1.85, s * .92);
        cyl(.06, .06, .03, tail, -2.17, 1.85, s * .92, 'x');
        cyl(.045, .045, .03, amber, -2.17, 1.85, s * 1.1, 'x');

        // roda depan + fender
        wheel(2.6, .8, s * 1.0, .8, .5, 24);
        fender(2.6, .8, s * 1.0, .9, .62, black);
      });

      /* -- hitch / lengan penarik belakang -- */
      [1, -1].forEach(s => {
        bar([-1.2, .8, s * .3], [-2.4, .75, s * .55], .045, black);
        bar([-1.3, 1.7, s * .75], [-2.0, 1.3, s * .9], .05, grey);
        bar([-2.0, 1.3, s * .9], [-2.1, .8, s * .6], .03, chrome);
        bar([-1.2, 1.6, s * .6], [-1.7, 1.45, s * .8], .06, chrome);
      });
      bar([-1.4, 1.9, 0], [-2.2, 1.45, 0], .04, black);
      rb(.9, .08, .3, .03, black, -2.0, .5, 0);
      cyl(.035, .035, .3, chrome, -1.5, .85, 0, 'x');
      rb(.2, .1, .2, .03, black, -2.5, .55, 0);

      return tr;
    }

    /* ---------- bayangan kontak di bawah traktor & roda ---------- */
    function addContact(tr) {
      const mat = new THREE.MeshBasicMaterial({map: blobTex(), transparent: true, depthWrite: false, opacity: .8});
      const g = tr.userData.body;

      const blob = (sx, sz, x, z) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
        m.scale.set(sx, sz, 1);
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, .02, z);
        g.add(m);
      };

      blob(6.8, 3.6, .6, 0);
      tr.userData.wheels.forEach(w => blob(w.r * 2.6, w.w * 3.2, w.x, w.z));
    }

    /* ---------- skala & posisikan objek di tengah ---------- */
    function frame(obj) {
      const box = new THREE.Box3().setFromObject(obj);
      const s = box.getSize(new V3());
      const c = box.getCenter(new V3());
      const k = 4.7 / Math.max(s.x, s.z);
      obj.scale.setScalar(k);
      obj.position.set(-c.x * k, -box.min.y * k, -c.z * k);
      pivot.add(obj);
    }

    /* ---------- rakit scene ---------- */
    const tractor = buildTractor();
    frame(tractor);
    addContact(tractor);

    const ud = tractor.userData;
    const DRIVE = 8;
    loader.classList.add('done');

    /* ---------- kontrol: drag memutar ---------- */
    let rot = -.55;
    let vel = 0;
    let drag = false;
    let lx = 0;
    let px = 0;
    let py = 0;

    const el = renderer.domElement;
    el.style.touchAction = 'pan-y';
    stage.style.cursor = 'grab';

    el.addEventListener('pointerdown', e => {
      drag = true;
      lx = e.clientX;
      el.setPointerCapture(e.pointerId);
      stage.style.cursor = 'grabbing';
    });

    el.addEventListener('pointermove', e => {
      if (drag) {
        vel = (e.clientX - lx) * .008;
        rot += vel;
        lx = e.clientX;
      }
      const r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - .5;
      py = (e.clientY - r.top) / r.height - .5;
    });

    const up = () => {
      drag = false;
      stage.style.cursor = 'grab';
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    /* ---------- resize ---------- */
    function resize() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      renderer.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    addEventListener('resize', resize);
    resize();

    /* ---------- loop render (berhenti saat tidak terlihat) ---------- */
    let visible = true;
    new IntersectionObserver(e => visible = e[0].isIntersecting).observe(stage);

    let last = 0;

    (function loop(t) {
      requestAnimationFrame(loop);

      // delta waktu: kecepatan putar sama di layar 60/120 Hz.
      // dihitung sebelum cek "visible" supaya tidak ada lonjakan saat kembali terlihat.
      const dt = Math.min((t - last) / 16.67, 3);
      last = t;

      if (!visible) return;

      const e = HERO.intro;
      const ce = HERO.cam;
      const sc = HERO.scroll;

      // traktor masuk dari kiri, roda berputar
      ud.body.position.x = -DRIVE * (1 - e);
      ud.wheels.forEach(w => w.g.rotation.z = -(DRIVE * e) / w.r);

      // lampu kuning berkedip & rim light berputar
      if (!reduce) {
        ud.amber.emissiveIntensity = Math.sin(t * .007) > .2 ? 2.4 : .15;
        rimC.position.set(Math.cos(t * .0004) * 7, 4, -Math.sin(t * .0004) * 6);
      }

      // rotasi (inersia drag + putar otomatis)
      if (!drag) {
        vel *= Math.pow(.95, dt);
        // reduced motion: tetap berputar, tapi sangat pelan
        rot += vel + (reduce ? .0006 : .0025) * dt;
      }
      pivot.rotation.y = rot + sc * 1.3;
      pivot.position.x = sc * 1.4;
      pivot.scale.setScalar(1 - sc * .18);

      // kamera
      const d = (cam.aspect < 1.1 ? 15 : 12) + (1 - ce) * 4;
      cam.position.set(px * 1.0, 3.4 - py * .6 + (1 - ce) * 1.5, d);
      cam.lookAt(0, 1.7, 0);
      renderer.render(scene, cam);
    })(0);
  }
})();


/* =====================================================================
   10. HUBUNGI KAMI (form kirim pesan ke email kelompok)
   Memakai layanan FormSubmit (https://formsubmit.co), tanpa server sendiri.
   Alamat tujuan = CONTACT_EMAIL di bagian 1.
   ===================================================================== */

(function contactForm() {
  const form = $('#contactForm');
  if (!form) return;

  const status = $('#formStatus');
  const send = form.querySelector('button[type="submit"]');
  const mailLink = $('#cEmail');

  // tampilkan alamat email kelompok di sisi kiri
  if (mailLink) {
    mailLink.textContent = CONTACT_EMAIL;
    mailLink.href = 'mailto:' + CONTACT_EMAIL;
  }

  const say = (msg, type) => {
    status.className = 'fstatus ' + (type || '');
    status.textContent = msg;
  };

  // hapus tanda merah saat pengunjung mulai mengetik lagi
  form.addEventListener('input', e => e.target.classList.remove('bad'));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    say('');

    // validasi sederhana
    let firstBad = null;
    form.querySelectorAll('[required]').forEach(f => {
      const ok = f.value.trim() && f.checkValidity();
      f.classList.toggle('bad', !ok);
      if (!ok && !firstBad) firstBad = f;
    });
    if (firstBad) {
      firstBad.focus();
      return say('Mohon lengkapi semua kolom dengan benar.', 'err');
    }

    // bot mengisi kolom jebakan -> pura-pura berhasil
    if (form.elements._honey.value) {
      form.reset();
      return say('Pesan terkirim. Terima kasih!', 'ok');
    }

    // dibuka langsung dari file (file:///...) -> layanan email menolak
    if (location.protocol === 'file:') {
      return say('Form tidak bisa mengirim kalau halaman dibuka dari file langsung. Jalankan lewat Live Server atau hosting dulu (alamat harus diawali http:// atau https://).', 'err');
    }

    const data = new FormData(form);
    data.delete('_honey');
    data.append('_subject', 'MAMIAGRO — ' + data.get('subjek'));
    data.append('_template', 'table');
    data.append('_captcha', 'false');

    send.disabled = true;
    send.textContent = 'Mengirim…';

    try {
      const res = await fetch('https://formsubmit.co/ajax/' + CONTACT_EMAIL, {
        method: 'POST',
        headers: {Accept: 'application/json'},
        body: data
      });
      const json = await res.json().catch(() => ({}));
      console.log('[MAMIAGRO kontak] respons:', res.status, json);

      if (!res.ok || json.success === 'false' || json.success === false) {
        const err = new Error(json.message || 'HTTP ' + res.status);
        err.fromServer = true;
        throw err;
      }

      form.reset();
      say('Pesan terkirim. Terima kasih, tim kami akan membalas lewat email kamu.', 'ok');
    } catch (err) {
      console.warn('[MAMIAGRO kontak]', err);
      const alasan = err.fromServer
        ? 'Server menolak: ' + err.message
        : 'Tidak bisa terhubung ke layanan email (cek internet atau matikan ad blocker).';
      status.className = 'fstatus err';
      status.innerHTML = 'Pesan belum terkirim. ' + alasan +
        '<br>Alternatif: kirim langsung ke <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.';
    } finally {
      send.disabled = false;
      send.textContent = 'Kirim Pesan';
    }
  });
})();
