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
function startRibbonTexture() {
  const layer = $('ribbon-texture');
  const ctx = layer.getContext('2d');
  if (!ctx) return;
  const quiet = matchMedia('(forced-colors: active), (prefers-contrast: more), print');
  let tracks = [], unit, width, height, frameId, previous;
  const silk = {
    light: [['#076449', '#59b697', '#05624a'], ['#267b65', '#99d7be', '#479f82']],
    dark:  [['#36b58f', '#8affd7', '#27b989'], ['#218369', '#4dd5af', '#218669']]
  };

  // Each route is a series of cubic curves in percentages of the viewport.
  // Sample by distance and cache tangents so the ribbon follows the bends.
  function route(offset, speed, halfWidth, span, coords) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const values = coords.map((n, i) => n * (i % 2 ? height : width) / 100);
    path.setAttribute('d', 'M' + values.slice(0, 2).join(' ') + ' C' + values.slice(2).join(' '));
    const length = path.getTotalLength();
    const steps = Math.ceil(length / 4);
    const points = Array.from({length:steps + 1}, (_, i) => path.getPointAtLength(i * length / steps));
    const samples = points.map(({x, y}, i) => {
      const a = points[Math.max(0, i - 1)], b = points[Math.min(steps, i + 1)];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      return {x, y, dx:(b.x - a.x) / d, dy:(b.y - a.y) / d};
    });
    return {offset, speed, halfWidth:halfWidth * unit, span:span * unit, length, samples, steps};
  }

  function resize() {
    width = layer.clientWidth;
    height = layer.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2000000 / (width * height)));
    layer.width = Math.round(width * scale);
    layer.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    unit = Math.max(.68, Math.min(1.2, Math.min(width, height) / 800));
    const oldTracks = tracks;
    tracks = width <= 800 ? [
      route(.33, 19, 15, 260, [-6,2, 31,4, -9,15, 8,24, 26,34, -8,42, 7,56, 23,71, -5,82, 8,106]),
      route(.25, 16, 13, 246, [103,31, 74,31, 102,10, 73,12, 45,15, 69,-2, 42,-5]),
      route(.58, 22, 14, 258, [96,105, 107,78, 76,82, 87,68, 106,50, 66,40, 106,33]),
      route(.50, 18, 13, 219, [-8,77, 29,77, 21,100, 48,94, 69,89, 45,80, 72,80, 92,80, 90,95, 107,92])
    ] : [
      route(.34, 22, 16, 291, [9,-6, 15,14, -4,14, 4,32, 13,52, -2,54, 4,69, 10,84, 0,92, 1,106]),
      route(.31, 19, 14, 276, [23,-5, 19,16, 40,0, 40,16, 40,30, 52,22, 48,38, 42,57, 56,64, 49,75, 44,85, 58,96, 54,105]),
      route(.52, 23, 17, 341, [42,105, 44,83, 23,101, 20,85, 16,64, 6,95, -5,80]),
      route(.34, 20, 15, 278, [105,2, 83,2, 107,34, 93,35, 80,36, 84,56, 95,55, 108,54, 86,93, 103,102]),
      route(.71, 19, 12, 253, [105,73, 87,69, 83,105, 69,89, 58,76, 82,58, 64,48, 49,40, 71,10, 55,-5]),
      route(.16, 21, 13, 267, [-5,63, 13,71, 10,44, 26,55, 43,67, 45,40, 35,38, 14,34, 30,10, 10,-5])
    ];
    // Keep position as the mobile address bar expands or collapses.
    if (oldTracks.length === tracks.length) {
      tracks.forEach((track, i) => { track.offset = oldTracks[i].offset; });
    }
    paint(0);
  }

  // The two faces meet along an angled crease. The cut ends stay flat.
  function drawFace(track, start, end, back, colors) {
    const {length, steps, samples, halfWidth} = track;
    if (end <= 0 || start >= length) return;
    const count = Math.ceil((end - start) / 4);
    const edge = [];
    let first, last;
    ctx.beginPath();
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const index = Math.max(0, Math.min(1, (start + (end - start) * t) / length)) * steps;
      const j = Math.min(steps - 1, Math.floor(index));
      const a = samples[j], b = samples[j + 1], f = index - j;
      const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
      const dx = a.dx + (b.dx - a.dx) * f, dy = a.dy + (b.dy - a.dy) * f;
      const twist = (back + t) * Math.PI / 2;
      const across = halfWidth * (.24 + .76 * Math.abs(Math.cos(twist)));
      const along = halfWidth * 1.05 * Math.sin(twist);
      const ox = dx * along - dy * across, oy = dy * along + dx * across;
      ctx.lineTo(x + ox, y + oy);
      edge.push(x - ox, y - oy);
      if (i === 0) first = {x, y, dx, dy};
      if (i === count) last = {x, y, dx, dy};
    }
    if (back) ctx.lineTo(last.x - last.dx * halfWidth, last.y - last.dy * halfWidth);
    for (let i = edge.length - 2; i >= 0; i -= 2) ctx.lineTo(edge[i], edge[i + 1]);
    if (!back) ctx.lineTo(first.x + first.dx * halfWidth, first.y + first.dy * halfWidth);
    ctx.closePath();
    const shade = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
    shade.addColorStop(0, colors[0]);
    shade.addColorStop(.48, colors[1]);
    shade.addColorStop(1, colors[2]);
    ctx.fillStyle = shade;
    ctx.fill();
  }

  function paint(seconds) {
    ctx.clearRect(0, 0, width, height);
    const colors = root.dataset.theme === 'dark' ? silk.dark : silk.light;
    for (const track of tracks) {
      const {speed, span, length} = track;
      const cycle = length + span;
      track.offset = (track.offset + seconds * speed * unit / cycle) % 1;
      const end = track.offset * cycle;
      const fold = end - span * (.5 + .1 * Math.sin(track.offset * 4 * Math.PI));
      drawFace(track, end - span, fold, 0, colors[0]);
      drawFace(track, fold, end, 1, colors[1]);
    }
  }

  function tick(now) {
    if (viewer.open || $('side').open) return;
    if (now - previous >= 40) {
      paint(Math.min(now - previous, 100) / 1000);
      previous = now;
    }
    frameId = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frameId);
    layer.hidden = quiet.matches || motion.matches;
    if (layer.hidden || document.hidden || viewer.open || $('side').open) return;
    if (width !== layer.clientWidth || height !== layer.clientHeight) resize();
    previous = performance.now();
    frameId = requestAnimationFrame(tick);
  }
  window.addEventListener('resize', sync);
  document.addEventListener('visibilitychange', sync);
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('close', sync));
  motion.addEventListener('change', sync);
  quiet.addEventListener('change', sync);
  sync();
}
startRibbonTexture();
