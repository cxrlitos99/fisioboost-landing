// Personalización de la preview a partir de URL params
// Ejemplo de uso:
// preview.html?clinica=Clinica%20Grau&ciudad=Alicante&direccion=Av.%20Maisonnave%2018&telefono=965123456&inicial=CG

(function () {
  const params = new URLSearchParams(window.location.search);

  const clinica = params.get('clinica') || params.get('nombre') || 'Tu Clínica';
  const ciudad = params.get('ciudad') || params.get('zona') || 'Tu zona';
  const direccion = params.get('direccion') || 'Calle Principal, 1';
  const telefono = params.get('telefono') || params.get('tel') || '965 00 00 00';
  const headline = params.get('headline');

  // Aplicar a todos los puntos del DOM
  document.title = `${clinica} — Vista previa`;

  setText('clinic-name', clinica);
  setText('clinic-name-2', clinica);
  setText('clinic-name-3', clinica);

  setText('clinic-city', `📍 ${ciudad}`);
  setText('clinic-address', `${direccion}${ciudad !== 'Tu zona' ? ' — ' + ciudad : ''}`);
  setText('clinic-phone', telefono);

  if (headline) {
    setText('clinic-headline', headline);
  }

  // Adaptar la marca de la clínica al inicial
  const initial = (params.get('inicial') || initialsFromName(clinica)).slice(0, 2).toUpperCase();
  // No tocamos el "+" del logo principal porque queda más limpio, pero los avatares de equipo sí
  // (ya tienen iniciales hardcoded, lo dejamos así para no romper)

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function initialsFromName(name) {
    const words = name.trim().split(/\s+/);
    if (words.length >= 2) return (words[0][0] || '') + (words[1][0] || '');
    return (words[0] || 'TC').slice(0, 2);
  }
})();
