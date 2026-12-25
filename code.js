// ==========================================================================
// 1. HEADER DINÁMICO, BARRA DE PROGRESO Y MENÚ HAMBURGUESA ACCESIBLE
// ==========================================================================
const header = document.querySelector('header');
const scrollProgress = document.getElementById('scroll-progress');
const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.btn-navigation');
const sections = document.querySelectorAll('section[id], footer[id]');

window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 60) {
            header.style.backgroundColor = 'rgba(244, 239, 201, 0.94)';
            header.style.backdropFilter = 'blur(8px)';
        } else {
            header.style.backgroundColor = '#f4efc9';
            header.style.backdropFilter = 'none';
        }
    }

    if (scrollProgress) {
        const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
        const porcentaje = alturaTotal > 0 ? (window.scrollY / alturaTotal) * 100 : 0;
        scrollProgress.style.width = `${porcentaje}%`;
    }

    let seccionActual = '';
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 40) {
        seccionActual = 'contacto';
    } else {
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 180) {
                seccionActual = sec.getAttribute('id');
            }
        });
    }

    navLinks.forEach(link => {
        link.classList.toggle('activo', link.getAttribute('href') === `#${seccionActual}`);
    });
});

function cerrarMenuMovil() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const abierto = navMenu.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', String(abierto));
        menuToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
}

navLinks.forEach(link => link.addEventListener('click', cerrarMenuMovil));

// ==========================================================================
// 2. CARRUSEL INTERACTIVO DE CAPTURAS
// ==========================================================================
const todasLasSlides = Array.from(document.querySelectorAll('.carrusel-slide'));
const botonesCatCap = document.querySelectorAll('.cat-cap-btn');
const btnPrev = document.getElementById('carrusel-prev');
const btnNext = document.getElementById('carrusel-next');
const contenedorDots = document.getElementById('carrusel-dots');

let slidesFiltradas = [...todasLasSlides];
let indiceSlideActual = 0;

function renderizarCarrusel() {
    todasLasSlides.forEach(s => s.classList.remove('active'));
    if (!slidesFiltradas.length || !contenedorDots) return;

    if (indiceSlideActual >= slidesFiltradas.length) indiceSlideActual = 0;
    if (indiceSlideActual < 0) indiceSlideActual = slidesFiltradas.length - 1;

    slidesFiltradas[indiceSlideActual].classList.add('active');

    contenedorDots.innerHTML = '';
    slidesFiltradas.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `dot-indicador ${idx === indiceSlideActual ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Ir a captura ${idx + 1}`);
        dot.addEventListener('click', () => {
            indiceSlideActual = idx;
            renderizarCarrusel();
        });
        contenedorDots.appendChild(dot);
    });
}

botonesCatCap.forEach(btn => {
    btn.addEventListener('click', () => {
        botonesCatCap.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        const cat = btn.dataset.catcap;
        slidesFiltradas = cat === 'todas'
            ? [...todasLasSlides]
            : todasLasSlides.filter(s => s.dataset.catcap === cat);

        indiceSlideActual = 0;
        renderizarCarrusel();
    });
});

if (btnPrev && btnNext) {
    btnPrev.addEventListener('click', () => {
        indiceSlideActual--;
        renderizarCarrusel();
    });
    btnNext.addEventListener('click', () => {
        indiceSlideActual++;
        renderizarCarrusel();
    });
}

renderizarCarrusel();

// ==========================================================================
// 3. SELECTOR INTERACTIVO DE PERSONAJES
// ==========================================================================
const datosPersonajes = {
    bubble: {
        img: 'assets/images/characters/bubble.png',
        bioma: 'Bioma: Playa · Anfibio',
        nombre: 'BUBBLE',
        personalidad: 'Personalidad: Inquieto, escurridizo y desafiante.',
        desc: 'Especialista en movilidad acuática. Se desplaza a gran velocidad por la arena pintando terreno a su paso y guiando la trayectoria de regreso de sus proyectiles.',
        vel: 95, area: 60, ctrl: 75,
        basicaT: 'Salpicadura Lineal',
        basicaD: 'Ataque rápido, alargado y fino hacia el frente que pinta huecos estratégicos en el terreno rival o recoge objetos cercanos.',
        especialT: 'Búmeran Acuático',
        especialD: 'Lanza un proyectil en forma de bumerán que pinta el suelo y daña al enemigo. Segundos después, regresa siguiendo el movimiento de Bubble.',
        ultiT: 'Vórtice de Remolinos',
        ultiD: 'Invoca un círculo de remolinos a su alrededor que se mueven con él, pintando todo a su paso y explotando burbujas.'
    },
    robin: {
        img: 'assets/images/characters/robin.png',
        bioma: 'Bioma: Bosque de Sakura · Mamífero',
        nombre: 'ROBIN',
        personalidad: 'Personalidad: Astuto, atrevido y energético.',
        desc: 'Maestro del combate cuerpo a cuerpo. Sus golpes de corto alcance cubren un ángulo semicircular para reclamar zonas del mapa.',
        vel: 65, area: 95, ctrl: 70,
        basicaT: 'Zarpazo Semicircular',
        basicaD: 'Golpe cuerpo a cuerpo de velocidad pausada pero gran radio frontal, ideal para pintar extensas áreas de terreno.',
        especialT: "Dash N' Splash",
        especialD: 'Impulso veloz hacia delante que pinta por donde pasa y culmina con un estallido de pintura y daño en área.',
        ultiT: 'Instinto Salvaje',
        ultiD: 'Transformación temporal que potencia drásticamente la velocidad y el alcance de sus habilidades.'
    },
    tuqui: {
        img: 'assets/images/characters/tuqui.png',
        bioma: 'Bioma: Jungla · Ave',
        nombre: 'TUQUI',
        personalidad: 'Personalidad: Ingeniosa, coqueta y perfeccionista.',
        desc: 'Estratega enfocada en el dominio de objetos. Controla los recursos que sueltan los animalitos repartidores incluso desde el campo enemigo.',
        vel: 85, area: 65, ctrl: 95,
        basicaT: 'Picotazo Recto',
        basicaD: 'Golpe veloz y preciso apuntando en línea recta hacia el frente para pintar o activar recursos.',
        especialT: 'Remolino Atractor',
        especialD: 'Crea un torbellino que atrae hacia Tuqui todos los objetos cercanos del mapa, ¡incluidos los que estén en terreno rival!',
        ultiT: 'Lluvia Tropical de Botín',
        ultiD: 'Genera instantáneamente múltiples objetos aleatorios alrededor de Tuqui para desatar el caos contra el oponente.'
    },
    fluflu: {
        img: 'assets/images/characters/fluflu.png',
        bioma: 'Bioma: Cueva · Insecto (Polilla Lunar)',
        nombre: 'FLUFLU',
        personalidad: 'Personalidad: Bromista y competitiva.',
        desc: 'Capaz de volar para moverse por el terreno del rival y especializada en entorpecer sus planes con herramientas de control.',
        vel: 60, area: 90, ctrl: 100,
        basicaT: 'Aterrizaje Lunar',
        basicaD: 'Cae de golpe al suelo para pintar un gran círculo a su alrededor. Movimiento lento, pero de área amplia.',
        especialT: 'Aura de Bloqueo',
        especialD: 'Crea un círculo a su alrededor que se mueve con ella; mientras el oponente esté en su interior, no podrá usar habilidades ni objetos.',
        ultiT: 'Polvo de Confusión',
        ultiD: 'Invierte los controles del rival temporalmente, reduce su velocidad de movimiento y recarga de habilidades, y aumenta el tiempo que pasa aturdido.'
    }
};

const tabsPersonajes = document.querySelectorAll('.tab-btn');
tabsPersonajes.forEach(btn => {
    btn.addEventListener('click', () => {
        tabsPersonajes.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const c = datosPersonajes[btn.dataset.char];
        if (!c) return;

        const charImg = document.getElementById('char-img');
        charImg.src = c.img;
        charImg.alt = `Imagen de ${c.nombre}`;
        document.getElementById('char-bioma').textContent = c.bioma;
        document.getElementById('char-nombre').textContent = c.nombre;
        document.getElementById('char-personalidad').textContent = c.personalidad;
        document.getElementById('char-desc').textContent = c.desc;
        document.getElementById('stat-vel').style.width = `${c.vel}%`;
        document.getElementById('stat-area').style.width = `${c.area}%`;
        document.getElementById('stat-ctrl').style.width = `${c.ctrl}%`;
        document.getElementById('char-basica-titulo').textContent = c.basicaT;
        document.getElementById('char-basica-desc').textContent = c.basicaD;
        document.getElementById('char-especial-titulo').textContent = c.especialT;
        document.getElementById('char-especial-desc').textContent = c.especialD;
        document.getElementById('char-ulti-titulo').textContent = c.ultiT;
        document.getElementById('char-ulti-desc').textContent = c.ultiD;
    });
});

// ==========================================================================
// 4. FILTRO DINÁMICO DE OBJETOS + DESPLEGABLE (10 INICIALES / 25 TOTALES)
// ==========================================================================
const botonesFiltro = document.querySelectorAll('.filtro-btn');
const gridObjetos = document.getElementById('grid-objetos');
const tarjetasObjeto = document.querySelectorAll('.item-card');
const btnVerTodosObjetos = document.getElementById('btn-ver-todos-objetos');
let todosExpandidos = false;

botonesFiltro.forEach(btn => {
    btn.addEventListener('click', () => {
        botonesFiltro.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        const cat = btn.dataset.categoria;
        if (cat === 'todos') {
            tarjetasObjeto.forEach(card => { card.style.display = ''; });
            if (gridObjetos) gridObjetos.classList.toggle('modo-resumen', !todosExpandidos);
            if (btnVerTodosObjetos) btnVerTodosObjetos.style.display = 'inline-block';
        } else {
            if (gridObjetos) gridObjetos.classList.remove('modo-resumen');
            if (btnVerTodosObjetos) btnVerTodosObjetos.style.display = 'none';
            tarjetasObjeto.forEach(card => {
                card.style.display = card.dataset.categoria === cat ? '' : 'none';
            });
        }
    });
});

if (btnVerTodosObjetos && gridObjetos) {
    btnVerTodosObjetos.addEventListener('click', () => {
        todosExpandidos = !todosExpandidos;
        gridObjetos.classList.toggle('modo-resumen', !todosExpandidos);
        btnVerTodosObjetos.setAttribute('aria-expanded', String(todosExpandidos));
        btnVerTodosObjetos.textContent = todosExpandidos ? 'Mostrar solo destacados (10)' : 'Ver los 25 objetos';
    });
}

// ==========================================================================
// 5. ESQUEMAS DE CONTROL (WASD / ARROWS / GAMEPAD)
// ==========================================================================
const esquemasControl = {
    wasd:    { mov: 'W A S D', bas: 'Tecla F', esp: 'Tecla G', ult: 'Tecla H', pau: 'Espacio' },
    arrows:  { mov: 'Flechas ↑↓←→', bas: 'Tecla Ñ', esp: 'Tecla L', ult: 'Tecla K', pau: 'Espacio' },
    gamepad: { mov: 'Joystick Izq.', bas: 'Botón Izquierdo', esp: 'Botón Inferior', ult: 'Botón Superior', pau: 'Botón Start' }
};

const botonesEsquema = document.querySelectorAll('.esquema-btn');
botonesEsquema.forEach(btn => {
    btn.addEventListener('click', () => {
        botonesEsquema.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        const e = esquemasControl[btn.dataset.esquema];
        if (!e) return;
        document.getElementById('ctrl-mov').textContent = e.mov;
        document.getElementById('ctrl-bas').textContent = e.bas;
        document.getElementById('ctrl-esp').textContent = e.esp;
        document.getElementById('ctrl-ult').textContent = e.ult;
        document.getElementById('ctrl-pau').textContent = e.pau;
    });
});

// ==========================================================================
// 6. LIGHTBOX POPUP DE CAPTURAS
// ==========================================================================
const fondoPopup = document.getElementById('fondo-popup');
const imagenPopup = document.getElementById('imagen-popup');
const textoPopup = document.getElementById('texto-popup');
const cerrarPopup = document.getElementById('cerrar-popup');

document.querySelectorAll('.abrir-popup').forEach(img => {
    img.addEventListener('click', () => {
        imagenPopup.src = img.dataset.foto || img.src;
        imagenPopup.alt = img.alt;
        textoPopup.textContent = img.dataset.texto || img.alt;
        fondoPopup.classList.remove('oculto');
    });
});

if (cerrarPopup && fondoPopup) {
    cerrarPopup.addEventListener('click', () => fondoPopup.classList.add('oculto'));
    fondoPopup.addEventListener('click', e => {
        if (e.target === fondoPopup) fondoPopup.classList.add('oculto');
    });
}

window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (fondoPopup) fondoPopup.classList.add('oculto');
        cerrarMenuMovil();
    }
});

// ==========================================================================
// 7. SCROLL REVEAL + TILT 3D SUTIL + COPIAR EMAIL
// ==========================================================================
const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementosRevelar = document.querySelectorAll('.revelar');

if (prefiereMenosMovimiento || !('IntersectionObserver' in window)) {
    elementosRevelar.forEach(el => el.classList.add('visible'));
} else {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elementosRevelar.forEach(el => observer.observe(el));
}

if (!prefiereMenosMovimiento) {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            card.style.transform = `perspective(1000px) rotateX(${(-y / 90).toFixed(2)}deg) rotateY(${(x / 50).toFixed(2)}deg) translateY(-2px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}

const btnCopiar = document.getElementById('btn-copiar-email');
if (btnCopiar) {
    btnCopiar.addEventListener('click', () => {
        const email = 'slipteamdev@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(() => {
                btnCopiar.textContent = '¡Copiado!';
                setTimeout(() => { btnCopiar.textContent = 'Copiar correo'; }, 2000);
            }).catch(() => {
                btnCopiar.textContent = email;
            });
        } else {
            btnCopiar.textContent = email;
        }
    });
}

// ==========================================================================
// 8. FORMULARIO DE PLAYTESTING Y FEEDBACK (SEGURO CONTRA XSS)
// ==========================================================================
const inputHype = document.getElementById('nota-hype');
const outputHype = document.getElementById('valor-hype');
const formContacto = document.getElementById('form-contacto');
const respuestaForm = document.getElementById('respuesta-form');

if (inputHype && outputHype) {
    inputHype.addEventListener('input', () => {
        const v = Number(inputHype.value);
        let textoNivel = '— ¡Puro Caos!';
        if (v <= 4) textoNivel = '— Puede mejorar';
        else if (v <= 7) textoNivel = '— ¡Muy entretenido!';
        else if (v <= 9) textoNivel = '— ¡Súper frenético!';
        outputHype.textContent = `${v} / 10 ${textoNivel}`;
    });
}

if (formContacto && respuestaForm) {
    formContacto.addEventListener('submit', e => {
        e.preventDefault();

        const nombre = document.getElementById('nombre-usuario').value.trim();
        const email = document.getElementById('email-usuario').value.trim();
        const motivo = document.getElementById('motivo-contacto').value;
        const campeon = document.getElementById('campeon-fav').value.trim() || 'Sin especificar';
        const hype = inputHype ? inputHype.value : '10';
        const mensaje = document.getElementById('mensaje-usuario').value.trim();

        const registro = { nombre, email, motivo, campeon, hype, mensaje, fecha: new Date().toLocaleDateString() };
        try {
            localStorage.setItem('slipteam_ultimo_feedback', JSON.stringify(registro));
        } catch (_) {
            // Ignora si el navegador bloquea el almacenamiento local
        }

        respuestaForm.innerHTML = '';

        const tituloGracias = document.createElement('strong');
        tituloGracias.textContent = `¡Gracias por tu mensaje, ${nombre}!`;

        const detalle = document.createElement('p');
        detalle.style.margin = '8px 0';
        detalle.textContent = `Hemos registrado tu ${motivo} (Campeón: ${campeon} · Valoración: ${hype}/10).`;

        const small = document.createElement('small');
        small.append('También puedes ');

        const enlaceMail = document.createElement('a');
        enlaceMail.href = `mailto:slipteamdev@gmail.com?subject=${encodeURIComponent(`${motivo} - ${nombre}`)}&body=${encodeURIComponent(`Campeón favorito: ${campeon}\nValoración: ${hype}/10\n\nMensaje:\n${mensaje}`)}`;
        enlaceMail.textContent = 'hacer clic aquí para enviarlo desde tu gestor de correo';

        small.append(enlaceMail, '.');
        respuestaForm.append(tituloGracias, detalle, small);
        respuestaForm.classList.remove('oculto');

        formContacto.reset();
        if (outputHype) outputHype.textContent = '10 / 10 — ¡Puro Caos!';
    });
}