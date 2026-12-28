'use strict';
const root = document.documentElement;
const theme = document.querySelector('#theme');
function themeState() {
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
}
themeState();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeState();
  try { localStorage.setItem('monographic-theme', root.dataset.theme) } catch {}
});
let reference = '';
const need = document.querySelector('#need');
function updateMessage() {
  const topic = need.selectedOptions[0].textContent;
  const prompt = reference ? 'saya tertarik dengan karya ' + reference : 'saya melihat portofolio Monographic';
  const msg = 'Halo Awan, ' + prompt + ' dan ingin membahas ' + topic.toLowerCase() + ' untuk usaha saya. Bahan apa yang perlu saya siapkan?';
  document.querySelector('#whatsapp').href = 'https://wa.me/6285314753912?text=' + encodeURIComponent(msg);
  document.querySelector('#email').href = 'mailto:founder@electricianinsomniac.my.id?subject=' + encodeURIComponent('Monographic — ' + topic) + '&body=' + encodeURIComponent(msg);
}
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  reference = '';
  need.value = link.dataset.service;
  updateMessage();
}));
need.addEventListener('change', () => { reference = ''; updateMessage(); });
updateMessage();

const $ = id => document.getElementById(id);
const asset = name => 'img/monographic/' + name;
const formats = document.querySelectorAll('.formats button');
function updateStudy() {
  const format = document.querySelector('.formats [aria-pressed="true"]').getAttribute('aria-controls');
  const selection = document.querySelector('[data-status][aria-pressed="true"]');
  const color = selection.dataset.status;
  const promo = color === 'promo';
  const showQR = format === 'status' && !promo;
  formats.forEach(btn => {
    const id = btn.getAttribute('aria-controls');
    $(id).hidden = id !== format;
  });
  $('scan-poster').hidden = promo;
  $('promo').hidden = !promo;
  $('status-actions').hidden = !showQR;
  $('ordering').hidden = format !== 'table';
  $('why').textContent = $(format === 'status' && promo ? 'promo' : format).dataset.message;
  $('sample-caption').textContent = showQR ? 'Status WhatsApp · 1080 × 1920 px' : 'Contoh desain · Data simulasi';
  if (showQR) {
    const poster = asset('saji-scan-' + color + '.jpg');
    $('scan-art').src = poster;
    $('scan-art').alt = 'Status WhatsApp Scan Me ' + (color === 'biru' ? 'biru muda' : color) + ' dengan kode QR menu Malalabar Meja 01';
    $('download-status').href = poster;
    $('download-status').download = 'SatSetSaji-Scan-Me-' + selection.textContent.trim() + '.jpg';
  }
}
selectButtons('.formats button', null, updateStudy);
selectButtons('[data-status]', null, updateStudy);
updateStudy();
function sajiComparison(name, image, id, alt, ramai, generik) {
  const src = asset('saji-' + image + '.webp');
  return {
    name, src, alt, portrait: id !== 'mi',
    ramai: ['saji-ai-' + id + '-ramai.webp', ...ramai],
    generik: ['saji-ai-' + id + '-generik.webp', ...generik]
  };
}
const gordesLink = 'https://www.instagram.com/p/CFrzkeyH-uK/';
const sookaPost = 'CFj3EkoHnY0';
const studio = {
  spicy: sajiComparison('Spicy & Savory', 'spicy-savory', 'spicy',
    'Banner merah dan kuning dengan mi goreng di kiri atas dan mi kuah di kanan bawah',
    ['Mi goreng dan mi kuah dikelilingi api, cabai raksasa, dan huruf emas',
     'Api dan kilau emas di versi AI menarik mata ke judul. Monographic menempatkan label putih di dekat tiap hidangan agar pelanggan langsung bisa membedakan mi goreng dan mi kuah.'],
    ['Dua sajian mi dengan judul tipis dan latar krem',
     'Huruf tipis dan latar krem memberi kesan lembut. Di banner Monographic, warna merah dan kuning menonjolkan tema pedas, sementara posisi kedua hidangan mengarahkan mata ke tombol pesan.']),
  iced: sajiComparison('Iced Drink Series', 'drink-series', 'iced',
    'Banner Iced Drink Series dengan empat gelas di atas podium putih berlatar langit biru',
    ['Empat minuman es, huruf timbul, kilau, dan percikan warna-warni',
     'Judul timbul dan percikan di versi AI menyita perhatian. Di banner Monographic, latar biru dan podium bertingkat membuat keempat label minuman mudah dibedakan.'],
    ['Empat gelas dan judul tipis berlatar krem',
     'Latar krem menyatu dengan warna kopi susu. Di banner Monographic, langit biru memberi kontras pada keempat gelas dan memperkuat kesan dingin.']),
  americano: sajiComparison('Americano vs Kopi Susu', 'drink-kopi', 'kopi-es',
    'Dua gelas kopi di dua panel komik biru dan jingga',
    ['Dua gelas kopi di tengah percikan susu dan judul emas',
     'Di versi AI, judul emas dan percikan memenuhi bidang. Monographic memakai dua panel komik untuk memisahkan pilihan, lalu mengajak pembaca memilih favorit.'],
    ['Dua gelas kopi berdampingan di depan latar krem',
     'Dua gelas berjajar di latar yang sama. Panel biru dan jingga di banner Monographic memberi tiap minuman warna sendiri.']),
  geprek: sajiComparison('Ayam Geprek', 'geprek-plate', 'geprek',
    'Ayam geprek sambal merah dengan nasi dan mentimun di atas alas bambu',
    ['Ayam geprek di antara cabai melayang dan percikan bara',
     'Cabai raksasa dan bara membuat seluruh gambar tampak merah. Di menu Monographic, warna merah terkonsentrasi pada sambal di atas ayam.'],
    ['Sepiring ayam geprek di atas meja abu-abu dengan pantulan cahaya',
     'Pantulan lampu di meja menarik mata ke luar piring. Latar gelap dan sudut pengambilan yang lebih dekat memperjelas tekstur cabai.']),
  ijo: sajiComparison('Geprek Cabai Hijau', 'ijo-plate', 'ijo',
    'Ayam geprek sambal hijau di atas piring putih dengan nasi dan mentimun',
    ['Sepiring ayam di tengah cabai melayang dan percikan hijau menyala',
     'Percikan hijau di sekeliling piring menyamarkan warna sambal. Monographic memakai piring putih agar cabai hijau terlihat jelas di atas ayam keemasan.'],
    ['Ayam dengan sambal hijau pucat di meja abu-abu',
     'Cahaya kehijauan ikut mewarnai nasi dan piring. Di menu Monographic, putihnya nasi memudahkan mata membedakan warna sambal dan ayam.']),
  mi: sajiComparison('Indomie Goreng', 'mi-telur', 'mi',
    'Mi goreng dengan telur mata sapi dan bawang goreng di atas piring putih',
    ['Mi dan telur terangkat di tengah kilau keemasan',
     'Mi dan telur tampak melayang di versi AI. Di menu Monographic, telur di atas mi dan taburan bawang memperlihatkan isi satu porsi.'],
    ['Piring mi berukuran kecil di tengah bidang abu-abu',
     'Banyak ruang di sekeliling piring membuat isi menu sulit dilihat. Dalam bingkai yang lebih dekat, bawang goreng dan tepi telur terlihat jelas.']),
  gordes: {
    name: 'Sate Gordes', src: asset('gordes.jpg'), original: gordesLink,
    alt: 'Sampul Monographic dengan tusuk sate di depan tulisan Gordes',
    ramai: ['gordes-ai-ramai.webp', 'Sate dikelilingi api dan huruf tiga dimensi',
      'Efek api dan huruf emas berebut perhatian dengan sate. Di sampul Monographic, tusuk sate justru menjadi bagian dari judul.'],
    generik: ['gordes-ai-generik.webp', 'Sate dengan filter sepia dan teks krem tipis',
      'Huruf tipis dan filter cokelat membuat nama kedai sulit terbaca. Di sampul asli, judul putih menonjol di atas latar gelap.']
  },
  sooka: {
    name: 'Sooka Cafe', src: asset('sooka-cup.jpg'),
    original: 'https://www.instagram.com/p/' + sookaPost + '/',
    alt: 'Foto Sooka Cafe dengan dua pengendara berhelm yang berbagi minuman di tengah kota pada malam hari',
    ramai: ['sooka-ai-ramai.webp', 'Pantulan cahaya neon dan kilau lampu kota di sekitar dua pengendara berhelm',
      'Di simulasi AI, warna neon dan kilau lampu menarik perhatian ke latar. Dalam foto Monographic, cahaya lembut menonjolkan senyum, tangan, dan gelas Sooka Cafe.'],
    generik: ['sooka-ai-generik.webp', 'Dua pengendara berbagi minuman dengan pencahayaan rata dan warna pucat',
      'Cahaya yang rata membuat suasana malam kurang terasa. Dalam foto Monographic, gelas tampak jelas di depan jaket hitam dan lampu kota terlihat samar di belakangnya.']
  }
};
const comparisonLinks = {'#iced-drink-series':'iced', '#spicy-savory':'spicy', '#sooka-cafe':'sooka'};
const project = $('project');
const rotation = $('rotate-projects');
const linkedProject = comparisonLinks[location.hash];
let brand = linkedProject || project.options[0].value;
let mode = 'ramai';
const slider = $('split');
const canvas = slider.closest('.canvas');
const playback = $('playback');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const comparisonImages = [$('real'), $('ai')];
const travelMs = 4200;
const holdMs = 1100;
let playing = !motion.matches;
let inView = false;
let animationId;
let lastTime = null;
let progress = .5;
let direction = -1;
let hold = 0;
const seenEnds = new Set();
let upcoming = null;
rotation.checked = !linkedProject && !motion.matches;
rotation.closest('label').hidden = false;

function resetCycle() {
  seenEnds.clear();
  upcoming = null;
  $('critique').setAttribute('aria-live', rotation.checked && playing ? 'off' : 'polite');
}
function prepareNextProject() {
  const index = (project.selectedIndex + 1) % project.options.length;
  const key = project.options[index].value;
  const item = studio[key];
  // Load just the next pair while the current comparison is still on screen.
  const images = [item.src, asset(item[mode][0])].map(src => {
    const img = new Image();
    img.src = src;
    return img;
  });
  upcoming = { key, images };
}
function chooseProject(key) {
  rotation.checked = false;
  brand = key;
  drawComparison();
}
rotation.addEventListener('change', () => {
  resetCycle();
  if (rotation.checked && !playing) setPlaying(true);
});

function showSplit(percent) {
  canvas.style.setProperty('--split', percent + '%');
  const rounded = Math.round(percent);
  if (slider.valueAsNumber !== rounded) slider.value = rounded;
  const label = rounded + '% simulasi AI dan ' + (100 - rounded) + '% karya Monographic';
  if (slider.getAttribute('aria-valuetext') !== label) slider.setAttribute('aria-valuetext', label);
}
function animateSplit(now) {
  const delta = lastTime === null ? 0 : Math.min(now - lastTime, 100);
  lastTime = now;
  if (hold > 0) {
    hold -= delta;
  } else {
    progress = Math.min(1, Math.max(0, progress + direction * delta / travelMs));
    // Ease into each end so the complete design stays visible before reversing.
    showSplit(50 * (1 - Math.cos(Math.PI * progress)));
    if (progress === 0 || progress === 1) {
      direction *= -1;
      hold = holdMs;
      if (rotation.checked) {
        seenEnds.add(progress);
        if (!upcoming) prepareNextProject();
      }
    } else if (seenEnds.size === 2 && (progress - .5) * direction >= 0) {
      // Change at the midpoint, after both images have been shown in full.
      if (rotation.checked && project !== document.activeElement &&
          upcoming.images.every(img => img.complete && img.naturalWidth)) {
        brand = upcoming.key;
        progress = .5;
        showSplit(50);
        drawComparison();
        return;
      }
      resetCycle();
    }
  }
  animationId = requestAnimationFrame(animateSplit);
}
function syncPlayback() {
  cancelAnimationFrame(animationId);
  lastTime = null;
  if (playing && inView && !document.hidden && !$('viewer').open && !$('side').open &&
      comparisonImages.every(img => img.complete && img.naturalWidth)) {
    animationId = requestAnimationFrame(animateSplit);
  }
}
function setPlaying(enabled) {
  playing = enabled;
  $('critique').setAttribute('aria-live', rotation.checked && playing ? 'off' : 'polite');
  const action = playing ? 'Jeda' : 'Putar';
  playback.dataset.playing = String(playing);
  playback.querySelector('span').textContent = action;
  playback.setAttribute('aria-label', action + ' perbandingan otomatis');
  playback.hidden = false;
  syncPlayback();
}
function takeControl() {
  if (playing) setPlaying(false);
}
slider.addEventListener('pointerdown', takeControl);
slider.addEventListener('focus', takeControl);
slider.addEventListener('input', () => {
  takeControl();
  resetCycle();
  const value = slider.valueAsNumber;
  // Resume from the manually selected position without jumping back to the middle.
  progress = Math.acos(1 - value / 50) / Math.PI;
  if (value <= 5) direction = 1;
  if (value >= 95) direction = -1;
  hold = 0;
  showSplit(value);
});
playback.addEventListener('click', () => setPlaying(!playing));
motion.addEventListener('change', event => { if (event.matches) setPlaying(false); });
document.addEventListener('visibilitychange', syncPlayback);
comparisonImages.forEach(img => img.addEventListener('load', syncPlayback));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('close', syncPlayback));
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(canvas);
} else {
  inView = true;
}
showSplit(slider.valueAsNumber);
setPlaying(playing);
function drawComparison() {
  resetCycle();
  const item = studio[brand];
  const [src, alt, text] = item[mode];
  $('real').src = item.src;
  $('real').alt = item.alt;
  project.value = brand;
  $('project-preview').src = item.src;
  canvas.closest('.comparison').classList.toggle('portrait', !!item.portrait);
  $('side').classList.toggle('portrait', !!item.portrait);
  document.querySelectorAll('[data-ai]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.ai === mode));
  });
  $('ai-name').textContent = mode === 'ramai' ? 'Simulasi AI slop' : 'Simulasi AI generik';
  $('ai').src = asset(src);
  $('ai').alt = 'Simulasi AI. ' + alt;
  $('critique').textContent = text;
  setSource($('source'), item.original || item.src,
    item.original ? 'Lihat unggahan asli' : 'Lihat desain utuh');
  syncPlayback();
}
function setSource(link, url, title) {
  link.href = url;
  if (url.startsWith('data:')) {
    link.download = 'monographic.webp';
    link.textContent = 'Unduh gambar';
  } else {
    link.removeAttribute('download');
    link.textContent = title;
  }
}
function selectButtons(selector, key, onSelect) {
  const group = document.querySelectorAll(selector);
  group.forEach(btn => btn.addEventListener('click',() => {
    group.forEach(sibling => sibling.setAttribute('aria-pressed', String(btn === sibling)));
    onSelect(key ? btn.dataset[key] : undefined);
  }));
}
project.addEventListener('change', () => chooseProject(project.value));
document.querySelectorAll('[data-ai]').forEach(btn => btn.addEventListener('click', () => {
  mode = btn.dataset.ai;
  drawComparison();
}));
drawComparison();
function openPair() {
  $('side-title').textContent = studio[brand].name;
  $('pair-caption').textContent = $('ai-name').textContent;
  for (const kind of ['ai','real']) {
    $('pair-' + kind).src = $(kind).src;
    $('pair-' + kind).alt = $(kind).alt;
  }
  $('pair-note').textContent = $('critique').textContent;
  $('side').showModal();
  syncPlayback();
}
$('pair').addEventListener('click', openPair);
if (linkedProject) openPair();

const posts = [
  { name:studio.spicy.name, title:'Banner mi', type:'konten', saji:true, project:'spicy',
    images:[['saji-spicy-savory',studio.spicy.alt]],
    copy:'Mi goreng dan mi kuah mengapit judul Spicy & Savory. Label di dekat piring dan mangkuk membantu pelanggan membedakan kedua pilihan di layar ponsel.' },
  { name:studio.iced.name, title:'Banner minuman', drink:true, type:'konten', saji:true, project:'iced',
    images:[['saji-drink-series',studio.iced.alt]],
    copy:'Pop Ice, Good Day, Chocolatos, dan Milo tampil dalam satu banner. Dua tingkat podium menjaga keempat label tetap terlihat.' },
  { name:studio.americano.name, title:'Banner kopi', drink:true, type:'konten', saji:true, project:'americano',
    images:[['saji-drink-kopi',studio.americano.alt]],
    copy:'Americano di sisi biru dan kopi susu di sisi jingga. Garis diagonal membagi poster menjadi dua panel komik dengan ajakan “Pilih favoritmu!”' },
  { name:'Chocolatos vs Milo', title:'Banner cokelat', drink:true, type:'konten', saji:true,
    images:[['saji-drink-cokelat','Dua gelas cokelat dalam panel komik kuning dan hijau']],
    copy:'Cokelat dan malt sama-sama berwarna cokelat. Panel kuning dan hijau membedakan kedua pilihan sejak pandangan pertama.' },
  { name:'Mont Blanc Jeruk', title:'Menu minuman', type:'menu', saji:true, drink:true, slug:'mont-blanc-jeruk',
    images:[['saji-mont-jeruk-langit','Mont Blanc dengan krim putih dan potongan jeruk di atas podium merah muda'],
      ['saji-mont-jeruk-meja','Mont Blanc jeruk di meja biru dengan irisan jeruk di sekeliling gelas']],
    copy:'Jeruk segar dan warna biru langit memberi kontras pada lapisan minuman. Di versi meja biru, pantulan gelas memperlihatkan gradasi warna sampai ke dasarnya.' },
  { name:'Mont Blanc Beri', title:'Menu minuman', type:'menu', saji:true, drink:true, slug:'mont-blanc-beri',
    images:[['saji-mont-beri-langit','Mont Blanc merah tua dengan lapisan krim, buah beri, dan latar langit biru'],
      ['saji-mont-beri-meja','Gelas Mont Blanc dan buah beri merah di meja biru dengan sendok kayu']],
    copy:'Lapisan krim putih menonjol di atas minuman merah tua. Buah beri dan sendok kayu menjadi penanda varian ini pada kedua latar.' },
  { name:'Menu Minuman', title:'Seri buah', type:'menu', saji:true, drink:true, slug:'menu-minuman',
    images:[['saji-buah-jeruk','Es jeruk dengan irisan jeruk di bibir gelas','Jeruk'],
      ['saji-buah-lemon','Es lemon dengan irisan lemon di dalam gelas dan di atas podium','Lemon'],
      ['saji-buah-apel','Minuman dingin berisi irisan apel merah','Apel'],
      ['saji-buah-leci','Minuman es dengan buah leci di dalam dan di sisi gelas','Leci'],
      ['saji-buah-mangga','Minuman dingin dengan potongan mangga segar','Mangga']],
    copy:'Lima rasa, satu latar langit biru. Warna minuman dan potongan buah di sekitar gelas membantu pelanggan mengenali tiap pilihan.' },
  { name:studio.geprek.name, title:'Menu sambal merah', type:'menu', saji:true, project:'geprek',
    images:[['saji-geprek-plate',studio.geprek.alt],['saji-geprek-close','Tekstur ayam renyah dan irisan cabai merah dari dekat'],['saji-geprek-table','Ayam geprek dan nasi dari sudut meja']],
    copy:'Tiga sudut memperlihatkan isi sepiring ayam geprek, tekstur sambal merah, dan tampilan hidangan saat sampai di meja.' },
  { name:studio.ijo.name, title:'Menu sambal hijau', type:'menu', saji:true, project:'ijo',
    images:[['saji-ijo-plate',studio.ijo.alt],['saji-ijo-close','Potongan cabai hijau di atas ayam renyah dari dekat']],
    copy:'Piring, alas bambu, dan arah cahaya mengikuti seri sambal merah. Pembeli bisa langsung mengenali varian dari warna cabainya.' },
  { name:'Varian Indomie', title:'Seri menu mi', type:'menu', saji:true, project:'mi',
    images:[['saji-mi-telur',studio.mi.alt],['saji-mi-matah','Mi goreng telur dengan irisan bawang merah, cabai, dan jeruk'],['saji-mi-pedas','Mi pedas dengan cabai merah, sawi, dan kerupuk'],['saji-mi-sawi','Mi goreng dengan sawi hijau dan kerupuk'],['saji-mi-kuah','Semangkuk mi kuah dengan telur, tomat, dan jeruk nipis']],
    copy:'Lima sajian mi memakai latar meja gelap yang sama. Warna telur, sambal, dan sayuran membantu pembeli membedakan tiap varian di katalog.' },
  { name:'Sooka Kopi', title:'SOOKA 002', type:'foto', id:'CEG-8Tqn65T', slug:'sooka-002',
    images:[['sooka-kopi-002','Sampul SOOKA 002 dengan barista di balik jendela kedai berwarna toska'],
      ['sooka-kopi-barista','Kolase barista menyiapkan minuman di balik meja Sooka Kopi'],
      ['sooka-kopi-espresso','Detail tangan memadatkan bubuk kopi dan barista di depan mesin espresso'],
      ['sooka-kopi-meja','Pengunjung menikmati kopi di meja kayu dekat jendela kedai'],
      ['sooka-kopi-kedai','Ruang duduk Sooka Kopi dengan lampu gantung, bangku warna-warni, dan tulisan “thanks”']],
    copy:'Dari jendela toska Sooka Kopi, kita mengikuti barista meracik kopi sampai minuman tersaji di meja pengunjung. Foto terakhir memperlihatkan ruang duduk kedai di Tasikmalaya.' },
  { name:'Sooka Kopi', title:'Happy Coffee', type:'konten', drink:true, id:'CEJaqKknZLH', slug:'happy-coffee',
    images:[['sooka-kopi-happy-coffee','Dua gelas es kopi di meja kayu dengan tulisan “happy coffee” berwarna putih dan kuning']],
    copy:'Dua gelas es kopi di tengah obrolan. Tulisan tangan kuning di bawah kata “happy” menyisakan ruang untuk memperlihatkan suasana di meja.' },
  { name:'Sooka Kopi', title:'Foto produk', type:'foto', drink:true, id:'CEJalfanqH1', slug:'sooka-kopi-gelas',
    images:[['sooka-kopi-gelas','Es kopi dalam gelas berlogo Sooka Kopi di atas meja kayu, dengan tanaman di sampingnya']],
    copy:'Cahaya dari samping menonjolkan embun pada gelas. Latar yang lembut membuat logo Sooka Kopi tetap terbaca di tengah suasana kedai.' },
  { name:'Sate Gordes', title:'Foto menu', type:'foto', id:'CFy6A6RHEbg',
    images:[['gordes-oishi','Sate, jeruk nipis, dan mangkuk putih di atas papan saji']],
    copy:'Sudut pandang dekat memperlihatkan tekstur sate. Tulisan di pojok mengikuti garis papan saji.' },
  { name:'Sooka Cafe', title:'Quality Time', type:'konten', id:'CFokmP3HKwl',
    images:[['sooka-time','Dua orang berhelm membawa minuman di atas skuter merah']],
    copy:'Satu minuman di tengah perjalanan malam. Kata “Time” ditulis bebas agar terasa seperti catatan pada foto kenangan.' },
  { name:studio.sooka.name, title:'Fotografi gaya hidup', type:'foto', id:sookaPost, project:'sooka', slug:'fotografi-sooka',
    images:[['sooka-cup',studio.sooka.alt]],
    copy:'Di tengah perjalanan malam, penumpang menyodorkan minuman kepada pengendara. Bingkai yang rapat mempertemukan ekspresi keduanya dengan gelas Sooka Cafe.' },
  { name:'Sate Gordes', title:'Seri foto produk', type:'foto', id:'CFrzkeyH-uK',
    images:[['gordes-table','Sajian sate dari atas dengan piring putih'],['gordes-composition','Komposisi tiga foto hidangan sate'],['gordes-detail','Detail sate diangkat dari piring']],
    copy:'Sudut lebar menunjukkan satu porsi utuh. Foto detail mengajak pembaca melihat permukaan sate lebih dekat.' },
  { name:'Sooka Cafe', title:'Potret di jalan', type:'foto', id:'CFhLC5iHv8c',
    images:[['sooka-portrait','Dua pengendara berhelm di atas skuter merah, dengan gelas Sooka Cafe di tangan penumpang'],
      ['sooka-street','Pengendara menikmati minuman Sooka Cafe di antara lampu kendaraan']],
    copy:'Dari samping, senyum penumpang dan gelas di tangannya terlihat jelas. Sudut depan memperlihatkan skuter merah dan lalu lintas malam di sekitar mereka.' },
  { name:'Sate Gordes', title:'Sampul karusel', type:'konten', id:'CFrzkeyH-uK',
    images:[['gordes','Judul Gordes menyatu dengan jajaran tusuk sate'],['gordes-table','Tampilan hidangan dari atas'],['gordes-composition','Detail dan porsi sate'],['gordes-detail','Sate dan saus dari dekat'],['gordes-end','Foto penutup karusel Gordes']],
    copy:'Sampul memadukan nama Gordes dengan susunan tusuk sate. Geser untuk mengikuti urutan foto dari sajian utuh sampai detail.' },
  { name:'Mono Kopi', title:'Logo & mockup', type:'merek', slug:'logo-mono-kopi',
    images:[['cup','Mockup logo Mono Kopi pada gelas bawa pulang'],['mug','Mockup logo hitam Mono Kopi pada cangkir putih'],['tabletop','Mockup cangkir Mono Kopi di depan dedaunan']],
    copy:'Tiga mockup sederhana memperlihatkan ukuran dan keterbacaan logo Mono Kopi pada gelas bawa pulang dan cangkir.' },
  { name:'Sooka Cafe', title:'Cerita perjalanan', type:'konten', id:'CFhLC5iHv8c',
    images:[['sooka','Skuter merah dan lampu kota pada sampul karusel'],['sooka-street','Minuman dibawa di atas skuter'],['sooka-portrait','Potret berdua memakai helm hitam'],['sooka-contact','Kolase detail perjalanan'],['sooka-end','Penutup karusel Sooka']],
    copy:'Warna merah skuter dan cahaya lampu jalan mengikat rangkaian foto. Setiap bingkai memperlihatkan bagian lain dari perjalanan.' },
  { name:'Sate Gordes', title:'Konten varian rasa', type:'konten', id:'CFuFeX9HXKQ',
    images:[['gordes-kimchi','Tusuk sate di atas mangkuk dan tulisan kimchi']],
    copy:'Susunan sate berdiri di tengah komposisi. Huruf tipis pada latar gelap memberi ruang untuk warna makanan.' }
];
const sources = {cup:7, mug:8, tabletop:6};
function file(name) {
  if (name.startsWith('saji-')) return asset(name + '.webp');
  return asset(sources[name] ? 'portfolio-' + sources[name] + '.webp' : name + '.jpg');
}
const viewer = $('viewer');
let selected = 0;
let frame = 0;
let visible = posts.map((_,i) => i);
let origin = null;
function openWork(index) {
  selected = index;
  frame = 0;
  renderWork();
  viewer.showModal();
  syncPlayback();
}
const cards = posts.map((post,i) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'entry';
  if (post.saji) card.classList.add('saji');
  if (post.saji && post.type === 'konten') card.classList.add('banner');
  if (post.drink && post.type === 'menu') card.classList.add('drink-set');
  if (post.slug) card.id = post.slug;
  const [key,alt] = post.images[0];
  card.setAttribute('aria-label',post.name + ' — ' + post.title);
  card.innerHTML = '<span class="tile"><img loading="lazy" alt="" width="640" height="640"></span><span class="entry-title"><strong></strong><span></span></span>';
  card.querySelector('img').src = file(key);
  card.querySelector('img').alt = alt;
  card.querySelector('strong').textContent = post.name;
  card.querySelector('.entry-title span').textContent = post.title;
  if (post.images.length > 1) {
    const count = document.createElement('span');
    count.className = 'stack';
    count.textContent = post.images.length + (post.type === 'merek' ? ' mockup' : ' foto');
    card.firstChild.append(count);
  }
  card.addEventListener('click',() => openWork(i));
  $('portfolio').append(card);
  return card;
});
selectButtons('[data-filter]','filter', filter => {
  visible = [];
  cards.forEach((card,i) => {
    const post = posts[i];
    const match = filter === 'all' || filter === post.type ||
      (filter === 'saji' && post.saji) || (filter === 'sooka' && post.name.startsWith('Sooka ')) ||
      (filter === 'minuman' && post.drink);
    card.hidden = !match;
    if(!card.hidden) visible.push(i);
  });
});
if (location.hash === '#koleksi-sooka') document.querySelector('[data-filter="sooka"]').click();
const linkedWork = posts.findIndex(post => post.slug && location.hash === '#' + post.slug);
if (linkedWork !== -1) openWork(linkedWork);
function renderWork() {
  const post = posts[selected];
  const [key,alt,flavor] = post.images[frame];
  $('large').src = file(key);
  $('large').alt = alt;
  $('modal-heading').textContent = flavor ? 'Es ' + flavor.toLowerCase() : post.name;
  $('category').textContent = (post.saji ? 'SatSetSaji · ' : '') + (flavor ? post.name : post.title);
  $('about-work').textContent = post.copy;
  $('similar').textContent = post.type === 'foto' ? 'Diskusikan sesi foto' : 'Diskusikan desain serupa';
  $('compare-work').hidden = !post.project || frame !== 0;
  const original = post.saji ? file(key) : post.id ? 'https://www.instagram.com/p/' + post.id + '/' :
    'https://www.electricianinsomniac.my.id/img/portfolio/portfolio-' + sources[key] + '.jpg';
  setSource($('post'), original, post.id ? 'Lihat unggahan Instagram' : 'Buka gambar asli');
  const unit = post.type === 'merek' ? 'Mockup' : 'Foto';
  $('count').textContent = (visible.indexOf(selected)+1) + ' / ' + visible.length +
    (post.images.length > 1 ? ' · ' + unit + ' ' + (frame+1) + '/' + post.images.length : '');
  const strip = $('thumbnails');
  strip.hidden = post.images.length<2;
  const refocus = strip.contains(document.activeElement);
  strip.replaceChildren();
  post.images.forEach(([fileId,description],j) => {
    const pick = document.createElement('button');
    pick.type='button';
    pick.setAttribute('aria-pressed',String(j===frame));
    const preview = new Image();
    preview.src = file(fileId);
    preview.alt = description;
    pick.append(preview);
    pick.addEventListener('click',() => { frame=j; renderWork(); });
    strip.append(pick);
  });
  if (refocus) strip.children[frame].focus({preventScroll:true});
}
function step(direction) {
  frame += direction;
  if(frame<0 || frame >= posts[selected].images.length){
    selected = visible[(visible.indexOf(selected)+direction+visible.length)%visible.length];
    frame = direction<0 ? posts[selected].images.length-1 : 0;
  }
  renderWork();
}
$('previous').addEventListener('click',() => step(-1));
$('next').addEventListener('click',() => step(1));
viewer.addEventListener('keydown',e => {
  if(e.key==='ArrowLeft' || e.key==='ArrowRight') {
    e.preventDefault();
    step(e.key==='ArrowLeft' ? -1 : 1);
  }
});
$('large').addEventListener('touchstart',e => { origin=e.touches[0]; }, {passive:true});
$('large').addEventListener('touchend',e => {
  if (!origin) return;
  const dx = e.changedTouches[0].clientX-origin.clientX;
  const dy = e.changedTouches[0].clientY-origin.clientY;
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.4) step(dx<0?1:-1);
  origin = null;
}, {passive:true});
$('compare-work').addEventListener('click', () => {
  viewer.close();
  mode = 'ramai';
  chooseProject(posts[selected].project);
  openPair();
});
$('similar').addEventListener('click',e => {
  e.preventDefault();
  const post = posts[selected];
  reference = post.name + ' (' + (post.images[frame][2] || post.title) + ')';
  need.value = {merek:'identitas',foto:'foto',konten:'promo',menu:'menu'}[post.type];
  updateMessage();
  viewer.close();
  $('contact').scrollIntoView({behavior:motion.matches?'instant':'smooth'});
  need.focus({preventScroll:true});
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').addEventListener('click',() => dialog.close());
  dialog.addEventListener('click',event => { if(event.target===dialog)dialog.close(); });
});

// The texture has its own timeline, independent of the portfolio controls.
function startDotTexture() {
  const layer = $('dot-texture');
  const ctx = layer.getContext('2d');
  if (!ctx) return;
  const quiet = matchMedia('(forced-colors: active), (prefers-contrast: more), print');
  let width, height, frameId, previous, phase = 0;
  const dots = [];
  const turn = Math.PI * 2;
  // Cubic contours of the inside and outside edges, in design coordinates.
  const inner = [[-8,-12],[12,18],[22,36],[51,37],[73,38],[81,38],[74,52],[67,66],[12,76],[47,111]];
  const outer = [[24,-16],[35,11],[43,8],[68,11],[89,14],[96,23],[99,47],[102,73],[92,84],[112,116]];

  function curve(points, t, axis) {
    const k = Math.min(2, Math.floor(t));
    const i = k * 3, u = t - k, v = 1 - u;
    return v*v*v * points[i][axis] + 3*v*v*u * points[i+1][axis] +
      3*v*u*u * points[i+2][axis] + u*u*u * points[i+3][axis];
  }

  function resize() {
    width = layer.clientWidth;
    height = layer.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2000000 / (width * height)));
    layer.width = Math.round(width * scale);
    layer.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const band = width <= 800 ? width : width * .59;
    const pitch = Math.max(12, Math.min(24, Math.min(band, height) * .028));
    const rows = Math.max(12, Math.min(22, Math.round(band * .4 / pitch)));
    const bend = Math.max(0, Math.min(.35, 1 - band / height));
    const screenY = y => height * y * (1 - bend + bend * y);
    dots.length = 0;

    // Lay out staggered rows by arc length. Only the wave moves during a frame.
    for (let row = 0; row < rows; row++) {
      const v = (row + .5) / rows;
      let lastX, lastY, distance = 0, next = (row % 2) * pitch / 2;
      for (let i = 0; i <= 300; i++) {
        const t = i / 100;
        const sweep = Math.max(t - 2.35, 0);
        const x = band * ((1 - v) * curve(inner, t, 0) + v * curve(outer, t, 0) + 38 * sweep * sweep) / 100;
        const y = screenY(((1 - v) * curve(inner, t, 1) + v * curve(outer, t, 1)) / 100);
        if (i > 0) {
          const dx = x - lastX, dy = y - lastY;
          const len = Math.hypot(dx, dy);
          while (next < distance + len) {
            const f = (next - distance) / len;
            // Open the rows into a fan and flatten the dots toward the lower fold.
            const fan = Math.max(0, Math.min(1, (t - 1.98) * 1.65));
            const ridge = .39 + .06 * Math.sin(t * 3.1 - 1.7) - .34 * fan;
            const gain = 1 - .45 * fan * fan - .3 * Math.exp(-12 * (t - .75) ** 2);
            const tone = gain * Math.exp(-15 * (v - ridge) ** 2) +
              .87 * fan * Math.exp(-12 * (v - .61) ** 2);
            dots.push({x:lastX + f * dx, y:lastY + f * dy, angle:Math.atan2(dy,dx) - fan * Math.PI / 2,
              radius:pitch * (.055 + .17 * tone), ratio:.97 - .46 * fan - .3 * Math.max(0, 1 - t * 1.8),
              wave:t * 3.3 + 1.6 * v, curl:t * 5.2 - 2.3 * v, drift:pitch * (.65 + v * .42)});
            next += pitch * (1 - .39 * fan);
          }
          distance += len;
        }
        lastX = x;
        lastY = y;
      }
    }
  }

  function paint(seconds) {
    // Three broad sweeps and five smaller ripples meet seamlessly every 27 seconds.
    phase = (phase + seconds * turn / 27) % turn;
    const flow = 3 * phase + .26 * Math.sin(2 * phase);
    const ripple = 5 * phase;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = root.dataset.theme === 'dark' ? '#79f3cd' : '#073f33';
    ctx.beginPath();
    for (const dot of dots) {
      const a = flow - dot.wave, b = ripple - dot.curl;
      const twist = Math.sin(b);
      const x = dot.x + dot.drift * (1.24 * Math.sin(a) + .32 * twist);
      const y = dot.y + dot.drift * (.93 * Math.cos(a + .45) + .32 * Math.cos(b));
      const r = dot.radius * (1 + .10 * Math.sin(a - .6) + .05 * twist);
      ctx.moveTo(x, y);
      ctx.ellipse(x, y, r, r * dot.ratio, dot.angle + .16 * twist, 0, turn);
    }
    ctx.fill();
  }

  function tick(now) {
    if (viewer.open || $('side').open) return;
    if (now - previous >= 32) {
      paint(Math.min(now - previous, 100) / 1000);
      previous = now;
    }
    frameId = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frameId);
    layer.hidden = quiet.matches;
    if (layer.hidden || document.hidden || viewer.open || $('side').open) return;
    if (width !== layer.clientWidth || height !== layer.clientHeight) resize();
    paint(0);
    if (motion.matches) return;
    previous = performance.now();
    frameId = requestAnimationFrame(tick);
  }
  window.addEventListener('resize', sync);
  theme.addEventListener('click', sync);
  document.addEventListener('visibilitychange', sync);
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('close', sync));
  motion.addEventListener('change', sync);
  quiet.addEventListener('change', sync);
  sync();
}
startDotTexture();
