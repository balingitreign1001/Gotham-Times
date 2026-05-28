const coverButton = document.getElementById('coverButton');
const articlePanel = document.getElementById('articlePanel');
const nextPageButton = document.getElementById('nextPageButton');
const pageTwoPanel = document.getElementById('pageTwoPanel');
const backToCover = document.getElementById('backToCover');

// Ensure initial state: only cover visible, article and page two hidden
if (articlePanel) articlePanel.classList.add('hidden');
if (pageTwoPanel) pageTwoPanel.classList.add('hidden');

if (coverButton) {
  coverButton.addEventListener('click', () => {
    if (!articlePanel) return;
    // show article panel
    articlePanel.classList.remove('hidden');
    if (pageTwoPanel) pageTwoPanel.classList.add('hidden');
    articlePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

if (nextPageButton) {
  nextPageButton.addEventListener('click', () => {
    if (articlePanel) articlePanel.classList.add('hidden');
    if (pageTwoPanel) pageTwoPanel.classList.remove('hidden');
    if (pageTwoPanel) pageTwoPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

if (backToCover) {
  backToCover.addEventListener('click', () => {
    if (pageTwoPanel) pageTwoPanel.classList.add('hidden');
    if (articlePanel) {
      articlePanel.classList.remove('hidden');
      articlePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
