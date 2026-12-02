const SECRET_WORDS = ['pistons', 'postons', 'parola'];

const glitchOverlay = document.getElementById('glitch-overlay');

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resetFilterBtn = document.getElementById('reset-filter');
const dispatchCards = document.querySelectorAll('.dispatch-card');
const emptySearchMsg = document.getElementById('empty-search');

const tabButtons = document.querySelectorAll('[data-tab-target]');
const navItems = document.querySelectorAll('.nav-item');
const tabPanels = document.querySelectorAll('.tab-panel');

function switchTab(targetName) {
  const targetPanel = document.getElementById('tab-' + targetName);
  if (!targetPanel) return;

  tabPanels.forEach((panel) => {
    panel.classList.toggle('active', panel === targetPanel);
  });

  navItems.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tabTarget === targetName);
  });
}

function flashAndRun(callback) {
  glitchOverlay.classList.add('active');
  setTimeout(() => {
    callback();
    setTimeout(() => {
      glitchOverlay.classList.remove('active');
    }, 150);
  }, 180);
}

function enterClandestine() {
  flashAndRun(() => {
    window.location.href = 'nightshift.html';
  });
}

function filterDispatches(query) {
  const term = query.trim().toLowerCase();
  let visibleCount = 0;

  dispatchCards.forEach((card) => {
    const text = (card.textContent + ' ' + (card.dataset.tags || '')).toLowerCase();
    const match = term === '' || text.includes(term);
    card.classList.toggle('hidden', !match);
    if (match) visibleCount += 1;
  });

  emptySearchMsg.classList.toggle('hidden', visibleCount > 0);
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();

  if (SECRET_WORDS.includes(query)) {
    enterClandestine();
    return;
  }

  filterDispatches(query);
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!SECRET_WORDS.includes(query)) {
    filterDispatches(query);
  }
});

resetFilterBtn.addEventListener('click', () => {
  searchInput.value = '';
  filterDispatches('');
});

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchTab(btn.dataset.tabTarget);
  });
});

const initialTab = new URLSearchParams(window.location.search).get('tab');
if (initialTab) {
  switchTab(initialTab);
}
