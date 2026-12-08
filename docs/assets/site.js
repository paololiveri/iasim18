(() => {
  const nav = document.querySelector('nav');
  const menuToggle = document.querySelector('.menu-toggle');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  const drops = [...document.querySelectorAll('.dropdown')];
  function closeDrop(drop) {
    drop.classList.remove('open');
    drop.querySelector('.drop-button').setAttribute('aria-expanded','false');
  }
  drops.forEach(drop => {
    const button = drop.querySelector('.drop-button');
    button.addEventListener('click', event => {
      event.stopPropagation();
      const open = !drop.classList.contains('open');
      drops.filter(other => other !== drop).forEach(closeDrop);
      drop.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', event => {
    if (!nav?.contains(event.target)) drops.forEach(closeDrop);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      drops.forEach(closeDrop);
      nav?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded','false');
    }
  });
  document.querySelectorAll('.map-load').forEach(button => button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.title = 'Map of the Washington Athletic Club in Seattle';
    iframe.src = 'https://maps.google.com/maps?q=47.609658,-122.333478&z=16&output=embed';
    iframe.referrerPolicy = 'no-referrer';
    iframe.loading = 'lazy';
    button.closest('.map-placeholder').replaceWith(iframe);
  }));
  const photos = [...document.querySelectorAll('.photo-single')];
  if (photos.length && typeof HTMLDialogElement !== 'undefined') {
    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    const img = document.createElement('img');
    img.alt = 'Conference photograph';
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'close'; close.textContent = '×';
    close.setAttribute('aria-label','Close photograph');
    close.addEventListener('click',()=>dialog.close());
    dialog.append(img, close);document.body.append(dialog);
    photos.forEach(photo => photo.addEventListener('click',event => {
      event.preventDefault(); img.src=photo.href;
      dialog.showModal();
    }));
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  }
})();