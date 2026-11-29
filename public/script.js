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

  /* pantulan studio untuk cat dan krom */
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
  const sun = new THREE.DirectionalLight(0xfff0d6, 1.8); sun.position.set(5, 8, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, {left:-7, right:7, top:7, bottom:-7}); scene.add(sun);
  const rimL = new THREE.DirectionalLight(0xA8D66D, 1.8); rimL.position.set(-6, 3, -5); scene.add(rimL);
  const rimO = new THREE.DirectionalLight(0xE69A42, 1.0); rimO.position.set(6, 2, -6); scene.add(rimO);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.ShadowMaterial({opacity:.5}));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  /* partikel debu cahaya (ringan) */
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
  const dp = new Float32Array(70 * 3); for (let i = 0; i < 70; i++) { const a = Math.random() * 6.283, r = 2.8 + Math.random() * 4.5; dp[i * 3] = Math.cos(a) * r; dp[i * 3 + 1] = .2 + Math.random() * 4.5; dp[i * 3 + 2] = Math.sin(a) * r; }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({map:dotTex, color:0xA8D66D, size:.14, transparent:true, opacity:.8, depthWrite:false, blending:THREE.AdditiveBlending})); scene.add(dust);

  const pivot = new THREE.Group(); scene.add(pivot);

  /* ---- helper bentuk ---- */
  function rrShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
  function rbox(w, h, d, r, mat) { const b = Math.min(.03, r * .5);
    const geo = new THREE.ExtrudeGeometry(rrShape(w - 2 * b, h - 2 * b, Math.max(r - b, .001)), {depth:d - 2 * b, bevelEnabled:true, bevelThickness:b, bevelSize:b, bevelSegments:3, curveSegments:6});
    geo.translate(0, 0, -(d - 2 * b) / 2); return new THREE.Mesh(geo, mat); }
  function decalTex() { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d');
    x.font = '800 140px Georgia, serif'; x.fillStyle = '#F5F5EF'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MAMIAGRO', 512, 100);
    x.fillStyle = '#A8D66D'; x.fillRect(200, 190, 624, 10); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; }

  /* ---- traktor merah utilitas (tanpa kabin, rangka pelindung, roda bergerigi) ---- */
  function buildTractor() {
    const tr = new THREE.Group(), g = new THREE.Group(); tr.add(g);
    tr.userData = {body:g, wheels:[], lamp:null, exhaust:[.55, 3.1, .2]};
    const P = o => new THREE.MeshPhysicalMaterial(o), S = o => new THREE.MeshStandardMaterial(o);
    const red = P({color:0xd0141c, metalness:.4, roughness:.27, clearcoat:1, clearcoatRoughness:.05}), redDS = red.clone(); redDS.side = THREE.DoubleSide;
    const redD = P({color:0x8c0d13, metalness:.5, roughness:.35, clearcoat:.7}), black = S({color:0x131313, roughness:.45, metalness:.4});
    const rubber = S({color:0x1b1b1b, roughness:.95, metalness:0, side:THREE.DoubleSide}), chrome = S({color:0xf0f0f0, roughness:.1, metalness:1}), steel = S({color:0x8f9894, roughness:.35, metalness:.85});
    const lamp = S({color:0xffffff, emissive:0xfff0c0, emissiveIntensity:1.6}); tr.userData.lamp = lamp;
    const put = (m, x, y, z, par = g) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; par.add(m); return m; };
    const rb = (w, h, d, r, mat, x, y, z) => put(rbox(w, h, d, r, mat), x, y, z);
    const bx = (w, h, d, mat, x, y, z) => put(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z);
    const cyl = (rt, rb2, h, mat, x, y, z, ax) => { const m = put(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb2, h, 28), mat), x, y, z); if (ax === 'x') m.rotation.z = Math.PI / 2; if (ax === 'z') m.rotation.x = Math.PI / 2; return m; };
    const bar = (a, b, r, mat) => { const va = new V3(...a), d = new V3(...b).sub(va), len = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
      m.position.copy(va).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); m.castShadow = true; g.add(m); return m; };

    // mesin dan transmisi yang terlihat
    rb(1.4, .5, .52, .06, redD, 1.15, .76, 0); rb(1.0, .16, .4, .04, black, 1.1, .45, 0);
    rb(1.2, .7, .55, .08, red, -.25, .9, 0); rb(.3, .3, 1.4, .05, black, -.85, 1.05, 0);
    rb(.5, .26, .6, .05, black, 1.55, .6, 0); rb(.2, .18, 1.1, .04, black, 1.55, .62, 0);
    cyl(.07, .07, .3, black, .9, .66, .3, 'z'); cyl(.05, .05, .5, chrome, 1.4, .55, .3, 'x'); cyl(.05, .05, .4, chrome, .6, .95, -.3, 'x');
    // kap mesin dan panel samping bermerek
    rb(1.7, .9, .7, .1, red, 1.15, 1.45, 0); rb(1.2, .08, .66, .04, redD, 1.2, 1.93, 0);
    const dm = new THREE.MeshBasicMaterial({map:decalTex(), transparent:true, polygonOffset:true, polygonOffsetFactor:-2, toneMapped:false});
    [1, -1].forEach(s => {
      rb(1.0, .24, .012, .07, black, 1.15, 1.55, s * .356);
      const d = new THREE.Mesh(new THREE.PlaneGeometry(.94, .235), dm); d.position.set(1.15, 1.55, s * .364); if (s < 0) d.rotation.y = Math.PI; g.add(d);
      for (let i = 0; i < 4; i++) bx(.02, .22, .01, black, 1.8 - i * .06, 1.2, s * .353);
    });
    rb(.05, .66, .56, .05, black, 2.02, 1.42, 0); for (let i = 0; i < 6; i++) bx(.012, .02, .5, chrome, 2.05, 1.18 + i * .1, 0);
    [1, -1].forEach(s => { cyl(.1, .1, .06, black, 2.03, 1.62, s * .26, 'x'); cyl(.075, .075, .02, lamp, 2.065, 1.62, s * .26, 'x'); });
    // dasbor, setir, kursi, lantai
    rb(.55, .6, .62, .08, red, .1, 1.5, 0); rb(.9, .07, 1.0, .03, redD, -.5, 1.28, 0);
    bar([.02, 1.75, 0], [-.18, 2.1, 0], .028, black);
    const swG = new THREE.Group(); swG.position.set(-.2, 2.16, 0); swG.rotation.z = .45 + Math.PI / 2; g.add(swG);
    const sw = new THREE.Mesh(new THREE.TorusGeometry(.19, .024, 10, 28), black); sw.rotation.y = Math.PI / 2; sw.castShadow = true; swG.add(sw);
    rb(.5, .1, .5, .05, black, -.7, 1.66, 0); cyl(.05, .05, .35, black, -.7, 1.47, 0); rb(.08, .5, .46, .05, black, -.97, 1.98, 0).rotation.z = -.12;
    // rangka pelindung (ROPS)
    [-1.4, -.4].forEach(x => [.5, -.5].forEach(z => bar([x, 1.3, z], [x, 2.95, z], .03, black)));
    [.5, -.5].forEach(z => bar([-1.4, 2.95, z], [-.4, 2.95, z], .03, black)); [-1.4, -.4].forEach(x => bar([x, 2.95, .5], [x, 2.95, -.5], .03, black));
    [.5, -.5].forEach(z => bar([-1.4, 2.4, z], [-.4, 2.4, z], .02, black));
    // knalpot, filter udara, langkah kaki
    bar([.55, 1.9, .2], [.55, 3.05, .2], .045, black); cyl(.09, .09, .7, steel, .55, 2.45, .2); cyl(.065, .065, .05, black, .55, 3.1, .2);
    cyl(.1, .1, .22, black, .95, 2.02, -.2); put(new THREE.Mesh(new THREE.SphereGeometry(.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), steel), .95, 2.13, -.2);
    [1, -1].forEach(s => rb(.35, .05, .2, .02, black, .4, .72, s * .52));
    // roda
    function wheel(x, y, z, r, w, n) {
      const wg = new THREE.Group(); wg.position.set(x, y, z); g.add(wg);
      const add = m => { m.castShadow = m.receiveShadow = true; wg.add(m); return m; }, ri = r * .6;
      const pts = [[ri, -w / 2], [r * .93, -w * .49], [r * .985, -w * .38], [r, -w * .2], [r, w * .2], [r * .985, w * .38], [r * .93, w * .49], [ri, w / 2]].map(p => new THREE.Vector2(p[0], p[1]));
      const tg = new THREE.LatheGeometry(pts, 56); tg.rotateX(Math.PI / 2); add(new THREE.Mesh(tg, rubber));
      const mk = (rd, h, mat) => { const m = add(new THREE.Mesh(new THREE.CylinderGeometry(rd, rd, h, 36), mat)); m.rotation.x = Math.PI / 2; return m; };
      mk(ri * .98, w * .8, red); mk(ri * .72, w * .88, redD); mk(r * .2, w + .1, chrome);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, b = add(new THREE.Mesh(new THREE.CylinderGeometry(r * .025, r * .025, w + .08, 8), chrome)); b.position.set(Math.cos(a) * r * .3, Math.sin(a) * r * .3, 0); b.rotation.x = Math.PI / 2; }
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(r * .13, r * .19, w * .5), rubber, n * 2), o = new THREE.Object3D(); o.rotation.order = 'ZXY'; let k = 0;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; [-1, 1].forEach(sd => { o.position.set(Math.cos(a) * r * 1.012, Math.sin(a) * r * 1.012, sd * w * .24); o.rotation.set(sd * .55, 0, a); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); }); }
      im.castShadow = true; wg.add(im); tr.userData.wheels.push({g:wg, r});
    }
    function fender(x, y, z, r, w) { const f = put(new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 40, 1, true, Math.PI / 2, Math.PI), redDS), x, y, z); f.rotation.x = Math.PI / 2; }
    [1, -1].forEach(s => { wheel(-.85, 1.05, s * .78, 1.05, .55, 22); fender(-.85, 1.05, s * .78, 1.15, .72); wheel(1.55, .62, s * .52, .62, .3, 18); });
    // hitch tiga titik dan drawbar
    [1, -1].forEach(s => { bar([-1.2, .95, s * .3], [-2.25, .8, s * .42], .035, black); put(new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 10), chrome), -2.25, .8, s * .42); bar([-1.1, 1.6, s * .55], [-1.6, 1.45, s * .75], .045, red); });
    bar([-1.2, 1.6, 0], [-1.95, 1.25, 0], .03, black); rb(.8, .06, .2, .02, black, -1.9, .55, 0); cyl(.035, .035, .3, chrome, -1.5, .9, 0, 'x');
    return tr;
  }
  function frame(obj) {
    const box = new THREE.Box3().setFromObject(obj), s = box.getSize(new V3()), c = box.getCenter(new V3());
    const k = 4.6 / Math.max(s.x, s.z); obj.scale.setScalar(k);
    obj.position.set(-c.x * k, -box.min.y * k, -c.z * k); pivot.add(obj);
  }

  /* ---- animasi: masuk menyetir, getar mesin, asap knalpot, rev berkala ---- */
  let ud = null; const smoke = [], DRIVE = 7;
  function initSmoke() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(220,220,220,.9)'); gr.addColorStop(1, 'rgba(220,220,220,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const tex = new THREE.CanvasTexture(c);
    for (let i = 0; i < 14; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:tex, transparent:true, depthWrite:false, opacity:0})); sp.userData.o = i / 14; ud.body.add(sp); smoke.push(sp); }
  }
  const done = () => loader.classList.add('done');
  if (THREE.GLTFLoader) {
    new THREE.GLTFLoader().load('models/tractor.glb', gltf => {
      gltf.scene.traverse(o => { if (o.isMesh) o.castShadow = true; }); frame(gltf.scene); done();
    }, undefined, () => { const t = buildTractor(); frame(t); ud = t.userData; initSmoke(); done(); });
  } else { const t = buildTractor(); frame(t); ud = t.userData; initSmoke(); done(); }

  /* kontrol: drag memutar */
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
    const time = t - t0, intro = reduce ? 1 : Math.min(time / 2600, 1), e = 1 - Math.pow(1 - intro, 3);
    if (ud) {
      const rev = reduce ? 0 : Math.pow(Math.max(0, Math.sin(time * .0007 - 1)), 10);
      ud.body.position.x = -DRIVE * (1 - e);
      ud.wheels.forEach(w => w.g.rotation.z = -(DRIVE * e) / w.r);
      if (!reduce) {
        const k = intro < 1 ? .5 : 1; ud.body.position.y = Math.sin(time * .05) * (.003 + .004 * rev) * k; ud.body.rotation.z = Math.sin(time * .037) * (.002 + .003 * rev) * k;
        const ex = ud.exhaust;
        smoke.forEach(s => { const p = (time * .00035 + s.userData.o) % 1;
          s.position.set(ex[0] - p * .5, ex[1] + p * 1.6, ex[2]); s.scale.setScalar(.15 + p * .65 * (1 + rev * .5));
          s.material.opacity = (1 - p) * (1 - Math.exp(-p * 12)) * (.26 + rev * .3 + (1 - e) * .2); });
      }
      ud.lamp.emissiveIntensity = 1.5 + rev * 1.5;
    }
    dust.rotation.y = time * .00006; dust.position.y = Math.sin(time * .0004) * .15;
    if (!drag) { vel *= .95; rot += vel + (reduce ? 0 : .0025); }
    pivot.rotation.y = rot + scrollY * .0025;
    const ci = reduce ? 1 : Math.min(time / 2200, 1), ce = 1 - Math.pow(1 - ci, 3), d = (cam.aspect < 1.1 ? 14 : 11) + (1 - ce) * 4;
    cam.position.set(px * 1.0, 3.1 - py * .6 + (1 - ce) * 1.5, d); cam.lookAt(0, 1.45, 0); renderer.render(scene, cam);
  })(t0);
})();
