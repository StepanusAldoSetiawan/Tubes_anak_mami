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

/* ====== 3D TRAKTOR (model GLB: models/tractor.glb) ====== */
(function hero3D() {
  const stage = $('#stage'), loader = $('#loader'), fb = $('#fallback'), lt = loader.querySelector('span');
  const showFallback = msg => { loader.classList.add('done'); fb.hidden = false; const p = fb.querySelector('p'); if (p && msg) p.textContent = msg; if (msg) console.warn('[MAMIAGRO 3D]', msg); };
  if (!window.THREE || !THREE.GLTFLoader) return showFallback('Library Three.js gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); } catch (e) { return showFallback('Browser atau perangkat ini tidak mendukung WebGL.'); }
  const V3 = THREE.Vector3;

  /* ===== PENGATURAN WARNA & CAHAYA (ubah di sini) ===== */
  const PAINT_COLOR = 0xc4141d;      // merah bodi
  const PAINT_DARK = 0x8a0f16;       // merah gelap untuk panel pendukung
  const RIM_SILVER = 0xc2c7cb;       // warna velg
  const EXPOSURE = 1.0;              // terang keseluruhan

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = EXPOSURE;
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 100);

  /* studio netral: pantulan softbox seperti foto produk */
  (function env() {
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
    const geo = new THREE.SphereGeometry(20, 32, 16), cols = [], lo = new THREE.Color(0x060606), hi = new THREE.Color(0x4d5258), c = new THREE.Color();
    const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { c.copy(lo).lerp(hi, Math.pow((pos.getY(i) / 20 + 1) / 2, .8)); cols.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    es.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({vertexColors:true, side:THREE.BackSide})));
    const panel = (w, h, p, k, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k), side:THREE.DoubleSide})); m.position.set(...p); m.lookAt(0, 0, 0); es.add(m); };
    panel(16, 7, [0, 13, 0], 9, 0xffffff); panel(3, 10, [-12, 4, 2], 6, 0xffffff); panel(3, 10, [12, 4, 2], 6, 0xffffff);
    panel(10, 3, [-6, 3, -12], 4, 0xdfeaff); panel(12, 4, [0, 5, 13], 2.5, 0xfff2e0);
    scene.environment = pm.fromScene(es, .03).texture; pm.dispose();
  })();

  /* tiga titik cahaya studio: key (bayangan), fill, rim yang bergerak pelan */
  scene.add(new THREE.HemisphereLight(0xffffff, 0x101010, .3));
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.2); sun.position.set(6, 9, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
  Object.assign(sun.shadow.camera, {left:-6, right:6, top:6, bottom:-6}); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdfe8ff, .5); fill.position.set(-7, 4, 6); scene.add(fill);
  const rimC = new THREE.DirectionalLight(0xcfe3ff, 1.5); rimC.position.set(-6, 4, -5); scene.add(rimC);
  const rimO = new THREE.DirectionalLight(0xE69A42, .6); rimO.position.set(6, 2, -6); scene.add(rimO);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(10, 48), new THREE.ShadowMaterial({opacity:.55}));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const pivot = new THREE.Group(); scene.add(pivot);

  /* ---- material pengganti (dipetakan dari nama material di file GLB) ---- */
  const P = o => new THREE.MeshPhysicalMaterial(o), S = o => new THREE.MeshStandardMaterial(o), D = THREE.DoubleSide;
  const M = {
    'usa-body': P({color:PAINT_COLOR, metalness:.35, roughness:.3, clearcoat:1, clearcoatRoughness:.04, envMapIntensity:1.2, side:D}),   // cat utama
    'usa-bott': P({color:PAINT_DARK, metalness:.35, roughness:.34, clearcoat:.8, side:D}),                                               // panel/pemberat
    'usa-b1':   P({color:0x4f090d, metalness:.2, roughness:.5, clearcoat:.4, side:D}),                                                  // panel kabin
    'usa-red2': S({color:0xff2a14, emissive:0xff1a00, emissiveIntensity:1.0, roughness:.3}),                                             // lampu belakang
    'usa-tire': S({color:0x17171a, roughness:.95, metalness:0}),                                                                         // ban
    'usa-alu':  P({color:RIM_SILVER, metalness:1, roughness:.28, clearcoat:.3}),                                                         // velg
    'usa-chro': S({color:0xe6e6e6, metalness:1, roughness:.1}),                                                                          // krom
    'usa-fl-b': S({color:0xd0d3d6, metalness:1, roughness:.18}),
    'usa-glas': P({color:0x9cc7d6, metalness:0, roughness:.02, transparent:true, opacity:.2, depthWrite:false, envMapIntensity:2, side:D}), // kaca
    'usa-fl-g': P({color:0xffffff, transparent:true, opacity:.35, roughness:.02, clearcoat:1, emissive:0xfff0cc, emissiveIntensity:.5, depthWrite:false, side:D}), // lensa lampu
    'usa-mirr': S({color:0x9aa3a8, metalness:1, roughness:.06}),
    'usa-blac': S({color:0x0d0d0e, roughness:.6, metalness:.15, side:D}),
    'usa-fl-m': S({color:0x0d0d0e, roughness:.6, metalness:.15, side:D}),
    'usa-shie': S({color:0x2b2d30, roughness:.5, metalness:.45, side:D}),                                                                // rangka dan trim
    'usa-insi': S({color:0x6e6a62, roughness:.85, metalness:0, side:D}),                                                                 // interior
    'eu-botto': S({color:0x25282b, roughness:.45, metalness:.8, side:D})                                                                 // hitch belakang
  };

  const blobTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.6, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();

  let wrap = null; const wheels = [], DRIVE = 170, AX = new V3(1, 0, 0), qx = new THREE.Quaternion();
  function build(gltf) {
    const root = gltf.scene; root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      list.forEach((m, i) => { const key = (m.name || '').replace('traktor-', ''); if (M[key]) { if (Array.isArray(o.material)) o.material[i] = M[key]; else o.material = M[key]; } });
      const clear = list.some(m => m.transparent); o.castShadow = !clear; o.receiveShadow = !clear;
    });
    // roda: pusatkan pivot agar bisa berputar di porosnya
    ['Non_subD_R', 'Non_subD_0', 'Non_subD_1'].forEach(n => {
      const g = root.getObjectByName(n); if (!g) return;
      const kids = []; g.traverse(k => { if (k.isMesh) kids.push(k); });
      const box = new THREE.Box3(); kids.forEach(k => { k.geometry.computeBoundingBox(); box.union(k.geometry.boundingBox); });
      const c = box.getCenter(new V3()), sz = box.getSize(new V3());
      kids.forEach(k => k.geometry.translate(-c.x, -c.y, -c.z));
      g.position.add(c.clone().multiply(g.scale).applyQuaternion(g.quaternion));
      wheels.push({g, q0:g.quaternion.clone(), r:Math.max(sz.y, sz.z) / 2 * g.scale.x, w:sz.x * g.scale.x});
    });
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new V3()), ctr = box.getCenter(new V3());
    const outer = new THREE.Group(); wrap = new THREE.Group(); wrap.add(root); outer.add(wrap);
    const k = 4.7 / Math.max(size.x, size.z); outer.scale.setScalar(k);
    outer.position.set(-ctr.x * k, -box.min.y * k, -ctr.z * k); pivot.add(outer);
    // bayangan kontak lembut di bawah bodi dan roda
    const mat = new THREE.MeshBasicMaterial({map:blobTex, transparent:true, depthWrite:false, opacity:.8});
    const blob = (sx, sz, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.scale.set(sx, sz, 1); m.rotation.x = -Math.PI / 2; m.position.set(x, box.min.y + .15, z); wrap.add(m); };
    blob(size.x * 1.15, size.z * 1.15, ctr.x, ctr.z);
    wheels.forEach(w => { const p = w.g.getWorldPosition(new V3()); blob(w.r * 2.7, w.w * 1.5, p.x, p.z); });
    loader.classList.add('done');
  }
  const gl = new THREE.GLTFLoader();
  const fail = err => { console.error('[MAMIAGRO 3D] gagal memuat model', err); showFallback('Model 3D gagal dimuat' + (err && err.message ? ' (' + err.message + ')' : '') + '. Coba muat ulang atau jalankan lewat server lokal.'); };
  const safeBuild = g => { try { build(g); } catch (e) { fail(e); } };
  const viaData = err => {   // cadangan: model tertanam di tractor-data.js (jalan juga dari file://)
    if (!window.TRACTOR_B64) return fail(err);
    try { const bin = atob(window.TRACTOR_B64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); gl.parse(u.buffer, '', safeBuild, fail); } catch (e) { fail(e); }
  };
  gl.load('models/tractor.glb', safeBuild,
    xhr => { if (xhr.lengthComputable) lt.textContent = 'Memuat traktor 3D… ' + Math.round(xhr.loaded / xhr.total * 100) + '%'; }, viaData);

  /* kontrol: drag memutar */
  let rot = .6, vel = 0, drag = false, lx = 0, px = 0, py = 0;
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
    const time = t - t0;
    if (wrap) {
      // masuk menyetir lalu berhenti; roda berputar sesuai jarak tempuh
      const intro = reduce ? 1 : Math.min(Math.max(time - 300, 0) / 3000, 1), e = 1 - Math.pow(1 - intro, 3);
      wrap.position.z = -DRIVE * (1 - e);
      wheels.forEach(w => w.g.quaternion.copy(w.q0).multiply(qx.setFromAxisAngle(AX, DRIVE * e / w.r)));
    }
    if (!reduce) rimC.position.set(Math.cos(time * .0004) * 7, 4, -Math.sin(time * .0004) * 6);
    if (!drag) { vel *= .95; rot += vel + (reduce ? 0 : .0025); }
    pivot.rotation.y = rot + scrollY * .0025;
    const ci = reduce ? 1 : Math.min(time / 2200, 1), ce = 1 - Math.pow(1 - ci, 3), d = (cam.aspect < 1.1 ? 15 : 12) + (1 - ce) * 4;
    cam.position.set(px * 1.0, 3.2 - py * .6 + (1 - ce) * 1.5, d); cam.lookAt(0, 1.15, 0); renderer.render(scene, cam);
  })(t0);
})();
