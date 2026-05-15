// Navegación Móvil
const navButton = document.querySelector('.nav-toggle');
const nav = document.querySelector('#main-nav');

if (navButton && nav) {
  navButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navButton.setAttribute('aria-expanded', String(isOpen));
    // Cambio visual del icono
    navButton.textContent = isOpen ? '✕' : '☰';
  });
}

// Filtros de la Carta
const chips = document.querySelectorAll('.filter-chip');
const cards = document.querySelectorAll('.drink-card');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;

    // Actualizar estado activo
    chips.forEach((item) => item.classList.remove('is-active'));
    chip.classList.add('is-active');

    // Filtrado con efecto visual simple
    cards.forEach((card) => {
      const visible = filter === 'todos' || card.dataset.category === filter;
      card.style.display = visible ? 'block' : 'none';
    });
  });
});

// Formulario de Reservas
const form = document.querySelector('#reservaForm');
const message = document.querySelector('#mensaje-formulario');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = document.querySelector('#nombre').value.trim();
    const correo = document.querySelector('#correo').value.trim();
    const personas = Number(document.querySelector('#personas').value);
    const fecha = document.querySelector('#fecha').value;

    message.className = 'form-message'; // Reiniciar clases

    if (!nombre || !correo || !fecha || personas < 1) {
      message.textContent = 'Error: Por favor completa todos los campos correctamente.';
      message.classList.add('error');
      return;
    }

    message.textContent = `¡Reserva exitosa para ${nombre}! Revisa tu correo: ${correo}.`;
    message.classList.add('success');
    form.reset();
  });
}