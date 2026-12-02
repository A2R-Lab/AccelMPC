const menu = document.querySelector('#menu');
const sections = document.querySelector('#sections');
menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
sections.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const copy = document.querySelector('#copy');
copy.hidden = false;
copy.addEventListener('click', async () => {
  const citation = document.querySelector('#bibtex');
  const feedback = document.querySelector('#feedback');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    feedback.textContent = 'Copied.';
  } catch {
    // HTTP previews on private network addresses lack the async Clipboard API.
    const selection = window.getSelection();
    selection.selectAllChildren(citation);
    feedback.textContent = document.execCommand('copy') ? 'Copied.' : 'Citation selected. Use your device’s copy command.';
  }
});
