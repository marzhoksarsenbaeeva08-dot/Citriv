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
