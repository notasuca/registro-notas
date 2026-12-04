/* Submenú de "Consulta de notas": se abre con hover/foco (CSS)
   y también con clic o toque; se cierra con clic fuera o Escape. */
document.addEventListener('DOMContentLoaded', () => {
  const item = document.querySelector('.menu__item--submenu');
  if (!item) return;

  const enlace = item.querySelector('.menu__enlace');

  function abrir(abierto) {
    item.classList.toggle('abierto', abierto);
    enlace.setAttribute('aria-expanded', String(abierto));
  }

  enlace.addEventListener('click', (e) => {
    e.preventDefault();
    abrir(!item.classList.contains('abierto'));
  });

  document.addEventListener('click', (e) => {
    if (!item.contains(e.target)) abrir(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && item.classList.contains('abierto')) {
      abrir(false);
      enlace.focus();
    }
  });
});
