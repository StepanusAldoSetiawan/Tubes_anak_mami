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
 {name:'[Stepanus Aldo Setiawan]',role:'Project Leader',desc:'Mengkoordinasikan perencanaan dan pengembangan proyek.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Menyusun rencana dan pembagian tugas','Mengawasi kemajuan proyek'],skills:['Manajemen proyek','Komunikasi'],links:[],color:'#123D2B'},
 {name:'[M. Gilang Ramadhan]',role:'Frontend Developer',desc:'Bertanggung jawab terhadap struktur HTML dan tampilan website.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Membangun struktur HTML dan CSS','Menghubungkan interaksi JavaScript'],skills:['HTML','CSS','JavaScript'],links:[],color:'#2f6b45'},
 {name:'[Kristian Vandi Hermaawan]',role:'UI/UX & Visual Designer',desc:'Mengembangkan desain visual, tata letak, dan aset gambar.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Merancang tata letak dan palet warna','Menyiapkan aset gambar'],skills:['UI/UX','Desain visual'],links:[],color:'#8a5a1f'},
 {name:'[Efraim]',role:'Documentation & Testing',desc:'Mengelola dokumentasi, pengujian, dan evaluasi website.',bio:'Ganti teks ini dengan profil singkat anggota dan perannya dalam proyek MAMIAGRO.',tasks:['Menulis dokumentasi dan README','Mencatat hasil uji dan kontribusi'],skills:['Dokumentasi','Pengujian'],links:[],color:'#4d6b2a'}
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
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
  scene.add(new THREE.HemisphereLight(0xdff5c8, 0x09251B, .9));
  const sun = new THREE.DirectionalLight(0xffe2b0, 1.3);
  sun.position.set(4, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {left:-6, right:6, top:6, bottom:-6});
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xA8D66D, .9); rim.position.set(-5, 3, -4); scene.add(rim);
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.1, 3.18, 64), new THREE.MeshBasicMaterial({color:0xA8D66D, transparent:true, opacity:.5}));
  ring.rotation.x = -Math.PI / 2; ring.position.y = .01; scene.add(ring);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({opacity:.35}));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const pivot = new THREE.Group(); scene.add(pivot);
  const std = (c, r = .5, m = .2) => new THREE.MeshStandardMaterial({color:c, roughness:r, metalness:m});
  function buildTractor() {
    const g = new THREE.Group();
    const green = std(0x2f8f3a, .32, .35), greenD = std(0x1f6a2b, .4, .3), yellow = std(0xf2c230, .35, .3),
          dark = std(0x141414, .95, 0), steel = std(0x9aa3a0, .3, .8), glass = new THREE.MeshStandardMaterial({color:0x8fd3e8, roughness:.05, metalness:.4, transparent:true, opacity:.35}),
          lamp = new THREE.MeshStandardMaterial({color:0xfff3c4, emissive:0xffe9a0, emissiveIntensity:1.6});
    const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    const box = (w, h, d, mat, x, y, z) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
    box(2.9, .35, .8, dark, .1, .85, 0);
    box(1.5, .62, .78, green, 1.15, 1.3, 0);
    box(1.2, .22, .74, greenD, 1.3, 1.72, 0);
    box(.12, .55, .7, dark, 1.93, 1.3, 0);
    for (let i = -2; i <= 2; i++) box(.02, .5, .05, steel, 1.995, 1.3, i * .12);
    box(.4, .3, 1.1, yellow, 2.05, .78, 0);
    [-.38, .38].forEach(z => add(new THREE.SphereGeometry(.1, 16, 12), lamp, 1.97, 1.62, z));
    add(new THREE.CylinderGeometry(.05, .05, .85, 14), steel, 1.45, 2.05, .28);
    add(new THREE.CylinderGeometry(.075, .05, .08, 14), dark, 1.45, 2.5, .28);
    box(1.15, .1, 1.0, greenD, -.55, 1.1, 0);
    box(1.2, .1, 1.1, green, -.55, 2.75, 0);
    [[.55, .5], [.55, -.5], [-.55, .5], [-.55, -.5]].forEach(([x, z]) => box(.07, 1.6, .07, dark, -.55 + x, 1.95, z));
    box(1.1, 1.4, .94, glass, -.55, 1.95, 0);
    box(.4, .45, .35, dark, -.75, 1.45, 0);
    add(new THREE.TorusGeometry(.16, .02, 8, 20), dark, -.05, 1.75, 0).rotation.y = Math.PI / 2;
    box(.12, .08, .5, lamp, .1, 2.78, 0);
    function wheel(x, y, z, r, w) {
      const t = add(new THREE.CylinderGeometry(r, r, w, 40), dark, x, y, z); t.rotation.x = Math.PI / 2;
      const rim = add(new THREE.CylinderGeometry(r * .58, r * .58, w + .04, 32), yellow, x, y, z); rim.rotation.x = Math.PI / 2;
      const hub = add(new THREE.CylinderGeometry(r * .2, r * .2, w + .1, 16), steel, x, y, z); hub.rotation.x = Math.PI / 2;
      for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2;
        const l = box(r * .13, r * .16, w * .96, dark, x + Math.cos(a) * (r + r * .03), y + Math.sin(a) * (r + r * .03), z); l.rotation.z = a; }
    }
    [.62, -.62].forEach(z => wheel(-.95, 1.0, z * 1.04, 1.0, .5));
    [.58, -.58].forEach(z => wheel(1.45, .62, z, .62, .32));
    [.62, -.62].forEach(z => { const f = add(new THREE.CylinderGeometry(1.12, 1.12, .62, 36, 1, true, Math.PI / 2, Math.PI), green, -.95, 1.0, z * 1.04);
      f.rotation.x = Math.PI / 2; f.material.side = THREE.DoubleSide; });
    box(.3, .15, .5, steel, -1.95, .75, 0);
    g.position.y = .02; g.rotation.y = -.6; return g;
  }
  function frame(obj) {
    const box = new THREE.Box3().setFromObject(obj), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const k = 4 / Math.max(s.x, s.y, s.z); obj.scale.setScalar(k);
    obj.position.sub(c.multiplyScalar(k)); obj.position.y += s.y * k / 2; pivot.add(obj);
  }
  const done = () => loader.classList.add('done');
  if (THREE.GLTFLoader) {
    new THREE.GLTFLoader().load('models/tractor.glb', gltf => {
      gltf.scene.traverse(o => { if (o.isMesh) o.castShadow = true; }); frame(gltf.scene); done();
    }, undefined, () => { frame(buildTractor()); done(); });
  } else { frame(buildTractor()); done(); }

  let rot = .6, vel = 0, drag = false, lx = 0, px = 0, py = 0;
  const el = renderer.domElement; el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; el.setPointerCapture(e.pointerId); stage.style.cursor = 'grabbing'; });
  el.addEventListener('pointermove', e => {
    if (drag) { vel = (e.clientX - lx) * .008; rot += vel; lx = e.clientX; }
    const r = el.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5;
  });
  const up = () => { drag = false; stage.style.cursor = 'grab'; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  stage.style.cursor = 'grab';
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();
  let visible = true; new IntersectionObserver(e => visible = e[0].isIntersecting).observe(stage);
  const t0 = performance.now();
  (function loop(t) {
    requestAnimationFrame(loop);
    if (!visible) return;
    if (!drag) { vel *= .95; rot += vel + (reduce ? 0 : .003); }
    pivot.rotation.y = rot;
    const intro = reduce ? 1 : Math.min((t - t0) / 1800, 1), e = 1 - Math.pow(1 - intro, 3);
    cam.position.set(px * .8, 3 + py * -.5 + (1 - e) * 2, 9 + (1 - e) * 4);
    cam.lookAt(0, 1.3, 0); renderer.render(scene, cam);
  })(t0);
})();
