/**
 * weather-api.js - Consumo en vivo de la API de Clima para Mocoa, Putumayo
 * Servicio: Open-Meteo REST API (Sin dependencias externas ni API keys requeridas)
 */

document.addEventListener('DOMContentLoaded', () => {
  fetchMocoaWeather();
});

async function fetchMocoaWeather() {
  const weatherCard = document.getElementById('weather-widget-content');
  if (!weatherCard) return;

  // Coordenadas geográficas oficiales de Mocoa, Putumayo
  const latitude = 1.1528;
  const longitude = -76.6521;
  const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=America%2FBogota`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();
    renderWeather(data.current);
  } catch (error) {
    console.error('Error al consultar el clima:', error);
    renderWeatherError();
  }
}

function getWeatherDescription(code) {
  // Códigos WMO estándar
  const codes = {
    0: { desc: 'Cielo despejado', icon: 'bi-sun-fill', color: '#f59e0b' },
    1: { desc: 'Mayormente despejado', icon: 'bi-sun', color: '#f59e0b' },
    2: { desc: 'Parcialmente nublado', icon: 'bi-cloud-sun-fill', color: '#6b7280' },
    3: { desc: 'Nublado', icon: 'bi-clouds-fill', color: '#6b7280' },
    45: { desc: 'Neblina amazónica', icon: 'bi-cloud-fog-fill', color: '#9ca3af' },
    48: { desc: 'Niebla depositada', icon: 'bi-cloud-fog-fill', color: '#9ca3af' },
    51: { desc: 'Llovizna ligera', icon: 'bi-cloud-drizzle-fill', color: '#38bdf8' },
    61: { desc: 'Lluvia suave', icon: 'bi-cloud-rain-fill', color: '#0284c7' },
    63: { desc: 'Lluvia moderada', icon: 'bi-cloud-rain-heavy-fill', color: '#0369a1' },
    65: { desc: 'Lluvia intensa tropical', icon: 'bi-cloud-rain-heavy-fill', color: '#0c4a6e' },
    80: { desc: 'Chubascos dispersos', icon: 'bi-cloud-rain', color: '#0284c7' },
    95: { desc: 'Tormenta eléctrica', icon: 'bi-cloud-lightning-rain-fill', color: '#7c3aed' }
  };

  return codes[code] || { desc: 'Clima tropical húmedo', icon: 'bi-cloud-sun', color: '#52b788' };
}

function renderWeather(current) {
  const container = document.getElementById('weather-widget-content');
  if (!container) return;

  const temp = Math.round(current.temperature_2m);
  const feelsLike = Math.round(current.apparent_temperature);
  const humidity = current.relative_humidity_2m;
  const wind = current.wind_speed_10m;
  const weatherInfo = getWeatherDescription(current.weather_code);

  container.innerHTML = `
    <div class="row align-items-center g-3">
      <div class="col-md-5 text-center text-md-start border-end-md">
        <div class="d-flex align-items-center justify-content-center justify-content-md-start gap-3">
          <i class="bi ${weatherInfo.icon} display-4" style="color: ${weatherInfo.color};"></i>
          <div>
            <div class="display-5 fw-bold mb-0">${temp}°C</div>
            <div class="text-muted small">${weatherInfo.desc}</div>
          </div>
        </div>
      </div>
      <div class="col-md-7">
        <div class="row g-2 text-center text-md-start">
          <div class="col-4">
            <span class="text-muted d-block small"><i class="bi bi-thermometer-half text-danger"></i> Sensación</span>
            <strong class="fs-6">${feelsLike}°C</strong>
          </div>
          <div class="col-4">
            <span class="text-muted d-block small"><i class="bi bi-droplet-fill text-primary"></i> Humedad</span>
            <strong class="fs-6">${humidity}%</strong>
          </div>
          <div class="col-4">
            <span class="text-muted d-block small"><i class="bi bi-wind text-info"></i> Viento</span>
            <strong class="fs-6">${wind} km/h</strong>
          </div>
        </div>
        <div class="mt-2 text-muted small text-end">
          <i class="bi bi-geo-alt-fill text-success"></i> Mocoa, Putumayo &bull; <span class="badge bg-success-subtle text-success">En Vivo</span>
        </div>
      </div>
    </div>
  `;
}

function renderWeatherError() {
  const container = document.getElementById('weather-widget-content');
  if (!container) return;

  container.innerHTML = `
    <div class="text-center py-2 text-muted">
      <i class="bi bi-cloud-slash display-6 d-block mb-1"></i>
      <p class="mb-1 small">Mocoa, Putumayo: Clima tropical húmedo ~24°C promedio.</p>
      <span class="badge bg-light text-secondary border">Datos sin conexión</span>
    </div>
  `;
}
