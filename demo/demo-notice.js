(() => {
  const banner = document.createElement('div');
  banner.textContent = 'このページは制作デモです。予約・購入・お問い合わせの送信はできません。';
  banner.style.cssText = 'position:relative;z-index:10000;padding:10px 16px;text-align:center;background:#263b48;color:white;font:14px/1.5 sans-serif;';
  document.body.prepend(banner);

  const message = document.createElement('div');
  message.setAttribute('role', 'status');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'position:fixed;z-index:10001;bottom:20px;left:50%;transform:translateX(-50%);max-width:90vw;padding:12px 18px;background:#263b48;color:white;border-radius:6px;font:14px/1.5 sans-serif;display:none;';
  document.body.append(message);
  let timer;
  function showNotice() {
    message.textContent = 'デモのため、この機能はご利用いただけません。';
    message.style.display = 'block';
    clearTimeout(timer);
    timer = setTimeout(() => { message.style.display = 'none'; }, 4000);
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || link.matches('.pagetop, #js-pagetop') || link.dataset.demoHome === 'true') return;
    const href = link.getAttribute('href');
    if (href === '#' || href === '' || href === '#business' || href === '#cart' || href === 'https://line.me/予約リンク') {
      event.preventDefault();
      event.stopImmediatePropagation();
      showNotice();
    }
  }, true);
  document.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    showNotice();
  }, true);
})();
