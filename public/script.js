'use strict';
/* ====== DATA (mudah diedit) ====== */
const CONTACT_EMAIL = 'anakmami@example.com'; // ganti dengan email kelompok
const PRODUCTS = [
 {id:1,name:'Alat Penyadap Karet',cat:'Karet',price:185000,icon:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM12 20v-6',desc:'Pisau sadap ergonomis untuk irisan bersih pada kulit pohon karet, nyaman dipakai berjam-jam.',pros:['Mata pisau tajam dan tahan lama','Pegangan anti selip','Ringan untuk kerja panjang'],specs:[['Bahan','Baja karbon, gagang polimer'],['Kegunaan','Penyadapan batang karet'],['Perawatan','Asah berkala, lap kering']]},
 {id:2,name:'Egrek Panen Sawit',cat:'Sawit',price:420000,icon:'M5 21L17 3M17 3c3 1 4 3 4 6-3 0-5-1-6-3',desc:'Egrek bergagang panjang untuk memotong pelepah dan tandan sawit di pohon tinggi.',pros:['Baja karbon kuat','Sambungan gagang kokoh','Jangkauan tinggi'],specs:[['Bahan','Mata baja, gagang aluminium'],['Kegunaan','Panen tandan dan pangkas pelepah'],['Perawatan','Asah dan beri pelumas sambungan']]},
 {id:3,name:'Dodos Sawit',cat:'Sawit',price:260000,icon:'M4 20l9-9M13 11l5-7 2 2-7 5M3 21l2-2',desc:'Dodos untuk memanen tandan sawit muda dan membersihkan piringan pohon.',pros:['Bilah lebar yang efisien','Mudah diasah','Cocok untuk pohon muda'],specs:[['Bahan','Baja tempa, gagang kayu'],['Kegunaan','Panen sawit muda, bersih piringan'],['Perawatan','Asah, simpan kering']]},
 {id:4,name:'Parang Perkebunan',cat:'Perawatan',price:135000,icon:'M3 21l4-1 13-13-3-3L4 17zM14 6l3 3',desc:'Parang serbaguna untuk membuka jalur dan membersihkan semak di kebun.',pros:['Bilah seimbang','Sarung pelindung','Serbaguna'],specs:[['Bahan','Baja karbon, gagang kayu'],['Kegunaan','Membuka jalur, bersih semak'],['Perawatan','Asah, olesi minyak tipis']]},
 {id:5,name:'Gunting Pangkas',cat:'Perawatan',price:95000,icon:'M6 6a3 3 0 1 0 0 .1M6 18a3 3 0 1 0 0 .1M8 8l12 10M8 16L20 6',desc:'Gunting pangkas presisi untuk ranting dan bibit tanaman kebun.',pros:['Potongan rapi','Pengunci aman','Genggaman nyaman'],specs:[['Bahan','Baja tahan karat'],['Kegunaan','Pangkas ranting dan bibit'],['Perawatan','Bersihkan getah setelah dipakai']]},
 {id:6,name:'Traktor dan Peralatan Pendukung',cat:'Mesin',price:185000000,icon:'M3 15h10v-5h4l3 5h1M5 20a3 3 0 1 0 .1 0M18 19a2 2 0 1 0 .1 0M13 10V5h3',desc:'Traktor kebun beserta implemen pendukung untuk pengolahan lahan luas.',pros:['Tenaga besar','Implemen bisa diganti','Cocok untuk lahan luas'],specs:[['Jenis','Traktor roda empat'],['Kegunaan','Olah tanah, angkut, tarik implemen'],['Layanan','Konsultasi pemilihan implemen']]}
];
const TEAM = [ // ganti nama, peran, bio, tugas, keahlian, dan tautan (links kosong = tidak tampil)
 {name:'[Nama Anggota 1]',role:'Project Leader',desc:'Mengkoordinasikan perencanaan dan pengembangan proyek.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Menyusun rencana dan pembagian tugas','Mengawasi kemajuan proyek'],skills:['Manajemen proyek','Komunikasi'],links:[],color:'#123D2B'},
 {name:'[Nama Anggota 2]',role:'Frontend Developer',desc:'Bertanggung jawab terhadap struktur HTML dan tampilan website.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Membangun struktur HTML dan CSS','Menghubungkan interaksi JavaScript'],skills:['HTML','CSS','JavaScript'],links:[],color:'#2f6b45'},
 {name:'[Nama Anggota 3]',role:'UI/UX & Visual Designer',desc:'Mengembangkan desain visual, tata letak, dan aset gambar.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Merancang tata letak dan palet warna','Menyiapkan aset gambar'],skills:['UI/UX','Desain visual'],links:[],color:'#8a5a1f'},
 {name:'[Nama Anggota 4]',role:'Documentation & Testing',desc:'Mengelola dokumentasi, pengujian, dan evaluasi website.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Menulis dokumentasi dan README','Mencatat hasil uji dan kontribusi'],skills:['Dokumentasi','Pengujian'],links:[],color:'#4d6b2a'}
];
const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');
const gmail = (subject, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const askLink = p => gmail('Tanya produk: ' + p.name, `Halo MAMIAGRO,\n\nSaya ingin bertanya tentang produk: ${p.name}.\n\nTerima kasih.`);
const askMailto = p => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Tanya produk: ' + p.name)}`;
const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const syncLock = () => document.body.classList.toggle('lock', !modal.hidden);

/* ====== NAV ====== */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), {passive:true});
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
const links = [...menu.querySelectorAll('a:not(.cta)')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* ====== MODAL ====== */
const modal = $('#modal'), mBody = $('#mBody'); let lastFocus;
function showModal(html) {
  lastFocus = document.activeElement; mBody.innerHTML = html; modal.querySelector('.box').scrollTop = 0;
  modal.hidden = false; syncLock(); requestAnimationFrame(() => modal.classList.add('open')); $('#mClose').focus();
}
function closeModal() { modal.classList.remove('open'); setTimeout(() => { modal.hidden = true; syncLock(); lastFocus && lastFocus.focus && lastFocus.focus(); }, 250); }
$('#mClose').onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };

/* ====== KATALOG ====== */
const grid = $('#grid'), q = $('#q'), chips = $('#chips');
const cats = ['Semua', ...new Set(PRODUCTS.map(p => p.cat))]; let curCat = 'Semua';
chips.innerHTML = cats.map(c => `<button class="chip" aria-pressed="${c === 'Semua'}" data-c="${c}">${c}</button>`).join('');
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
function render() {
  const t = q.value.trim().toLowerCase();
  const list = PRODUCTS.filter(p => (curCat === 'Semua' || p.cat === curCat) && (p.name + p.desc).toLowerCase().includes(t));
  chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.c === curCat));
  grid.innerHTML = list.length ? list.map((p, i) => `
   <article class="card" style="animation-delay:${i * 70}ms">
    <div class="pimg" role="img" aria-label="Ilustrasi ${p.name}">${svg(p.icon)}</div>
    <div class="pbody"><h3>${p.name}</h3><p>${p.desc}</p>
     <p><strong>Keunggulan:</strong> ${p.pros[0]}</p>
     <p class="price">${rupiah(p.price)} <small>(simulasi)</small></p>
     <div class="pbtn"><button data-d="${p.id}">Lihat Detail</button>
     <a href="${askLink(p)}" target="_blank" rel="noopener">Tanya Produk</a></div></div>
   </article>`).join('') : '<p class="empty">Produk tidak ditemukan. Coba kata kunci lain atau pilih kategori Semua.</p>';
}
chips.onclick = e => { const b = e.target.closest('.chip'); if (b) { curCat = b.dataset.c; render(); } };
q.oninput = render;
document.querySelectorAll('[data-cat]').forEach(a => a.addEventListener('click', () => { curCat = a.dataset.cat; q.value = ''; render(); }));
addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
render();

grid.onclick = e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const p = PRODUCTS.find(x => x.id == b.dataset.d);
  showModal(`<div class="pm"><div class="pm-visual"><span class="tag">${p.cat}</span>${svg(p.icon)}</div>
   <div class="pm-info"><h3 id="mTitle">${p.name}</h3><p>${p.desc}</p>
   <h4>Keunggulan</h4><ul class="check">${p.pros.map(x => `<li>${x}</li>`).join('')}</ul>
   <h4>Spesifikasi</h4><dl class="spec">${p.specs.map(s => `<dt>${s[0]}</dt><dd>${s[1]}</dd>`).join('')}</dl>
   <div class="pm-foot"><div><small>Harga simulasi</small><strong>${rupiah(p.price)}</strong></div>
   <a class="btn primary" href="${askLink(p)}" target="_blank" rel="noopener">Tanya via Email</a></div>
   <a class="alt" href="${askMailto(p)}">Atau buka aplikasi email di perangkat</a>
   <p class="note">Harga hanya simulasi dan dapat berubah.</p></div></div>`);
};

/* ====== TEAM ====== */
$('#teamGrid').innerHTML = TEAM.map((m, i) => `
 <article class="member reveal" data-m="${i}" style="transition-delay:${i * 90}ms">
  <div class="ph" style="--c:${m.color}"><span aria-hidden="true">0${i + 1}</span>
   <img src="images/team-${i + 1}.jpg" alt="Foto ${m.name}" loading="lazy" onerror="this.remove()"></div>
  <div class="minfo"><button class="mname" data-m="${i}">${m.name}</button><p class="role">${m.role}</p><p>${m.desc}</p><span class="more">Lihat profil</span></div>
 </article>`).join('');
$('#teamGrid').onclick = e => {
  const c = e.target.closest('[data-m]'); if (!c) return; const m = TEAM[c.dataset.m], i = +c.dataset.m;
  showModal(`<div class="pm"><div class="pm-visual tp" style="--c:${m.color}"><span class="big" aria-hidden="true">0${i + 1}</span>
   <img src="images/team-${i + 1}.jpg" alt="Foto ${m.name}" onerror="this.remove()"></div>
   <div class="pm-info"><h3 id="mTitle">${m.name}</h3><p class="role">${m.role}</p><p>${m.bio}</p>
   <h4>Fokus kerja</h4><ul class="check">${m.tasks.map(x => `<li>${x}</li>`).join('')}</ul>
   <h4>Keahlian</h4><div class="sk">${m.skills.map(x => `<span>${x}</span>`).join('')}</div>
   ${m.links.length ? `<div class="pm-foot">${m.links.map(l => `<a class="btn ghost" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>` : ''}</div></div>`);
};

/* ====== REVEAL ====== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; el.classList.add('in'); io.unobserve(el); setTimeout(() => el.style.transitionDelay = '', 1200); } }), {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ====== 3D TRAKTOR ====== */
(function hero3D() {
  const stage = $('#stage'), loader = $('#loader'), fb = $('#fallback');
  const showFallback = () => { loader.classList.add('done'); fb.hidden = false; };
  if (!window.THREE) return showFallback();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); } catch (e) { return showFallback(); }
  const V3 = THREE.Vector3;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100);

  /* pantulan studio untuk cat, kaca, dan krom */
  (function env() {
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
    const geo = new THREE.SphereGeometry(20, 32, 16), cols = [], lo = new THREE.Color(0x020b07), hi = new THREE.Color(0x2a5a41), c = new THREE.Color();
    const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { c.copy(lo).lerp(hi, (pos.getY(i) / 20 + 1) / 2); cols.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    es.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({vertexColors:true, side:THREE.BackSide})));
    const panel = (w, h, p, k, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k), side:THREE.DoubleSide})); m.position.set(...p); m.lookAt(0, 0, 0); es.add(m); };
    panel(14, 5, [0, 13, 2], 7, 0xffffff); panel(5, 9, [-11, 5, 6], 5, 0xfff1d6); panel(5, 9, [11, 4, -6], 4, 0xdaf5b8); panel(12, 2, [0, 3, -13], 3, 0xffffff);
    scene.environment = pm.fromScene(es, .03).texture; pm.dispose();
  })();

  scene.add(new THREE.HemisphereLight(0xdff5c8, 0x09251B, .3));
  const sun = new THREE.DirectionalLight(0xfff0d6, 1.8); sun.position.set(6, 9, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, {left:-8, right:8, top:8, bottom:-8}); scene.add(sun);
  const rimL = new THREE.DirectionalLight(0xA8D66D, 1.8); rimL.position.set(-6, 3, -5); scene.add(rimL);
  const rimO = new THREE.DirectionalLight(0xE69A42, 1.0); rimO.position.set(6, 2, -6); scene.add(rimO);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(10, 48), new THREE.ShadowMaterial({opacity:.5}));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const pivot = new THREE.Group(); scene.add(pivot);

  /* ---- helper bentuk ---- */
  function rrShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
  function rbox(w, h, d, r, mat) { const b = Math.min(.03, r * .5);
    const geo = new THREE.ExtrudeGeometry(rrShape(w - 2 * b, h - 2 * b, Math.max(r - b, .001)), {depth:d - 2 * b, bevelEnabled:true, bevelThickness:b, bevelSize:b, bevelSegments:3, curveSegments:6});
    geo.translate(0, 0, -(d - 2 * b) / 2); return new THREE.Mesh(geo, mat); }
  function decalTex() { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d');
    x.font = '800 130px Georgia, serif'; x.fillStyle = '#F5F5EF'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MAMIAGRO', 512, 90);
    x.fillStyle = '#A8D66D'; x.fillRect(150, 165, 724, 8); x.font = '700 42px Arial, sans-serif'; x.fillStyle = '#F5F5EF'; x.fillText('POWERING EVERY STEP', 512, 215);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; }

  /* ---- traktor modern berkabin (mengikuti referensi depan, samping, belakang) ---- */
  function buildTractor() {
    const tr = new THREE.Group(), g = new THREE.Group(); tr.add(g);
    tr.userData = {body:g, wheels:[], lamp:null, amber:null};
    const P = o => new THREE.MeshPhysicalMaterial(o), S = o => new THREE.MeshStandardMaterial(o);
    const red = P({color:0xb5121b, metalness:.45, roughness:.26, clearcoat:1, clearcoatRoughness:.05}), redDS = red.clone(); redDS.side = THREE.DoubleSide;
    const redD = P({color:0x7d0b11, metalness:.5, roughness:.35, clearcoat:.7}), black = S({color:0x101010, roughness:.5, metalness:.35});
    const grey = S({color:0x9a9ea2, roughness:.45, metalness:.5}), rubber = S({color:0x1d1d1f, roughness:.95, metalness:0, side:THREE.DoubleSide});
    const chrome = S({color:0xf0f0f0, roughness:.1, metalness:1}), silver = P({color:0xc9cdd1, metalness:.9, roughness:.22, clearcoat:.5});
    const glass = P({color:0xa5d8e8, metalness:0, roughness:.02, transparent:true, opacity:.2, side:THREE.DoubleSide, depthWrite:false, envMapIntensity:2.2});
    const lamp = S({color:0xffffff, emissive:0xfff0c0, emissiveIntensity:1.6}), amber = S({color:0xff9d2e, emissive:0xff8a00, emissiveIntensity:1.5});
    const tail = S({color:0xff3b1f, emissive:0xff2a0a, emissiveIntensity:1.2});
    tr.userData.lamp = lamp; tr.userData.amber = amber;
    const put = (m, x, y, z, par = g) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; par.add(m); return m; };
    const rb = (w, h, d, r, mat, x, y, z) => put(rbox(w, h, d, r, mat), x, y, z);
    const bx = (w, h, d, mat, x, y, z) => put(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z);
    const cyl = (rt, rb2, h, mat, x, y, z, ax) => { const m = put(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb2, h, 28), mat), x, y, z); if (ax === 'x') m.rotation.z = Math.PI / 2; if (ax === 'z') m.rotation.x = Math.PI / 2; return m; };
    const bar = (a, b, r, mat) => { const va = new V3(...a), d = new V3(...b).sub(va), len = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
      m.position.copy(va).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); m.castShadow = true; g.add(m); return m; };

    // rangka, gardan, transmisi
    rb(2.7, .6, .9, .06, black, 2.1, 1.2, 0); rb(.4, .35, 1.5, .05, black, 2.6, .85, 0); rb(1.5, .9, .95, .1, red, -.8, 1.2, 0);
    rb(.4, .4, 1.5, .05, black, -.8, 1.15, 0); [1, -1].forEach(s => rb(.55, .7, .45, .08, black, 1.5, 1.1, s * .72));
    // kap mesin miring membulat
    const hs = new THREE.Shape(); hs.moveTo(1.15, 1.5); hs.lineTo(3.1, 1.5); hs.lineTo(3.2, 1.8); hs.quadraticCurveTo(3.25, 2.15, 3.0, 2.32); hs.lineTo(1.25, 2.7); hs.lineTo(1.15, 2.7); hs.lineTo(1.15, 1.5);
    const hg = new THREE.ExtrudeGeometry(hs, {depth:.84, bevelEnabled:true, bevelThickness:.08, bevelSize:.06, bevelSegments:4, curveSegments:10}); hg.translate(0, 0, -.42);
    put(new THREE.Mesh(hg, red), 0, 0, 0);
    const dm = new THREE.MeshBasicMaterial({map:decalTex(), transparent:true, polygonOffset:true, polygonOffsetFactor:-2, toneMapped:false});
    [1, -1].forEach(s => {
      const d = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .325), dm); d.position.set(2.1, 2.05, s * .504); if (s < 0) d.rotation.y = Math.PI; g.add(d);
      for (let i = 0; i < 4; i++) { const v = bx(.28, .03, .012, black, 2.85 - i * .02, 1.85 + i * .08, s * .505); v.rotation.z = .5; }
    });
    // muka depan: grille, lampu, logo, bumper, kait
    rb(.08, .7, .6, .05, black, 3.19, 1.85, 0); cyl(.08, .08, .02, chrome, 3.25, 1.9, 0, 'x');
    [1, -1].forEach(s => { rb(.1, .3, .3, .04, black, 3.08, 2.25, s * .28); [-.07, .07].forEach(o => cyl(.05, .05, .02, lamp, 3.14, 2.25 + o, s * .28, 'x')); });
    rb(.3, .55, 1.1, .06, black, 3.45, 1.05, 0); cyl(.05, .05, .25, chrome, 3.66, 1.0, 0, 'x'); bar([3.1, 1.0, .4], [3.5, .9, .35], .03, black); bar([3.1, 1.0, -.4], [3.5, .9, -.35], .03, black);
    // kabin kaca
    rb(2.2, .35, 1.5, .06, red, -.1, 1.55, 0); rb(2.4, .16, 1.72, .08, red, -.1, 3.92, 0);
    put(new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.2, 1.45), glass), -.1, 2.65, 0).castShadow = false;
    [[.97, .72], [.97, -.72], [-1.15, .72], [-1.15, -.72]].forEach(([x, z]) => bx(.08, 2.3, .08, black, x, 2.65, z)); [.72, -.72].forEach(z => bx(.05, 2.2, .05, black, -.1, 2.6, z));
    rb(.2, .1, 1.3, .05, black, 1.12, 3.86, 0); rb(.2, .1, 1.3, .05, black, -1.32, 3.86, 0); rb(.6, .1, .5, .04, black, .3, 4.04, 0);
    [-.5, -.2, .2, .5].forEach(z => { cyl(.055, .055, .03, lamp, 1.23, 3.86, z, 'x'); cyl(.055, .055, .03, lamp, -1.43, 3.86, z, 'x'); });
    cyl(.07, .09, .12, amber, .8, 4.07, .55);
    // interior: kursi, setir, dasbor
    rb(.4, .5, 1.2, .06, black, .8, 2.0, 0); rb(.55, .14, .55, .06, black, -.5, 1.9, 0); cyl(.05, .05, .3, black, -.5, 1.72, 0); rb(.12, .85, .5, .06, black, -.8, 2.4, 0).rotation.z = -.1; rb(.6, .1, .2, .04, black, -.4, 2.2, .45);
    bar([.7, 2.05, 0], [.45, 2.5, 0], .028, black);
    const swG = new THREE.Group(); swG.position.set(.4, 2.56, 0); swG.rotation.z = .5 + Math.PI / 2; g.add(swG);
    const sw = new THREE.Mesh(new THREE.TorusGeometry(.21, .025, 10, 28), black); sw.rotation.y = Math.PI / 2; swG.add(sw);
    // spion, knalpot, tangga
    [1, -1].forEach(s => { bar([.9, 3.2, s * .78], [.9, 3.2, s * 1.22], .025, black); rb(.06, .5, .3, .04, black, .9, 3.15, s * 1.3);
      [.45, .85, 1.25].forEach(y => bx(.32, .05, .36, black, .85, y, s * .98)); bar([.7, .4, s * .96], [.7, 1.45, s * .96], .03, black); bar([1.0, .4, s * .96], [1.0, 1.45, s * .96], .03, black); });
    bar([1.05, 2.2, .7], [1.05, 4.1, .7], .05, black); cyl(.065, .065, .08, black, 1.05, 4.12, .7);
    // roda: ban gelap, velg perak
    function wheel(x, y, z, r, w, n) {
      const wg = new THREE.Group(); wg.position.set(x, y, z); g.add(wg);
      const add = m => { m.castShadow = m.receiveShadow = true; wg.add(m); return m; }, ri = r * .62;
      const pts = [[ri, -w / 2], [r * .93, -w * .49], [r * .985, -w * .38], [r, -w * .2], [r, w * .2], [r * .985, w * .38], [r * .93, w * .49], [ri, w / 2]].map(p => new THREE.Vector2(p[0], p[1]));
      const tg = new THREE.LatheGeometry(pts, 56); tg.rotateX(Math.PI / 2); add(new THREE.Mesh(tg, rubber));
      const mk = (rd, h, mat) => { const m = add(new THREE.Mesh(new THREE.CylinderGeometry(rd, rd, h, 40), mat)); m.rotation.x = Math.PI / 2; return m; };
      mk(ri * .98, w * .7, silver); mk(ri * .62, w * .76, grey); mk(r * .2, w * .82, black); mk(r * .1, w * .9, chrome);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, b = add(new THREE.Mesh(new THREE.CylinderGeometry(r * .022, r * .022, w * .84, 8), chrome)); b.position.set(Math.cos(a) * r * .3, Math.sin(a) * r * .3, 0); b.rotation.x = Math.PI / 2; }
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(r * .12, r * .17, w * .48), rubber, n * 2), o = new THREE.Object3D(); o.rotation.order = 'ZXY'; let k = 0;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; [-1, 1].forEach(sd => { o.position.set(Math.cos(a) * r * 1.012, Math.sin(a) * r * 1.012, sd * w * .24); o.rotation.set(sd * .55, 0, a); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); }); }
      im.castShadow = true; wg.add(im); tr.userData.wheels.push({g:wg, r});
    }
    function fender(x, y, z, r, w, mat) { const f = put(new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 44, 1, true, Math.PI / 2, Math.PI), mat), x, y, z); f.rotation.x = Math.PI / 2; }
    [1, -1].forEach(s => {
      wheel(-.8, 1.15, s * 1.0, 1.15, .8, 28); fender(-.8, 1.15, s * 1.0, 1.28, .98, redDS); rb(.06, .45, .9, .03, grey, -2.08, 1.25, s * 1.0);
      cyl(.07, .07, .03, tail, -2.12, 1.85, s * .92, 'x'); cyl(.05, .05, .03, amber, -2.12, 1.85, s * 1.1, 'x');
      wheel(2.6, .8, s * 1.0, .8, .5, 22); fender(2.6, .8, s * 1.0, .9, .62, black);
    });
    // hitch tiga titik belakang, PTO, drawbar
    [1, -1].forEach(s => { bar([-1.2, .8, s * .3], [-2.4, .75, s * .55], .045, black); bar([-1.3, 1.7, s * .75], [-2.0, 1.3, s * .9], .05, grey); bar([-2.0, 1.3, s * .9], [-2.1, .8, s * .6], .03, chrome); bar([-1.2, 1.6, s * .6], [-1.7, 1.45, s * .8], .06, steelish()); });
    function steelish() { return chrome; }
    bar([-1.4, 1.9, 0], [-2.2, 1.45, 0], .04, black); rb(.9, .08, .3, .03, black, -2.0, .5, 0); cyl(.035, .035, .3, chrome, -1.5, .85, 0, 'x'); rb(.2, .1, .2, .03, black, -2.5, .55, 0);
    return tr;
  }
  function frame(obj) {
    const box = new THREE.Box3().setFromObject(obj), s = box.getSize(new V3()), c = box.getCenter(new V3());
    const k = 4.7 / Math.max(s.x, s.z); obj.scale.setScalar(k);
    obj.position.set(-c.x * k, -box.min.y * k, -c.z * k); pivot.add(obj);
  }

  /* ---- animasi ringan: masuk menyetir, getar mesin, lampu berdenyut, lampu kuning berkedip ---- */
  let ud = null; const DRIVE = 8, done = () => loader.classList.add('done');
  const useModel = t => { frame(t); ud = t.userData; done(); };
  if (THREE.GLTFLoader) {
    new THREE.GLTFLoader().load('models/tractor.glb', gltf => {
      gltf.scene.traverse(o => { if (o.isMesh) o.castShadow = true; }); frame(gltf.scene); done();
    }, undefined, () => useModel(buildTractor()));
  } else useModel(buildTractor());

  let rot = -.55, vel = 0, drag = false, lx = 0, px = 0, py = 0;
  const el = renderer.domElement; el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; el.setPointerCapture(e.pointerId); stage.style.cursor = 'grabbing'; });
  el.addEventListener('pointermove', e => {
    if (drag) { vel = (e.clientX - lx) * .008; rot += vel; lx = e.clientX; }
    const r = el.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5;
  });
  const up = () => { drag = false; stage.style.cursor = 'grab'; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); stage.style.cursor = 'grab';
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();
  let visible = true; new IntersectionObserver(e => visible = e[0].isIntersecting).observe(stage);
  const t0 = performance.now();
  (function loop(t) {
    requestAnimationFrame(loop);
    if (!visible) return;
    const time = t - t0, intro = reduce ? 1 : Math.min(time / 2800, 1), e = 1 - Math.pow(1 - intro, 3);
    if (ud) {
      const rev = reduce ? 0 : Math.pow(Math.max(0, Math.sin(time * .0007 - 1)), 10);
      ud.body.position.x = -DRIVE * (1 - e);
      ud.wheels.forEach(w => w.g.rotation.z = -(DRIVE * e) / w.r);
      if (!reduce) { const k = intro < 1 ? .5 : 1; ud.body.position.y = Math.sin(time * .05) * (.003 + .004 * rev) * k; ud.body.rotation.z = Math.sin(time * .037) * (.002 + .003 * rev) * k;
        ud.amber.emissiveIntensity = Math.sin(time * .007) > .2 ? 2.4 : .15; }
      ud.lamp.emissiveIntensity = 1.5 + rev * 1.5;
    }
    if (!drag) { vel *= .95; rot += vel + (reduce ? 0 : .0025); }
    pivot.rotation.y = rot + scrollY * .0025;
    const ci = reduce ? 1 : Math.min(time / 2200, 1), ce = 1 - Math.pow(1 - ci, 3), d = (cam.aspect < 1.1 ? 15 : 12) + (1 - ce) * 4;
    cam.position.set(px * 1.0, 3.4 - py * .6 + (1 - ce) * 1.5, d); cam.lookAt(0, 1.7, 0); renderer.render(scene, cam);
  })(t0);
})();
