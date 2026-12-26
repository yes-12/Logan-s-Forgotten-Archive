// 1. Your Archive Data — add new demos right here
let ARCHIVE_ITEMS = [];

async function initArchive() {
  try {
    const response = await fetch('demos.json');
    ARCHIVE_ITEMS = await response.json();
    renderDrawer();
  } catch (err) {
    drawerEl.innerHTML = `<p class="meta-label">Could not load demos.json. Run "node build-index.js" first.</p>`;
  }
}

// 2. Grab DOM Elements
const drawerEl = document.getElementById('drawer');
const backdropEl = document.getElementById('desk-backdrop');
const openFolderEl = document.getElementById('open-folder');
const closeBtn = document.getElementById('close-folder');
const stageEl = document.getElementById('demo-stage');

// 3. Render the Folder Stack
function renderDrawer() {
  drawerEl.innerHTML = ARCHIVE_ITEMS.map((item, index) => `
    <section class="folder" data-stock="${item.stock}" data-index="${index}" tabindex="0" role="button" aria-label="Open ${item.title}">
      <div class="folder__tab">
        <span>${item.tab}</span>
      </div>
      <div class="folder__slip">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <strong>${item.title}</strong>
          ${item.stamp ? `<span class="stamp">${item.stamp}</span>` : ''}
        </div>
        <span class="meta-label">${item.id} — FILED ${item.date}</span>
      </div>
    </section>
  `).join('');
}

// 4. Open a Folder onto the Desk
function openFolder(item) {
  openFolderEl.dataset.stock = item.stock;
  document.getElementById('open-id').textContent = `${item.id} // FILED ${item.date}`;
  document.getElementById('open-title').textContent = item.title;
  document.getElementById('open-desc').textContent = item.desc;
  document.getElementById('open-note').textContent = item.note ? `"${item.note}"` : '';

  // Reveal overlay and trigger CSS transition on next frame
  backdropEl.hidden = false;
  requestAnimationFrame(() => backdropEl.classList.add('is-visible'));

  // Lazy-load the demo iframe so the opening animation stays silky smooth
  stageEl.innerHTML = `<iframe src="${item.demoUrl}" title="${item.title}" loading="lazy"></iframe>`;
}

// 5. Put the Folder Back
function closeFolder() {
  backdropEl.classList.remove('is-visible');
  backdropEl.addEventListener('transitionend', () => {
    backdropEl.hidden = true;
    stageEl.innerHTML = ''; // Unmount demo to stop background CPU/audio
  }, { once: true });
}

// 6. Event Listeners (Click + Keyboard)
drawerEl.addEventListener('click', (e) => {
  const folder = e.target.closest('.folder');
  if (folder) openFolder(ARCHIVE_ITEMS[folder.dataset.index]);
});

drawerEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const folder = e.target.closest('.folder');
    if (folder) {
      e.preventDefault();
      openFolder(ARCHIVE_ITEMS[folder.dataset.index]);
    }
  }
});

closeBtn.addEventListener('click', closeFolder);
backdropEl.addEventListener('click', (e) => {
  if (e.target === backdropEl) closeFolder();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !backdropEl.hidden) closeFolder();
});

initArchive();
