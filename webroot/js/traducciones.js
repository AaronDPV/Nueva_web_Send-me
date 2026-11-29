document.addEventListener('DOMContentLoaded', () => {
    const langToggle = document.getElementById('langToggle');
    const langMenu = document.getElementById('langMenu');

    if (langToggle && langMenu) {
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation(); 
            langMenu.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!langToggle.contains(e.target) && !langMenu.contains(e.target)) {
                langMenu.classList.remove('show');
            }
        });
    }
    
    const savedLang = localStorage.getItem('sendme_lang_v1') || 'es';
    const TRANSLATION_RESOURCES = {
            es: {
                translation: {
                    "splash": {
                        "sub": "La Gran Comisión en los 5 Continentes",
                        "verso": "“Y les dijo: Id por todo el mundo y predicad el evangelio a toda criatura.”",
                        "cita": "— Marcos 16:15",
                        "btn_entrar": "Ingresar al Portal Oficial"
                    },
                    "feed": {
                        "btn_ver_muro": "Ver Muro y Videos"
                    },
                    "nav": {
                        "inicio": "-Inicio-",
                        "nosotros": "-Nuestra Iglesia-",
                        "campos": "-Campos de Acción-",
                        "eventos": "-Eventos-",
                        "dar": "-Como apoyarnos-",
                        "financiamiento": "Financieramente",
                        "materialismo": "Materialmente",
                        "en_vivo": "En Vivo"
                    },
                    "hero": {
                        "titulo": "Organización Misionera Internacional <br> “SEND ME – PERÚ”",
                        "somos_label": "Somos:",
                        "somos_text": "una Organización Misionera Internacional e Inter Denominacional, sin fines de lucro.",
                        "vision_label": "Nuestra Visión:",
                        "vision_text": "Concientizar e involucrar a la Iglesia en cumplir “La Gran Comisión”",
                        "mision_label": "Nuestra Misión:",
                        "mision_text": "Identificar, Levantar, Potenciar, Capacitar y Comisionar nuevos líderes, discípulos hacedores de nuevos discípulos.",
                        "pasion_label": "Nuestra Pasión:",
                        "pasion_text": "El Servicio, tal como lo cita la Biblia en (Mateo 20:28)."
                    },
                    "campos": {
                        "titulo": "Nuestros Campos de Acción",
                        "alcanzando": "Alcanzando",
                        "capacitando": "Capacitando",
                        "comisionando": "Comisionando"
                    },
                    "overlay": {
                        "america": "Send Me en América",
                        "europa": "Send Me en Europa",
                        "asia": "Send Me en Asia",
                        "africa": "Send Me en África",
                        "escuela": "Escuela de Misiones",
                        "rj": "Red de Joshua",
                        "rd": "Red de Discípulos",
                        "seminario": "Seminario Bíblico",
                        "agencia": "Agencia Misionera",
                        "nehemias": "Proyecto Nehemías"
                    },
                    "fundamentos": {
                        "titulo": "FUNDAMENTOS DE FE",
                        "subtitulo": "Declaración de las 16 verdades fundamentales",
                        "p1": "La inspiración de las Escrituras",
                        "p2": "El único Dios verdadero",
                        "p3": "La deidad del Señor Jesucristo",
                        "p4": "La caída del hombre",
                        "p5": "La salvación del hombre",
                        "p6": "Las ordenanzas de la iglesia",
                        "p7": "El bautismo en el Espíritu Santo",
                        "p8": "La evidencia física inicial del bautismo en el Espíritu Santo",
                        "p9": "La santificación",
                        "p10": "La Iglesia y su misión",
                        "p11": "El ministerio",
                        "p12": "Sanidad divina",
                        "p13": "La esperanza bienaventurada",
                        "p14": "El reino milenario de Cristo",
                        "p15": "El juicio final",
                        "p16": "Los cielos nuevos y la tierra nueva"
                    },
                    "footer": {
                        "titulo": "Organización Misionera Internacional",
                        "siguenos": "Síganos a través de nuestras redes sociales:"
                    },
                    "modal": {
                        "america_title": "Misiones en el Continente Americano",
                        "america_sub": "Red Internacional de Pastores - América.",
                        "america_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, en pos de seguir trabajando en todo el continente americano, de manera interdenominacional, con pastores y sus respectivas congregaciones, fomentando la UNIDAD del Cuerpo de Cristo.",
                        "europa_title": "Misiones en el Continente Europeo",
                        "europa_sub": "Red Internacional de Pastores - Europa.",
                        "europa_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, en pos de seguir trabajando en todo el continente europeo, de manera interdenominacional, con pastores y sus respectivas congregaciones, fomentando la UNIDAD del Cuerpo de Cristo.",
                        "asia_title": "Misiones en el Continente Asiático",
                        "asia_sub": "Red Internacional de Pastores - Asia.",
                        "asia_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, en pos de seguir trabajando en todo el continente asiático, de manera interdenominacional, con pastores y sus respectivas congregaciones, fomentando la UNIDAD del Cuerpo de Cristo.",
                        "africa_title": "Misiones en el Continente Africano",
                        "africa_sub": "Red Internacional de Pastores - África.",
                        "africa_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, en pos de seguir trabajando en todo el continente africano, de manera interdenominacional, con pastores y sus respectivas congregaciones, fomentando la UNIDAD del Cuerpo de Cristo.",
                        "escuela_title": "Escuela de Misiones",
                        "escuela_sub": "La Escuela Internacional de Misiones Transculturales “SEND ME MISSIONS SCHOOL - S.M.S”",
                        "escuela_text": "Es parte del área formativa de la organización, con el fin de capacitar en el ámbito cognitivo y actitudinal de los nuevos obreros al campo (misioneros).",
                        "rj_title": "Red de Joshua",
                        "rj_sub": "La Red Internacional de Joshua - RJ.",
                        "rj_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, la cual tiene por objetivo, LAS NUEVAS GENERACIONES, plantando en ellos un cimiento basado en valores y principios bíblicos.",
                        "rd_title": "Red de Discípulos",
                        "rd_sub": "La Red Internacional de Discípulos - RD.",
                        "rd_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, la cual tiene por objetivo, el hacer, DISCÍPULOS DE CRISTO, HACEDORES DE NUEVOS DISCÍPULOS.",
                        "seminario_title": "Seminario Bíblico",
                        "seminario_sub": "El Seminario Bíblico “SEND ME BIBLE SCHOOL - S.B.S”",
                        "seminario_text": "Es parte del área formativa de la organización, con el fin de capacitar de manera más profunda a la iglesia en general (a través de diversos cursos). A la vez está dirigido a los líderes, obreros y pastores que anhelan una formación teológica de nivel superior.",
                        "agencia_title": "Agencia Misionera",
                        "agencia_sub": "La Agencia Misionera Internacional - AMI.",
                        "agencia_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, la cual tiene por objetivo, el envío y recepciones de misioneros a nivel mundial.",
                        "nehemias_title": "Proyecto Nehemías",
                        "nehemias_sub": "El Proyecto Nehemías",
                        "nehemias_text": "Es una extensión de la Organización Misionera Internacional “SEND ME”, la cual tiene por objetivo, la ayuda social, en el ámbito de salud, psicológico, educacional y espiritual."
                    },
                    "nosotros": {
                        "titulo_header": "Nuestra Iglesia",
                        "bienvenidos": "¡Bienvenidos a casa!",
                        "historia_titulo": "Nuestros Inicios.",
                        "historia_p1": "Luego de tantos viajes misioneros, fuera del país, capacitando a misioneros e iglesias, el Señor, nos pidió, establecernos y plantar una iglesia en Lima-Perú.",
                        "historia_p2": "De como y donde lo haríamos, no sabíamos, solo sabíamos que Jesús, nos había dejado un gran ejemplo y un excelente modelo. Comenzamos con grupos pequeños, reuniéndonos en casas, cafés, parques y etc.",
                        "historia_p3": "Y fue así como, un 16 de abril del 2023, dimos inicio a lo que Dios nos encomendó hacer. Cada día el Señor iba añadiendo a los que formarían parte de esta gran familia.",
                        "historia_p4": "Hoy, damos gracias a nuestro amado Señor y Salvador Jesucristo, por seguir abriéndonos puertas en diversos lugares, donde seguimos cumpliendo su Gran Comisión.",
                        "pastores_titulo": "Nuestros Pastores:",
                        "pastores_nombres": "<strong>Félix Ronceros</strong>, nacional de Perú y <strong>Estefanía Ganán</strong>, nacional de Ecuador.",
                        "pastores_llamado": "Quienes en obediencia a su llamado al ministerio, ambos dijeron ...",
                        "pastores_cita": "¡Heme aquí, envíame a mí! ... (Isaías 6:8)",
                        "pastores_bio": "Honramos su labor misionera, por los 5 continentes, capacitando líderes y pastores, levantando y enviando nuevos obreros transculturales, juntamente desarrollan su labor de plantación de iglesias, enviadoras y receptoras de misioneros.",
                        "banner": "...seguimos avanzando en América y el Mundo...",
                        "iglesias_titulo": "Iglesias - Send Me",
                        "iglesia_liberia": "Monrovia-Liberia",
                        "iglesia_cuba": "Pinar del Río-Cuba",
                        "iglesia_leona": "Freetown-Sierra Leona",
                        "ganta": "Ganta Liberia",
                        "costa_de_marfil": "Costa de Marfil"
                    },
                    "servicios": {
                        "titulo_pagina": "Campos de Acción",
                        "cultos_titulo": "Cultos Semanales",
                        "cultos_p1": "Cada semana, la Iglesia como cuerpo de Cristo, se reúne para adorar a Dios, en comunidad, a través de, oraciones, alabanzas, lectura bíblica y la palabra (predicación).",
                        "cultos_p2": "Durante el culto, la congregación participa en unidad, lo que fortalece nuestra fe, y fomenta la solidaridad y la hermandad como Cristo nos enseñó.",
                        "btn_ver_mas": "Ver más",
                        "rj_titulo": "Red de Joshua (RJ)",
                        "rd_titulo": "Red de Discípulos (RD)",
                        "escuela_misiones_titulo": "Escuela de Misiones",
                        "escuela_biblica_titulo": "Escuela Bíblica",
                        "modal_cultos_header1": "Iglesia Perú",
                        "modal_cultos_p1": "La Organización Misionera Internacional <strong>“Send Me”</strong>, la cual su nombre significa <strong>“Envíame a Mí”</strong>, nombre el cual está basado en aquella respuesta dada al Señor, cuando preguntaba:",
                        "modal_cultos_quote": "“¿A quién enviaré o quien irá por nosotros?”",
                        "modal_cultos_p2": "Y fue ahí en el libro de Isaías capítulo 6, versículo 8, cuando se oye aquella respuesta: <strong>“¡Heme aquí, ENVÍAME A MÍ!”</strong>",
                        "modal_cultos_header2": "Iglesias - Anexos",
                        "modal_cultos_caption": "Iglesia - Anexo “Paraíso del Valle”",
                        "modal_cultos_p3": "En nuestro segundo año de labor ministerial, un <strong>05 de abril de 2025</strong>, dimos por inaugurado, nuestra primera iglesia hija.",
                        "modal_cultos_p4": "Una extensión de la iglesia central, con el objetivo de alcanzar a nuevas vidas, donde no hay acceso de poder tener una iglesia local.",
                        "modal_rj_header": "Red de Joshua - RJ",
                        "modal_rj_intro": "La Red de Joshua, es un programa dirigido a <strong>“Los Niños”</strong>, quienes representan la Nueva Generación de nuestra nación, con el objetivo de brindar enseñanzas basadas en principios de moral y conducta y sobre todo valores que fortalezcan su hogar y su comunidad.",
                        "modal_rj_location": "Actualmente estamos trabajando en diferentes lugares, del distrito de San Juan de Lurigancho y de la provincia de Huarochirí, todo ello ubicado en Lima - Perú.",
                        "rj_pedregal": "RJ - Pedregal",
                        "rj_paraiso": "RJ - Paraíso del Valle",
                        "rj_mariategui": "RJ - Mariátegui",
                        "rj_palomar": "RJ - Palomar",
                        "rj_montenegro": "RJ - Montenegro",
                        "rj_san-hilarion": "RJ - San Hilarion",
                        "rj_santa-maria": "RJ - Santa Maria",
                        "modal_rd_header": "Red de Discípulos - RD",
                        "modal_rd_intro": "La Red de Discípulos, es un extensión de la iglesia 'SEND ME', de realizar reuniones de estudio en los hogares, con el fin de alcanzar a nuevos creyentes y de concientizarlos con principios de moral y conducta a través de enseñanzas bíblicas, que fortalezcan al hogar y a la comunidad.",
                        "modal_rd_location": "Actualmente estamos trabajando en diferentes lugares del distrito de San Juan de Lurigancho, en Lima - Perú.",
                        "rd_palomar": "RD - Palomar",
                        "rd_montenegro": "RD - Montenegro",
                        "rd_huascar": "RD - Huáscar",
                        "rd_hilarion": "RD - San Hilarión"
                    },
                    "eventos": {
                        "titulo_pagina": "Eventos",
                        "viajes": "Viajes Misioneros",
                        "congresos": "Congresos Misioneros",
                        "culto": "Culto Misionero Unido",
                        "conferencias": "Conferencias",
                        "graduacion": "Graduación Escuela de Misiones",
                        "capacitacion": "Capacitación de Iglesias"
                    },
                    "dar": {
                        "titulo": "Dar",
                        "western_title": "Western Union",
                        "western_text": "Realiza tu donación internacional de manera rápida y segura.",
                        "btn_detalles": "Ver detalles",
                        "paypal_title": "PayPal",
                        "paypal_text": "Dona en línea usando tu cuenta de PayPal o tarjeta de crédito.",
                        "btn_donar": "Donar ahora",
                        "yape_title": "Yape / Plin & BCP",
                        "yape_text": "Envía tu ofrenda directamente desde tu celular usando QR o número.",
                        "btn_qr": "Ver QR",
                        "modal_western_info": "Aquí irá la información detallada de Western Union...",
                        "modal_paypal_info": "Aquí irá el botón o enlace de integración con PayPal...",
                        "modal_yape_info": "Aquí irá la imagen del código QR...",
                        "western_msg": "Tu generosidad no tiene fronteras. Gracias por ser parte del cambio desde donde estés.",
                        "label_beneficiario": "Beneficiario:",
                        "label_ubicacion": "Ubicación:",
                        "western_note": "Acércate a una agencia de Western Union y usa estos datos para realizar tu envío.",
                        "paypal_msg": "Rápido, seguro y global. Tu aporte digital se transforma en ayuda real.",
                        "btn_ir_paypal": "Ir a PayPal",
                        "yape_msg": "Escanea, dona y bendice. ¡La tecnología al servicio del amor al prójimo!"
                    },
                    "donar_obj": {
                        "titulo": "Supliendo Necesidades con Amor",
                        "subtitulo": "Tu ropa en desuso, juguetes o alimentos pueden ser el milagro que una familia está esperando. ¡Ayúdanos a recolectar esperanza!",
                        "aceptado_titulo": "Lista de Donaciones Aceptadas",
                        "aceptado_desc": "Por favor asegúrese de que los artículos usados estén limpios y en buen estado.",
                        "item_ropa": "Ropa para niños y adultos (limpia y sin roturas)",
                        "item_zapatos": "Zapatos en buen estado (pares completos)",
                        "item_abrigos": "Abrigos, casacas y chompas",
                        "item_utiles": "Útiles escolares (cuadernos, lápices, mochilas, etc)",
                        "item_juguetes": "Juguetes completos (no bélicos)",
                        "item_alimentos": "Alimentos no perecibles (arroz, azúcar, conservas, etc)",
                        "item_higiene": "Artículos de higiene (jabón, pasta dental, pañales, etc)",
                        "item_cama": "Mantas, sábanas y toallas limpias",
                        "item_biblias": "Biblias y literatura cristiana",
                        "item_music": "Instrumentos musicales pequeños",
                        "item_muebles": "Muebles en buen estado (sillas, camas, camarotes, escritórios, etc)",
                        "no_aceptado_titulo": "Artículos que NO podemos recibir",
                        "no_ropa_int": "Ropa interior usada o trajes de baño",
                        "no_sucia": "Ropa sucia, rota o con moho",
                        "no_juguetes": "Juguetes rotos o incompletos",
                        "no_muebles": "Muebles grandes dañados o sofas Rotos ",
                        "no_comida": "Comida vencida o envases abiertos",
                        "no_electro": "Electrodomésticos malogrados",
                        "no_medicina": "Medicamentos vencidos",
                        "no_peligro": "Materiales peligrosos o inflamables",
                        "donde_titulo": "¿Dónde dejar tus donaciones?",
                        "sede_label": "Sede Principal:",
                        "sede_dir": "Av. Ejemplo 123, San Juan de Lurigancho, Lima.",
                        "horario_label": "Horarios de recepción:",
                        "horario_val": "Lunes a Viernes: 9am - 5pm | Domingos: En cultos",
                        "coordinar": "Para donaciones grandes, coordina con:",
                        "contacto_persona": "Hna. Responsable"
                    }
                }
            },
            en: {
                translation: {
                    "splash": {
                        "sub": "The Great Commission Across 5 Continents",
                        "verso": "“And He said to them, Go into all the world and preach the gospel to every creature.”",
                        "cita": "— Mark 16:15",
                        "btn_entrar": "Enter Official Portal"
                    },
                    "feed": {
                        "btn_ver_muro": "View Feed & Videos"
                    },
                    "nav": {
                        "inicio": "-Home-",
                        "nosotros": "-Our Church-",
                        "campos": "-Fields of Action-",
                        "eventos": "-Events-",
                        "dar": "-How to support-",
                        "financiamiento": "Financially",
                        "materialismo": "Material",
                        "en_vivo": "Live"
                    },
                    "hero": {
                        "titulo": "International Missionary Organization <br> “SEND ME – PERU”",
                        "somos_label": "We are:",
                        "somos_text": "an International and Inter-denominational non-profit Missionary Organization.",
                        "vision_label": "Our Vision:",
                        "vision_text": "To raise awareness and involve the Church in fulfilling “The Great Commission”",
                        "mision_label": "Our Mission:",
                        "mision_text": "Identify, Raise, Empower, Train and Commission new leaders, disciples making new disciples.",
                        "pasion_label": "Our Passion:",
                        "pasion_text": "Service, as cited in the Bible in (Matthew 20:28)."
                    },
                    "campos": {
                        "titulo": "Our Fields of Action",
                        "alcanzando": "Reaching",
                        "capacitando": "Training",
                        "comisionando": "Commissioning"
                    },
                    "overlay": {
                        "america": "Send Me in America",
                        "europa": "Send Me in Europe",
                        "asia": "Send Me in Asia",
                        "africa": "Send Me in Africa",
                        "escuela": "School of Missions",
                        "rj": "Joshua Network",
                        "rd": "Disciples Network",
                        "seminario": "Bible Seminary",
                        "agencia": "Missionary Agency",
                        "nehemias": "Nehemiah Project"
                    },
                    "fundamentos": {
                        "titulo": "FOUNDATIONS OF FAITH",
                        "subtitulo": "Declaration of the 16 fundamental truths",
                        "p1": "The Inspiration of the Scriptures",
                        "p2": "The One True God",
                        "p3": "The Deity of the Lord Jesus Christ",
                        "p4": "The Fall of Man",
                        "p5": "The Salvation of Man",
                        "p6": "The Ordinances of the Church",
                        "p7": "The Baptism in the Holy Spirit",
                        "p8": "The Initial Physical Evidence of the Baptism in the Holy Spirit",
                        "p9": "Sanctification",
                        "p10": "The Church and Its Mission",
                        "p11": "The Ministry",
                        "p12": "Divine Healing",
                        "p13": "The Blessed Hope",
                        "p14": "The Millennial Reign of Christ",
                        "p15": "The Final Judgment",
                        "p16": "The New Heavens and the New Earth"
                    },
                    "footer": {
                        "titulo": "International Missionary Organization",
                        "siguenos": "Follow us on our social networks:"
                    },
                    "modal": {
                        "america_title": "Missions in the American Continent",
                        "america_sub": "International Pastors Network - America.",
                        "america_text": "It is an extension of the International Missionary Organization “SEND ME”, aiming to continue working throughout the American continent, in an inter-denominational manner, with pastors and their respective congregations, fostering the UNITY of the Body of Christ.",
                        "europa_title": "Missions in the European Continent",
                        "europa_sub": "International Pastors Network - Europe.",
                        "europa_text": "It is an extension of the International Missionary Organization “SEND ME”, aiming to continue working throughout the European continent, in an inter-denominational manner, with pastors and their respective congregations, fostering the UNITY of the Body of Christ.",
                        "asia_title": "Missions in the Asian Continent",
                        "asia_sub": "International Pastors Network - Asia.",
                        "asia_text": "It is an extension of the International Missionary Organization “SEND ME”, aiming to continue working throughout the Asian continent, in an inter-denominational manner, with pastors and their respective congregations, fostering the UNITY of the Body of Christ.",
                        "africa_title": "Missions in the African Continent",
                        "africa_sub": "International Pastors Network - Africa.",
                        "africa_text": "It is an extension of the International Missionary Organization “SEND ME”, aiming to continue working throughout the African continent, in an inter-denominational manner, with pastors and their respective congregations, fostering the UNITY of the Body of Christ.",
                        "escuela_title": "School of Missions",
                        "escuela_sub": "The International School of Cross-Cultural Missions “SEND ME MISSIONS SCHOOL - S.M.S”",
                        "escuela_text": "It is part of the training area of the organization, aiming to train new field workers (missionaries) in cognitive and attitudinal areas.",
                        "rj_title": "Joshua Network",
                        "rj_sub": "The International Joshua Network - RJ.",
                        "rj_text": "It is an extension of the International Missionary Organization “SEND ME”, which targets THE NEW GENERATIONS, planting in them a foundation based on biblical values and principles.",
                        "rd_title": "Disciples Network",
                        "rd_sub": "The International Disciples Network - RD.",
                        "rd_text": "It is an extension of the International Missionary Organization “SEND ME”, which aims to make DISCIPLES OF CHRIST, MAKERS OF NEW DISCIPLES.",
                        "seminario_title": "Bible Seminary",
                        "seminario_sub": "The Bible Seminary “SEND ME BIBLE SCHOOL - S.B.S”",
                        "seminario_text": "It is part of the training area of the organization, aiming to train the church in general more deeply (through various courses) throughout each year. It is also aimed at leaders, workers, and pastors who desire higher-level theological training.",
                        "agencia_title": "Missionary Agency",
                        "agencia_sub": "The International Missionary Agency - AMI.",
                        "agencia_text": "It is an extension of the International Missionary Organization “SEND ME”, which aims at sending and receiving missionaries worldwide.",
                        "nehemias_title": "Nehemiah Project",
                        "nehemias_sub": "The Nehemiah Project",
                        "nehemias_text": "It is an extension of the International Missionary Organization “SEND ME”, which aims at social aid in health, psychological, educational, and spiritual areas."
                    },
                    "nosotros": {
                        "titulo_header": "Our Church",
                        "bienvenidos": "Welcome Home!",
                        "historia_titulo": "Our Beginnings.",
                        "historia_p1": "After so many missionary trips, outside the country, training missionaries and churches, the Lord asked us to settle down and plant a church in Lima, Peru.",
                        "historia_p2": "How and where we would do it, we did not know, we only knew that Jesus had left us a great example and an excellent model. We started with small groups, meeting in houses, cafes, parks, etc.",
                        "historia_p3": "And that is how, on April 16, 2023, we began what God entrusted us to do. Each day the Lord added those who would be part of this great family.",
                        "historia_p4": "Today, we give thanks to our beloved Lord and Savior Jesus Christ, for continuing to open doors in various places, where we continue to fulfill His Great Commission.",
                        "pastores_titulo": "Our Pastors:",
                        "pastores_nombres": "<strong>Félix Ronceros</strong>, from Peru and <strong>Estefanía Ganán</strong>, from Ecuador.",
                        "pastores_llamado": "Who in obedience to their call to ministry, both said ...",
                        "pastores_cita": "Here am I. Send me! ... (Isaiah 6:8)",
                        "pastores_bio": "We honor their missionary work across 5 continents, training leaders and pastors, raising and sending new cross-cultural workers; together they develop their work of planting churches that send and receive missionaries.",
                        "banner": "...we continue advancing in America and the World...",
                        "iglesias_titulo": "Churches - Send Me",
                        "iglesia_liberia": "Monrovia-Liberia",
                        "iglesia_cuba": "Pinar del Rio-Cuba",
                        "iglesia_leona": "Freetown-Sierra Leone",
                        "ganta": "Ganta, Liberia",
                        "costa_de_marfil": "Ivory Coast"
                    },
                    "servicios": {
                        "titulo_pagina": "Fields of Action",
                        "cultos_titulo": "Weekly Services",
                        "cultos_p1": "Every week, the Church as the body of Christ gathers to worship God in community, through prayers, praise, biblical reading, and the word (preaching).",
                        "cultos_p2": "During the service, the congregation participates in unity, which strengthens our faith and fosters solidarity and brotherhood as Christ taught us.",
                        "btn_ver_mas": "Read more",
                        "rj_titulo": "Joshua Network (RJ)",
                        "rd_titulo": "Disciples Network (RD)",
                        "escuela_misiones_titulo": "School of Missions",
                        "escuela_biblica_titulo": "Bible Seminary",
                        "modal_cultos_header1": "Church Peru",
                        "modal_cultos_p1": "The International Missionary Organization <strong>“Send Me”</strong>, which name means <strong>“Envíame a Mí”</strong>, is based on that answer given to the Lord when He asked:",
                        "modal_cultos_quote": "“Whom shall I send, and who will go for us?”",
                        "modal_cultos_p2": "And it was there in the book of Isaiah chapter 6, verse 8, when that answer is heard: <strong>“Here am I. SEND ME!”</strong>",
                        "modal_cultos_header2": "Churches - Annexes",
                        "modal_cultos_caption": "Church - Annex “Paraíso del Valle”",
                        "modal_cultos_p3": "In our second year of ministerial work, on <strong>April 5, 2025</strong>, we inaugurated our first daughter church.",
                        "modal_cultos_p4": "An extension of the central church, aiming to reach new lives where there is no access to a local church.",
                        "modal_rj_header": "Joshua Network - RJ",
                        "modal_rj_intro": "The Joshua Network is a program aimed at <strong>“The Children”</strong>, who represent the New Generation of our nation, aiming to provide teachings based on principles of morals and conduct and, above all, values that strengthen their home and community.",
                        "modal_rj_location": "Currently, we are working in different places in the district of San Juan de Lurigancho and the province of Huarochirí, all located in Lima - Peru.",
                        "rj_pedregal": "RJ - Pedregal",
                        "rj_paraiso": "RJ - Paraíso del Valle",
                        "rj_mariategui": "RJ - Mariátegui",
                        "rj_palomar": "RJ - Palomar",
                        "rj_montenegro": "RJ - Montenegro",
                        "rj_san-hilarion": "RJ - San Hilarion",
                        "rj_santa-maria": "RJ - Santa Maria",
                        "modal_rd_header": "Disciples Network - RD",
                        "modal_rd_intro": "The Disciples Network is an extension of the 'SEND ME' church, conducting study meetings in homes to reach new believers and raise their awareness with principles of morals and conduct through biblical teachings that strengthen the home and the community.",
                        "modal_rd_location": "Currently, we are working in different places in the district of San Juan de Lurigancho, in Lima - Peru.",
                        "rd_palomar": "RD - Palomar",
                        "rd_montenegro": "RD - Montenegro",
                        "rd_huascar": "RD - Huáscar",
                        "rd_hilarion": "RD - San Hilarión"
                    },
                    "eventos": {
                        "titulo_pagina": "Events",
                        "viajes": "Missionary Trips",
                        "congresos": "Missionary Congresses",
                        "culto": "United Missionary Service",
                        "conferencias": "Conferences",
                        "graduacion": "School of Missions Graduation",
                        "capacitacion": "Church Training"
                    },
                    "dar": {
                        "titulo": "Give",
                        "western_title": "Western Union",
                        "western_text": "Make your international donation quickly and securely.",
                        "btn_detalles": "View details",
                        "paypal_title": "PayPal",
                        "paypal_text": "Donate online using your PayPal account or credit card.",
                        "btn_donar": "Donate now",
                        "yape_title": "Yape / Plin & BCP",
                        "yape_text": "Send your offering directly from your mobile using QR or number.",
                        "btn_qr": "View QR",
                        "modal_western_info": "Detailed Western Union information will go here...",
                        "modal_paypal_info": "PayPal integration button or link will go here...",
                        "modal_yape_info": "QR code image will go here...",
                        "western_msg": "Your generosity knows no borders. Thank you for being part of the change from wherever you are.",
                        "label_beneficiario": "Beneficiary:",
                        "label_ubicacion": "Location:",
                        "western_note": "Visit a Western Union agent and use these details to send your donation.",
                        "paypal_msg": "Fast, secure, and global. Your digital contribution transforms into real help.",
                        "btn_ir_paypal": "Go to PayPal",
                        "yape_msg": "Scan, donate, and bless. Technology at the service of love for our neighbor!"
                        
                    },
                    "donar_obj": {
                        "titulo": "Meeting Needs with Love",
                        "subtitulo": "Your unused clothes, toys, or food can be the miracle a family is waiting for. Help us collect hope!",
                        "aceptado_titulo": "List of Accepted Donations",
                        "aceptado_desc": "Please ensure used items are clean and in good condition.",
                        "item_ropa": "Clothing for children and adults (clean, no tears)",
                        "item_zapatos": "Shoes in good condition (complete pairs)",
                        "item_abrigos": "Coats, jackets, and sweaters",
                        "item_utiles": "School supplies (notebooks, pencils, backpacks, etc)",
                        "item_juguetes": "Complete toys (non-violent)",
                        "item_alimentos": "Non-perishable food (rice, sugar, canned goods, etc)",
                        "item_higiene": "Hygiene items (soap, toothpaste, diapers, etc)",
                        "item_cama": "Clean blankets, sheets, and towels",
                        "item_biblias": "Bibles and Christian literature",
                        "item_music": "Small musical instruments",
                        "item_muebles": "Furniture in good condition (chairs, beds, bunk beds, desks, etc.)",
                        "no_aceptado_titulo": "Items we CANNOT receive",
                        "no_ropa_int": "Used underwear or swimwear",
                        "no_sucia": "Dirty, torn, or moldy clothing",
                        "no_juguetes": "Broken or incomplete toys",
                        "no_muebles": "Large furniture (sofas, beds) without prior coordination",
                        "no_comida": "Expired food or open containers",
                        "no_electro": "Broken appliances",
                        "no_medicina": "Expired medications",
                        "no_peligro": "Hazardous or flammable materials",
                        "donde_titulo": "Where to drop off donations?",
                        "sede_label": "Main Headquarters:",
                        "sede_dir": "123 Example Ave, San Juan de Lurigancho, Lima.",
                        "horario_label": "Reception Hours:",
                        "horario_val": "Mon-Fri: 9am - 5pm | Sundays: During services",
                        "coordinar": "For large donations, coordinate with:",
                        "contacto_persona": "Sister in Charge",
                    }
                }
            },
            fr: {
                translation: {
                    "splash": {
                        "sub": "La Grande Commission sur les 5 Continents",
                        "verso": "« Puis il leur dit : Allez par tout le monde, et prêchez la bonne nouvelle à toute la création. »",
                        "cita": "— Marc 16:15",
                        "btn_entrar": "Entrer sur le Portail Officiel"
                    },
                    "feed": {
                        "btn_ver_muro": "Voir le Fil et les Vidéos"
                    },
                    "nav": {
                        "inicio": "-Accueil-",
                        "nosotros": "-Notre Église-",
                        "campos": "-Champs d'Action-",
                        "eventos": "-Événements-",
                        "dar": "-Comment nous soutenir-",
                        "financiamiento": "Financièrement",
                        "materialismo": "Matériellement",
                        "en_vivo": "En Direct"
                    },
                    "hero": {
                        "titulo": "Organisation Missionnaire Internationale <br> “SEND ME – PÉROU”",
                        "somos_label": "Nous sommes :",
                        "somos_text": "une Organisation Missionnaire Internationale et Interdénominationnelle à but non lucratif.",
                        "vision_label": "Notre Vision :",
                        "vision_text": "Sensibiliser et impliquer l'Église dans l'accomplissement de “La Grande Commission”",
                        "mision_label": "Notre Mission :",
                        "mision_text": "Identifier, élever, autonomiser, former et mandater de nouveaux dirigeants, des disciples faisant de nouveaux disciples.",
                        "pasion_label": "Notre Passion :",
                        "pasion_text": "Le Service, tel que cité dans la Bible (Matthieu 20:28)."
                    },
                    "campos": {
                        "titulo": "Nos Champs d'Action",
                        "alcanzando": "Atteindre",
                        "capacitando": "Former",
                        "comisionando": "Envoyer"
                    },
                    "overlay": {
                        "america": "Send Me en Amérique",
                        "europa": "Send Me en Europe",
                        "asia": "Send Me en Asie",
                        "africa": "Send Me en Afrique",
                        "escuela": "École de Missions",
                        "rj": "Réseau Joshua",
                        "rd": "Réseau des Disciples",
                        "seminario": "Séminaire Biblique",
                        "agencia": "Agence Missionnaire",
                        "nehemias": "Projet Néhémie"
                    },
                    "fundamentos": {
                        "titulo": "FONDEMENTS DE LA FOI",
                        "subtitulo": "Déclaration des 16 vérités fondamentales",
                        "p1": "L'inspiration des Écritures",
                        "p2": "Le seul vrai Dieu",
                        "p3": "La divinité du Seigneur Jésus-Christ",
                        "p4": "La chute de l'homme",
                        "p5": "Le salut de l'homme",
                        "p6": "Les ordonnances de l'Église",
                        "p7": "Le baptême dans le Saint-Esprit",
                        "p8": "La preuve physique initiale du baptême dans le Saint-Esprit",
                        "p9": "La sanctification",
                        "p10": "L'Église et sa mission",
                        "p11": "Le ministère",
                        "p12": "La guérison divine",
                        "p13": "L'espérance bénie",
                        "p14": "Le règne millénaire de Christ",
                        "p15": "Le jugement dernier",
                        "p16": "Les nouveaux cieux et la nouvelle terre"
                    },
                    "footer": {
                        "titulo": "Organisation Missionnaire Internationale",
                        "siguenos": "Suivez-nous sur nos réseaux sociaux :"
                    },
                    "modal": {
                        "america_title": "Missions sur le continent américain",
                        "america_sub": "Réseau International de Pasteurs - Amérique.",
                        "america_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, visant à continuer à travailler sur tout le continent américain, de manière interdénominationnelle, avec les pasteurs et leurs congrégations respectives, favorisant l'UNITÉ du Corps de Christ.",
                        "europa_title": "Missions sur le continent européen",
                        "europa_sub": "Réseau International de Pasteurs - Europe.",
                        "europa_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, visant à continuer à travailler sur tout le continent européen, de manière interdénominationnelle, avec les pasteurs et leurs congrégations respectives, favorisant l'UNITÉ du Corps de Christ.",
                        "asia_title": "Missions sur le continent asiatique",
                        "asia_sub": "Réseau International de Pasteurs - Asie.",
                        "asia_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, visant à continuer à travailler sur tout le continent asiatique, de manière interdénominationnelle, avec les pasteurs et leurs congrégations respectives, favorisant l'UNITÉ du Corps de Christ.",
                        "africa_title": "Missions sur le continent africain",
                        "africa_sub": "Réseau International de Pasteurs - Afrique.",
                        "africa_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, visant à continuer à travailler sur tout le continent africain, de manière interdénominationnelle, avec les pasteurs et leurs congrégations respectives, favorisant l'UNITÉ du Corps de Christ.",
                        "escuela_title": "École de Missions",
                        "escuela_sub": "L'École Internationale de Missions Transculturelles “SEND ME MISSIONS SCHOOL - S.M.S”",
                        "escuela_text": "Elle fait partie du domaine de formation de l'organisation, visant à former les nouveaux ouvriers pour le champ (missionnaires) dans les domaines cognitifs et attitudinaux.",
                        "rj_title": "Réseau Joshua",
                        "rj_sub": "Le Réseau International Joshua - RJ.",
                        "rj_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, qui vise LES NOUVELLES GÉNÉRATIONS, en plantant en elles une fondation basée sur des valeurs et des principes bibliques.",
                        "rd_title": "Réseau des Disciples",
                        "rd_sub": "Le Réseau International de Disciples - RD.",
                        "rd_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, qui a pour objectif de faire des DISCIPLES DE CHRIST, FAISEURS DE NOUVEAUX DISCIPLES.",
                        "seminario_title": "Séminaire Biblique",
                        "seminario_sub": "Le Séminaire Biblique “SEND ME BIBLE SCHOOL - S.B.S”",
                        "seminario_text": "Il fait partie du domaine de formation de l'organisation, visant à former l'église en général plus profondément (à travers divers cours) tout au long de chaque année. Il s'adresse également aux dirigeants, ouvriers et pasteurs qui désirent une formation théologique de niveau supérieur.",
                        "agencia_title": "Agence Missionnaire",
                        "agencia_sub": "L'Agence Missionnaire Internationale - AMI.",
                        "agencia_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, qui a pour objectif l'envoi et la réception de missionnaires au niveau mondial.",
                        "nehemias_title": "Projet Néhémie",
                        "nehemias_sub": "Le Projet Néhémie",
                        "nehemias_text": "C'est une extension de l'Organisation Missionnaire Internationale “SEND ME”, qui a pour objectif l'aide sociale dans les domaines de la santé, psychologique, éducatif et spirituel."
                    },
                    "nosotros": {
                        "titulo_header": "Notre Église",
                        "bienvenidos": "Bienvenue à la Maison !",
                        "historia_titulo": "Nos Débuts.",
                        "historia_p1": "Après tant de voyages missionnaires à l'étranger, formant des missionnaires et des églises, le Seigneur nous a demandé de nous installer et d'implanter une église à Lima, au Pérou.",
                        "historia_p2": "Comment et où nous le ferions, nous ne le savions pas, nous savions seulement que Jésus nous avait laissé un grand exemple et un excellent modèle. Nous avons commencé par de petits groupes, nous réunissant dans des maisons, des cafés, des parcs, etc.",
                        "historia_p3": "C'est ainsi que le 16 avril 2023, nous avons commencé ce que Dieu nous a confié. Chaque jour, le Seigneur ajoutait ceux qui feraient partie de cette grande famille.",
                        "historia_p4": "Aujourd'hui, nous rendons grâce à notre Seigneur et Sauveur Jésus-Christ bien-aimé, de continuer à nous ouvrir des portes en divers lieux, où nous continuons à accomplir Sa Grande Commission.",
                        "pastores_titulo": "Nos Pasteurs :",
                        "pastores_nombres": "<strong>Félix Ronceros</strong>, du Pérou et <strong>Estefanía Ganán</strong>, de l'Équateur.",
                        "pastores_llamado": "Qui, par obéissance à leur appel au ministère, ont dit tous deux...",
                        "pastores_cita": "Me voici, envoie-moi ! ... (Isaïe 6:8)",
                        "pastores_bio": "Nous honorons leur travail missionnaire sur les 5 continents, formant des dirigeants et des pasteurs, élevant et envoyant de nouveaux ouvriers transculturels ; ensemble, ils développent leur travail d'implantation d'églises qui envoient et reçoivent des missionnaires.",
                        "banner": "...nous continuons d'avancer en Amérique et dans le Monde...",
                        "iglesias_titulo": "Églises - Send Me",
                        "iglesia_liberia": "Monrovia-Libéria",
                        "iglesia_cuba": "Pinar del Río-Cuba",
                        "iglesia_leona": "Freetown-Sierra Leone",
                        "ganta": "Ganta, Libéria",
                        "costa_de_marfil": "Côte d'Ivoire"
                    },
                    "servicios": {
                        "titulo_pagina": "Champs d'Action",
                        "cultos_titulo": "Cultes Hebdomadaires",
                        "cultos_p1": "Chaque semaine, l'Église, en tant que corps de Christ, se réunit pour adorer Dieu en communauté, par la prière, la louange, la lecture biblique et la parole (prédication).",
                        "cultos_p2": "Pendant le culte, la congrégation participa dans l'unité, ce qui fortifie notre foi et favorise la solidarité et la fraternité comme Christ nous l'a enseigné.",
                        "btn_ver_mas": "Voir plus",
                        "rj_titulo": "Réseau Joshua (RJ)",
                        "rd_titulo": "Réseau des Disciples (RD)",
                        "escuela_misiones_titulo": "École de Missions",
                        "escuela_biblica_titulo": "Séminaire Biblique",
                        "modal_cultos_header1": "Église Pérou",
                        "modal_cultos_p1": "L'Organisation Missionnaire Internationale <strong>“Send Me”</strong>, dont le nom signifie <strong>“Envíame a Mí”</strong>, est basé sur cette réponse donnée au Seigneur lorsqu'il a demandé :",
                        "modal_cultos_quote": "« Qui enverrai-je, et qui marchera pour nous ? »",
                        "modal_cultos_p2": "Et c'est là, dans le livre d'Isaïe chapitre 6, verset 8, que cette réponse est entendue : <strong>“Me voici, ENVOIE-MOI !”</strong>",
                        "modal_cultos_header2": "Églises - Annexes",
                        "modal_cultos_caption": "Église - Annexe “Paraíso del Valle”",
                        "modal_cultos_p3": "Au cours de notre deuxième année de travail ministériel, le <strong>05 avril 2025</strong>, nous avons inauguré notre première église fille.",
                        "modal_cultos_p4": "Une extension de l'église centrale, visant à atteindre de nouvelles vies là où il n'y a pas d'accès à une église locale.",
                        "modal_rj_header": "Réseau Joshua - RJ",
                        "modal_rj_intro": "Le Réseau Joshua est un programme destiné aux <strong>“Enfants”</strong>, qui représentent la Nouvelle Génération de notre nation, dans le but de fournir des enseignements basés sur des principes moraux et de conduite et, surtout, des valeurs qui renforcent leur foyer et leur communauté.",
                        "modal_rj_location": "Actuellement, nous travaillons dans différents endroits du district de San Juan de Lurigancho et de la province de Huarochirí, tous situés à Lima - Pérou.",
                        "rj_pedregal": "RJ - Pedregal",
                        "rj_paraiso": "RJ - Paraíso del Valle",
                        "rj_mariategui": "RJ - Mariátegui",
                        "rj_palomar": "RJ - Palomar",
                        "rj_montenegro": "RJ - Montenegro",
                        "rj_san-hilarion": "RJ - San Hilarion",
                        "rj_santa-maria": "RJ - Santa Maria",
                        "modal_rd_header": "Réseau des Disciples - RD",
                        "modal_rd_intro": "Le Réseau des Disciples est une extension de l'église 'SEND ME', organisant des réunions d'étude dans les foyers afin d'atteindre de nouveaux croyants et de les sensibiliser aux principes moraux et de conduite par des enseignements bibliques qui renforcent le foyer et la communauté.",
                        "modal_rd_location": "Actuellement, nous travaillons dans différents endroits du district de San Juan de Lurigancho, à Lima - Pérou.",
                        "rd_palomar": "RD - Palomar",
                        "rd_montenegro": "RD - Montenegro",
                        "rd_huascar": "RD - Huáscar",
                        "rd_hilarion": "RD - San Hilarión"
                    },
                    "eventos": {
                        "titulo_pagina": "Événements",
                        "viajes": "Voyages Missionnaires",
                        "congresos": "Congrès Missionnaires",
                        "culto": "Culte Missionnaire Uni",
                        "conferencias": "Conférences",
                        "graduacion": "Graduation de l'École des Missions",
                        "capacitacion": "Formation des Églises"
                    },
                    "dar": {
                        "titulo": "Donner",
                        "western_title": "Western Union",
                        "western_text": "Faites votre don international rapidement et en toute sécurité.",
                        "btn_detalles": "Voir les détails",
                        "paypal_title": "PayPal",
                        "paypal_text": "Faites un don en ligne en utilisant votre compte PayPal ou votre carte de crédit.",
                        "btn_donar": "Donner maintenant",
                        "yape_title": "Yape / Plin & BCP",
                        "yape_text": "Envoyez votre offrande directement depuis votre mobile via QR ou numéro.",
                        "btn_qr": "Voir QR",
                        "modal_western_info": "Les informations détaillées de Western Union iront ici...",
                        "modal_paypal_info": "Le bouton ou lien d'intégration PayPal ira ici...",
                        "modal_yape_info": "L'image du code QR ira ici...",
                        "western_msg": "Votre générosité n'a pas de frontières. Merci de faire partie du changement où que vous soyez.",
                        "label_beneficiario": "Bénéficiaire :",
                        "label_ubicacion": "Emplacement :",
                        "western_note": "Rendez-vous dans une agence Western Union et utilisez ces coordonnées pour votre envoi.",
                        "paypal_msg": "Rapide, sécurisé et mondial. Votre contribution numérique se transforme en aide réelle.",
                        "btn_ir_paypal": "Aller sur PayPal",
                        "yape_msg": "Scannez, donnez et bénissez. La technologie au service de l'amour du prochain !"
                    },
                    "donar_obj": {
                        "titulo": "Répondre aux besoins avec amour",
                        "subtitulo": "Vos vêtements inutilisés, jouets ou nourriture peuvent être le miracle qu'une famille attend. Aidez-nous à récolter de l'espoir !",
                        "aceptado_titulo": "Liste des dons acceptés",
                        "aceptado_desc": "Veuillez vous assurer que les articles d'occasion sont propres et en bon état.",
                        "item_ropa": "Vêtements enfants et adultes (propres, sans déchirures)",
                        "item_zapatos": "Chaussures en bon état (paires complètes)",
                        "item_abrigos": "Manteaux, vestes et pulls",
                        "item_utiles": "Fournitures scolaires (cahiers, crayons, sacs, etc)",
                        "item_juguetes": "Jouets complets (non violents)",
                        "item_alimentos": "Aliments non périssables (riz, sucre, conserves, etc)",
                        "item_higiene": "Articles d'hygiène (savon, dentifrice, couches, etc)",
                        "item_cama": "Couvertures, draps et serviettes propres",
                        "item_biblias": "Bibles et littérature chrétienne",
                        "item_music": "Petits instruments de musique",
                        "item_muebles": "Meubles en bon état (chaises, lits, lits superposés, bureaux, etc.)",
                        "no_aceptado_titulo": "Articles que nous ne pouvons PAS recevoir",
                        "no_ropa_int": "Sous-vêtements ou maillots de bain usagés",
                        "no_sucia": "Vêtements sales, déchirés ou moisis",
                        "no_juguetes": "Jouets cassés ou incomplets",
                        "no_muebles": "Gros meubles (canapés, lits) sans coordination",
                        "no_comida": "Nourriture périmée ou emballages ouverts",
                        "no_electro": "Appareils électroménagers cassés",
                        "no_medicina": "Médicaments périmés",
                        "no_peligro": "Matériaux dangereux ou inflammables",
                        "donde_titulo": "Où déposer vos dons ?",
                        "sede_label": "Siège Principal :",
                        "sede_dir": "Av. Exemple 123, San Juan de Lurigancho, Lima.",
                        "horario_label": "Heures de réception :",
                        "horario_val": "Lun-Ven : 9h - 17h | Dimanche : Pendant les cultes",
                        "coordinar": "Pour les gros dons, coordonnez avec :",
                        "contacto_persona": "Sœur Responsable"
                    }
                }
            },
            pt: {
                translation: {
                    "splash": {
                        "sub": "A Grande Comissão nos 5 Continentes",
                        "verso": "“E disse-lhes: Ide por todo o mundo, pregai o evangelho a toda criatura.”",
                        "cita": "— Marcos 16:15",
                        "btn_entrar": "Entrar no Portal Oficial"
                    },
                    "feed": {
                        "btn_ver_muro": "Ver Mural e Vídeos"
                    },
                    "nav": {
                        "inicio": "-Início-",
                        "nosotros": "-Nossa Igreja-",
                        "campos": "-Campos de Ação-",
                        "eventos": "-Eventos-",
                        "dar": "-Como nos apoiar-",
                        "financiamiento": "Financeiramente",
                        "materialismo": "Materialmente",
                        "en_vivo": "Ao Vivo"
                    },
                    "hero": {
                        "titulo": "Organização Missionária Internacional <br> “SEND ME – PERU”",
                        "somos_label": "Somos:",
                        "somos_text": "uma Organização Missionária Internacional e Interdenominacional, sem fins lucrativos.",
                        "vision_label": "Nossa Visão:",
                        "vision_text": "Conscientizar e envolver a Igreja no cumprimento da “Grande Comissão”",
                        "mision_label": "Nossa Missão:",
                        "mision_text": "Identificar, Levantar, Potenciar, Capacitar e Comissionar novos líderes, discípulos que fazem novos discípulos.",
                        "pasion_label": "Nossa Paixão:",
                        "pasion_text": "O Serviço, tal como citado na Bíblia em (Mateus 20:28)."
                    },
                    "campos": {
                        "titulo": "Nossos Campos de Ação",
                        "alcanzando": "Alcançando",
                        "capacitando": "Capacitando",
                        "comisionando": "Comissionando"
                    },
                    "overlay": {
                        "america": "Send Me na América",
                        "europa": "Send Me na Europa",
                        "asia": "Send Me na Ásia",
                        "africa": "Send Me na África",
                        "escuela": "Escola de Missões",
                        "rj": "Rede de Joshua",
                        "rd": "Rede de Discípulos",
                        "seminario": "Seminário Bíblico",
                        "agencia": "Agência Missionária",
                        "nehemias": "Projeto Neemias"
                    },
                    "fundamentos": {
                        "titulo": "FUNDAMENTOS DA FÉ",
                        "subtitulo": "Declaração das 16 verdades fundamentais",
                        "p1": "A inspiração das Escrituras",
                        "p2": "O único Deus verdadeiro",
                        "p3": "A deidade do Senhor Jesus Cristo",
                        "p4": "A queda do homem",
                        "p5": "A salvação do homem",
                        "p6": "As ordenanças da igreja",
                        "p7": "O batismo no Espírito Santo",
                        "p8": "A evidência física inicial do batismo no Espírito Santo",
                        "p9": "A santificação",
                        "p10": "A Igreja e sua missão",
                        "p11": "O ministério",
                        "p12": "Cura divina",
                        "p13": "A bem-aventurada esperança",
                        "p14": "O reino milenar de Cristo",
                        "p15": "O juízo final",
                        "p16": "Novos céus e nova terra"
                    },
                    "footer": {
                        "titulo": "Organização Missionária Internacional",
                        "siguenos": "Siga-nos através das nossas redes sociais:"
                    },
                    "modal": {
                        "america_title": "Missões no Continente Americano",
                        "america_sub": "Rede Internacional de Pastores - América.",
                        "america_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, visando continuar trabalhando em todo o continente americano, de forma interdenominacional, com pastores e suas respectivas congregações, fomentando a UNIDADE do Corpo de Cristo.",
                        "europa_title": "Missões no Continente Europeu",
                        "europa_sub": "Rede Internacional de Pastores - Europa.",
                        "europa_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, visando continuar trabalhando em todo o continente europeu, de forma interdenominacional, com pastores e suas respectivas congregações, fomentando a UNIDADE do Corpo de Cristo.",
                        "asia_title": "Missões no Continente Asiático",
                        "asia_sub": "Rede Internacional de Pastores - Ásia.",
                        "asia_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, visando continuar trabalhando em todo o continente asiático, de forma interdenominacional, com pastores e suas respectivas congregações, fomentando a UNIDADE do Corpo de Cristo.",
                        "africa_title": "Missões no Continente Africano",
                        "africa_sub": "Rede Internacional de Pastores - África.",
                        "africa_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, visando continuar trabalhando em todo o continente africano, de forma interdenominacional, com pastores e suas respectivas congregações, fomentando a UNIDADE do Corpo de Cristo.",
                        "escuela_title": "Escola de Missões",
                        "escuela_sub": "A Escola Internacional de Missões Transculturais “SEND ME MISSIONS SCHOOL - S.M.S”",
                        "escuela_text": "Faz parte da área formativa da organização, com o fim de capacitar no âmbito cognitivo e atitudinal os novos obreiros para o campo (missionários).",
                        "rj_title": "Rede de Joshua",
                        "rj_sub": "A Rede Internacional de Joshua - RJ.",
                        "rj_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, que tem por objetivo AS NOVAS GERAÇÕES, plantando nelas um alicerce baseado em valores e princípios bíblicos.",
                        "rd_title": "Rede de Discípulos",
                        "rd_sub": "A Rede Internacional de Discípulos - RD.",
                        "rd_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, que tem por objetivo fazer DISCÍPULOS DE CRISTO, FAZEDORES DE NOVOS DISCÍPULOS.",
                        "seminario_title": "Seminário Bíblico",
                        "seminario_sub": "O Seminário Bíblico “SEND ME BIBLE SCHOOL - S.B.S”",
                        "seminario_text": "Faz parte da área formativa da organização, com o fim de capacitar de maneira mais profunda a igreja em geral (através de diversos cursos) ao longo de cada ano. Ao mesmo tempo, é dirigido aos líderes, obreiros e pastores que anseiam por uma formação teológica de nível superior.",
                        "agencia_title": "Agência Missionária",
                        "agencia_sub": "A Agência Missionária Internacional - AMI.",
                        "agencia_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, que tem por objetivo o envio e recepção de missionários a nível mundial.",
                        "nehemias_title": "Projeto Neemias",
                        "nehemias_sub": "O Projeto Neemias",
                        "nehemias_text": "É uma extensão da Organização Missionária Internacional “SEND ME”, que tem por objetivo a ajuda social, no âmbito da saúde, psicológico, educacional e espiritual."
                    },
                    "nosotros": {
                        "titulo_header": "Nossa Igreja",
                        "bienvenidos": "Bem-vindos a Casa!",
                        "historia_titulo": "Nossos Inícios.",
                        "historia_p1": "Depois de tantas viagens missionárias, fora do país, capacitando missionários e igrejas, o Senhor nos pediu para nos estabelecermos e plantar uma igreja em Lima, Peru.",
                        "historia_p2": "Como e onde faríamos, não sabíamos, apenas sabíamos que Jesus tinha nos deixado um grande exemplo e um excelente modelo. Começamos com pequenos grupos, reunindo-nos em casas, cafés, parques, etc.",
                        "historia_p3": "E foi assim que, em 16 de abril de 2023, demos início ao que Deus nos encomendou fazer. A cada dia o Senhor acrescentava aqueles que fariam parte desta grande família.",
                        "historia_p4": "Hoje, damos graças ao nosso amado Senhor e Salvador Jesus Cristo, por continuar nos abrindo portas em diversos lugares, onde continuamos cumprindo a Sua Grande Comissão.",
                        "pastores_titulo": "Nossos Pastores:",
                        "pastores_nombres": "<strong>Félix Ronceros</strong>, do Peru e <strong>Estefanía Ganán</strong>, do Equador.",
                        "pastores_llamado": "Que em obediência ao seu chamado ministerial, ambos disseram...",
                        "pastores_cita": "Eis-me aqui, envia-me a mim! ... (Isaías 6:8)",
                        "pastores_bio": "Honramos o seu trabalho missionário pelos 5 continentes, capacitando líderes e pastores, levantando e enviando novos obreiros transculturais; juntos desenvolvem o seu trabalho de plantação de igrejas que enviam e recebem missionários.",
                        "banner": "...continuamos avançando na América e no Mundo...",
                        "iglesias_titulo": "Igrejas - Send Me",
                        "iglesia_liberia": "Monróvia-Libéria",
                        "iglesia_cuba": "Pinar del Río-Cuba",
                        "iglesia_leona": "Freetown-Serra Leoa",
                        "costa_de_marfil": "Costa do Marfim",
                        "ganta": "Ganta, Libéria"
                    },
                    "servicios": {
                        "titulo_pagina": "Campos de Ação",
                        "cultos_titulo": "Cultos Semanais",
                        "cultos_p1": "A cada semana, a Igreja como corpo de Cristo reúne-se para adorar a Deus em comunidade, através de orações, louvores, leitura bíblica e a palavra (pregação).",
                        "cultos_p2": "Durante o culto, a congregação participa em unidade, o que fortalece a nossa fé e fomenta a solidariedade e a irmandade como Cristo nos ensinou.",
                        "btn_ver_mas": "Ver mais",
                        "rj_titulo": "Rede de Joshua (RJ)",
                        "rd_titulo": "Rede de Discípulos (RD)",
                        "escuela_misiones_titulo": "Escola de Missões",
                        "escuela_biblica_titulo": "Seminário Bíblico",
                        "modal_cultos_header1": "Igreja Peru",
                        "modal_cultos_p1": "A Organização Missionária Internacional <strong>“Send Me”</strong>, cujo nome significa <strong>“Envíame a Mí”</strong>, baseia-se naquela resposta dada ao Senhor, quando perguntava:",
                        "modal_cultos_quote": "“A quem enviarei, e quem há de ir por nós?”",
                        "modal_cultos_p2": "E foi ali no livro de Isaías capítulo 6, versículo 8, que se ouviu aquela resposta: <strong>“Eis-me aqui, ENVIA-ME A MIM!”</strong>",
                        "modal_cultos_header2": "Igrejas - Anexos",
                        "modal_cultos_caption": "Igreja - Anexo “Paraíso del Valle”",
                        "modal_cultos_p3": "No nosso segundo ano de trabalho ministerial, a <strong>05 de abril de 2025</strong>, inaugurámos a nossa primeira igreja filha.",
                        "modal_cultos_p4": "Uma extensão da igreja central, com o objetivo de alcançar novas vidas, onde não há acesso a uma igreja local.",
                        "modal_rj_header": "Rede de Joshua - RJ",
                        "modal_rj_intro": "A Rede de Joshua é um programa dirigido a <strong>“Crianças”</strong>, que representam a Nova Geração da nossa nação, com o objetivo de oferecer ensinamentos baseados em princípios de moral e conduta e, sobretudo, valores que fortaleçam o seu lar e a sua comunidade.",
                        "modal_rj_location": "Atualmente estamos a trabalhar em diferentes lugares do distrito de San Juan de Lurigancho e da província de Huarochirí, todos localizados em Lima - Peru.",
                        "rj_pedregal": "RJ - Pedregal",
                        "rj_paraiso": "RJ - Paraíso del Valle",
                        "rj_mariategui": "RJ - Mariátegui",
                        "rj_palomar": "RJ - Palomar",
                        "rj_montenegro": "RJ - Montenegro",
                        "rj_san-hilarion": "RJ - San Hilarion",
                        "rj_santa-maria": "RJ - Santa Maria",
                        "modal_rd_header": "Rede de Discípulos - RD",
                        "modal_rd_intro": "A Rede de Discípulos é uma extensão da igreja 'SEND ME', realizando reuniões de estudo nos lares, com o fim de alcançar novos crentes e conscientizá-los com princípios de moral e conduta através de ensinamentos bíblicos, que fortaleçam o lar e a comunidade.",
                        "modal_rd_location": "Atualmente estamos a trabalhar em diferentes lugares do distrito de San Juan de Lurigancho, em Lima - Peru.",
                        "rd_palomar": "RD - Palomar",
                        "rd_montenegro": "RD - Montenegro",
                        "rd_huascar": "RD - Huáscar",
                        "rd_hilarion": "RD - San Hilarión"
                    },
                    "eventos": {
                        "titulo_pagina": "Eventos",
                        "viajes": "Viagens Missionárias",
                        "congresos": "Congressos Missionários",
                        "culto": "Culto Missionário Unido",
                        "conferencias": "Conferências",
                        "graduacion": "Formatura da Escola de Missões",
                        "capacitacion": "Capacitação de Igrejas"
                    },
                    "dar": {
                        "titulo": "Doar",
                        "western_title": "Western Union",
                        "western_text": "Faça sua doação internacional de forma rápida e segura.",
                        "btn_detalles": "Ver detalhes",
                        "paypal_title": "PayPal",
                        "paypal_text": "Doe online usando sua conta PayPal ou cartão de crédito.",
                        "btn_donar": "Doar agora",
                        "yape_title": "Yape / Plin & BCP",
                        "yape_text": "Envie sua oferta diretamente do seu celular usando QR ou número.",
                        "btn_qr": "Ver QR",
                        "modal_western_info": "As informações detalhadas da Western Union irão aqui...",
                        "modal_paypal_info": "O botão ou link de integração do PayPal irá aqui...",
                        "modal_yape_info": "A imagem do código QR irá aqui...",
                        "western_msg": "Sua generosidade não tem fronteiras. Obrigado por fazer parte da mudança de onde você estiver.",
                        "label_beneficiario": "Beneficiário:",
                        "label_ubicacion": "Localização:",
                        "western_note": "Vá a uma agência Western Union e use estes dados para fazer seu envio.",
                        "paypal_msg": "Rápido, seguro e global. Sua contribuição digital se transforma em ajuda real.",
                        "btn_ir_paypal": "Ir para o PayPal",
                        "yape_msg": "Escaneie, doe e abençoe. A tecnologia a serviço do amor ao próximo!"
                    },
                   "donar_obj": {
                        "titulo": "Suprindo Necessidades com Amor",
                        "subtitulo": "Suas roupas sem uso, brinquedos ou alimentos podem ser o milagre que uma família espera. Ajude-nos a coletar esperança!",
                        "aceptado_titulo": "Lista de Doações Aceitas",
                        "aceptado_desc": "Certifique-se de que os itens usados estejam limpos e em bom estado.",
                        "item_ropa": "Roupas para crianças e adultos (limpas, sem rasgos)",
                        "item_zapatos": "Sapatos em bom estado (pares completos)",
                        "item_abrigos": "Casacos, jaquetas e suéteres",
                        "item_utiles": "Material escolar (cadernos, lápis, mochilas, etc)",
                        "item_juguetes": "Brinquedos completos (não violentos)",
                        "item_alimentos": "Alimentos não perecíveis (arroz, açúcar, enlatados, etc)",
                        "item_higiene": "Itens de higiene (sabonete, pasta de dente, fraldas, etc)",
                        "item_cama": "Cobertores, lençóis e toalhas limpas",
                        "item_biblias": "Bíblias e literatura cristã",
                        "item_music": "Pequenos instrumentos musicais",
                        "item_muebles": "Móveis em bom estado (cadeiras, camas, beliches, escrivaninhas, etc.)",
                        "no_aceptado_titulo": "Itens que NÃO podemos receber",
                        "no_ropa_int": "Roupas íntimas usadas ou trajes de banho",
                        "no_sucia": "Roupas sujas, rasgadas ou mofadas",
                        "no_juguetes": "Brinquedos quebrados ou incompletos",
                        "no_muebles": "Móveis grandes (sofás, camas) sem coordenação",
                        "no_comida": "Comida vencida ou embalagens abertas",
                        "no_electro": "Eletrodomésticos quebrados",
                        "no_medicina": "Medicamentos vencidos",
                        "no_peligro": "Materiais perigosos ou inflamáveis",
                        "donde_titulo": "Onde deixar suas doações?",
                        "sede_label": "Sede Principal:",
                        "sede_dir": "Av. Exemplo 123, San Juan de Lurigancho, Lima.",
                        "horario_label": "Horários de recebimento:",
                        "horario_val": "Seg-Sex: 9h - 17h | Domingos: Durante os cultos",
                        "coordinar": "Para grandes doações, coordene com:",
                        "contacto_persona": "Irmã Responsável"
                    
                    }
                }
            }
    };

    window.__SENDME_RESOURCES__ = TRANSLATION_RESOURCES;
    window.__SENDME_CURRENT_LANG__ = savedLang;

    if (typeof i18next !== 'undefined') {
        i18next.init({
            lng: savedLang,
            debug: false,
            resources: TRANSLATION_RESOURCES
        }, function () {
            updateContent();
            highlightButton(savedLang);
        });
    } else {
        updateContent();
        highlightButton(savedLang);
    }
});

function lookupLocalTranslation(lang, key) {
    const res = window.__SENDME_RESOURCES__;
    if (!res || !res[lang] || !res[lang].translation) return null;
    return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), res[lang].translation);
}

function cambiarIdioma(lang) {
    localStorage.setItem('sendme_lang_v1', lang);
    window.__SENDME_CURRENT_LANG__ = lang;
    if (typeof i18next !== 'undefined') {
        i18next.changeLanguage(lang, () => {
            updateContent();
            highlightButton(lang);
            const langMenu = document.getElementById('langMenu');
            if (langMenu) langMenu.classList.remove('show');
        });
    } else {
        updateContent();
        highlightButton(lang);
        const langMenu = document.getElementById('langMenu');
        if (langMenu) langMenu.classList.remove('show');
    }
}

function updateContent() {
    const lang = window.__SENDME_CURRENT_LANG__ || localStorage.getItem('sendme_lang_v1') || 'es';
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        let val = null;
        if (typeof i18next !== 'undefined' && i18next.isInitialized) {
            val = i18next.t(key);
        } else {
            val = lookupLocalTranslation(lang, key);
        }
        if (val && val !== key) {
            element.innerHTML = val;
        }
    });
}

function highlightButton(lang) {
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`button[onclick="cambiarIdioma('${lang}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}