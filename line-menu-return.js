(() => {
  if (new URLSearchParams(location.search).get('from') !== 'line') return;

  const officialChat = 'https://line.me/R/oaMessage/%40460jqljz';
  const label = '公式LINEに戻る';

  for (const link of document.querySelectorAll('[data-line-return]')) {
    link.href = officialChat;
    link.textContent = '← ' + label;
    link.classList.add('line-menu-link');
    link.hidden = false;
  }

  for (const element of document.querySelectorAll('[data-line-hide]')) {
    element.hidden = true;
  }

  for (const element of document.querySelectorAll('[data-line-label]')) {
    element.textContent = label;
  }

  for (const link of document.querySelectorAll('[data-line-source]')) {
    const destination = new URL(link.href);
    destination.searchParams.set('from', link.dataset.lineSource);
    link.href = destination.href;
  }
})();
