/* Consultar notas: cada asignatura tiene su panel plegable y sus filtros. */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.evaluaciones').forEach((panel) => {

    /* Panel plegable */
    const boton = panel.querySelector('.evaluaciones__boton');
    const cuerpo = document.getElementById(boton.getAttribute('aria-controls'));

    boton.addEventListener('click', () => {
      const abierto = boton.getAttribute('aria-expanded') === 'true';
      boton.setAttribute('aria-expanded', String(!abierto));
      cuerpo.hidden = abierto;
    });

    /* Filtros por columna */
    const tabla = panel.querySelector('.tabla');
    const filtros = tabla.querySelectorAll('.filtro input');
    const filas = tabla.querySelectorAll('tbody tr');

    function aplicarFiltros() {
      const valores = Array.from(filtros).map((i) => i.value.trim().toLowerCase());

      filas.forEach((fila) => {
        const visible = valores.every((v, i) =>
          v === '' || fila.cells[i].textContent.toLowerCase().includes(v)
        );
        fila.hidden = !visible;
      });
    }

    filtros.forEach((input) => input.addEventListener('input', aplicarFiltros));

    tabla.querySelectorAll('.filtro__limpiar').forEach((limpiar) => {
      limpiar.addEventListener('click', () => {
        const input = limpiar.previousElementSibling;
        input.value = '';
        aplicarFiltros();
        input.focus();
      });
    });
  });
});
