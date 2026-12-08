const menuBtn = document.getElementById('menuBtn'),
      nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.textContent = nav.classList.contains('open') ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.textContent = '☰';
}));

const details = {
  a: { tag: 'SAMPLE A', title: 'Негізгі пленка', text: 'Пектин мен судан дайындалатын глицеринсіз базалық үлгі. Сыртқы түрі, біркелкілігі, қалыңдығы және тұтастығы бағаланады.', formula: 'Құрамы: пектин + су' },
  b: { tag: 'SAMPLE B', title: 'Иілгіштік үлгісі', text: 'Пектин мен суға аз мөлшерде глицерин қосылады. Глицериннің аз мөлшерінің иілгіштікке ықпалы зерттеледі.', formula: 'Құрамы: пектин + су + аз глицерин' },
  c: { tag: 'SAMPLE C', title: 'Құрам әсерін зерттеу', text: 'Бұл үлгіде глицерин мөлшері B үлгісіне қарағанда көбірек. Екі үлгінің қасиеттері салыстырылады.', formula: 'Құрамы: пектин + су + көбірек глицерин' }
};

const modal = document.getElementById('modal');
document.querySelectorAll('[data-product]').forEach(btn => btn.addEventListener('click', () => {
  const d = details[btn.dataset.product];
  document.getElementById('modalTag').textContent = d.tag;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalText').textContent = d.text;
  document.getElementById('modalFormula').textContent = d.formula;
  modal.classList.add('open');
}));

function closeModal() { modal.classList.remove('open'); }
document.querySelectorAll('[data-close]').forEach(x => x.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const revenue = document.getElementById('revenue'),
      rate = document.getElementById('rate'),
      fixed = document.getElementById('fixed'),
      profit = document.getElementById('profit');

const money = n => new Intl.NumberFormat('kk-KZ', { maximumFractionDigits: 0 }).format(n) + ' ₸';

function calc() {
  const r = Math.max(0, Number(revenue.value) || 0),
        p = Math.min(100, Math.max(0, Number(rate.value) || 0)),
        f = Math.max(0, Number(fixed.value) || 0),
        v = r - r * p / 100 - f;
  profit.textContent = money(v);
  profit.style.color = v >= 0 ? '#f2a33a' : '#ffb1a1';
}

[revenue, rate, fixed].forEach(x => x.addEventListener('input', calc));
calc();

const compPhoto = document.getElementById('companyPhoto');
const qModal = document.getElementById('quoteModal');
const qClose = document.getElementById('quoteClose');

if (compPhoto && qModal) {
  compPhoto.addEventListener('click', () => {
    qModal.classList.add('show');
  });

  qClose.addEventListener('click', (e) => {
    e.stopPropagation();
    qModal.classList.remove('show');
  });

  qModal.addEventListener('click', (e) => {
    if (e.target === qModal) {
      qModal.classList.remove('show');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      qModal.classList.remove('show');
    }
  });
}
/* EQUIPMENT СҮЗГІСІ */
const eqTabs = document.querySelectorAll('.eq-tab');
const eqCards = document.querySelectorAll('.eq-card');

eqTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    eqTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;
    eqCards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});
/* ӨНДІРІС ПРОЦЕСІ — 6 КЕЗЕҢДІК АУЫСТЫРҒЫШ */
const procSteps = document.querySelectorAll('.proc-step');
const procBar = document.getElementById('procProgressBar');
const procPill = document.getElementById('procPill');
const procOutput = document.getElementById('procOutput');
const procTitle = document.getElementById('procDetailTitle');
const procSub = document.getElementById('procDetailSub');
const procText = document.getElementById('procDetailText');
const procBox = document.getElementById('procDetailBox');

if (procSteps.length && procBar) {
  procSteps.forEach((step, idx) => {
    step.addEventListener('click', () => {
      procSteps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');

      const percent = ((idx + 1) / procSteps.length) * 100;
      procBar.style.width = `${percent}%`;

      procPill.textContent = `КЕЗЕҢ 0${idx + 1} / 06`;
      procOutput.textContent = step.dataset.output;
      procTitle.textContent = step.dataset.title;
      procSub.textContent = step.dataset.sub;
      procText.textContent = step.dataset.detail;

      if (procBox) {
        procBox.style.animation = 'none';
        void procBox.offsetWidth;
        procBox.style.animation = 'procFade 0.35s ease';
      }
    });
  });
}

/* КРЕАТИВТІ YOUTUBE ВИДЕО-ПЛЕЕР (w4zzXsA2mKE) */
const ytShowcase = document.getElementById('ytShowcase');
const ytOpenBtn = document.getElementById('ytOpenBtn');
const ytPlayBtn = document.getElementById('ytPlayBtn');
const ytPoster = document.getElementById('ytPoster');
const ytPlayerWrap = document.getElementById('ytPlayerWrap');
const ytHint = document.getElementById('ytHint');

function playBioCitrusVideo() {
  const videoId = ytShowcase?.dataset.ytId || 'w4zzXsA2mKE';
  if (!ytPlayerWrap) return;

  if (!ytPlayerWrap.querySelector('iframe')) {
    ytPlayerWrap.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
        title="BioCitrus — Өндіріс процесі (3 мин)"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `;
  }
  if (ytPoster) ytPoster.classList.add('hidden');
  if (ytHint) {
    ytHint.textContent = 'Бейнеролик іске қосылды. Толық экранға ашу үшін видеоның төменгі оң жақ белгісін басыңыз.';
    ytHint.style.color = '#9be3b4';
  }
}

if (ytPlayBtn) ytPlayBtn.addEventListener('click', playBioCitrusVideo);
if (ytOpenBtn) ytOpenBtn.addEventListener('click', playBioCitrusVideo);
