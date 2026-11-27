/**
 * EcoPutumayo Expeditions - Script Principal
 * Gestión de tema claro/oscuro con LocalStorage, Navbar Scrolled y utilidades.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarScroll();
  initActiveNavLink();
});

/**
 * Inicializa y gestiona el modo oscuro/claro mediante localStorage
 */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  
  // 1. Obtener preferencia guardada o preferencia del sistema operativo
  const savedTheme = localStorage.getItem('ecoputumayo-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('ecoputumayo-theme', newTheme);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
      if (theme === 'dark') {
        themeIcon.className = 'bi bi-sun-fill';
        if (themeToggleBtn) themeToggleBtn.setAttribute('title', 'Cambiar a modo claro');
      } else {
        themeIcon.className = 'bi bi-moon-stars-fill';
        if (themeToggleBtn) themeToggleBtn.setAttribute('title', 'Cambiar a modo oscuro');
      }
    }
  }
}

/**
 * Agrega sombra y disminuye padding de la navbar al hacer scroll
 */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-custom');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * Marca el enlace activo en la barra de navegación según el archivo actual
 */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
