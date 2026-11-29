/* ==========================================================================
   SEND ME – PERÚ | Motor Dinámico Frontend (Feed Multimedia + CMS Demo Pastor)
   Persistencia 100% en localStorage sin backend
   ========================================================================== */

(function () {
    'use strict';

    const STORAGE_KEYS = {
        POSTS: 'sendme_demo_posts_v2',
        IMAGES: 'sendme_demo_images_v1',
        EVENTS: 'sendme_demo_events_v1',
        PASTOR_MODE: 'sendme_pastor_mode_v1',
        SPLASH_SEEN: 'sendme_splash_seen_session_v1'
    };

    const IS_SUBPAGE = window.location.pathname.includes('/pages/') || window.location.pathname.includes('\\pages\\');
    const IMG_BASE = IS_SUBPAGE ? '../img/' : 'webroot/img/';
    const HOME_URL = IS_SUBPAGE ? '../../index.html' : 'index.html';

    // Convierte rutas canónicas "img:archivo.jpg" a la ruta relativa correcta según página actual
    function resolveMediaUrl(url) {
        if (!url) return '';
        if (url.startsWith('data:') || url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) {
            return url;
        }
        if (url.startsWith('img:')) {
            return IMG_BASE + url.slice(4);
        }
        if (IS_SUBPAGE && url.startsWith('webroot/img/')) {
            return '../img/' + url.slice('webroot/img/'.length);
        }
        if (!IS_SUBPAGE && url.startsWith('../img/')) {
            return 'webroot/img/' + url.slice('../img/'.length);
        }
        return url;
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // =========================================================================
    // DATOS INICIALES PRECARGADOS (REALES E INSTITUCIONALES DE SEND ME - PERÚ)
    // =========================================================================
    const DEFAULT_IMAGES = {
        hero_banner: 'img:pastores (2).jpg',
        pastores_main: 'img:nuestro-pastores.jpg',
        pastores_avatar: 'img:pastores (2).jpg',
        campo_america: 'img:america.jpg',
        campo_europa: 'img:europa.jpg',
        campo_asia: 'img:asia.jpg',
        campo_africa: 'img:africa.jpg',
        campo_escuela: 'img:missions-school.jpg',
        campo_rj: 'img:rj.jpg',
        campo_rd: 'img:rd.jpg',
        campo_seminario: 'img:bible-school.jpg',
        campo_agencia: 'img:agencia.jpg',
        campo_nehemias: 'img:nehemias.jpg',
        nosotros_portada: 'img:nuestra_iglesia.jpeg',
        nosotros_historia: 'img:iglesia-antes.jpg',
        servicios_cultos: 'img:culto-semanal.png',
        eventos_viajes: 'img:viajes.jpg',
        eventos_congresos: 'img:congresos.jpg',
        eventos_culto: 'img:culto.jpg',
        eventos_conferencias: 'img:capacitando iglesias 1.png',
        eventos_graduacion: 'img:graduacion.jpg',
        eventos_capacitacion: 'img:capacitacion.jpg'
    };

    const IMAGE_LABELS = {
        hero_banner: 'Banner Principal de Portada (Inicio)',
        pastores_main: 'Foto Oficial de Nuestros Pastores (Félix y Estefanía)',
        pastores_avatar: 'Foto de Perfil Institucional (Muro)',
        campo_america: 'Campo de Acción: Send Me en América',
        campo_europa: 'Campo de Acción: Send Me en Europa',
        campo_asia: 'Campo de Acción: Send Me en Asia',
        campo_africa: 'Campo de Acción: Send Me en África',
        campo_escuela: 'Campo de Acción: Escuela de Misiones',
        campo_rj: 'Campo de Acción: Red de Joshua (RJ)',
        campo_rd: 'Campo de Acción: Red de Discípulos (RD)',
        campo_seminario: 'Campo de Acción: Seminario Bíblico',
        campo_agencia: 'Campo de Acción: Agencia Misionera',
        campo_nehemias: 'Campo de Acción: Proyecto Nehemías',
        nosotros_portada: 'Nuestra Iglesia: Foto Congregacional',
        nosotros_historia: 'Nuestra Iglesia: Foto Nuestros Inicios',
        servicios_cultos: 'Campos de Acción: Cultos Semanales',
        eventos_viajes: 'Eventos: Viajes Misioneros',
        eventos_congresos: 'Eventos: Congresos Misioneros',
        eventos_culto: 'Eventos: Culto Misionero Unido',
        eventos_conferencias: 'Eventos: Conferencias',
        eventos_graduacion: 'Eventos: Graduación Escuela de Misiones',
        eventos_capacitacion: 'Eventos: Capacitación de Iglesias'
    };

    const SAMPLE_VIDEOS = [
        {
            label: 'Video Misionero Global (MP4 HD)',
            url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            poster: 'img:congresos.jpg'
        },
        {
            label: 'Jornada y Alcance Comunitario (MP4 HD)',
            url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            poster: 'img:viaje-misionero-brasil.jpeg'
        },
        {
            label: 'Capacitación de Líderes (MP4 HD)',
            url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
            poster: 'img:graduacion3.jpeg'
        }
    ];

    const DEFAULT_POSTS = [
        {
            id: 'post-misiones-global',
            author: 'Pastores Send Me Perú',
            authorAvatar: 'img:pastores (2).jpg',
            date: 'Hace 2 horas • Lima, Perú',
            ministry: 'Misiones',
            isLive: true,
            title: '¡Seguimos avanzando en los 5 continentes cumpliendo la Gran Comisión!',
            description: 'Damos gracias a nuestro amado Señor Jesucristo por cada iglesia plantada y cada obrero enviado en Monrovia y Ganta (Liberia), Freetown (Sierra Leona), Costa de Marfil, Pinar del Río (Cuba) y nuestra casa central en Lima - Perú.\n\n“¿A quién enviaré, y quién irá por nosotros? Y respondí: ¡Heme aquí, envíame a mí!” (Isaías 6:8).',
            mediaType: 'video',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            posterUrl: 'img:pastores (2).jpg',
            imageUrl: '',
            amenCount: 64,
            blessCount: 49,
            shareCount: 28,
            userAmen: false,
            userBless: false,
            comments: [
                { author: 'Msa. Gaby Portugal', text: '¡Gloria a Dios Pastores Félix y Estefanía! Seguimos orando por cada nación alcanzada.' },
                { author: 'Iglesia Anexo Paraíso del Valle', text: '¡Heme aquí, envíame a mí! Unidos en una sola visión misionera.' }
            ]
        },
        {
            id: 'post-red-joshua',
            author: 'Red de Joshua (RJ)',
            authorAvatar: 'img:rj.jpg',
            date: 'Ayer a las 5:30 p. m. • San Juan de Lurigancho & Huarochirí',
            ministry: 'Red de Joshua',
            isLive: false,
            title: 'Sembrando principios y valores bíblicos en la Nueva Generación',
            description: 'Nuestros equipos de la Red de Joshua continúan alcanzando a decenas de niños y familias en Pedregal, Paraíso del Valle, Mariátegui, Palomar, Montenegro, Santa María y San Hilarión. ¡Cada sonrisa refleja la esperanza de Cristo fortaleciendo sus hogares!',
            mediaType: 'image',
            videoUrl: '',
            posterUrl: '',
            imageUrl: 'img:rj-paraiso.png',
            amenCount: 52,
            blessCount: 41,
            shareCount: 19,
            userAmen: false,
            userBless: false,
            comments: [
                { author: 'Red de Discípulos - Palomar', text: '¡Qué hermosa labor con los niños de nuestra comunidad! Dios bendiga a cada maestro.' }
            ]
        },
        {
            id: 'post-escuela-misiones',
            author: 'Escuela Internacional de Misiones (S.M.S)',
            authorAvatar: 'img:missions-school.jpg',
            date: 'Hace 3 días • Monrovia, Liberia & Lima, Perú',
            ministry: 'Eventos',
            isLive: false,
            title: 'Capacitando y enviando nuevos obreros transculturales al campo',
            description: 'Celebramos lo que el Señor está haciendo a través de SEND ME MISSIONS SCHOOL (S.M.S) y nuestro Seminario Bíblico (S.B.S). Formamos líderes, obreros y pastores en el ámbito espiritual, cognitivo y ministerial para ir por todo el mundo y predicar el evangelio a toda criatura (Marcos 16:15).',
            mediaType: 'video',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
            posterUrl: 'img:graduacion3.jpeg',
            imageUrl: '',
            amenCount: 47,
            blessCount: 38,
            shareCount: 24,
            userAmen: false,
            userBless: false,
            comments: [
                { author: 'Agencia Misionera AMI', text: '¡La mies es mucha! Seguimos preparando a la próxima promoción misionera.' }
            ]
        },
        {
            id: 'post-culto-unido',
            author: 'Iglesia Send Me – Perú',
            authorAvatar: 'img:iglesia.jpg',
            date: 'Domingo pasado • Jicamarca, Lima',
            ministry: 'General',
            isLive: false,
            title: '¡Bienvenidos a Casa! Unidad, alabanza y Palabra de Dios en familia',
            description: 'Cada semana nos reunimos como Cuerpo de Cristo para adorar al Señor en espíritu y en verdad, fortaleciendo nuestra fe y extendiendo Su amor a través de la Red de Discípulos y el Proyecto Nehemías. ¡Te esperamos en nuestros servicios semanales!',
            mediaType: 'image',
            videoUrl: '',
            posterUrl: '',
            imageUrl: 'img:nuestra_iglesia.jpeg',
            amenCount: 73,
            blessCount: 58,
            shareCount: 31,
            userAmen: false,
            userBless: false,
            comments: []
        }
    ];

    const DEFAULT_EVENTS = [
        {
            id: 'evt-1',
            day: 'DOM',
            month: '11:00 AM',
            title: 'Culto Dominical & Transmisión en Vivo',
            location: 'Sede Principal El Palomar, Jicamarca + Facebook/YouTube Live',
            streamUrl: 'https://www.youtube.com/@iglesiasendme',
            category: 'Transmisión en Vivo'
        },
        {
            id: 'evt-2',
            day: 'MIE',
            month: '7:00 PM',
            title: 'Estudio Bíblico & Red de Discípulos (RD)',
            location: 'Casas de Paz en SJL (Palomar, Montenegro, Huáscar, San Hilarión)',
            streamUrl: 'https://www.facebook.com/profile.php?id=100066844622608',
            category: 'Discipulado'
        },
        {
            id: 'evt-3',
            day: 'SAB',
            month: '4:00 PM',
            title: 'Red de Joshua (RJ) & Escuela de Misiones',
            location: 'SJL, Huarochirí & Aula Virtual Internacional S.M.S',
            streamUrl: 'https://www.youtube.com/@iglesiasendme',
            category: 'Capacitación'
        }
    ];

    // =========================================================================
    // ACCESO Y GUARDADO EN LOCALSTORAGE
    // =========================================================================
    function getStoredImages() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.IMAGES);
            if (!raw) return { ...DEFAULT_IMAGES };
            return { ...DEFAULT_IMAGES, ...JSON.parse(raw) };
        } catch (e) {
            return { ...DEFAULT_IMAGES };
        }
    }

    function saveStoredImage(key, value) {
        const current = getStoredImages();
        current[key] = value;
        localStorage.setItem(STORAGE_KEYS.IMAGES, JSON.stringify(current));
    }

    function getStoredPosts() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.POSTS);
            if (!raw) {
                localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(DEFAULT_POSTS));
                return JSON.parse(JSON.stringify(DEFAULT_POSTS));
            }
            return JSON.parse(raw);
        } catch (e) {
            return JSON.parse(JSON.stringify(DEFAULT_POSTS));
        }
    }

    function saveStoredPosts(posts) {
        localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    }

    function getStoredEvents() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.EVENTS);
            if (!raw) {
                localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(DEFAULT_EVENTS));
                return JSON.parse(JSON.stringify(DEFAULT_EVENTS));
            }
            return JSON.parse(raw);
        } catch (e) {
            return JSON.parse(JSON.stringify(DEFAULT_EVENTS));
        }
    }

    function saveStoredEvents(events) {
        localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
    }

    function isPastorMode() {
        return localStorage.getItem(STORAGE_KEYS.PASTOR_MODE) === 'true';
    }

    function syncHeaderOffset() {
        const header = document.querySelector('.main-header');
        const adminBar = document.getElementById('pastorAdminBar');
        const hHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 76;
        const aHeight = (isPastorMode() && adminBar) ? Math.ceil(adminBar.getBoundingClientRect().height) : 0;
        document.documentElement.style.setProperty('--header-height', `${hHeight}px`);
        document.documentElement.style.setProperty('--body-top-offset', `${hHeight + aHeight}px`);
    }

    function setPastorMode(enabled) {
        localStorage.setItem(STORAGE_KEYS.PASTOR_MODE, enabled ? 'true' : 'false');
        document.body.classList.toggle('pastor-edit-mode', enabled);
        const btn = document.getElementById('togglePastorModeBtn');
        if (btn) {
            btn.innerHTML = enabled
                ? '<i class="fas fa-check-circle"></i> <span>Modo Pastor: ACTIVO</span>'
                : '<i class="fas fa-user-shield"></i> <span>Modo Edición (Demo Pastor)</span>';
        }
        syncHeaderOffset();
        showToast(enabled
            ? 'Modo Edición (Demo Pastor) activado. Puedes cambiar imágenes, publicar videos y editar eventos.'
            : 'Vista pública estándar activada.');
    }

    // =========================================================================
    // UTILIDAD: COMPRESIÓN DE IMAGEN LOCAL (FileReader + Canvas -> Base64 ligero)
    // =========================================================================
    function compressImageFile(file, maxDim = 1280, quality = 0.82) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error('Selecciona un archivo de imagen válido.'));
                return;
            }
            const reader = new FileReader();
            reader.onload = (ev) => {
                const img = new Image();
                img.onload = () => {
                    let { width, height } = img;
                    if (width > maxDim || height > maxDim) {
                        if (width >= height) {
                            height = Math.round((height * maxDim) / width);
                            width = maxDim;
                        } else {
                            width = Math.round((width * maxDim) / height);
                            height = maxDim;
                        }
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    const dataUrl = canvas.toDataURL('image/jpeg', quality);
                    resolve(dataUrl);
                };
                img.onerror = () => resolve(ev.target.result);
                img.src = ev.target.result;
            };
            reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
            reader.readAsDataURL(file);
        });
    }

    // =========================================================================
    // UTILIDAD: DETECTOR INTELIGENTE DE VIDEO (YouTube, Vimeo, MP4 directo)
    // =========================================================================
    function parseVideoEmbed(url, posterUrl) {
        if (!url) return '';
        const cleanUrl = url.trim();

        // YouTube (watch?v=, youtu.be/, shorts/, live/, embed/)
        const ytMatch = cleanUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/);
        if (ytMatch && ytMatch[1]) {
            const videoId = ytMatch[1];
            const embedSrc = `https://www.youtube.com/embed/${videoId}?rel=0`;
            return `
                <div class="feed-video-responsive">
                    <iframe src="${escapeHtml(embedSrc)}" title="Reproductor de video Send Me"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
                </div>
                <div style="background:#0D1B33; padding:6px 14px; display:flex; justify-content:space-between; align-items:center; font-size:0.76rem; color:#CBD5E1;">
                    <span><i class="fab fa-youtube" style="color:#EF4444;"></i> Video integrado en Send Me – Perú</span>
                    <a href="https://www.youtube.com/watch?v=${escapeHtml(videoId)}" target="_blank" rel="noopener noreferrer" style="color:#E5A922; text-decoration:none; font-weight:600;">Ver en YouTube <i class="fas fa-external-link-alt"></i></a>
                </div>
            `;
        }

        // Vimeo
        const vimeoMatch = cleanUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
        if (vimeoMatch && vimeoMatch[1]) {
            return `
                <div class="feed-video-responsive">
                    <iframe src="https://player.vimeo.com/video/${escapeHtml(vimeoMatch[1])}" title="Video Vimeo Send Me"
                        allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
                </div>
            `;
        }

        // MP4 / WebM / Ogg directo
        const resolvedVideo = resolveMediaUrl(cleanUrl);
        const resolvedPoster = posterUrl ? resolveMediaUrl(posterUrl) : resolveMediaUrl('img:pastores (2).jpg');
        return `
            <div class="feed-video-responsive">
                <video controls preload="metadata" playsinline poster="${escapeHtml(resolvedPoster)}">
                    <source src="${escapeHtml(resolvedVideo)}" type="video/mp4">
                    Tu navegador no soporta reproducción de video HTML5.
                </video>
            </div>
        `;
    }

    // =========================================================================
    // TOAST DE NOTIFICACIONES
    // =========================================================================
    let toastTimer = null;
    function showToast(message) {
        let toast = document.getElementById('sendmeToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'sendmeToast';
            toast.className = 'sendme-toast';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<i class="fas fa-sparkles"></i> <i class="fas fa-check-circle"></i> <span>${escapeHtml(message)}</span>`;
        // remover icono duplicado si fa-sparkles no está en FA6 free
        toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${escapeHtml(message)}</span>`;
        toast.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3400);
    }

    // =========================================================================
    // PANTALLA DE BIENVENIDA MARCOS 16:15
    // =========================================================================
    function initWelcomeSplash() {
        const splash = document.getElementById('welcomeSplash');
        if (!splash) return;

        const params = new URLSearchParams(window.location.search);
        const hasSharedPost = params.has('post');
        const cameFromNav = window.location.hash === '#muro-inicio' || sessionStorage.getItem(STORAGE_KEYS.SPLASH_SEEN) === '1';

        if (hasSharedPost || cameFromNav) {
            splash.classList.add('hidden');
        }

        const enterBtn = document.getElementById('enterSiteBtn');
        if (enterBtn) {
            enterBtn.addEventListener('click', () => {
                sessionStorage.setItem(STORAGE_KEYS.SPLASH_SEEN, '1');
                splash.classList.add('hidden');
            });
        }
    }

    window.reopenWelcomeSplash = function () {
        const splash = document.getElementById('welcomeSplash');
        if (splash) {
            splash.classList.remove('hidden');
        } else {
            sessionStorage.removeItem(STORAGE_KEYS.SPLASH_SEEN);
            window.location.href = HOME_URL;
        }
    };

    // =========================================================================
    // IMÁGENES EDITABLES EN VIVO ([data-editable-img])
    // =========================================================================
    function applyStoredImagesToDOM() {
        const images = getStoredImages();
        document.querySelectorAll('[data-editable-img]').forEach((imgEl) => {
            const key = imgEl.getAttribute('data-editable-img');
            if (images[key]) {
                imgEl.src = resolveMediaUrl(images[key]);
            }

            // Envolver o agregar botón flotante si aún no tiene uno
            const parent = imgEl.parentElement;
            if (parent && !parent.querySelector(`.edit-img-floating-btn[data-target-key="${key}"]`)) {
                const computedPos = window.getComputedStyle(parent).position;
                if (computedPos === 'static') {
                    parent.style.position = 'relative';
                }
                const editBtn = document.createElement('button');
                editBtn.type = 'button';
                editBtn.className = 'edit-img-floating-btn';
                editBtn.setAttribute('data-target-key', key);
                editBtn.innerHTML = '<i class="fas fa-camera"></i> Cambiar foto';
                editBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openImageEditorModal(key);
                });
                parent.appendChild(editBtn);
            }
        });
    }

    // =========================================================================
    // RENDERIZADO DEL MURO / FEED MULTIMEDIA ESTILO FACEBOOK
    // =========================================================================
    let activeMinistryFilter = 'Todos';
    let highlightedPostId = null;

    function renderFeed() {
        const container = document.getElementById('feedPostsContainer');
        if (!container) return;

        const posts = getStoredPosts();
        const images = getStoredImages();

        // Actualizar avatares institucionales sincronizados con la foto de los pastores
        const composerAvatar = document.getElementById('composerAvatarImg');
        if (composerAvatar) {
            composerAvatar.src = resolveMediaUrl(images.pastores_avatar || images.pastores_main);
        }

        let filtered = activeMinistryFilter === 'Todos'
            ? [...posts]
            : posts.filter(p => p.ministry === activeMinistryFilter);

        // Si se abrió un enlace compartido (?post=ID), colocar ese post primero y resaltarlo
        if (highlightedPostId) {
            const targetIdx = filtered.findIndex(p => p.id === highlightedPostId);
            if (targetIdx > 0) {
                const [targetPost] = filtered.splice(targetIdx, 1);
                filtered.unshift(targetPost);
            } else if (targetIdx === -1) {
                const fromAll = posts.find(p => p.id === highlightedPostId);
                if (fromAll) filtered.unshift(fromAll);
            }
        }

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="side-card" style="padding:36px; text-align:center;">
                    <i class="fas fa-photo-video" style="font-size:2.4rem; color:var(--gold); margin-bottom:12px;"></i>
                    <h3>No hay publicaciones en la categoría "${escapeHtml(activeMinistryFilter)}"</h3>
                    <p style="color:var(--text-muted); margin:8px 0 16px;">Puedes ver todas las publicaciones o crear una nueva desde el Modo Pastor.</p>
                    <button class="btn-gold" onclick="window.filterFeedByMinistry('Todos')">Ver todo el muro</button>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(post => {
            const isSpotlight = post.id === highlightedPostId;
            const avatarSrc = post.author === 'Pastores Send Me Perú'
                ? resolveMediaUrl(images.pastores_avatar || post.authorAvatar)
                : resolveMediaUrl(post.authorAvatar || 'img:logo.png');

            let mediaHtml = '';
            if (post.mediaType === 'video' && post.videoUrl) {
                mediaHtml = `<div class="feed-media-box">${parseVideoEmbed(post.videoUrl, post.posterUrl)}</div>`;
            } else if (post.imageUrl) {
                const imgSrc = resolveMediaUrl(post.imageUrl);
                mediaHtml = `
                    <div class="feed-media-box">
                        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(post.title)}" class="feed-photo-img" onclick="window.openLightbox('${escapeHtml(imgSrc)}', '${escapeHtml(post.title)}')">
                    </div>
                `;
            }

            return `
                <article class="feed-card ${isSpotlight ? 'shared-spotlight' : ''}" id="post-${escapeHtml(post.id)}">
                    <div class="feed-card-header">
                        <div class="feed-author-info">
                            <img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(post.author)}" class="feed-author-avatar">
                            <div>
                                <div class="feed-author-name">
                                    ${escapeHtml(post.author)}
                                    <i class="fas fa-check-circle verified-check" title="Ministerio Oficial Send Me - Perú"></i>
                                </div>
                                <div class="feed-meta-row">
                                    <span>${escapeHtml(post.date)}</span>
                                    <span>•</span>
                                    <span class="ministry-tag-badge"><i class="fas fa-tag"></i> ${escapeHtml(post.ministry)}</span>
                                    ${post.isLive ? '<span class="live-tag-badge"><span class="live-dot"></span> Destacado / En Vivo</span>' : ''}
                                </div>
                            </div>
                        </div>
                        <div class="feed-admin-controls">
                            <button class="icon-btn-sm" title="Editar publicación" onclick="window.openPostPublisherModal('${escapeHtml(post.id)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button class="icon-btn-sm delete" title="Eliminar publicación" onclick="window.deleteFeedPost('${escapeHtml(post.id)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                    <div class="feed-card-body">
                        ${post.title ? `<h3 class="feed-post-title">${escapeHtml(post.title)}</h3>` : ''}
                        <p class="feed-post-text">${escapeHtml(post.description)}</p>
                    </div>

                    ${mediaHtml}

                    <div class="feed-stats-bar">
                        <div class="feed-reaction-pills">
                            <span class="reaction-summary-badge">🙏 ${post.amenCount || 0} Amén</span>
                            <span>•</span>
                            <span class="reaction-summary-badge">🙌 ${post.blessCount || 0} Me bendice</span>
                        </div>
                        <div class="reaction-summary-badge" style="color:var(--text-muted); font-weight:600;">
                            <i class="fas fa-share-nodes" style="color:var(--gold);"></i>
                            <span>${post.shareCount || 0} veces compartido</span>
                        </div>
                    </div>

                    <div class="feed-actions-bar">
                        <button type="button" class="feed-action-btn ${post.userAmen ? 'active-amen' : ''}" onclick="window.reactToPost('${escapeHtml(post.id)}', 'amen')">
                            <span>🙏</span> <span>Amén</span>
                        </button>
                        <button type="button" class="feed-action-btn ${post.userBless ? 'active-bless' : ''}" onclick="window.reactToPost('${escapeHtml(post.id)}', 'bless')">
                            <span>🙌</span> <span>Me bendice</span>
                        </button>
                        <button type="button" class="feed-action-btn" onclick="window.openSharePostModal('${escapeHtml(post.id)}')">
                            <i class="fas fa-share-nodes"></i> <span>Compartir</span>
                        </button>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Acciones del Muro
    window.filterFeedByMinistry = function (ministry) {
        activeMinistryFilter = ministry;
        highlightedPostId = null;
        const sharedAlert = document.getElementById('sharedPostAlert');
        if (sharedAlert) sharedAlert.classList.remove('active');

        document.querySelectorAll('.filter-pill-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-ministry') === ministry);
        });

        // Limpiar query ?post= de la barra de direcciones sin recargar
        if (window.location.search.includes('post=')) {
            window.history.replaceState({}, document.title, window.location.pathname);
        }
        renderFeed();
    };

    window.goHomeFeedSmooth = function (e) {
        if (!IS_SUBPAGE && document.getElementById('muro-inicio')) {
            if (e) e.preventDefault();
            const splash = document.getElementById('welcomeSplash');
            if (splash) splash.classList.add('hidden');
            window.filterFeedByMinistry('Todos');
            const target = document.getElementById('muro-inicio');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };

    window.reactToPost = function (postId, type) {
        const posts = getStoredPosts();
        const post = posts.find(p => p.id === postId);
        if (!post) return;

        if (type === 'amen') {
            post.userAmen = !post.userAmen;
            post.amenCount = Math.max(0, (post.amenCount || 0) + (post.userAmen ? 1 : -1));
        } else if (type === 'bless') {
            post.userBless = !post.userBless;
            post.blessCount = Math.max(0, (post.blessCount || 0) + (post.userBless ? 1 : -1));
        }
        saveStoredPosts(posts);
        renderFeed();
    };

    window.deleteFeedPost = function (postId) {
        if (!isPastorMode()) return;
        if (!confirm('¿Deseas eliminar esta publicación del muro?')) return;
        const posts = getStoredPosts().filter(p => p.id !== postId);
        saveStoredPosts(posts);
        renderFeed();
        showToast('Publicación eliminada.');
    };

    // =========================================================================
    // RENDERIZADO DE PRÓXIMOS EVENTOS Y PORTAL DE TRANSMISIONES
    // =========================================================================
    function renderEventsWidgets() {
        const events = getStoredEvents();

        // 1. Widget en Inicio (Sidebar derecho / Portal de Transmisiones)
        const homeEventsList = document.getElementById('upcomingEventsList');
        if (homeEventsList) {
            homeEventsList.innerHTML = events.map(ev => `
                <div class="upcoming-event-item">
                    <div class="event-date-badge">
                        <span class="day">${escapeHtml(ev.day)}</span>
                        <span class="month">${escapeHtml(ev.month)}</span>
                    </div>
                    <div class="upcoming-event-info">
                        <h4>${escapeHtml(ev.title)}</h4>
                        <p><i class="fas fa-map-marker-alt" style="color:var(--gold);"></i> ${escapeHtml(ev.location)}</p>
                        ${ev.streamUrl ? `<a href="${escapeHtml(ev.streamUrl)}" target="_blank" rel="noopener noreferrer" class="upcoming-event-link"><i class="fas fa-broadcast-tower"></i> Ir a transmisión / info &rarr;</a>` : ''}
                        <div class="event-item-admin">
                            <button class="preset-chip" onclick="window.openEventModal('${escapeHtml(ev.id)}')"><i class="fas fa-pen"></i> Editar</button>
                            <button class="preset-chip" style="color:#DC2626;" onclick="window.deleteUpcomingEvent('${escapeHtml(ev.id)}')"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // 2. Sección dinámica en la página Eventos (si existe contenedor #dynamicAgendaContainer)
        const pageAgenda = document.getElementById('dynamicAgendaContainer');
        if (pageAgenda) {
            pageAgenda.innerHTML = events.map(ev => `
                <div class="vmp-card" style="text-align:left; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                            <span class="ministry-tag-badge">${escapeHtml(ev.category || 'Evento')}</span>
                            <span style="font-family:'Outfit',sans-serif; font-weight:800; color:var(--navy); background:var(--gold-soft); padding:4px 12px; border-radius:8px;">
                                ${escapeHtml(ev.day)} • ${escapeHtml(ev.month)}
                            </span>
                        </div>
                        <h3 style="font-size:1.2rem; margin-bottom:8px;">${escapeHtml(ev.title)}</h3>
                        <p style="font-size:0.92rem; color:var(--text-muted); margin-bottom:14px;">
                            <i class="fas fa-location-dot" style="color:var(--gold);"></i> ${escapeHtml(ev.location)}
                        </p>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                        ${ev.streamUrl ? `<a href="${escapeHtml(ev.streamUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ver-mas" style="margin-top:0; padding:8px 18px; font-size:0.85rem;"><i class="fas fa-video"></i> Ver Transmisión</a>` : '<span></span>'}
                        <div class="event-item-admin">
                            <button class="icon-btn-sm" onclick="window.openEventModal('${escapeHtml(ev.id)}')" title="Editar"><i class="fas fa-pen"></i></button>
                            <button class="icon-btn-sm delete" onclick="window.deleteUpcomingEvent('${escapeHtml(ev.id)}')" title="Eliminar"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    window.deleteUpcomingEvent = function (evtId) {
        if (!isPastorMode()) return;
        if (!confirm('¿Eliminar este evento de la programación?')) return;
        const events = getStoredEvents().filter(e => e.id !== evtId);
        saveStoredEvents(events);
        renderEventsWidgets();
        showToast('Evento eliminado.');
    };

    // =========================================================================
    // INYECCIÓN DE BARRA SUPERIOR DE EDICIÓN Y MODALES UNIVERSALES DEL CMS
    // =========================================================================
    function injectGlobalAdminUI() {
        // 1. Asegurar botón Modo Edición (Demo Pastor) en el header de cualquier página
        const headerContent = document.querySelector('.header-content');
        if (headerContent && !document.getElementById('togglePastorModeBtn')) {
            const langDropdown = headerContent.querySelector('.lang-dropdown-container');
            const actionsWrap = document.createElement('div');
            actionsWrap.className = 'header-actions';

            const liveHref = IS_SUBPAGE ? '../../index.html#portal-transmisiones' : '#portal-transmisiones';
            actionsWrap.innerHTML = `
                <a href="${liveHref}" class="btn-live-pill" title="Portal de Transmisiones en Vivo">
                    <span class="live-dot"></span> <span>En Vivo</span>
                </a>
                <button type="button" class="btn-pastor-mode" id="togglePastorModeBtn">
                    <i class="fas fa-user-shield"></i> <span>Modo Edición (Demo Pastor)</span>
                </button>
            `;
            if (langDropdown) {
                headerContent.insertBefore(actionsWrap, langDropdown);
                actionsWrap.appendChild(langDropdown);
            } else {
                headerContent.appendChild(actionsWrap);
            }
        }

        const toggleBtn = document.getElementById('togglePastorModeBtn');
        if (toggleBtn) {
            toggleBtn.onclick = () => setPastorMode(!isPastorMode());
        }

        // 2. Barra flotante del CMS cuando Modo Pastor está activo
        if (!document.getElementById('pastorAdminBar')) {
            const bar = document.createElement('div');
            bar.id = 'pastorAdminBar';
            bar.className = 'pastor-admin-bar';
            bar.innerHTML = `
                <div class="container pastor-admin-inner">
                    <div class="pastor-admin-status">
                        <span class="pastor-badge-pill"><i class="fas fa-crown"></i> CMS En Vivo</span>
                        <span>Modo Administrador / Pastor activo (guardado automático en navegador)</span>
                    </div>
                    <div class="pastor-admin-actions">
                        <button type="button" class="admin-action-btn primary" onclick="window.openPostPublisherModal()">
                            <i class="fas fa-video"></i> Publicar Video / Noticia
                        </button>
                        <button type="button" class="admin-action-btn" onclick="window.openImageEditorModal('pastores_main')">
                            <i class="fas fa-images"></i> Cambiar Fotos
                        </button>
                        <button type="button" class="admin-action-btn" onclick="window.openEventModal()">
                            <i class="fas fa-calendar-plus"></i> Nuevo Evento / Live
                        </button>
                        <button type="button" class="admin-action-btn danger" onclick="window.restoreFactoryDemo()">
                            <i class="fas fa-rotate-left"></i> Restaurar valores originales
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(bar);
        }

        // 3. Asegurar #overlay para modales
        if (!document.getElementById('overlay')) {
            const ov = document.createElement('div');
            ov.id = 'overlay';
            document.body.appendChild(ov);
        }

        // 4. Inyectar Modales del CMS (Imágenes, Publicador de Videos/Noticias, Eventos, Compartir, Lightbox)
        if (!document.getElementById('modal-cms-image')) {
            const modalsWrapper = document.createElement('div');
            modalsWrapper.innerHTML = `
                <!-- MODAL 1: CAMBIAR IMAGEN EN VIVO -->
                <div class="modal" id="modal-cms-image">
                    <button class="close-btn-floating" onclick="closeModal('modal-cms-image')">&times;</button>
                    <div class="modal-section-header">
                        <h3><i class="fas fa-camera" style="color:var(--gold);"></i> Actualizar Imagen en Vivo</h3>
                    </div>
                    <div class="modal-content-body">
                        <div class="cms-form-group">
                            <label>Sección / Imagen a actualizar:</label>
                            <select id="cmsImageKeySelect" class="cms-select"></select>
                        </div>
                        <div class="cms-form-group">
                            <label>Opción 1: Subir foto desde tu PC o celular</label>
                            <label class="file-drop-zone" for="cmsImageFileInput">
                                <i class="fas fa-cloud-upload-alt" style="font-size:2rem; color:var(--navy); margin-bottom:6px; display:block;"></i>
                                <strong style="color:var(--navy);">Haz clic aquí para elegir una imagen de tu dispositivo</strong>
                                <span style="display:block; font-size:0.8rem; color:var(--text-muted); margin-top:4px;">JPG, PNG o WebP (se optimiza automáticamente y persiste al recargar)</span>
                            </label>
                            <input type="file" id="cmsImageFileInput" accept="image/*" style="display:none;">
                        </div>
                        <div class="cms-form-group">
                            <label>Opción 2: Pegar URL de imagen o elegir foto institucional</label>
                            <input type="text" id="cmsImageUrlInput" class="cms-input" placeholder="https://... o selecciona una foto rápida abajo">
                            <div class="sample-presets-row">
                                <button type="button" class="preset-chip" onclick="window.previewPresetImage('img:pastores (2).jpg')">Pastores Mapa</button>
                                <button type="button" class="preset-chip" onclick="window.previewPresetImage('img:nuestro-pastores.jpg')">Pastores Retrato</button>
                                <button type="button" class="preset-chip" onclick="window.previewPresetImage('img:pastores3.jpeg')">Familia Pastoral</button>
                                <button type="button" class="preset-chip" onclick="window.previewPresetImage('img:nuestra_iglesia.jpeg')">Congregación</button>
                                <button type="button" class="preset-chip" onclick="window.previewPresetImage('img:congresos.jpg')">Congreso</button>
                            </div>
                        </div>
                        <div style="text-align:center; margin-bottom:16px;">
                            <img id="cmsImagePreview" src="" alt="Vista previa" style="max-height:190px; max-width:100%; border-radius:10px; border:2px solid var(--gold); object-fit:cover;">
                        </div>
                        <div style="display:flex; justify-content:flex-end; gap:10px;">
                            <button type="button" class="btn-ver-mas" style="background:#64748B; border-color:#64748B; margin-top:0;" onclick="closeModal('modal-cms-image')">Cancelar</button>
                            <button type="button" class="btn-gold" onclick="window.saveCmsImageChange()"><i class="fas fa-save"></i> Guardar Cambio</button>
                        </div>
                    </div>
                </div>

                <!-- MODAL 2: PUBLICADOR DE VIDEOS Y NOTICIAS -->
                <div class="modal modal-wide" id="modal-cms-post" style="max-width:680px;">
                    <button class="close-btn-floating" onclick="closeModal('modal-cms-post')">&times;</button>
                    <div class="modal-section-header">
                        <h3 id="cmsPostModalTitle"><i class="fas fa-film" style="color:var(--gold);"></i> ¿Qué está haciendo Send Me hoy?</h3>
                    </div>
                    <div class="modal-content-body">
                        <form id="cmsPostForm" onsubmit="window.saveCmsPost(event)">
                            <input type="hidden" id="cmsPostId">
                            <div class="cms-row-2">
                                <div class="cms-form-group">
                                    <label>Autor Institucional</label>
                                    <select id="cmsPostAuthor" class="cms-select">
                                        <option value="Pastores Send Me Perú">Pastores Send Me Perú</option>
                                        <option value="Iglesia Send Me – Perú">Iglesia Send Me – Perú</option>
                                        <option value="Agencia Misionera Internacional (AMI)">Agencia Misionera Internacional (AMI)</option>
                                        <option value="Red de Joshua (RJ)">Red de Joshua (RJ)</option>
                                        <option value="Escuela Internacional de Misiones (S.M.S)">Escuela Internacional de Misiones (S.M.S)</option>
                                        <option value="Red de Discípulos (RD)">Red de Discípulos (RD)</option>
                                        <option value="Proyecto Nehemías">Proyecto Nehemías</option>
                                    </select>
                                </div>
                                <div class="cms-form-group">
                                    <label>Etiqueta de Ministerio</label>
                                    <select id="cmsPostMinistry" class="cms-select">
                                        <option value="General">General</option>
                                        <option value="Misiones">Misiones</option>
                                        <option value="Red de Joshua">Red de Joshua</option>
                                        <option value="Eventos">Eventos</option>
                                    </select>
                                </div>
                            </div>
                            <div class="cms-form-group">
                                <label>Título de la publicación o prédica</label>
                                <input type="text" id="cmsPostTitle" class="cms-input" placeholder="Ej: Avance misionero en África y palabra de aliento..." required>
                            </div>
                            <div class="cms-form-group">
                                <label>Descripción / Mensaje pastoral</label>
                                <textarea id="cmsPostDesc" class="cms-textarea" rows="3" placeholder="Comparte el testimonio, versículo o anuncio con la congregación..." required></textarea>
                            </div>
                            <div class="cms-row-2">
                                <div class="cms-form-group">
                                    <label>Tipo de contenido multimedia</label>
                                    <select id="cmsPostMediaType" class="cms-select" onchange="window.toggleCmsMediaFields()">
                                        <option value="video">Video (YouTube / Vimeo / MP4)</option>
                                        <option value="image">Fotografía de alta calidad</option>
                                    </select>
                                </div>
                                <div class="cms-form-group" style="display:flex; align-items:center; padding-top:24px;">
                                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer; margin:0;">
                                        <input type="checkbox" id="cmsPostIsLive" style="width:18px; height:18px;">
                                        <span>Marcar como <strong>En Vivo / Destacado</strong></span>
                                    </label>
                                </div>
                            </div>

                            <div id="cmsVideoFields">
                                <div class="cms-form-group">
                                    <label>Enlace de YouTube, Vimeo o archivo MP4</label>
                                    <input type="text" id="cmsPostVideoUrl" class="cms-input" placeholder="https://www.youtube.com/watch?v=... o URL .mp4">
                                    <div class="sample-presets-row">
                                        <span style="font-size:0.76rem; color:var(--text-muted); align-self:center;">Videos de muestra 1-clic:</span>
                                        <button type="button" class="preset-chip" onclick="window.selectSampleVideo(0)">🎥 Misiones Global</button>
                                        <button type="button" class="preset-chip" onclick="window.selectSampleVideo(1)">🎥 Viaje Misionero</button>
                                        <button type="button" class="preset-chip" onclick="window.selectSampleVideo(2)">🎥 Graduación S.M.S</button>
                                    </div>
                                </div>
                            </div>

                            <div id="cmsImageFields" style="display:none;">
                                <div class="cms-form-group">
                                    <label>Subir fotografía desde la PC o pegar URL</label>
                                    <input type="file" id="cmsPostPhotoFile" accept="image/*" class="cms-input" style="margin-bottom:8px;">
                                    <input type="text" id="cmsPostImageUrl" class="cms-input" placeholder="O pega URL / ruta de imagen...">
                                </div>
                            </div>

                            <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px;">
                                <button type="button" class="btn-ver-mas" style="background:#64748B; border-color:#64748B; margin-top:0;" onclick="closeModal('modal-cms-post')">Cancelar</button>
                                <button type="submit" class="btn-gold"><i class="fas fa-paper-plane"></i> Publicar en Inicio</button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- MODAL 3: GESTIÓN DE EVENTOS Y TRANSMISIONES -->
                <div class="modal" id="modal-cms-event">
                    <button class="close-btn-floating" onclick="closeModal('modal-cms-event')">&times;</button>
                    <div class="modal-section-header">
                        <h3 id="cmsEventModalTitle"><i class="fas fa-calendar-check" style="color:var(--gold);"></i> Programar Evento / Transmisión</h3>
                    </div>
                    <div class="modal-content-body">
                        <form id="cmsEventForm" onsubmit="window.saveCmsEvent(event)">
                            <input type="hidden" id="cmsEventId">
                            <div class="cms-row-2">
                                <div class="cms-form-group">
                                    <label>Día / Fecha corta (ej. DOM, 15 DIC)</label>
                                    <input type="text" id="cmsEventDay" class="cms-input" placeholder="DOM" maxlength="10" required>
                                </div>
                                <div class="cms-form-group">
                                    <label>Hora / Mes (ej. 11:00 AM, EN VIVO)</label>
                                    <input type="text" id="cmsEventMonth" class="cms-input" placeholder="11:00 AM" maxlength="14" required>
                                </div>
                            </div>
                            <div class="cms-form-group">
                                <label>Nombre del Evento o Culto</label>
                                <input type="text" id="cmsEventTitle" class="cms-input" placeholder="Ej: Congreso Internacional Send Me" required>
                            </div>
                            <div class="cms-form-group">
                                <label>Lugar / Modalidad</label>
                                <input type="text" id="cmsEventLocation" class="cms-input" placeholder="Ej: Sede Jicamarca & Transmisión YouTube Live" required>
                            </div>
                            <div class="cms-row-2">
                                <div class="cms-form-group">
                                    <label>Categoría</label>
                                    <select id="cmsEventCategory" class="cms-select">
                                        <option value="Transmisión en Vivo">Transmisión en Vivo</option>
                                        <option value="Congreso Misionero">Congreso Misionero</option>
                                        <option value="Culto Unido">Culto Unido</option>
                                        <option value="Capacitación">Capacitación</option>
                                        <option value="Discipulado">Discipulado</option>
                                    </select>
                                </div>
                                <div class="cms-form-group">
                                    <label>Enlace a Transmisión (opcional)</label>
                                    <input type="text" id="cmsEventStreamUrl" class="cms-input" placeholder="https://www.youtube.com/@iglesiasendme">
                                </div>
                            </div>
                            <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:14px;">
                                <button type="button" class="btn-ver-mas" style="background:#64748B; border-color:#64748B; margin-top:0;" onclick="closeModal('modal-cms-event')">Cancelar</button>
                                <button type="submit" class="btn-gold"><i class="fas fa-save"></i> Guardar Evento</button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- MODAL 4: COMPARTIR PUBLICACIÓN / ENLACE DIRECTO ESTILO FACEBOOK -->
                <div class="modal" id="modal-share-post">
                    <button class="close-btn-floating" onclick="closeModal('modal-share-post')">&times;</button>
                    <div class="modal-section-header">
                        <h3><i class="fas fa-share-nodes" style="color:var(--gold);"></i> Compartir Publicación de Send Me – Perú</h3>
                    </div>
                    <div class="modal-content-body">
                        <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:14px;">
                            Al compartir este enlace en WhatsApp o redes sociales, quien lo abra será dirigido directamente al <strong>Inicio de SEND ME – PERÚ</strong> destacando este contenido:
                        </p>
                        <div class="og-share-preview">
                            <img id="shareOgImg" src="" alt="Vista previa">
                            <div class="og-share-meta">
                                <div class="og-domain">SENDME-PERU.ORG • ORGANIZACIÓN MISIONERA INTERNACIONAL</div>
                                <div class="og-title" id="shareOgTitle"></div>
                                <div class="og-desc" id="shareOgDesc"></div>
                            </div>
                        </div>
                        <div class="share-url-box">
                            <input type="text" id="shareDirectUrlInput" class="cms-input" readonly>
                            <button type="button" class="btn-gold" onclick="window.copySharePostUrl()" style="white-space:nowrap;">
                                <i class="far fa-copy"></i> Copiar enlace
                            </button>
                        </div>
                        <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; align-items:center;">
                            <div style="display:flex; gap:8px;">
                                <a id="shareWhatsappBtn" href="#" target="_blank" rel="noopener noreferrer" class="preset-chip" style="background:#DCFCE7; color:#166534; padding:8px 14px; text-decoration:none;">
                                    <i class="fab fa-whatsapp"></i> WhatsApp
                                </a>
                                <a id="shareFacebookBtn" href="#" target="_blank" rel="noopener noreferrer" class="preset-chip" style="background:#DBEAFE; color:#1E40AF; padding:8px 14px; text-decoration:none;">
                                    <i class="fab fa-facebook"></i> Facebook
                                </a>
                            </div>
                            <button type="button" class="btn-ver-mas" id="simulateSharedLinkBtn" style="margin-top:0; padding:9px 18px; font-size:0.85rem;">
                                <i class="fas fa-bolt" style="color:var(--gold);"></i> Simular abrir enlace compartido
                            </button>
                        </div>
                    </div>
                </div>

                <!-- MODAL 5: VISOR DE FOTO EN ALTA CALIDAD -->
                <div class="modal modal-wide" id="modal-lightbox" style="max-width:860px; background:transparent; border:none; box-shadow:none;">
                    <button class="close-btn-floating" onclick="closeModal('modal-lightbox')" style="top:10px; right:10px; background:var(--navy);">&times;</button>
                    <div style="text-align:center; padding:12px;">
                        <img id="lightboxImg" src="" alt="" style="max-width:100%; max-height:80vh; border-radius:14px; border:3px solid var(--gold); box-shadow:0 24px 60px rgba(0,0,0,0.7);">
                        <p id="lightboxCaption" style="color:#fff; margin-top:10px; font-family:'Outfit',sans-serif; font-weight:600;"></p>
                    </div>
                </div>
            `;
            document.body.appendChild(modalsWrapper);
        }

        // Poblar selector de claves de imagen
        const selectEl = document.getElementById('cmsImageKeySelect');
        if (selectEl && selectEl.options.length === 0) {
            Object.keys(IMAGE_LABELS).forEach(k => {
                const opt = document.createElement('option');
                opt.value = k;
                opt.textContent = IMAGE_LABELS[k];
                selectEl.appendChild(opt);
            });
            selectEl.addEventListener('change', () => {
                const images = getStoredImages();
                const val = images[selectEl.value] || DEFAULT_IMAGES[selectEl.value];
                document.getElementById('cmsImageUrlInput').value = val;
                document.getElementById('cmsImagePreview').src = resolveMediaUrl(val);
            });
        }

        // Listener de carga de archivo en Modal de Imagen
        const fileInput = document.getElementById('cmsImageFileInput');
        if (fileInput) {
            fileInput.onchange = async (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                try {
                    const dataUrl = await compressImageFile(file);
                    document.getElementById('cmsImageUrlInput').value = dataUrl;
                    document.getElementById('cmsImagePreview').src = dataUrl;
                    showToast('Imagen cargada desde tu dispositivo. Haz clic en "Guardar Cambio".');
                } catch (err) {
                    alert(err.message);
                }
            };
        }

        // Listener de carga de foto en Publicador de Posts
        const postPhotoInput = document.getElementById('cmsPostPhotoFile');
        if (postPhotoInput) {
            postPhotoInput.onchange = async (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                try {
                    const dataUrl = await compressImageFile(file);
                    document.getElementById('cmsPostImageUrl').value = dataUrl;
                    showToast('Fotografía lista para publicar.');
                } catch (err) {
                    alert(err.message);
                }
            };
        }
    }

    // =========================================================================
    // CONTROLADORES DE MODALES DEL CMS
    // =========================================================================
    window.openImageEditorModal = function (key = 'hero_banner') {
        if (!isPastorMode()) return;
        const images = getStoredImages();
        const selectEl = document.getElementById('cmsImageKeySelect');
        if (selectEl) selectEl.value = key;
        const currentVal = images[key] || DEFAULT_IMAGES[key] || 'img:pastores (2).jpg';
        document.getElementById('cmsImageUrlInput').value = currentVal;
        document.getElementById('cmsImagePreview').src = resolveMediaUrl(currentVal);
        document.getElementById('cmsImageUrlInput').oninput = (e) => {
            document.getElementById('cmsImagePreview').src = resolveMediaUrl(e.target.value.trim());
        };
        openModal('modal-cms-image');
    };

    window.previewPresetImage = function (presetKey) {
        document.getElementById('cmsImageUrlInput').value = presetKey;
        document.getElementById('cmsImagePreview').src = resolveMediaUrl(presetKey);
    };

    window.saveCmsImageChange = function () {
        if (!isPastorMode()) return;
        const key = document.getElementById('cmsImageKeySelect').value;
        const val = document.getElementById('cmsImageUrlInput').value.trim();
        if (!val) return;

        saveStoredImage(key, val);
        applyStoredImagesToDOM();
        renderFeed();
        closeModal('modal-cms-image');
        showToast('Imagen actualizada y guardada en vivo.');
    };

    window.toggleCmsMediaFields = function () {
        const type = document.getElementById('cmsPostMediaType').value;
        document.getElementById('cmsVideoFields').style.display = type === 'video' ? 'block' : 'none';
        document.getElementById('cmsImageFields').style.display = type === 'image' ? 'block' : 'none';
    };

    window.selectSampleVideo = function (idx) {
        const sample = SAMPLE_VIDEOS[idx];
        if (!sample) return;
        document.getElementById('cmsPostMediaType').value = 'video';
        window.toggleCmsMediaFields();
        document.getElementById('cmsPostVideoUrl').value = sample.url;
        document.getElementById('cmsPostVideoUrl').setAttribute('data-poster', sample.poster);
        showToast(`Video seleccionado: ${sample.label}`);
    };

    window.openPostPublisherModal = function (editPostId = null, preferredMedia = null) {
        if (!isPastorMode()) return;
        if (IS_SUBPAGE) {
            localStorage.setItem(STORAGE_KEYS.PASTOR_MODE, 'true');
            window.location.href = '../../index.html?newpost=1#muro-inicio';
            return;
        }

        const form = document.getElementById('cmsPostForm');
        if (form) form.reset();
        document.getElementById('cmsPostId').value = '';
        document.getElementById('cmsPostVideoUrl').removeAttribute('data-poster');

        if (editPostId) {
            const post = getStoredPosts().find(p => p.id === editPostId);
            if (post) {
                document.getElementById('cmsPostModalTitle').innerHTML = '<i class="fas fa-pen" style="color:var(--gold);"></i> Editar Publicación';
                document.getElementById('cmsPostId').value = post.id;
                document.getElementById('cmsPostAuthor').value = post.author;
                document.getElementById('cmsPostMinistry').value = post.ministry;
                document.getElementById('cmsPostTitle').value = post.title || '';
                document.getElementById('cmsPostDesc').value = post.description || '';
                document.getElementById('cmsPostMediaType').value = post.mediaType || 'video';
                document.getElementById('cmsPostIsLive').checked = !!post.isLive;
                document.getElementById('cmsPostVideoUrl').value = post.videoUrl || '';
                document.getElementById('cmsPostImageUrl').value = post.imageUrl || '';
            }
        } else {
            document.getElementById('cmsPostModalTitle').innerHTML = '<i class="fas fa-film" style="color:var(--gold);"></i> ¿Qué está haciendo Send Me hoy?';
            if (preferredMedia) {
                document.getElementById('cmsPostMediaType').value = preferredMedia;
            }
        }

        window.toggleCmsMediaFields();
        openModal('modal-cms-post');
    };

    window.saveCmsPost = function (event) {
        event.preventDefault();
        if (!isPastorMode()) return;
        const posts = getStoredPosts();
        const editId = document.getElementById('cmsPostId').value;
        const author = document.getElementById('cmsPostAuthor').value;
        const ministry = document.getElementById('cmsPostMinistry').value;
        const title = document.getElementById('cmsPostTitle').value.trim();
        const description = document.getElementById('cmsPostDesc').value.trim();
        const mediaType = document.getElementById('cmsPostMediaType').value;
        const isLive = document.getElementById('cmsPostIsLive').checked;
        const videoInput = document.getElementById('cmsPostVideoUrl');
        let videoUrl = videoInput.value.trim();
        const posterAttr = videoInput.getAttribute('data-poster') || 'img:pastores (2).jpg';
        let imageUrl = document.getElementById('cmsPostImageUrl').value.trim();

        if (mediaType === 'video' && !videoUrl) {
            videoUrl = SAMPLE_VIDEOS[0].url;
        }
        if (mediaType === 'image' && !imageUrl) {
            imageUrl = 'img:nuestra_iglesia.jpeg';
        }

        const avatarMap = {
            'Pastores Send Me Perú': 'img:pastores (2).jpg',
            'Iglesia Send Me – Perú': 'img:iglesia.jpg',
            'Escuela Internacional de Misiones (S.M.S)': 'img:missions-school.jpg',
            'Agencia Misionera Internacional (AMI)': 'img:agencia.jpg',
            'Red de Joshua (RJ)': 'img:rj.jpg',
            'Red de Discípulos (RD)': 'img:rd.jpg',
            'Proyecto Nehemías': 'img:nehemias.jpg'
        };

        if (editId) {
            const idx = posts.findIndex(p => p.id === editId);
            if (idx !== -1) {
                posts[idx] = {
                    ...posts[idx],
                    author,
                    authorAvatar: avatarMap[author] || 'img:logo.png',
                    ministry,
                    title,
                    description,
                    mediaType,
                    isLive,
                    videoUrl: mediaType === 'video' ? videoUrl : '',
                    imageUrl: mediaType === 'image' ? imageUrl : ''
                };
            }
        } else {
            const newPost = {
                id: 'post-' + Date.now(),
                author,
                authorAvatar: avatarMap[author] || 'img:logo.png',
                date: 'Publicado ahora mismo • Lima, Perú',
                ministry,
                isLive,
                title,
                description,
                mediaType,
                videoUrl: mediaType === 'video' ? videoUrl : '',
                posterUrl: posterAttr,
                imageUrl: mediaType === 'image' ? imageUrl : '',
                amenCount: 1,
                blessCount: 1,
                shareCount: 0,
                userAmen: true,
                userBless: false,
                comments: []
            };
            posts.unshift(newPost);
        }

        saveStoredPosts(posts);
        activeMinistryFilter = 'Todos';
        closeModal('modal-cms-post');
        renderFeed();
        showToast(editId ? 'Publicación actualizada con éxito.' : '¡Nueva publicación publicada en el Inicio de Send Me – Perú!');
    };

    window.openEventModal = function (editEventId = null) {
        if (!isPastorMode()) return;
        const form = document.getElementById('cmsEventForm');
        if (form) form.reset();
        document.getElementById('cmsEventId').value = '';

        if (editEventId) {
            const ev = getStoredEvents().find(item => item.id === editEventId);
            if (ev) {
                document.getElementById('cmsEventId').value = ev.id;
                document.getElementById('cmsEventDay').value = ev.day;
                document.getElementById('cmsEventMonth').value = ev.month;
                document.getElementById('cmsEventTitle').value = ev.title;
                document.getElementById('cmsEventLocation').value = ev.location;
                document.getElementById('cmsEventCategory').value = ev.category || 'Transmisión en Vivo';
                document.getElementById('cmsEventStreamUrl').value = ev.streamUrl || '';
            }
        }
        openModal('modal-cms-event');
    };

    window.saveCmsEvent = function (event) {
        event.preventDefault();
        if (!isPastorMode()) return;
        const events = getStoredEvents();
        const editId = document.getElementById('cmsEventId').value;
        const payload = {
            id: editId || ('evt-' + Date.now()),
            day: document.getElementById('cmsEventDay').value.trim().toUpperCase(),
            month: document.getElementById('cmsEventMonth').value.trim(),
            title: document.getElementById('cmsEventTitle').value.trim(),
            location: document.getElementById('cmsEventLocation').value.trim(),
            category: document.getElementById('cmsEventCategory').value,
            streamUrl: document.getElementById('cmsEventStreamUrl').value.trim()
        };

        if (editId) {
            const idx = events.findIndex(item => item.id === editId);
            if (idx !== -1) events[idx] = payload;
        } else {
            events.unshift(payload);
        }

        saveStoredEvents(events);
        renderEventsWidgets();
        closeModal('modal-cms-event');
        showToast('Programación de eventos actualizada.');
    };

    // =========================================================================
    // COMPARTIR VIDEO / PUBLICACIÓN (FLUJO ESTILO FACEBOOK -> WEB SEND ME)
    // =========================================================================
    window.openSharePostModal = function (postId) {
        const posts = getStoredPosts();
        const post = posts.find(p => p.id === postId);
        if (!post) return;

        post.shareCount = (post.shareCount || 0) + 1;
        saveStoredPosts(posts);
        renderFeed();

        const baseUrl = window.location.href.split('?')[0].split('#')[0];
        const homeBase = IS_SUBPAGE ? new URL('../../index.html', baseUrl).href : baseUrl;
        const shareUrl = `${homeBase}?post=${encodeURIComponent(post.id)}#post-${encodeURIComponent(post.id)}`;

        const previewImg = post.imageUrl
            ? resolveMediaUrl(post.imageUrl)
            : resolveMediaUrl(post.posterUrl || 'img:pastores (2).jpg');

        document.getElementById('shareOgImg').src = previewImg;
        document.getElementById('shareOgTitle').textContent = post.title || post.author;
        document.getElementById('shareOgDesc').textContent = post.description || '';
        document.getElementById('shareDirectUrlInput').value = shareUrl;

        const shareMessage = `Mira esta publicación de Organización Misionera Internacional SEND ME – PERÚ: "${post.title || post.author}" ${shareUrl}`;
        document.getElementById('shareWhatsappBtn').href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
        document.getElementById('shareFacebookBtn').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

        document.getElementById('simulateSharedLinkBtn').onclick = () => {
            closeModal('modal-share-post');
            window.location.href = shareUrl;
            if (!IS_SUBPAGE) {
                highlightedPostId = post.id;
                activateSharedSpotlightBanner(post);
                renderFeed();
                setTimeout(() => {
                    const el = document.getElementById(`post-${post.id}`);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 120);
            }
        };

        openModal('modal-share-post');
    };

    window.copySharePostUrl = function () {
        const input = document.getElementById('shareDirectUrlInput');
        if (!input) return;
        navigator.clipboard.writeText(input.value).then(() => {
            showToast('¡Enlace directo copiado al portapapeles!');
        }).catch(() => {
            input.select();
            document.execCommand('copy');
            showToast('¡Enlace directo copiado!');
        });
    };

    window.openLightbox = function (imgSrc, caption) {
        document.getElementById('lightboxImg').src = imgSrc;
        document.getElementById('lightboxCaption').textContent = caption || '';
        openModal('modal-lightbox');
    };

    function activateSharedSpotlightBanner(post) {
        const sharedAlert = document.getElementById('sharedPostAlert');
        const sharedTitleSpan = document.getElementById('sharedPostAlertTitle');
        if (sharedAlert) {
            if (sharedTitleSpan) {
                sharedTitleSpan.textContent = post ? (post.title || post.author) : 'Publicación destacada';
            }
            sharedAlert.classList.add('active');
        }
    }

    // =========================================================================
    // RESTAURAR VALORES ORIGINALES (DEMO RESET)
    // =========================================================================
    window.restoreFactoryDemo = function () {
        if (!confirm('¿Deseas restaurar todas las imágenes, publicaciones y eventos a los valores originales de fábrica de SEND ME – PERÚ?')) {
            return;
        }
        localStorage.removeItem(STORAGE_KEYS.POSTS);
        localStorage.removeItem(STORAGE_KEYS.IMAGES);
        localStorage.removeItem(STORAGE_KEYS.EVENTS);
        applyStoredImagesToDOM();
        // Forzar restauración de imágenes por defecto en el DOM actual
        Object.keys(DEFAULT_IMAGES).forEach(key => {
            document.querySelectorAll(`[data-editable-img="${key}"]`).forEach(el => {
                el.src = resolveMediaUrl(DEFAULT_IMAGES[key]);
            });
        });
        highlightedPostId = null;
        activeMinistryFilter = 'Todos';
        renderFeed();
        renderEventsWidgets();
        showToast('¡Valores originales de SEND ME – PERÚ restaurados exitosamente!');
    };

    function injectMobileBottomNav() {
        if (document.getElementById('mobileBottomNav')) return;
        const pathName = window.location.pathname.toLowerCase();
        const isNosotros = pathName.includes('nosotros.html');
        const isCampos = pathName.includes('campos_accion.html') || pathName.includes('servicios.html');
        const isEventos = pathName.includes('eventos.html');
        const isDar = pathName.includes('dar.html') || pathName.includes('donar_objetos.html');
        const isInicio = !isNosotros && !isCampos && !isEventos && !isDar;

        const pagesPrefix = IS_SUBPAGE ? '' : 'webroot/pages/';
        const homeHref = IS_SUBPAGE ? '../../index.html#muro-inicio' : 'index.html#muro-inicio';

        const bottomNav = document.createElement('nav');
        bottomNav.id = 'mobileBottomNav';
        bottomNav.className = 'mobile-bottom-nav';
        bottomNav.setAttribute('aria-label', 'Navegación móvil rápida');
        bottomNav.innerHTML = `
            <a href="${homeHref}" class="mobile-tab-item ${isInicio ? 'active' : ''}" ${isInicio ? 'onclick="window.goHomeFeedSmooth(event)"' : ''}>
                <i class="fas fa-house"></i>
                <span>Inicio</span>
            </a>
            <a href="${pagesPrefix}nosotros.html" class="mobile-tab-item ${isNosotros ? 'active' : ''}">
                <i class="fas fa-church"></i>
                <span>Iglesia</span>
            </a>
            <a href="${pagesPrefix}campos_accion.html" class="mobile-tab-item ${isCampos ? 'active' : ''}">
                <i class="fas fa-earth-americas"></i>
                <span>Campos</span>
            </a>
            <a href="${pagesPrefix}eventos.html" class="mobile-tab-item ${isEventos ? 'active' : ''}">
                <i class="fas fa-calendar-days"></i>
                <span>Eventos</span>
            </a>
            <a href="${pagesPrefix}dar.html" class="mobile-tab-item ${isDar ? 'active' : ''}">
                <i class="fas fa-hand-holding-heart"></i>
                <span>Apoyar</span>
            </a>
        `;
        document.body.appendChild(bottomNav);
    }

    // =========================================================================
    // INICIALIZACIÓN AL CARGAR EL DOCUMENTO
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        injectGlobalAdminUI();
        injectMobileBottomNav();

        if (isPastorMode()) {
            document.body.classList.add('pastor-edit-mode');
            const btn = document.getElementById('togglePastorModeBtn');
            if (btn) {
                btn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Modo Pastor: ACTIVO</span>';
            }
        }

        syncHeaderOffset();
        window.addEventListener('resize', syncHeaderOffset);

        initWelcomeSplash();
        applyStoredImagesToDOM();

        const params = new URLSearchParams(window.location.search);
        if (params.has('post')) {
            highlightedPostId = params.get('post');
            const postObj = getStoredPosts().find(p => p.id === highlightedPostId);
            activateSharedSpotlightBanner(postObj);
        }

        renderFeed();
        renderEventsWidgets();

        if (highlightedPostId) {
            setTimeout(() => {
                const card = document.getElementById(`post-${highlightedPostId}`);
                if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 250);
        }

        if (params.get('newpost') === '1') {
            window.history.replaceState({}, document.title, window.location.pathname + '#muro-inicio');
            setTimeout(() => window.openPostPublisherModal(), 250);
        }
    });
})();
