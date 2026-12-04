/* Protege bienvenida.html: si no hay sesión iniciada, vuelve al login. */
if (!sessionStorage.getItem('sac_usuario')) {
  window.location.replace('index.html');
}

document.addEventListener('DOMContentLoaded', () => {
  const nombre = document.getElementById('nombre-usuario');
  if (nombre) nombre.textContent = sessionStorage.getItem('sac_usuario') || '';

  const boton = document.getElementById('boton-usuario');
  const menu = document.getElementById('menu-usuario');
  const cerrar = document.getElementById('cerrar-sesion');

  function abrirMenu(abrir) {
    menu.hidden = !abrir;
    boton.setAttribute('aria-expanded', String(abrir));
  }

  boton.addEventListener('click', (e) => {
    e.stopPropagation();
    abrirMenu(menu.hidden);
  });

  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target)) abrirMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      abrirMenu(false);
      boton.focus();
    }
  });

  cerrar.addEventListener('click', () => {
    sessionStorage.removeItem('sac_usuario');
    window.location.href = 'index.html';
  });
});
