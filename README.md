# EcoPutumayo Expeditions 🌿

> **Sitio Web Empresarial para Organización Ecoturística y Comunitaria del Putumayo**  
> Proyecto desarrollado con **HTML5 Semántico**, **CSS3 Avanzado**, **JavaScript Vanilla** y **Bootstrap 5**.

Repositorio oficial: [https://github.com/Tatianaak/ecoputumayo.git](https://github.com/Tatianaak/ecoputumayo.git)

---

## 📌 1. Descripción del Proyecto

**EcoPutumayo Expeditions** es una plataforma web desarrollada para una organización ecoturística y comunitaria con sede en Mocoa, departamento del Putumayo (Colombia). El propósito del sitio es fomentar el turismo regenerativo, la protección biocultural del piedemonte amazónico y la dignificación económica de las familias campesinas e indígenas locales a través de rutas guiadas seguras y de bajo impacto.

El diseño se aleja del aspecto plano tradicional mediante una paleta inspirada en la Amazonía, tipografía cuidada, modo oscuro persistente, animaciones sutiles y componentes interactivos diseñados para ofrecer una experiencia de usuario intuitiva y moderna.

---

## 🚀 2. Características y Funcionalidades

### 🌐 Diseño y Estructura (5 Páginas Interconectadas)
- **`index.html` (Inicio)**: Hero banner inmersivo, carrusel de expediciones destacadas con Bootstrap 5, tarjetas de propuesta de valor y widget en tiempo real con el estado meteorológico.
- **`nosotros.html` (Nosotros)**: Reseña histórica, misión, visión 2030, perfiles del equipo multidisciplinario y acordeón interactivo de preguntas frecuentes y políticas de sostenibilidad.
- **`destinos.html` (Destinos y Rutas)**: Catálogo de 6 rutas (Fin del Mundo, Cañón del Mandiyaco, Ojo de Dios, Hornoyaco, Centro Experimental CEA y Valle de Sibundoy) con filtrado dinámico por categoría y ventanas modales de itinerario detallado.
- **`galeria.html` (Galería Multimedia)**: Registro fotográfico con filtros de categoría y un visor interactivo tipo **Lightbox** con navegación por flechas de teclado y botones en pantalla.
- **`contacto.html` (Contacto y Reservas)**: Formulario de solicitud de expediciones con validación en tiempo real por JavaScript, alertas de estado, horarios y mapa interactivo de Mocoa.

### ⚡ Interactividad con JavaScript Vanilla
- **Consumo de API Externa**: Integración con la API REST meteorológica de [Open-Meteo](https://open-meteo.com/) para consultar en tiempo real la temperatura, humedad, viento y condiciones del clima en Mocoa (`1.1528° N, -76.6521° W`).
- **Persistencia de Preferencias (LocalStorage)**: Selector de modo claro/oscuro que memoriza la elección del visitante o detecta su preferencia a nivel de sistema operativo (`prefers-color-scheme`).
- **Validación Robusta de Formularios**: Control en tiempo real de campos obligatorios, sintaxis de correo electrónico, longitud de teléfono, fechas válidas (bloqueo de fechas pasadas) y aforo de viajeros.
- **Componentes Dinámicos**: Modales de Bootstrap, acordeones accesibles, carruseles sincronizados y filtrado reactivo del DOM sin recargar la página.

---

## 📁 3. Estructura del Repositorio

```text
actividad_abd/
├── assets/
│   ├── css/
│   │   └── styles.css               # Variables CSS, paleta amazónica, dark-mode y animaciones
│   └── js/
│       ├── main.js                  # Lógica del tema (LocalStorage) y barra de navegación
│       ├── weather-api.js           # Consumo asíncrono (fetch) de la API del clima de Mocoa
│       ├── gallery.js               # Filtro de fotografías y visor lightbox con navegación
│       └── contact-validation.js    # Validación en tiempo real y eventos de reserva
├── docs/
│   ├── DOCUMENTACION_TECNICA.md     # Especificación de arquitectura, endpoints y CSS
│   └── MANUAL_DE_USUARIO.md         # Guía de uso paso a paso para el usuario final
├── .gitignore                       # Exclusión de temporales y configuraciones de editor
├── index.html                       # Página principal
├── nosotros.html                    # Página institucional y equipo
├── destinos.html                    # Catálogo de rutas con modales
├── galeria.html                     # Galería de fotos con visor
├── contacto.html                    # Formulario de contacto y mapa
└── README.md                        # Documentación general del proyecto
```

---

## 🛠️ 4. Tecnologías Empleadas

| Tecnología | Rol en el Proyecto |
|---|---|
| **HTML5** | Estructura semántica (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) |
| **CSS3** | Variables personalizadas (`:root`), Flexbox, CSS Grid, transiciones y animaciones suaves |
| **JavaScript (ES6+)** | `async/await`, `fetch`, manipulación del DOM, eventos de teclado y `localStorage` |
| **Bootstrap 5.3.3** | Sistema de rejilla responsivo, barra de navegación colapsable, modales, acordeón y carrusel |
| **Bootstrap Icons** | Iconografía vectorial ligera y accesible |
| **Google Fonts** | Tipografías *Montserrat* (títulos) y *Poppins* (lectura) |
| **Open-Meteo API** | Datos meteorológicos abiertos en tiempo real de Mocoa, Putumayo |
| **Git & GitHub** | Control de versiones, ramas por funcionalidad (`feature/*`) y commits organizados |

---

## 💻 5. Instrucciones de Ejecución Local

No se requiere ningún gestor de paquetes o servidor de backend complejo para visualizar el proyecto:

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/Tatianaak/ecoputumayo.git
   cd ecoputumayo
   ```

2. **Abrir en el navegador**:
   - Puedes abrir directamente el archivo `index.html` con cualquier navegador web moderno (Google Chrome, Firefox, Microsoft Edge, Safari).
   - Alternativamente, si utilizas Visual Studio Code, puedes utilizar la extensión **Live Server** para una experiencia con recarga automática.

---

## 🌿 6. Flujo de Trabajo en Git

El proyecto siguió un estricto flujo de ramas por funcionalidad (*feature branching*) con mensajes de confirmación descriptivos y fusiones ordenadas hacia `main`:

- `feature/base-structure`: Creación de la estructura de carpetas, hoja de estilos con tema amazónico y script principal.
- `feature/home-weather-api`: Maquetación de la página principal, carrusel y consumo de la API de Open-Meteo.
- `feature/nosotros-faq`: Página institucional con perfiles de equipo y acordeón interactivo de preguntas frecuentes.
- `feature/destinos-modales`: Catálogo de rutas, filtros de categorías y ventanas modales de itinerario.
- `feature/galeria-lightbox`: Galería multimedia con filtrado y visor lightbox con navegación por teclado.
- `feature/contacto-validacion`: Formulario con validación en tiempo real por JavaScript y mapa de Mocoa.
- `feature/docs-and-readme`: Manual de usuario y documentación técnica completa.

---

## 👥 7. Equipo y Créditos

Proyecto formativo y empresarial desarrollado para el departamento del Putumayo.
- **Repositorio**: [Tatianaak/ecoputumayo](https://github.com/Tatianaak/ecoputumayo.git)
- **Año**: 2026
