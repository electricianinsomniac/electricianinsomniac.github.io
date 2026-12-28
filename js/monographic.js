'use strict';
const root = document.documentElement;
const english = root.lang === 'en';
const localize = (id, en) => english ? en : id;
const languageLink = document.querySelector('.languages a');
function keepSection() {
  if (languageLink) languageLink.hash = location.hash;
}
keepSection();
window.addEventListener('hashchange', keepSection);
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
  const prompt = reference
    ? localize('saya tertarik dengan karya ', 'I’m interested in your work on ') + reference
    : localize('saya melihat portofolio Monographic', 'I’ve seen Monographic’s portfolio');
  const subject = english && need.value === 'qr' ? topic : topic.toLowerCase();
  const msg = english
    ? 'Hi Awan, ' + prompt + '. I’d like to discuss ' + subject + ' for my business. What should I send you to get started?'
    : 'Halo Awan, ' + prompt + ' dan ingin membahas ' + subject + ' untuk usaha saya. Bahan apa yang perlu saya siapkan?';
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
  $('sample-caption').textContent = showQR ? localize('Status WhatsApp · 1080 × 1920 px', 'WhatsApp Status · 1080 × 1920 px') : localize('Contoh desain · Data simulasi', 'Sample design · Demo data');
  if (showQR) {
    const poster = asset('saji-scan-' + color + '.jpg');
    $('scan-art').src = poster;
    $('scan-art').alt = english
      ? selection.textContent.trim() + ' Scan Me poster for WhatsApp Status with a QR code for the Malalabar menu at Table 01'
      : 'Status WhatsApp Scan Me ' + (color === 'biru' ? 'biru muda' : color) + ' dengan kode QR menu Malalabar Meja 01';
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
    localize('Banner merah dan kuning dengan mi goreng di kiri atas dan mi kuah di kanan bawah',
      'Red and yellow banner with fried noodles at the upper left and noodle soup at the lower right'),
    [localize('Mi goreng dan mi kuah dikelilingi api, cabai raksasa, dan huruf emas', 'Fried noodles and noodle soup surrounded by flames, giant chilies, and gold lettering'),
     localize('Api dan kilau emas di versi AI menarik mata ke judul. Monographic menempatkan label putih di dekat tiap hidangan agar pelanggan langsung bisa membedakan mi goreng dan mi kuah.',
      'Flames and gold lettering draw your eye to the AI headline. In our design, a white label beside each dish makes it easy to tell the fried noodles from the soup.')],
    [localize('Dua sajian mi dengan judul tipis dan latar krem', 'Two noodle dishes with a thin headline on a cream background'),
     localize('Huruf tipis dan latar krem memberi kesan lembut. Di banner Monographic, warna merah dan kuning menonjolkan tema pedas, sementara posisi kedua hidangan mengarahkan mata ke tombol pesan.',
      'Fine lettering and a cream background give the AI version a soft look. We used red and yellow to suggest heat and arranged the two dishes to lead the eye to the order button.')]),
  iced: sajiComparison('Iced Drink Series', 'drink-series', 'iced',
    localize('Banner Iced Drink Series dengan empat gelas di atas podium putih berlatar langit biru',
      'Four iced drinks on white display stands against a blue sky'),
    [localize('Empat minuman es, huruf timbul, kilau, dan percikan warna-warni', 'Four iced drinks surrounded by raised lettering, sparkles, and splashes of color'),
     localize('Judul timbul dan percikan di versi AI menyita perhatian. Di banner Monographic, latar biru dan podium bertingkat membuat keempat label minuman mudah dibedakan.',
      'The raised headline and splashes compete with the drinks in the AI version. A blue backdrop and a two-tier stand keep all four drink labels in view.')],
    [localize('Empat gelas dan judul tipis berlatar krem', 'Four glasses and a thin headline against a cream background'),
     localize('Latar krem menyatu dengan warna kopi susu. Di banner Monographic, langit biru memberi kontras pada keempat gelas dan memperkuat kesan dingin.',
      'The milky coffee blends into the cream background. In our design, the blue sky sets off all four glasses and makes the drinks look refreshingly cold.')]),
  americano: sajiComparison(localize('Americano vs Kopi Susu', 'Americano vs Coffee with Milk'), 'drink-kopi', 'kopi-es',
    localize('Dua gelas kopi di dua panel komik biru dan jingga', 'Two coffees in blue and orange comic panels'),
    [localize('Dua gelas kopi di tengah percikan susu dan judul emas', 'Two coffees framed by splashes of milk and a gold headline'),
     localize('Di versi AI, judul emas dan percikan memenuhi bidang. Monographic memakai dua panel komik untuk memisahkan pilihan, lalu mengajak pembaca memilih favorit.',
      'The AI version fills the frame with gold lettering and splashes of milk. Our comic panels give each drink its own space and invite readers to pick a favorite.')],
    [localize('Dua gelas kopi berdampingan di depan latar krem', 'Two coffees side by side against a cream background'),
     localize('Dua gelas berjajar di latar yang sama. Panel biru dan jingga di banner Monographic memberi tiap minuman warna sendiri.',
      'The AI version gives both drinks the same backdrop. We gave each one a distinct color with blue and orange comic panels.')]),
  geprek: sajiComparison('Ayam Geprek', 'geprek-plate', 'geprek',
    localize('Ayam geprek sambal merah dengan nasi dan mentimun di atas alas bambu', 'Crispy smashed chicken with red chili sambal, rice, and cucumber on a bamboo mat'),
    [localize('Ayam geprek di antara cabai melayang dan percikan bara', 'Fried chicken surrounded by floating chilies and glowing embers'),
     localize('Cabai raksasa dan bara membuat seluruh gambar tampak merah. Di menu Monographic, warna merah terkonsentrasi pada sambal di atas ayam.',
      'Giant chilies and embers turn the whole image red. In our menu photo, the bright red comes from the sambal on the chicken.')],
    [localize('Sepiring ayam geprek di atas meja abu-abu dengan pantulan cahaya', 'A plate of fried chicken on a reflective gray table'),
     localize('Pantulan lampu di meja menarik mata ke luar piring. Latar gelap dan sudut pengambilan yang lebih dekat memperjelas tekstur cabai.',
      'Reflections on the table draw the eye away from the plate. A darker background and a closer crop bring out the texture of the chilies.')]),
  ijo: sajiComparison(localize('Geprek Cabai Hijau', 'Green Chili Ayam Geprek'), 'ijo-plate', 'ijo',
    localize('Ayam geprek sambal hijau di atas piring putih dengan nasi dan mentimun', 'Crispy chicken with green chili sambal, rice, and cucumber on a white plate'),
    [localize('Sepiring ayam di tengah cabai melayang dan percikan hijau menyala', 'Chicken surrounded by floating chilies and vivid green splashes'),
     localize('Percikan hijau di sekeliling piring menyamarkan warna sambal. Monographic memakai piring putih agar cabai hijau terlihat jelas di atas ayam keemasan.',
      'The green splashes around the plate make the sambal hard to see. We used a white plate to bring out the green chilies against the golden chicken.')],
    [localize('Ayam dengan sambal hijau pucat di meja abu-abu', 'Chicken with pale green sambal on a gray table'),
     localize('Cahaya kehijauan ikut mewarnai nasi dan piring. Di menu Monographic, putihnya nasi memudahkan mata membedakan warna sambal dan ayam.',
      'A green tint covers the rice and plate in the AI version. The white rice in our photo makes the colors of the sambal and chicken easier to distinguish.')]),
  mi: sajiComparison('Indomie Goreng', 'mi-telur', 'mi',
    localize('Mi goreng dengan telur mata sapi dan bawang goreng di atas piring putih',
      'Fried noodles with a sunny-side-up egg and crispy shallots on a white plate'),
    [localize('Mi dan telur terangkat di tengah kilau keemasan', 'Noodles and an egg floating in a golden glow'),
     localize('Mi dan telur tampak melayang di versi AI. Di menu Monographic, telur di atas mi dan taburan bawang memperlihatkan isi satu porsi.',
      'The noodles and egg appear to float in the AI version. Our photo shows what comes in a serving, right down to the egg and crispy shallots.')],
    [localize('Piring mi berukuran kecil di tengah bidang abu-abu', 'A small plate of noodles surrounded by empty gray space'),
     localize('Banyak ruang di sekeliling piring membuat isi menu sulit dilihat. Dalam bingkai yang lebih dekat, bawang goreng dan tepi telur terlihat jelas.',
      'The wide crop makes the toppings hard to see. Look closer at our photo and you can pick out the fried shallots and the crisp edges of the egg.')]),
  gordes: {
    name: 'Sate Gordes', src: asset('gordes.jpg'), original: gordesLink,
    alt: localize('Sampul Monographic dengan tusuk sate di depan tulisan Gordes', 'Satay skewers layered over the Gordes lettering on the Monographic cover'),
    ramai: ['gordes-ai-ramai.webp', localize('Sate dikelilingi api dan huruf tiga dimensi', 'Satay surrounded by flames and three-dimensional lettering'),
      localize('Efek api dan huruf emas berebut perhatian dengan sate. Di sampul Monographic, tusuk sate justru menjadi bagian dari judul.',
      'Flames and gold lettering compete with the satay. We worked the skewers into the Gordes headline so that the food and the name share the spotlight.')],
    generik: ['gordes-ai-generik.webp', localize('Sate dengan filter sepia dan teks krem tipis', 'Sepia-toned satay with thin cream lettering'),
      localize('Huruf tipis dan filter cokelat membuat nama kedai sulit terbaca. Di sampul asli, judul putih menonjol di atas latar gelap.',
      'The sepia filter and thin type make the name hard to read. The original cover uses white lettering against a dark background.')]
  },
  sooka: {
    name: 'Sooka Cafe', src: asset('sooka-cup.jpg'),
    original: 'https://www.instagram.com/p/' + sookaPost + '/',
    alt: localize('Foto Sooka Cafe dengan dua pengendara berhelm yang berbagi minuman di tengah kota pada malam hari',
      'Two helmeted riders sharing a Sooka Cafe drink in the city at night'),
    ramai: ['sooka-ai-ramai.webp', localize('Pantulan cahaya neon dan kilau lampu kota di sekitar dua pengendara berhelm',
      'Neon reflections and bright city lights around two helmeted riders'),
      localize('Di simulasi AI, warna neon dan kilau lampu menarik perhatian ke latar. Dalam foto Monographic, cahaya lembut menonjolkan senyum, tangan, dan gelas Sooka Cafe.',
      'The neon glow draws attention to the background in the AI version. In our photo, soft light catches the riders’ smiles, their hands, and the Sooka Cafe cup.')],
    generik: ['sooka-ai-generik.webp', localize('Dua pengendara berbagi minuman dengan pencahayaan rata dan warna pucat', 'Two riders sharing a drink in flat light with muted colors'),
      localize('Cahaya yang rata membuat suasana malam kurang terasa. Dalam foto Monographic, gelas tampak jelas di depan jaket hitam dan lampu kota terlihat samar di belakangnya.',
      'Even lighting takes away the nighttime atmosphere. In our photo, the cup stands out against a black jacket while the city lights blur behind it.')]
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
  const label = english
    ? rounded + '% AI simulation and ' + (100 - rounded) + '% Monographic design'
    : rounded + '% simulasi AI dan ' + (100 - rounded) + '% karya Monographic';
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
  const action = playing ? localize('Jeda', 'Pause') : localize('Putar', 'Play');
  playback.dataset.playing = String(playing);
  playback.querySelector('span').textContent = action;
  playback.setAttribute('aria-label', action + localize(' perbandingan otomatis', ' automatic comparison'));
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
  $('ai-name').textContent = mode === 'ramai' ? localize('Simulasi AI slop', 'AI slop example') : localize('Simulasi AI generik', 'Generic AI example');
  $('ai').src = asset(src);
  $('ai').alt = localize('Simulasi AI. ', 'AI simulation. ') + alt;
  $('critique').textContent = text;
  setSource($('source'), item.original || item.src,
    item.original ? localize('Lihat unggahan asli', 'View original post') : localize('Lihat desain utuh', 'View full design'));
  syncPlayback();
}
function setSource(link, url, title) {
  link.href = url;
  if (url.startsWith('data:')) {
    link.download = 'monographic.webp';
    link.textContent = localize('Unduh gambar', 'Download image');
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
  { name:studio.spicy.name, title:localize('Banner mi', 'Noodle banner'), type:'konten', saji:true, project:'spicy',
    images:[['saji-spicy-savory',studio.spicy.alt]],
    copy:localize('Mi goreng dan mi kuah mengapit judul Spicy & Savory. Label di dekat piring dan mangkuk membantu pelanggan membedakan kedua pilihan di layar ponsel.',
      'Fried noodles and noodle soup frame the Spicy & Savory headline. Labels next to the plate and bowl make the two options easy to tell apart on a phone.') },
  { name:studio.iced.name, title:localize('Banner minuman', 'Drinks banner'), drink:true, type:'konten', saji:true, project:'iced',
    images:[['saji-drink-series',studio.iced.alt]],
    copy:localize('Pop Ice, Good Day, Chocolatos, dan Milo tampil dalam satu banner. Dua tingkat podium menjaga keempat label tetap terlihat.',
      'Pop Ice, Good Day, Chocolatos, and Milo share a single banner. A two-tier stand keeps all four labels visible.') },
  { name:studio.americano.name, title:localize('Banner kopi', 'Coffee banner'), drink:true, type:'konten', saji:true, project:'americano',
    images:[['saji-drink-kopi',studio.americano.alt]],
    copy:localize('Americano di sisi biru dan kopi susu di sisi jingga. Garis diagonal membagi poster menjadi dua panel komik dengan ajakan “Pilih favoritmu!”',
      'An Americano on blue and coffee with milk on orange. A diagonal line divides the poster into two comic panels and invites you to pick your favorite.') },
  { name:'Chocolatos vs Milo', title:localize('Banner cokelat', 'Chocolate drinks banner'), drink:true, type:'konten', saji:true,
    images:[['saji-drink-cokelat',localize('Dua gelas cokelat dalam panel komik kuning dan hijau', 'Two chocolate drinks in yellow and green comic panels')]],
    copy:localize('Cokelat dan malt sama-sama berwarna cokelat. Panel kuning dan hijau membedakan kedua pilihan sejak pandangan pertama.',
      'Chocolate and malt drinks look similar in the glass. The yellow and green panels help customers tell them apart at a glance.') },
  { name:localize('Mont Blanc Jeruk', 'Orange Mont Blanc'), title:localize('Menu minuman', 'Drinks menu'), type:'menu', saji:true, drink:true, slug:'mont-blanc-jeruk',
    images:[['saji-mont-jeruk-langit',localize('Mont Blanc dengan krim putih dan potongan jeruk di atas podium merah muda',
      'A Mont Blanc drink topped with white cream and orange pieces on a pink stand')],
      ['saji-mont-jeruk-meja',localize('Mont Blanc jeruk di meja biru dengan irisan jeruk di sekeliling gelas', 'An orange Mont Blanc on a blue table with orange slices around the glass')]],
    copy:localize('Jeruk segar dan warna biru langit memberi kontras pada lapisan minuman. Di versi meja biru, pantulan gelas memperlihatkan gradasi warna sampai ke dasarnya.',
      'Fresh orange slices and a blue sky set off the layers of the drink. In the second shot, the reflection on the blue table draws attention to the colors at the bottom of the glass.') },
  { name:localize('Mont Blanc Beri', 'Berry Mont Blanc'), title:localize('Menu minuman', 'Drinks menu'), type:'menu', saji:true, drink:true, slug:'mont-blanc-beri',
    images:[['saji-mont-beri-langit',localize('Mont Blanc merah tua dengan lapisan krim, buah beri, dan latar langit biru',
      'A deep red Mont Blanc drink topped with cream and berries against a blue sky')],
      ['saji-mont-beri-meja',localize('Gelas Mont Blanc dan buah beri merah di meja biru dengan sendok kayu', 'A Mont Blanc drink, red berries, and a wooden spoon on a blue table')]],
    copy:localize('Lapisan krim putih menonjol di atas minuman merah tua. Buah beri dan sendok kayu menjadi penanda varian ini pada kedua latar.',
      'A layer of white cream stands out against the deep red drink. The berries and wooden spoon tie the two settings together.') },
  { name:localize('Menu Minuman', 'Drinks Menu'), title:localize('Seri buah', 'Fruit series'), type:'menu', saji:true, drink:true, slug:'menu-minuman',
    images:[['saji-buah-jeruk',localize('Es jeruk dengan irisan jeruk di bibir gelas', 'An iced orange drink with a slice of orange on the rim'),localize('Jeruk', 'Orange')],
      ['saji-buah-lemon',localize('Es lemon dengan irisan lemon di dalam gelas dan di atas podium', 'An iced lemon drink with lemon slices in the glass and on the display stand'),'Lemon'],
      ['saji-buah-apel',localize('Minuman dingin berisi irisan apel merah', 'A chilled drink with slices of red apple'),localize('Apel', 'Apple')],
      ['saji-buah-leci',localize('Minuman es dengan buah leci di dalam dan di sisi gelas', 'An iced lychee drink with lychees in and beside the glass'),localize('Leci', 'Lychee')],
      ['saji-buah-mangga',localize('Minuman dingin dengan potongan mangga segar', 'A chilled drink with pieces of fresh mango'),localize('Mangga', 'Mango')]],
    copy:localize('Lima rasa, satu latar langit biru. Warna minuman dan potongan buah di sekitar gelas membantu pelanggan mengenali tiap pilihan.',
      'Five flavors against the same blue sky. The color of each drink and the fruit beside the glass help customers spot their favorite.') },
  { name:studio.geprek.name, title:localize('Menu sambal merah', 'Red sambal menu'), type:'menu', saji:true, project:'geprek',
    images:[['saji-geprek-plate',studio.geprek.alt],['saji-geprek-close',localize('Tekstur ayam renyah dan irisan cabai merah dari dekat', 'A close-up of crisp chicken skin and sliced red chilies')],['saji-geprek-table',localize('Ayam geprek dan nasi dari sudut meja', 'Fried chicken and rice seen from across the table')]],
    copy:localize('Tiga sudut memperlihatkan isi sepiring ayam geprek, tekstur sambal merah, dan tampilan hidangan saat sampai di meja.',
      'Three angles show the full serving of ayam geprek, the texture of the red chili sambal, and the dish as it arrives at the table.') },
  { name:studio.ijo.name, title:localize('Menu sambal hijau', 'Green sambal menu'), type:'menu', saji:true, project:'ijo',
    images:[['saji-ijo-plate',studio.ijo.alt],['saji-ijo-close',localize('Potongan cabai hijau di atas ayam renyah dari dekat', 'A close-up of chopped green chilies on crispy chicken')]],
    copy:localize('Piring, alas bambu, dan arah cahaya mengikuti seri sambal merah. Pembeli bisa langsung mengenali varian dari warna cabainya.',
      'The plate, bamboo mat, and lighting match the red sambal series. The color of the chilies tells customers which version they’re looking at.') },
  { name:localize('Varian Indomie', 'Indomie Varieties'), title:localize('Seri menu mi', 'Noodle menu series'), type:'menu', saji:true, project:'mi',
    images:[['saji-mi-telur',studio.mi.alt],['saji-mi-matah',localize('Mi goreng telur dengan irisan bawang merah, cabai, dan jeruk', 'Fried noodles with egg, sliced shallots, chilies, and citrus')],['saji-mi-pedas',localize('Mi pedas dengan cabai merah, sawi, dan kerupuk', 'Spicy noodles with red chilies, mustard greens, and crackers')],['saji-mi-sawi',localize('Mi goreng dengan sawi hijau dan kerupuk', 'Fried noodles with mustard greens and crackers')],['saji-mi-kuah',localize('Semangkuk mi kuah dengan telur, tomat, dan jeruk nipis', 'Noodle soup with egg, tomato, and lime')]],
    copy:localize('Lima sajian mi memakai latar meja gelap yang sama. Warna telur, sambal, dan sayuran membantu pembeli membedakan tiap varian di katalog.',
      'Five noodle dishes photographed on the same dark table. The colors of the eggs, sambal, and vegetables help customers compare the options in the catalog.') },
  { name:'Sooka Kopi', title:'SOOKA 002', type:'foto', id:'CEG-8Tqn65T', slug:'sooka-002',
    images:[['sooka-kopi-002',localize('Sampul SOOKA 002 dengan barista di balik jendela kedai berwarna toska', 'SOOKA 002 cover with a barista framed by the café’s turquoise window')],
      ['sooka-kopi-barista',localize('Kolase barista menyiapkan minuman di balik meja Sooka Kopi', 'A collage of a barista making drinks behind the Sooka Kopi counter')],
      ['sooka-kopi-espresso',localize('Detail tangan memadatkan bubuk kopi dan barista di depan mesin espresso',
      'A barista tamping ground coffee and working at the espresso machine')],
      ['sooka-kopi-meja',localize('Pengunjung menikmati kopi di meja kayu dekat jendela kedai', 'Guests enjoying coffee at a wooden table by the window')],
      ['sooka-kopi-kedai',localize('Ruang duduk Sooka Kopi dengan lampu gantung, bangku warna-warni, dan tulisan “thanks”',
      'Sooka Kopi seating area with pendant lights, colorful stools, and the word “thanks”')]],
    copy:localize('Dari jendela toska Sooka Kopi, kita mengikuti barista meracik kopi sampai minuman tersaji di meja pengunjung. Foto terakhir memperlihatkan ruang duduk kedai di Tasikmalaya.',
      'The series opens at Sooka Kopi’s turquoise window. We follow the barista from the counter to a table of guests, then pull back to show the café in Tasikmalaya.') },
  { name:'Sooka Kopi', title:'Happy Coffee', type:'konten', drink:true, id:'CEJaqKknZLH', slug:'happy-coffee',
    images:[['sooka-kopi-happy-coffee',localize('Dua gelas es kopi di meja kayu dengan tulisan “happy coffee” berwarna putih dan kuning',
      'Two iced coffees on a wooden table with “happy coffee” in white and yellow')]],
    copy:localize('Dua gelas es kopi di tengah obrolan. Tulisan tangan kuning di bawah kata “happy” menyisakan ruang untuk memperlihatkan suasana di meja.',
      'Two iced coffees and a conversation. The yellow script tucked under “happy” leaves room for the scene at the table.') },
  { name:'Sooka Kopi', title:localize('Foto produk', 'Product photography'), type:'foto', drink:true, id:'CEJalfanqH1', slug:'sooka-kopi-gelas',
    images:[['sooka-kopi-gelas',localize('Es kopi dalam gelas berlogo Sooka Kopi di atas meja kayu, dengan tanaman di sampingnya',
      'Iced coffee in a cup bearing the Sooka Kopi logo on a wooden table beside a plant')]],
    copy:localize('Cahaya dari samping menonjolkan embun pada gelas. Latar yang lembut membuat logo Sooka Kopi tetap terbaca di tengah suasana kedai.',
      'Light from the side catches the condensation on the cup. A softly blurred background keeps the Sooka Kopi logo easy to read.') },
  { name:'Sate Gordes', title:localize('Foto menu', 'Menu photography'), type:'foto', id:'CFy6A6RHEbg',
    images:[['gordes-oishi',localize('Sate, jeruk nipis, dan mangkuk putih di atas papan saji', 'Satay, lime, and a white bowl on a serving board')]],
    copy:localize('Sudut pandang dekat memperlihatkan tekstur sate. Tulisan di pojok mengikuti garis papan saji.',
      'The close-up brings out the texture of the satay. The lettering in the corner follows the edge of the serving board.') },
  { name:'Sooka Cafe', title:'Quality Time', type:'konten', id:'CFokmP3HKwl',
    images:[['sooka-time',localize('Dua orang berhelm membawa minuman di atas skuter merah', 'Two helmeted riders carrying a drink on a red scooter')]],
    copy:localize('Satu minuman di tengah perjalanan malam. Kata “Time” ditulis bebas agar terasa seperti catatan pada foto kenangan.',
      'A shared drink on a nighttime ride. The handwritten word “Time” gives the photo the feel of a note in a scrapbook.') },
  { name:studio.sooka.name, title:localize('Fotografi gaya hidup', 'Lifestyle photography'), type:'foto', id:sookaPost, project:'sooka', slug:'fotografi-sooka',
    images:[['sooka-cup',studio.sooka.alt]],
    copy:localize('Di tengah perjalanan malam, penumpang menyodorkan minuman kepada pengendara. Bingkai yang rapat mempertemukan ekspresi keduanya dengan gelas Sooka Cafe.',
      'On a nighttime ride, a passenger offers the driver a drink. The tight framing captures both expressions and the Sooka Cafe cup.') },
  { name:'Sate Gordes', title:localize('Seri foto produk', 'Product photo series'), type:'foto', id:'CFrzkeyH-uK',
    images:[['gordes-table',localize('Sajian sate dari atas dengan piring putih', 'An overhead view of satay on a white plate')],['gordes-composition',localize('Komposisi tiga foto hidangan sate', 'A composition of three satay photographs')],['gordes-detail',localize('Detail sate diangkat dari piring', 'A close-up of a satay skewer lifted from the plate')]],
    copy:localize('Sudut lebar menunjukkan satu porsi utuh. Foto detail mengajak pembaca melihat permukaan sate lebih dekat.',
      'The wide shot shows a full serving. The close-up reveals the texture of the grilled meat.') },
  { name:'Sooka Cafe', title:localize('Potret di jalan', 'Street portraits'), type:'foto', id:'CFhLC5iHv8c',
    images:[['sooka-portrait',localize('Dua pengendara berhelm di atas skuter merah, dengan gelas Sooka Cafe di tangan penumpang',
      'Two helmeted riders on a red scooter with a Sooka Cafe cup in the passenger’s hand')],
      ['sooka-street',localize('Pengendara menikmati minuman Sooka Cafe di antara lampu kendaraan', 'A rider enjoying a Sooka Cafe drink amid the headlights of passing vehicles')]],
    copy:localize('Dari samping, senyum penumpang dan gelas di tangannya terlihat jelas. Sudut depan memperlihatkan skuter merah dan lalu lintas malam di sekitar mereka.',
      'The side view captures the passenger’s smile and the cup in hand. From the front, you see the red scooter and the nighttime traffic around them.') },
  { name:'Sate Gordes', title:localize('Sampul karusel', 'Carousel cover'), type:'konten', id:'CFrzkeyH-uK',
    images:[['gordes',localize('Judul Gordes menyatu dengan jajaran tusuk sate', 'The Gordes headline woven into a row of satay skewers')],['gordes-table',localize('Tampilan hidangan dari atas', 'An overhead view of the dish')],['gordes-composition',localize('Detail dan porsi sate', 'A full serving of satay and a closer look at the skewers')],['gordes-detail',localize('Sate dan saus dari dekat', 'A close-up of satay and sauce')],['gordes-end',localize('Foto penutup karusel Gordes', 'The closing photo of the Gordes carousel')]],
    copy:localize('Sampul memadukan nama Gordes dengan susunan tusuk sate. Geser untuk mengikuti urutan foto dari sajian utuh sampai detail.',
      'The cover pairs the Gordes name with a row of skewers. Browse the series to see the full dish and the details up close.') },
  { name:'Mono Kopi', title:localize('Logo & mockup', 'Logo & mockups'), type:'merek', slug:'logo-mono-kopi',
    images:[['cup',localize('Mockup logo Mono Kopi pada gelas bawa pulang', 'The Mono Kopi logo on a takeaway cup')],['mug',localize('Mockup logo hitam Mono Kopi pada cangkir putih', 'A black Mono Kopi logo on a white mug')],['tabletop',localize('Mockup cangkir Mono Kopi di depan dedaunan', 'A Mono Kopi cup against a backdrop of leaves')]],
    copy:localize('Tiga mockup sederhana memperlihatkan ukuran dan keterbacaan logo Mono Kopi pada gelas bawa pulang dan cangkir.',
      'Three simple mockups show how the Mono Kopi logo looks at different sizes on a takeaway cup and a mug.') },
  { name:'Sooka Cafe', title:localize('Cerita perjalanan', 'A night ride'), type:'konten', id:'CFhLC5iHv8c',
    images:[['sooka',localize('Skuter merah dan lampu kota pada sampul karusel', 'A red scooter and city lights on the carousel cover')],['sooka-street',localize('Minuman dibawa di atas skuter', 'A drink on a scooter ride')],['sooka-portrait',localize('Potret berdua memakai helm hitam', 'A portrait of two riders in black helmets')],['sooka-contact',localize('Kolase detail perjalanan', 'A collage of details from the ride')],['sooka-end',localize('Penutup karusel Sooka', 'The closing image of the Sooka carousel')]],
    copy:localize('Warna merah skuter dan cahaya lampu jalan mengikat rangkaian foto. Setiap bingkai memperlihatkan bagian lain dari perjalanan.',
      'The red scooter and glow of streetlights tie the photos together. Each frame captures a different moment on the ride.') },
  { name:'Sate Gordes', title:localize('Konten varian rasa', 'Flavor spotlight'), type:'konten', id:'CFuFeX9HXKQ',
    images:[['gordes-kimchi',localize('Tusuk sate di atas mangkuk dan tulisan kimchi', 'Satay skewers above a bowl with the word “kimchi”')]],
    copy:localize('Susunan sate berdiri di tengah komposisi. Huruf tipis pada latar gelap memberi ruang untuk warna makanan.',
      'The skewers stand at the center of the frame. Fine lettering on a dark background lets the colors of the food stand out.') }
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
    count.textContent = post.images.length + (post.type === 'merek' ? localize(' mockup', ' mockups') : localize(' foto', ' photos'));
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
  $('modal-heading').textContent = flavor ? localize('Es ' + flavor.toLowerCase(), 'Iced ' + flavor) : post.name;
  $('category').textContent = (post.saji ? 'SatSetSaji · ' : '') + (flavor ? post.name : post.title);
  $('about-work').textContent = post.copy;
  $('similar').textContent = post.type === 'foto' ? localize('Diskusikan sesi foto', 'Plan a photo shoot') : localize('Diskusikan desain serupa', 'Discuss a similar design');
  $('compare-work').hidden = !post.project || frame !== 0;
  const original = post.saji ? file(key) : post.id ? 'https://www.instagram.com/p/' + post.id + '/' :
    'https://www.electricianinsomniac.my.id/img/portfolio/portfolio-' + sources[key] + '.jpg';
  setSource($('post'), original, post.id ? localize('Lihat unggahan Instagram', 'View on Instagram') : localize('Buka gambar asli', 'Open original image'));
  const unit = post.type === 'merek' ? 'Mockup' : localize('Foto', 'Photo');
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
