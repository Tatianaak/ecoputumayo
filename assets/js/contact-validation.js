/**
 * contact-validation.js - Validación en tiempo real y envío del formulario
 * Valida nombres, correos electrónicos, teléfonos, fechas y números de viajeros.
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactFormValidation();
  setMinDateToday();
});

/**
 * Establece la fecha mínima de reserva para que no sea anterior a hoy
 */
function setMinDateToday() {
  const dateInput = document.getElementById('fechaViaje');
  if (!dateInput) return;

  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

/**
 * Gestión y reglas de validación del formulario de contacto
 */
function initContactFormValidation() {
  const form = document.getElementById('formularioReserva');
  const alertSuccess = document.getElementById('alertaEnvioExitoso');
  if (!form) return;

  const inputs = {
    nombre: document.getElementById('nombreCompleto'),
    email: document.getElementById('correoElectronico'),
    telefono: document.getElementById('numeroTelefono'),
    destino: document.getElementById('destinoInteres'),
    fecha: document.getElementById('fechaViaje'),
    viajeros: document.getElementById('cantidadViajeros'),
    mensaje: document.getElementById('mensajeAdicional')
  };

  // Validaciones en tiempo real cuando el usuario escribe o cambia el valor
  inputs.nombre?.addEventListener('input', () => validateNombre(inputs.nombre));
  inputs.email?.addEventListener('input', () => validateEmail(inputs.email));
  inputs.telefono?.addEventListener('input', () => validateTelefono(inputs.telefono));
  inputs.destino?.addEventListener('change', () => validateSelect(inputs.destino));
  inputs.fecha?.addEventListener('change', () => validateFecha(inputs.fecha));
  inputs.viajeros?.addEventListener('input', () => validateViajeros(inputs.viajeros));

  // Control al enviar el formulario
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNombreValid = validateNombre(inputs.nombre);
    const isEmailValid = validateEmail(inputs.email);
    const isTelefonoValid = validateTelefono(inputs.telefono);
    const isDestinoValid = validateSelect(inputs.destino);
    const isFechaValid = validateFecha(inputs.fecha);
    const isViajerosValid = validateViajeros(inputs.viajeros);

    const isFormValid = isNombreValid && isEmailValid && isTelefonoValid && 
                        isDestinoValid && isFechaValid && isViajerosValid;

    if (isFormValid) {
      // Simulación de procesamiento de reserva
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Procesando reserva...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Mostrar alerta de éxito
        if (alertSuccess) {
          alertSuccess.classList.remove('d-none');
          alertSuccess.classList.add('animate-fade-in');
          alertSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Limpiar campos y estados de validación
        form.reset();
        Object.values(inputs).forEach(input => {
          if (input) {
            input.classList.remove('is-valid', 'is-invalid');
          }
        });

        // Ocultar mensaje de éxito después de 8 segundos
        setTimeout(() => {
          if (alertSuccess) {
            alertSuccess.classList.add('d-none');
          }
        }, 8000);
      }, 1000);
    } else {
      // Desplazarse al primer campo con error
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  });
}

function setFieldStatus(input, isValid, feedbackId, errorMessage = '') {
  const feedbackElement = document.getElementById(feedbackId);
  if (isValid) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    if (feedbackElement) feedbackElement.textContent = '';
  } else {
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
    if (feedbackElement) feedbackElement.textContent = errorMessage;
  }
  return isValid;
}

function validateNombre(input) {
  if (!input) return false;
  const value = input.value.trim();
  const isValid = value.length >= 3 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value);
  return setFieldStatus(input, isValid, 'errorNombre', 'Por favor ingresa un nombre válido (mínimo 3 caracteres, solo letras).');
}

function validateEmail(input) {
  if (!input) return false;
  const value = input.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(value);
  return setFieldStatus(input, isValid, 'errorEmail', 'Ingresa una dirección de correo electrónico válida (ejemplo: usuario@correo.com).');
}

function validateTelefono(input) {
  if (!input) return false;
  const value = input.value.trim().replace(/\D/g, '');
  const isValid = value.length >= 10 && value.length <= 15;
  return setFieldStatus(input, isValid, 'errorTelefono', 'Ingresa un número telefónico de contacto válido (mínimo 10 dígitos).');
}

function validateSelect(input) {
  if (!input) return false;
  const isValid = input.value !== '';
  return setFieldStatus(input, isValid, 'errorDestino', 'Debes seleccionar una ruta o destino de interés.');
}

function validateFecha(input) {
  if (!input) return false;
  const value = input.value;
  if (!value) {
    return setFieldStatus(input, false, 'errorFecha', 'Selecciona la fecha estimada para la expedición.');
  }

  const selectedDate = new Date(value + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isValid = selectedDate >= today;
  return setFieldStatus(input, isValid, 'errorFecha', 'La fecha seleccionada no puede ser anterior al día de hoy.');
}

function validateViajeros(input) {
  if (!input) return false;
  const value = parseInt(input.value, 10);
  const isValid = !isNaN(value) && value >= 1 && value <= 20;
  return setFieldStatus(input, isValid, 'errorViajeros', 'El número de viajeros debe estar comprendido entre 1 y 20 personas.');
}
