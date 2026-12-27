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
document.querySelectorAll('.switch').forEach(group => {
  const options = group.querySelectorAll('button');
  options.forEach(option => option.addEventListener('click', () => {
    options.forEach(other => {
      const active = option === other;
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      other.setAttribute('aria-pressed', String(active));
      panel.hidden = !active;
      if (active && panel.dataset.message) {
        document.querySelector('#why').textContent = panel.dataset.message;
        document.querySelector('#ordering').hidden = panel.id !== 'table';
      }
    });
  }));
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
const files = 'img/monographic/';
const gordesLink = 'https://www.instagram.com/p/CFrzkeyH-uK/';
const studio = {
  gordes: {
    name: 'Sate Gordes', src: files + 'gordes.jpg', original: gordesLink,
    alt: 'Sampul Monographic dengan tusuk sate di depan tulisan Gordes',
    ramai: ['gordes-ai-ramai.webp', 'Sate dikelilingi api dan huruf tiga dimensi',
      'Efek api dan huruf emas berebut perhatian dengan sate. Di sampul Monographic, tusuk sate justru menjadi bagian dari judul.'],
    generik: ['gordes-ai-generik.webp', 'Sate dengan filter sepia dan teks krem tipis',
      'Huruf tipis dan filter cokelat membuat nama kedai sulit terbaca. Di sampul asli, judul putih menonjol di atas latar gelap.']
  },
  kopi: {
    name: 'Mono Kopi', src: files + 'portfolio-7.webp',
    original: 'https://www.electricianinsomniac.my.id/img/portfolio/portfolio-7.jpg',
    alt: 'Konsep logo hitam geometris Mono Kopi pada gelas putih',
    ramai: ['ai-ramai.webp', 'Kemasan dengan mahkota, pita, dan tulisan emas',
      'Mahkota, pita, dan klaim rekaan menutupi gelas. Konsep Mono Kopi memakai satu simbol hitam yang juga mudah dikenali pada cangkir.'],
    generik: ['ai-generik.webp', 'Gambar cangkir berwarna pucat pada gelas kopi',
      'Ikon cangkir yang samar bisa mewakili banyak kedai. Monogram hitam memberi Mono Kopi bentuk khas yang terlihat dari jauh.']
  }
};
let brand = 'gordes';
let mode = 'ramai';
const slider = $('split');
const canvas = slider.closest('.canvas');
function showSplit() {
  const percent = Number(slider.value);
  canvas.style.setProperty('--split', percent + '%');
  canvas.classList.toggle('near-left',percent < 26);
  canvas.classList.toggle('near-right',percent > 70);
  slider.setAttribute('aria-valuetext', percent + '% simulasi AI dan ' + (100 - percent) + '% karya Monographic');
}
slider.addEventListener('input',showSplit);
function drawComparison() {
  const item = studio[brand];
  const [src, alt, text] = item[mode];
  $('real').src = item.src;
  $('real').alt = item.alt;
  $('ai').src = files + src;
  $('ai').alt = 'Simulasi AI. ' + alt;
  $('critique').textContent = text;
  $('source').href = item.original;
  $('source').textContent = brand === 'kopi' ? 'Lihat konsep asli' : 'Lihat unggahan asli';
  slider.value = brand === 'kopi' ? 50 : 42;
  showSplit();
}
function selectButtons(selector, key, onSelect) {
  const group = document.querySelectorAll(selector);
  group.forEach(btn => btn.addEventListener('click',() => {
    group.forEach(sibling => sibling.setAttribute('aria-pressed', String(btn === sibling)));
    onSelect(btn.dataset[key]);
  }));
}
selectButtons('[data-project]', 'project', key => { brand = key; drawComparison(); });
selectButtons('[data-ai]', 'ai', key => { mode = key; drawComparison(); });
showSplit();
$('pair').addEventListener('click', () => {
  $('side-title').textContent = studio[brand].name;
  $('pair-caption').textContent = mode === 'ramai' ? 'Simulasi AI slop' : 'Simulasi AI generik';
  for (const kind of ['ai','real']) {
    $('pair-' + kind).src = $(kind).src;
    $('pair-' + kind).alt = $(kind).alt;
  }
  $('pair-note').textContent = $('critique').textContent;
  $('side').showModal();
});

const posts = [
  { name:'Sate Gordes', title:'Foto menu', type:'foto', id:'CFy6A6RHEbg',
    images:[['gordes-oishi','Sate, jeruk nipis, dan mangkuk putih di atas papan saji']],
    copy:'Sudut pandang dekat memperlihatkan tekstur sate. Tulisan di pojok mengikuti garis papan saji.' },
  { name:'Sooka', title:'Quality Time', type:'konten', id:'CFokmP3HKwl',
    images:[['sooka-time','Dua orang berhelm membawa minuman di atas skuter merah']],
    copy:'Satu minuman di tengah perjalanan malam. Kata “Time” ditulis bebas agar terasa seperti catatan pada foto kenangan.' },
  { name:'Mono Kopi', title:'Konsep identitas', type:'merek',
    images:[['cup','Gelas bawa pulang berlogo Mono Kopi'],['mug','Cangkir di meja kedai'],['tabletop','Cangkir putih di depan dedaunan']],
    copy:'Satu bentuk geometris diterapkan pada gelas bawa pulang dan cangkir. Kontras hitam putih menjaga logo mudah terbaca di kedua permukaan.' },
  { name:'Sate Gordes', title:'Seri foto produk', type:'foto', id:'CFrzkeyH-uK',
    images:[['gordes-table','Sajian sate dari atas dengan piring putih'],['gordes-composition','Komposisi tiga foto hidangan sate'],['gordes-detail','Detail sate diangkat dari piring']],
    copy:'Sudut lebar menunjukkan satu porsi utuh. Foto detail mengajak pembaca melihat permukaan sate lebih dekat.' },
  { name:'Sooka', title:'Fotografi gaya hidup', type:'foto', id:'CFj3EkoHnY0',
    images:[['sooka-cup','Minuman Sooka di tengah suasana kota pada malam hari']],
    copy:'Gelas hadir di antara dua orang yang sedang berbagi momen. Latar kota dibuat samar agar perhatian jatuh pada ekspresi dan minuman.' },
  { name:'Sate Gordes', title:'Sampul karusel', type:'konten', id:'CFrzkeyH-uK',
    images:[['gordes','Judul Gordes menyatu dengan jajaran tusuk sate'],['gordes-table','Tampilan hidangan dari atas'],['gordes-composition','Detail dan porsi sate'],['gordes-detail','Sate dan saus dari dekat'],['gordes-end','Foto penutup karusel Gordes']],
    copy:'Sampul memadukan nama Gordes dengan susunan tusuk sate. Geser untuk mengikuti urutan foto dari sajian utuh sampai detail.' },
  { name:'Mono Kopi', title:'Penerapan pada cangkir', type:'merek',
    images:[['mug','Logo hitam Mono Kopi pada cangkir di meja kedai'],['tabletop','Cangkir putih Mono Kopi di depan dedaunan'],['cup','Logo pada gelas bawa pulang']],
    copy:'Contoh penerapan logo pada cangkir dalam suasana kedai. Bandingkan ukurannya dengan versi gelas bawa pulang.' },
  { name:'Sooka', title:'Cerita perjalanan', type:'konten', id:'CFhLC5iHv8c',
    images:[['sooka','Skuter merah dan lampu kota pada sampul karusel'],['sooka-street','Minuman dibawa di atas skuter'],['sooka-portrait','Potret berdua memakai helm hitam'],['sooka-contact','Kolase detail perjalanan'],['sooka-end','Penutup karusel Sooka']],
    copy:'Warna merah skuter dan cahaya lampu jalan mengikat rangkaian foto. Setiap bingkai memperlihatkan bagian lain dari perjalanan.' },
  { name:'Sate Gordes', title:'Konten varian rasa', type:'konten', id:'CFuFeX9HXKQ',
    images:[['gordes-kimchi','Tusuk sate di atas mangkuk dan tulisan kimchi']],
    copy:'Susunan sate berdiri di tengah komposisi. Huruf tipis pada latar gelap memberi ruang untuk warna makanan.' }
];
const sources = {cup:7, mug:8, tabletop:6};
function file(name) {
  return sources[name] ? files + 'portfolio-' + sources[name] + '.webp' : files + name + '.jpg';
}
const viewer = $('viewer');
let selected = 0;
let frame = 0;
let visible = posts.map((_,i) => i);
let origin = null;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function openWork(index) {
  selected = index;
  frame = 0;
  renderWork();
  viewer.showModal();
}
const cards = posts.map((post,i) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'entry';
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
    count.textContent = post.images.length + ' foto';
    card.firstChild.append(count);
  }
  card.addEventListener('click',() => openWork(i));
  $('portfolio').append(card);
  return card;
});
selectButtons('[data-filter]','filter', filter => {
  visible = [];
  cards.forEach((card,i) => {
    card.hidden = filter !== 'all' && posts[i].type !== filter;
    if(!card.hidden) visible.push(i);
  });
});
function renderWork() {
  const post = posts[selected];
  const [key,alt] = post.images[frame];
  $('large').src = file(key);
  $('large').alt = alt;
  $('modal-heading').textContent = post.name;
  $('category').textContent = post.title;
  $('about-work').textContent = post.copy;
  $('post').href = post.id ? 'https://www.instagram.com/p/' + post.id + '/' : 'https://www.electricianinsomniac.my.id/img/portfolio/portfolio-' + sources[key] + '.jpg';
  $('post').textContent = post.id ? 'Lihat unggahan Instagram' : 'Buka gambar asli';
  $('count').textContent = (visible.indexOf(selected)+1) + ' / ' + visible.length + (post.images.length>1?' · Foto ' + (frame+1) + '/' + post.images.length:'');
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
$('similar').addEventListener('click',e => {
  e.preventDefault();
  const post = posts[selected];
  reference = post.name + ' (' + post.title + ')';
  need.value = {merek:'identitas',foto:'foto',konten:'promo'}[post.type];
  updateMessage();
  viewer.close();
  $('contact').scrollIntoView({behavior:motion.matches?'instant':'smooth'});
  need.focus({preventScroll:true});
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').addEventListener('click',() => dialog.close());
  dialog.addEventListener('click',event => { if(event.target===dialog)dialog.close(); });
});
