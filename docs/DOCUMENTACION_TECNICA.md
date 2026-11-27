# Documentación Técnica del Proyecto: EcoPutumayo Expeditions

Esta documentación describe la arquitectura, decisiones de diseño, módulos de código JavaScript, consumo de APIs y accesibilidad aplicados en el desarrollo del sitio web empresarial.

---

## 1. Arquitectura del Front-End

El proyecto se estructuró bajo una arquitectura **Multi-Page Application (MPA)** modular y ligera, prescindiendo de frameworks pesados para garantizar tiempos de carga inmediatos, accesibilidad y facilidad de mantenimiento.

### 1.1 Estructura Semántica HTML5
Cada una de las 5 páginas (`index.html`, `nosotros.html`, `destinos.html`, `galeria.html`, `contacto.html`) cuenta con:
- Declaración de idioma (`lang="es"`).
- Metaetiquetas de viewport responsivo (`viewport` con `width=device-width, initial-scale=1.0`).
- Elementos estructurales estándar: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`.
- Jerarquía estricta de encabezados (`h1` único por página, seguido de `h2` a `h6` en orden semántico).

---

## 2. Sistema de Diseño y Hoja de Estilos (`assets/css/styles.css`)

### 2.1 Paleta Amazónica y Modo Oscuro con Variables CSS
La apariencia se sustenta en Custom Properties de CSS3 que permiten cambiar la atmósfera del sitio dinámicamente entre modo claro y modo oscuro sin duplicar código:

```css
:root {
  --color-primary: #1b4332;       /* Verde selva profundo */
  --color-primary-light: #2d6a4f; /* Verde esmeralda */
  --color-accent: #52b788;        /* Acento vegetal */
  --color-accent-gold: #d4a373;   /* Acento tierra / dorado */
  --color-accent-warm: #e9c46a;   /* Calidez andina */
  --bg-main: #f8faf9;
  --bg-surface: #ffffff;
  --text-main: #1f2937;
}

[data-theme="dark"] {
  --bg-main: #0d1612;
  --bg-surface: #14221c;
  --bg-surface-elevated: #1b2e26;
  --text-main: #f3f4f6;
  --text-muted: #9ca3af;
  --border-color: #273e34;
}
```

### 2.2 Animaciones Suaves (Anti-saturación)
Se evitan efectos invasivos priorizando transiciones de opacidad y pequeños desplazamientos verticales:
- `@keyframes fadeInUp`: Entrada fluida para encabezados y tarjetas.
- Transiciones en botones y tarjetas con `cubic-bezier(0.4, 0, 0.2, 1)`.

---

## 3. Módulos JavaScript Vanilla

El código JavaScript fue separado por responsabilidades en `assets/js/`:

### 3.1 `main.js` (Núcleo y Preferencias)
- **Persistencia de Tema**: Lee y almacena el estado (`light` o `dark`) en `localStorage.getItem('ecoputumayo-theme')`. Si no existe valor guardado, sincroniza con `window.matchMedia('(prefers-color-scheme: dark)')`.
- **Efecto de Scroll en Navbar**: Detecta el desplazamiento vertical para contraer el padding de la barra de navegación y dotarla de sombra cuando `window.scrollY > 30`.
- **Detección de Página Activa**: Analiza la ruta actual mediante `window.location.pathname` y marca la clase `.active` en el enlace correspondiente del menú.

### 3.2 `weather-api.js` (Consumo Asíncrono de API Externa)
- **Proveedor**: [Open-Meteo Weather Forecast API](https://open-meteo.com/).
- **Endpoint**:
  ```text
  https://api.open-meteo.com/v1/forecast?latitude=1.1528&longitude=-76.6521&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=America%2FBogota
  ```
- **Parámetros**:
  - `latitude=1.1528`, `longitude=-76.6521`: Coordenadas oficiales de Mocoa, Putumayo.
  - `current`: Temperatura actual, humedad relativa, sensación térmica, código meteorológico WMO y velocidad del viento.
- **Mapeo de Códigos WMO**: Traduce los códigos estándar (0: Despejado, 51: Llovizna, 63: Lluvia moderada, 95: Tormenta) a texto en español e íconos temáticos de Bootstrap Icons.
- **Tolerancia a Fallos**: Si la petición falla o no hay conexión a internet, se ejecuta `renderWeatherError()` mostrando un mensaje informativo de respaldo en vez de una pantalla rota.

### 3.3 `gallery.js` (Galería y Lightbox)
- **Filtrado Reactivo**: Escucha clics en botones con atributo `data-filter` y oculta/muestra elementos con clase `.gallery-item` según su categoría (`cascadas`, `fauna`, `comunidad`).
- **Navegación Modal (Lightbox)**:
  - Recupera los atributos `data-img-src`, `data-img-title` y `data-img-location`.
  - Permite avanzar o retroceder fotos mediante los botones flotantes o las teclas de dirección `ArrowLeft` y `ArrowRight`.

### 3.4 `contact-validation.js` (Validación del Formulario)
- **Reglas Validadas**:
  - Nombre: Mínimo 3 caracteres alfabéticos (permite tildes y eñes).
  - Correo electrónico: Expresión regular estándar RFC 5322 simplificada.
  - Teléfono: Longitud entre 10 y 15 dígitos numéricos.
  - Destino: Selección obligatoria en el elemento `<select>`.
  - Fecha de viaje: Verificación con `new Date()` que bloquea fechas pasadas a la fecha local actual.
  - Número de viajeros: Rango permitido de 1 a 20 personas.
- **Feedback Visual**: Aplica clases estándar de Bootstrap 5 (`is-valid` e `is-invalid`) con mensajes explicativos específicos en cada campo.

---

## 4. Control de Versiones y Metodología Git

Se empleó una convención de commits semánticos (*Conventional Commits*):
- `feat`: Nuevas vistas y funcionalidades interactivas.
- `chore`: Configuración de repositorio y `.gitignore`.
- `docs`: Documentación técnica y manuales de usuario.

El historial mantiene una traza clara donde cada funcionalidad fue desarrollada en su propia rama aislada (`feature/*`), probada, fusionada a `main` y subida al repositorio remoto `https://github.com/Tatianaak/ecoputumayo.git`.
