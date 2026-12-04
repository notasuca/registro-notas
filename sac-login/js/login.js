/* Login simulado (solo para el ejercicio de maquetación).
   Las credenciales están fijas en el código; en un sistema real
   la validación se hace siempre en el servidor. */
const CREDENCIALES = { usuario: '00190621', clave: '*PNRHj7CSt' };

const form = document.getElementById('form-login');
const campoUsuario = document.getElementById('usuario');
const campoClave = document.getElementById('clave');
const mensajeError = document.getElementById('error');

function mostrarError(texto) {
  mensajeError.textContent = texto;
  mensajeError.hidden = false;
}

function ocultarError() {
  mensajeError.hidden = true;
  mensajeError.textContent = '';
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const usuario = campoUsuario.value.trim();
  const clave = campoClave.value;

  if (usuario === '' || clave === '') {
    mostrarError('Debe ingresar su usuario y contraseña.');
    (usuario === '' ? campoUsuario : campoClave).focus();
    return;
  }

  if (usuario === CREDENCIALES.usuario && clave === CREDENCIALES.clave) {
    ocultarError();
    sessionStorage.setItem('sac_usuario', usuario);
    window.location.href = 'bienvenida.html';
    return;
  }

  mostrarError('Credenciales incorrectas. Verifique su usuario y contraseña.');
  campoClave.value = '';
  campoClave.focus();
});

form.addEventListener('reset', ocultarError);
