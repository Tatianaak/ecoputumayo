/**
 * gallery.js - Controlador de la galería interactiva
 * Administra el filtrado por categorías y el visor modal tipo lightbox con navegación.
 */

document.addEventListener('DOMContentLoaded', () => {
  initGalleryFilter();
  initGalleryLightbox();
});

/**
 * Filtro de imágenes por categorías
 */
function initGalleryFilter() {
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Cambio de clases de estilo en los botones
      filterButtons.forEach(btn => {
        btn.classList.remove('btn-eco-primary', 'active');
        btn.classList.add('btn-eco-outline');
      });
      button.classList.remove('btn-eco-outline');
      button.classList.add('btn-eco-primary', 'active');

      const filterValue = button.getAttribute('data-filter');

      // Mostrar u ocultar elementos según la categoría seleccionada
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === itemCategory) {
          item.style.display = 'block';
          item.classList.add('animate-fade-in');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Visor interactivo lightbox con controles anterior/siguiente y teclado
 */
function initGalleryLightbox() {
  const modalElement = document.getElementById('lightboxModal');
  if (!modalElement) return;

  const modalImg = document.getElementById('lightboxImage');
  const modalCaption = document.getElementById('lightboxCaption');
  const modalLocation = document.getElementById('lightboxLocation');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  
  // Elementos clicables de la galería
  const clickableItems = Array.from(document.querySelectorAll('.gallery-zoom-trigger'));
  let currentIndex = 0;

  function updateLightboxContent(index) {
    if (index < 0) index = clickableItems.length - 1;
    if (index >= clickableItems.length) index = 0;
    currentIndex = index;

    const currentTrigger = clickableItems[currentIndex];
    const highResSrc = currentTrigger.getAttribute('data-img-src');
    const title = currentTrigger.getAttribute('data-img-title');
    const location = currentTrigger.getAttribute('data-img-location');

    modalImg.src = highResSrc;
    modalImg.alt = title;
    modalCaption.textContent = title;
    modalLocation.textContent = location;
  }

  // Apertura del modal al hacer clic en una foto
  clickableItems.forEach((trigger, idx) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      updateLightboxContent(idx);
    });
  });

  // Botón imagen anterior
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      updateLightboxContent(currentIndex - 1);
    });
  }

  // Botón imagen siguiente
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      updateLightboxContent(currentIndex + 1);
    });
  }

  // Navegación con flechas del teclado cuando el modal está abierto
  document.addEventListener('keydown', (e) => {
    const isModalOpen = modalElement.classList.contains('show');
    if (!isModalOpen) return;

    if (e.key === 'ArrowLeft') {
      updateLightboxContent(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      updateLightboxContent(currentIndex + 1);
    }
  });
}
