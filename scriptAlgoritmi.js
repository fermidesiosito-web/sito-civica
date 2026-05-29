// ===== TOGGLE TEMA =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
let isDark = false;

// Controlla preferenza di sistema
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  isDark = true;
  document.documentElement.setAttribute('data-theme', 'dark');
  themeIcon.textContent = '☀️';
  themeLabel.textContent = 'Chiaro';
}

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : '');
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeLabel.textContent = isDark ? 'Chiaro' : 'Scuro';
});

// ===== NAVIGAZIONE MOBILE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== BARRA DI PROGRESSO DI LETTURA =====
const readingBar = document.getElementById('readingBar');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  readingBar.style.width = Math.min((scrolled / total) * 100, 100) + '%';
});

// ===== PARTICELLE HERO =====
const particleContainer = document.getElementById('particles');
const colors = ['#60a5fa','#a78bfa','#34d399','#f472b6','#fbbf24'];
for (let i = 0; i < 28; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 12 + 4;
  p.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random()*100}%;
    background:${colors[Math.floor(Math.random()*colors.length)]};
    animation-duration:${Math.random()*12+8}s;
    animation-delay:${Math.random()*-14}s;
  `;
  particleContainer.appendChild(p);
}

// ===== ANIMAZIONI ALLO SCROLL (Intersection Observer) =====
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Attiva le barre di rischio quando visibili
      entry.target.querySelectorAll('.risk-fill').forEach(fill => {
        fill.style.width = fill.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => observer.observe(el));

// Osserva anche i risk fill globalmente
const riskObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
      riskObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.risk-fill').forEach(el => riskObserver.observe(el));

// ===== ANIMAZIONE CODICE =====
const codeLines = document.querySelectorAll('#codeLines .code-line');
let currentLine = 0;
setInterval(() => {
  codeLines.forEach(l => l.classList.remove('active'));
  codeLines[currentLine].classList.add('active');
  currentLine = (currentLine + 1) % codeLines.length;
}, 900);

// ===== GRAFICO DATI =====
const chartData = [
  { label: 'Google', value: 4800, color: '#4285f4' },
  { label: 'Facebook', value: 3200, color: '#1877f2' },
  { label: 'TikTok', value: 2900, color: '#010101' },
  { label: 'Amazon', value: 2400, color: '#ff9900' },
  { label: 'Netflix', value: 1100, color: '#e50914' },
  { label: 'Twitter', value: 900, color: '#1da1f2' },
];
const maxVal = Math.max(...chartData.map(d => d.value));
const chartEl = document.getElementById('dataChart');
chartData.forEach((d, i) => {
  const barHeight = (d.value / maxVal) * 130;
  chartEl.innerHTML += `
    <div class="chart-bar-wrap">
      <div class="chart-bar" style="height:0;background:${d.color};opacity:0.8" data-height="${barHeight}" title="${d.label}: ~${d.value.toLocaleString()} segnali/giorno">
        <span class="chart-bar-val">${(d.value/1000).toFixed(1)}K</span>
      </div>
      <div class="chart-label">${d.label}</div>
    </div>
  `;
});
// Anima le barre allo scroll
const chartObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.chart-bar').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.transition = `height 0.8s cubic-bezier(0.4,0,0.2,1) ${i*0.07}s`;
          bar.style.height = bar.dataset.height + 'px';
        }, 100);
      });
      chartObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
if (chartEl) chartObserver.observe(chartEl);

// ===== DEMO INTERATTIVA =====
const preferences = [
  { label: '⚽ Sport', cat: 'sport', tags: ['Tifoso Sportivo', 'Stile di Vita Attivo', 'Maschio 18–35'], ads: ['Pubblicità Nike', 'Abbonamento ESPN+', 'Promo Gatorade'], color: '#2563eb' },
  { label: '🎵 Musica', cat: 'musica', tags: ['Amante della Musica', 'Tipo Creativo', 'Utente Streaming'], ads: ['Spotify Premium', 'Biglietti Concerti', 'Saldi Cuffie'], color: '#7c3aed' },
  { label: '🎮 Videogiochi', cat: 'gaming', tags: ['Gamer', 'Appassionato Tech', 'Nottambulo'], ads: ['Xbox Game Pass', 'Sedia Gaming', 'Energy Drink'], color: '#0d9488' },
  { label: '✈️ Viaggi', cat: 'viaggi', tags: ['Viaggiatore Frequente', 'Reddito Alto', 'Cercatore di Avventure'], ads: ['Offerte Voli', 'Prenotazione Hotel', 'Assicurazione Viaggio'], color: '#d97706' },
  { label: '📚 Libri', cat: 'libri', tags: ['Intellettuale', 'Studioso', 'Introverso'], ads: ['Abbonamento Audible', 'Offerta Kindle', 'Corsi Online'], color: '#16a34a' },
  { label: '🍕 Cibo', cat: 'cibo', tags: ['Buongustaio', 'Esploratore Locale', 'Sociale'], ads: ['Promo JustEat', 'Gadget Cucina', 'Corsi di Cucina'], color: '#dc2626' },
  { label: '👗 Moda', cat: 'moda', tags: ['Attento allo Stile', 'Femminile 18–30', 'Trendsetter'], ads: ['Saldi ASOS', 'Abbonamento Vogue', 'Offerte Cosmetici'], color: '#db2777' },
  { label: '💻 Tech', cat: 'tech', tags: ['Esperto Tech', 'Early Adopter', 'Alto Reddito'], ads: ['Offerta MacBook', 'Cloud Storage', 'Promo AI Tools'], color: '#0891b2' },
  { label: '🏋️ Fitness', cat: 'fitness', tags: ['Salutista', 'Iscritto in Palestra', 'Orientato agli Obiettivi'], ads: ['Proteine in Polvere', 'Abbonamento Palestra', 'Fitness Tracker'], color: '#65a30d' },
  { label: '🎨 Arte', cat: 'arte', tags: ['Creativo', 'Pensatore Visivo', 'Non Convenzionale'], ads: ['Adobe Creative Suite', 'Materiali Artistici', 'Corsi di Design'], color: '#9333ea' },
];

const selected = new Set();
const prefContainer = document.getElementById('prefButtons');

// Genera i pulsanti
preferences.forEach(p => {
  const btn = document.createElement('button');
  btn.className = 'pref-btn';
  btn.textContent = p.label;
  btn.dataset.cat = p.cat;
  btn.addEventListener('click', () => {
    if (selected.has(p.cat)) {
      selected.delete(p.cat);
      btn.classList.remove('selected');
    } else {
      selected.add(p.cat);
      btn.classList.add('selected');
    }
    aggiornaProfilo();
  });
  prefContainer.appendChild(btn);
});

function aggiornaProfilo() {
  const count = selected.size;
  document.getElementById('selectionCount').textContent =
    count === 0 ? '0 interessi selezionati' : `${count} interest${count > 1 ? 'i' : 'e'} selezionat${count > 1 ? 'i' : 'o'}`;

  if (count === 0) {
    document.getElementById('profileEmpty').style.display = 'block';
    document.getElementById('profileData').style.display = 'none';
    return;
  }

  document.getElementById('profileEmpty').style.display = 'none';
  document.getElementById('profileData').style.display = 'block';

  const selectedPrefs = preferences.filter(p => selected.has(p.cat));
  const allTags = [...new Set(selectedPrefs.flatMap(p => p.tags))];
  const allAds = selectedPrefs.flatMap(p => p.ads);
  const confidence = Math.min(60 + count * 8, 98);

  // Avatar del profilo
  const avatarMap = { sport:'🏃', musica:'🎧', gaming:'🕹️', viaggi:'🧳', libri:'📖', cibo:'🍔', moda:'👗', tech:'💻', fitness:'💪', arte:'🎨' };
  const firstCat = [...selected][0];
  document.getElementById('profileAvatar').textContent = avatarMap[firstCat] || '🤖';

  // Titolo del profilo
  const titleMap = { sport:'L\'Appassionato di Sport', musica:'L\'Amante della Musica', gaming:'Il Gamer', viaggi:'Il Globetrotter', libri:'Il Lettore Accanito', cibo:'Il Buongustaio', moda:'Il Trendsetter', tech:'Il Nerd della Tech', fitness:'Il Patito del Fitness', arte:'L\'Anima Creativa' };
  document.getElementById('profileTitle').textContent = count === 1 ? (titleMap[firstCat] || 'Utente Digitale') : 'Utente Multi-Interesse';
  document.getElementById('profileSubtitle').textContent = `Indice di confidenza: ${confidence}% · ${allTags.length} attributi di profilo`;

  // Tag
  const tagsEl = document.getElementById('profileTags');
  tagsEl.innerHTML = '';
  allTags.slice(0, 8).forEach((tag, i) => {
    const span = document.createElement('span');
    span.className = 'profile-tag';
    span.style.animationDelay = (i * 0.05) + 's';
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  // Barre di punteggio
  const scoreColors = ['#2563eb','#7c3aed','#0d9488','#d97706','#16a34a','#dc2626','#db2777','#0891b2','#65a30d','#9333ea'];
  const scoreBarsEl = document.getElementById('scoreBars');
  scoreBarsEl.innerHTML = '<div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);letter-spacing:0.06em;text-transform:uppercase;margin-bottom:0.75rem">Punteggi di Interesse</div>';
  selectedPrefs.forEach((p, i) => {
    const score = Math.floor(Math.random() * 30 + 65);
    const row = document.createElement('div');
    row.className = 'score-row';
    row.innerHTML = `
      <div class="score-label">${p.label}</div>
      <div class="score-track"><div class="score-fill" style="width:0%;background:${p.color}" data-target="${score}"></div></div>
      <div class="score-val">${score}%</div>
    `;
    scoreBarsEl.appendChild(row);
  });
  // Anima le barre
  setTimeout(() => {
    scoreBarsEl.querySelectorAll('.score-fill').forEach(fill => {
      fill.style.width = fill.dataset.target + '%';
    });
  }, 50);

  // Pubblicità mirate
  const adsEl = document.getElementById('profileAds');
  adsEl.innerHTML = '<div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);letter-spacing:0.06em;text-transform:uppercase;margin-bottom:0.75rem">🎯 Contenuti Mirati Mostrati a Te</div>';
  const shownAds = allAds.slice(0, Math.min(5, allAds.length));
  shownAds.forEach((ad, i) => {
    const item = document.createElement('div');
    item.className = 'ad-item';
    item.style.animationDelay = (i * 0.08) + 's';
    item.innerHTML = `<span class="ad-badge">PUB</span><span style="color:var(--text-secondary)">${ad}</span><span style="margin-left:auto;font-size:0.72rem;color:var(--text-muted)">Basato sul tuo profilo</span>`;
    adsEl.appendChild(item);
  });
}

function resetDemo() {
  selected.clear();
  document.querySelectorAll('.pref-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('selectionCount').textContent = '0 interessi selezionati';
  document.getElementById('profileEmpty').style.display = 'block';
  document.getElementById('profileData').style.display = 'none';
}

// ===== MICRO-INTERAZIONI: Evidenziazione nav allo scroll =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#'+current ? 'var(--accent-blue)' : '';
    a.style.fontWeight = a.getAttribute('href') === '#'+current ? '700' : '';
  });
});

// ===== MICRO-INTERAZIONI: Inclinazione card al passaggio del mouse =====
document.querySelectorAll('.card, .example-card, .tip-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.4s ease';
  });
});
