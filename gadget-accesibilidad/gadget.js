(function () {
  'use strict';

  const CLAVE = 'ajustes_accesibilidad';
  const TAMANOS = { normal: '', a1: '112.5%', a2: '125%', a3: '150%' };
  const DEFECTO = {
    tamano: 'normal',
    fuente: 'predeterminada',
    color: 'normal',
    interlineado: false,
    espaciado: false,
    enlaces: false,
    foco: false,
    sinAnimaciones: false,
    guia: false
  };

  let ajustes = { ...DEFECTO };
  let boton, panel, guia;

  // Leer y guardar en localStorage con try/catch por si falla en modo privado
  function cargar() {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) return { ...DEFECTO, ...JSON.parse(guardado) };
    } catch (e) {}
    return { ...DEFECTO };
  }

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(ajustes));
    } catch (e) {}
  }

  // Carga Atkinson Hyperlegible desde Google Fonts la primera vez que se elige
  function cargarAtkinson() {
    if (document.getElementById('fuente-atkinson')) return;
    const link = document.createElement('link');
    link.id = 'fuente-atkinson';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';
    document.head.appendChild(link);
  }

  function crearHTML() {
    const div = document.createElement('div');
    div.id = 'acc-gadget';
    div.innerHTML = `
      <div class="acc-guia" id="acc-guia" aria-hidden="true"></div>

      <button type="button" id="acc-fab" class="acc-fab"
        aria-label="Abrir opciones de accesibilidad"
        aria-expanded="false" aria-controls="acc-panel">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z"/>
        </svg>
        <span class="acc-punto" aria-hidden="true"></span>
      </button>

      <section id="acc-panel" class="acc-panel" role="dialog"
        aria-labelledby="acc-titulo" tabindex="-1" hidden>
        <div class="acc-cabecera">
          <h2 id="acc-titulo">Accesibilidad</h2>
          <button type="button" id="acc-cerrar" class="acc-cerrar"
            aria-label="Cerrar opciones de accesibilidad">&times;</button>
        </div>

        <div class="acc-cuerpo">
          <h3>Tamaño del texto</h3>
          <div class="acc-grupo acc-tamano">
            <button type="button" class="acc-btn" data-grupo="tamano" data-valor="normal" aria-pressed="true">Normal</button>
            <button type="button" class="acc-btn" data-grupo="tamano" data-valor="a1" aria-pressed="false">A+</button>
            <button type="button" class="acc-btn" data-grupo="tamano" data-valor="a2" aria-pressed="false">A++</button>
            <button type="button" class="acc-btn" data-grupo="tamano" data-valor="a3" aria-pressed="false">A+++</button>
          </div>

          <h3>Tipografía</h3>
          <div class="acc-grupo">
            <button type="button" class="acc-btn" data-grupo="fuente" data-valor="predeterminada" aria-pressed="true">Predeterminada</button>
            <button type="button" class="acc-btn" data-grupo="fuente" data-valor="atkinson" aria-pressed="false">Atkinson</button>
            <button type="button" class="acc-btn" data-grupo="fuente" data-valor="dyslexic" aria-pressed="false">OpenDyslexic</button>
          </div>

          <h3>Color y contraste</h3>
          <div class="acc-grupo">
            <button type="button" class="acc-btn" data-grupo="color" data-valor="normal" aria-pressed="true">Normal</button>
            <button type="button" class="acc-btn" data-grupo="color" data-valor="contraste" aria-pressed="false">Alto contraste</button>
            <button type="button" class="acc-btn" data-grupo="color" data-valor="oscuro" aria-pressed="false">Modo oscuro</button>
            <button type="button" class="acc-btn" data-grupo="color" data-valor="grises" aria-pressed="false">Escala de grises</button>
          </div>

          <h3>Lectura y navegación</h3>
          <div class="acc-grupo">
            <button type="button" class="acc-btn" data-toggle="interlineado" aria-pressed="false">Interlineado amplio</button>
            <button type="button" class="acc-btn" data-toggle="espaciado" aria-pressed="false">Espaciado de letras</button>
            <button type="button" class="acc-btn" data-toggle="enlaces" aria-pressed="false">Resaltar enlaces</button>
            <button type="button" class="acc-btn" data-toggle="foco" aria-pressed="false">Foco reforzado</button>
            <button type="button" class="acc-btn" data-toggle="sinAnimaciones" aria-pressed="false">Detener animaciones</button>
            <button type="button" class="acc-btn" data-toggle="guia" aria-pressed="false">Guía de lectura</button>
          </div>
        </div>

        <div class="acc-pie">
          <button type="button" id="acc-reset" class="acc-reset">Restablecer todo</button>
        </div>
      </section>
    `;

    document.body.appendChild(div);
    boton = document.getElementById('acc-fab');
    panel = document.getElementById('acc-panel');
    guia = document.getElementById('acc-guia');
  }

  function aplicar() {
    const html = document.documentElement;

    // Tamaño del texto en html (escala todo lo que use rem)
    html.style.fontSize = TAMANOS[ajustes.tamano] || '';

    // Tipografía
    html.classList.remove('acc-fuente-atkinson', 'acc-fuente-dyslexic');
    if (ajustes.fuente === 'atkinson') {
      cargarAtkinson();
      html.classList.add('acc-fuente-atkinson');
    } else if (ajustes.fuente === 'dyslexic') {
      html.classList.add('acc-fuente-dyslexic');
    }

    // Color y contraste
    html.classList.remove('acc-contraste', 'acc-oscuro', 'acc-grises');
    if (ajustes.color !== 'normal') {
      html.classList.add('acc-' + ajustes.color);
    }

    // Opciones de lectura y navegación
    html.classList.toggle('acc-interlineado', ajustes.interlineado);
    html.classList.toggle('acc-espaciado', ajustes.espaciado);
    html.classList.toggle('acc-enlaces', ajustes.enlaces);
    html.classList.toggle('acc-foco', ajustes.foco);
    html.classList.toggle('acc-sin-animaciones', ajustes.sinAnimaciones);
    html.classList.toggle('acc-guia-activa', ajustes.guia);

    // Actualizar aria-pressed en los botones
    panel.querySelectorAll('[data-grupo]').forEach(function (btn) {
      const activo = ajustes[btn.dataset.grupo] === btn.dataset.valor;
      btn.setAttribute('aria-pressed', String(activo));
    });

    panel.querySelectorAll('[data-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(Boolean(ajustes[btn.dataset.toggle])));
    });

    // Mostrar punto en el botón flotante si hay algún ajuste distinto al defecto
    const hayCambios = Object.keys(DEFECTO).some(function (k) {
      return ajustes[k] !== DEFECTO[k];
    });
    boton.classList.toggle('con-ajustes', hayCambios);
  }

  function abrirPanel() {
    panel.hidden = false;
    boton.setAttribute('aria-expanded', 'true');
    panel.focus();
  }

  function cerrarPanel() {
    if (panel.hidden) return;
    panel.hidden = true;
    boton.setAttribute('aria-expanded', 'false');
    boton.focus();
  }

  function iniciar() {
    ajustes = cargar();
    crearHTML();
    aplicar();

    boton.addEventListener('click', function () {
      if (panel.hidden) abrirPanel();
      else cerrarPanel();
    });

    // Delegación de clics dentro del panel
    panel.addEventListener('click', function (e) {
      const btn = e.target.closest('button');
      if (!btn) return;

      if (btn.id === 'acc-cerrar') {
        cerrarPanel();
      } else if (btn.id === 'acc-reset') {
        ajustes = { ...DEFECTO };
        try { localStorage.removeItem(CLAVE); } catch (err) {}
        aplicar();
      } else if (btn.dataset.grupo) {
        ajustes[btn.dataset.grupo] = btn.dataset.valor;
        aplicar();
        guardar();
      } else if (btn.dataset.toggle) {
        ajustes[btn.dataset.toggle] = !ajustes[btn.dataset.toggle];
        aplicar();
        guardar();
      }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) cerrarPanel();
    });

    // Mover guía de lectura con el ratón o el dedo
    function moverGuia(e) {
      if (!ajustes.guia) return;
      const y = e.touches ? e.touches[0].clientY : e.clientY;
      guia.style.top = y + 'px';
    }
    document.addEventListener('mousemove', moverGuia);
    document.addEventListener('touchmove', moverGuia, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
