// Menu przewija stronę bez dopisywania #kontakt itp. do adresu.
const pokaz = (cel) => {
  cel.scrollIntoView();
  cel.tabIndex = -1;
  cel.focus({ preventScroll: true });
};

for (const link of document.querySelectorAll('a[href^="#"]')) {
  const cel = document.getElementById(link.hash.slice(1));
  if (!cel) continue;
  link.href = location.pathname;
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    pokaz(cel);
  });
}

// Stary link z # nadal trafia w dobre miejsce, potem adres jest czyszczony.
addEventListener('load', () => {
  if (location.hash || location.search) history.replaceState(null, '', location.pathname);
});

// Na telefonie mailto otwiera aplikację poczty. Na komputerze często nic nie robi, więc otwieramy Gmaila.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  for (const link of document.querySelectorAll('a[href^="mailto:"]')) {
    const adres = link.pathname;
    link.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(adres);
    link.target = '_blank';
    link.rel = 'noopener';
  }
}

const kopiuj = document.querySelector('.kopiuj');
kopiuj.hidden = false;
kopiuj.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(kopiuj.dataset.adres);
    kopiuj.textContent = kopiuj.dataset.gotowe;
  } catch {
    getSelection().selectAllChildren(document.querySelector('.adres'));
  }
});
