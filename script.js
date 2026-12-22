document.addEventListener('DOMContentLoaded', () => {
  // 1. Funcionalidad para expandir/contraer los perfiles (Escuchante, Ciudadano, Reeducador)
  const titulosPerfil = document.querySelectorAll('.perfil-item h3');

  titulosPerfil.forEach(titulo => {
    titulo.addEventListener('click', () => {
      const contenido = titulo.nextElementSibling;
      if (contenido) {
        const estaOculto = contenido.style.display === 'none';
        contenido.style.display = estaOculto ? 'block' : 'none';
      }
    });
  });

  // 2. Envío del formulario minimalista directo a tu WhatsApp (opcional)
  const formulario = document.getElementById('form-contacto');
  if (formulario) {
    formulario.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = formulario.querySelector('[name="nombre"]')?.value || '';
      const email = formulario.querySelector('[name="email"]')?.value || '';
      const mensaje = formulario.querySelector('[name="mensaje"]')?.value || '';

      const textoWhatsApp = `Hola Jeason, soy ${nombre} (${email}). ${mensaje}`;
      const url = `https://wa.me/573144891158?text=${encodeURIComponent(textoWhatsApp)}`;

      window.open(url, '_blank');
      formulario.reset();
    });
  }
});