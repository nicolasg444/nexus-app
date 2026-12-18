// =============================================================================
// CATÁLOGO OFICIAL — NexoAula & NexoExp · Soluciones Educativas y Analítica
// Contacto comercial: 305 812 2939 (+57 305 812 2939)
// =============================================================================

window.NEXO_CATALOG = {
  contact: {
    phoneDisplay: '305 812 2939',
    phoneIntl: '+57 305 812 2939',
    phoneRaw: '573058122939',
    telHref: 'tel:+573058122939',
    waBase: 'https://wa.me/573058122939'
  },

  // Capturas reales de NexoAula para el visor interactivo
  nexoaulaScreens: [
    {
      id: 'na-portal',
      tab: 'Portal Directivo',
      badge: 'Centro de Control',
      title: 'Portal Institucional con KPIs en Vivo y 23 Módulos',
      caption: 'Rectoría, coordinación, docentes, orientación, familias y estudiantes acceden desde un único portal con indicadores SIMAT en tiempo real, buscador de módulos y agenda institucional.',
      image: './assets/screenshots/nexoaula-portal.jpg',
      highlights: [
        'Indicadores automáticos de matrícula SIMAT, cursos, PIAR y casos Ley 1620',
        'Permisos inteligentes por rol: cada usuario ve únicamente sus módulos',
        'Agenda institucional sincronizada y campana de notificaciones en tiempo real'
      ]
    },
    {
      id: 'na-sat',
      tab: 'Alertas SAT',
      badge: 'Analítica Preventiva',
      title: 'Sistema de Alerta Temprana (SAT Escolar)',
      caption: 'Cruza automáticamente notas, inasistencia, observador y factores psicosociales para calcular el Índice de Riesgo Escolar (IRE) y activar rutas antes de la deserción.',
      image: './assets/screenshots/nexoaula-sat.jpg',
      highlights: [
        'Cálculo ponderado en vivo: Asistencia (35%), Académico (35%), Convivencia (20%) y Psicosocial (10%)',
        'Matriz priorizada por nivel Crítico, Alto, Moderado y Bajo con gráficas interactivas',
        'Remisión directa a Orientación Escolar en un clic y exportación a Excel'
      ]
    },
    {
      id: 'na-notas',
      tab: 'Notas y Boletines',
      badge: 'Decreto 1290 · SIEE',
      title: 'Planilla de Notas, Carga Académica y Boletines PDF',
      caption: 'Configura áreas, asignaturas, intensidad horaria y carga docente con importación masiva desde Excel. Genera boletines oficiales discriminados por desempeños listos para imprimir o entregar digitalmente.',
      image: './assets/screenshots/nexoaula-notas.jpg',
      highlights: [
        'Alineado con la escala institucional SIEE (Bajo, Básico, Alto, Superior)',
        'Planillas enlazadas automáticamente al directorio único de estudiantes',
        'Boletín oficial en PDF con logros discriminados y planes de mejoramiento'
      ]
    },
    {
      id: 'na-horarios',
      tab: 'Horarios sin Cruces',
      badge: 'Automatización',
      title: 'Generador de Horarios Institucionales Inteligente',
      caption: 'Arma el horario semanal por docente, curso y aula validando restricciones y evitando cruces. Identifica al instante qué docentes están libres en cada hora para cubrir novedades.',
      image: './assets/screenshots/nexoaula-horarios.jpg',
      highlights: [
        'Flujo guiado en 6 pasos con importación directa desde la carga académica',
        'Arrastrar y soltar con semáforo de choques (verde libre, amarillo restricción, rojo cruce)',
        'Consulta inmediata de docentes disponibles por día y hora + exportación'
      ]
    },
    {
      id: 'na-login',
      tab: 'Acceso Único',
      badge: 'Seguridad · Ley 1581',
      title: 'Inicio de Sesión Único y App para Familias y Estudiantes',
      caption: 'Identidad personalizada con el escudo, sigla, lema y colores de tu institución. Acceso seguro con cuentas individuales para personal, acudientes y estudiantes desde computador o celular.',
      image: './assets/screenshots/nexoaula-login.jpg',
      highlights: [
        'Activación simple con código impreso de 6 caracteres y recuperación por correo',
        'Modo App instalable (PWA) exclusivo para familias y estudiantes',
        'Protección de datos bajo Ley 1581 con políticas de aislamiento por institución'
      ]
    }
  ],

  // Capturas reales de NexoExp para el visor interactivo
  nexoexpScreens: [
    {
      id: 'ne-optica3d',
      tab: 'Óptica 3D WebGL',
      badge: 'Física 3D · Three.js',
      title: 'Óptica Geométrica, Ley de Snell y Dispersión en 3D',
      caption: 'Banco óptico tridimensional interactivo con haces láser en tiempo real, prismas dispersivos, lentes esféricas y fibra óptica con telemetría de índices de refracción, Fresnel y gráficas de Cauchy.',
      image: './assets/screenshots/nexoexp-3d-optica.jpg',
      highlights: [
        'Cámara orbital 360°, presets instantáneos (Aire → Vidrio BK7, Agua, Diamante)',
        'Telemetría científica en vivo: ángulo crítico, reflectancia y transmitancia',
        'Modo Reto integrado y exportación de tabla de ensayos a CSV'
      ]
    },
    {
      id: 'ne-ciclotron3d',
      tab: 'Ciclotrón 3D',
      badge: 'Electromagnetismo 3D',
      title: 'Fuerza de Lorentz, Hélice Magnética y Ciclotrón 3D',
      caption: 'Visualiza protones y partículas cargadas en trayectorias helicoidales tridimensionales dentro de campos eléctricos y magnéticos, con vectores 3D flotantes y selector de velocidades.',
      image: './assets/screenshots/nexoexp-3d-ciclotron.jpg',
      highlights: [
        'Escenarios de Cámara de Vacío, Magnetósfera y Detector tipo CERN',
        'Control en vivo de campo magnético B, campo eléctrico E y ángulo de inyección',
        'Cálculo automático de radio de ciclotrón, frecuencia, período y energía cinética'
      ]
    },
    {
      id: 'ne-parabolico3d',
      tab: 'Planetario 3D',
      badge: 'Mecánica 3D WebGL',
      title: 'Tiro Parabólico en 3D · Tierra, Luna, Marte y Júpiter',
      caption: 'Compara lanzamientos balísticos tridimensionales en distintos entornos planetarios con atmósfera real, resistencia aerodinámica, viento 3D y 4 ángulos de cámara interactivos.',
      image: './assets/screenshots/nexoexp-3d-parabolico.jpg',
      highlights: [
        'Gravedad y densidad atmosférica real de 4 cuerpos celestes',
        'Cámara orbital, lateral, superior y seguimiento dinámico al proyectil',
        'Telemetría de alcance, altura máxima, energías y comparativa planetaria'
      ]
    },
    {
      id: 'ne-calculo',
      tab: 'Cálculo Saber 11°',
      badge: 'Matemáticas · 26 Labs',
      title: 'Laboratorio de Cálculo: La Derivada y Razón de Cambio',
      caption: 'Simuladores dinámicos de Aritmética, Álgebra, Geometría, Trigonometría, Cálculo y Estadística con misiones guiadas y Modo Reto alineado a ICFES Prueba Saber 11°.',
      image: './assets/screenshots/nexoexp-matematicas.jpg',
      highlights: [
        'Animación en vivo de recta secante convergiendo a la tangente (h → 0)',
        'Misiones paso a paso + banco de retos tipo ICFES Saber 11° con puntaje',
        'Exportación de bitácora del estudiante en formato CSV para evaluación docente'
      ]
    },
    {
      id: 'ne-optica2d',
      tab: 'Física 2D',
      badge: '19 Simuladores 2D',
      title: 'Simuladores Interactivos de Física 2D en Tiempo Real',
      caption: 'Desde Mecánica, Fluidos y Termodinámica hasta Óptica, Acústica, Electrodinámica e Inducción Electromagnética: 19 módulos 2D ultra rápidos que corren fluido en cualquier navegador.',
      image: './assets/screenshots/nexoexp-2d-optica.jpg',
      highlights: [
        'Manipulación directa arrastrando objetos, lentes, cargas y vectores',
        'Estaciones guiadas por fenómeno + ecuaciones y registro de ensayos',
        'Modo Exploración Libre y Modo Reto evaluable en clase'
      ]
    },
    {
      id: 'ne-idiomas',
      tab: 'Inglés & Lenguaje',
      badge: '12 Motores Interactivos',
      title: 'Constructores Inteligentes de Inglés y Lengua Castellana',
      caption: 'Dos suites completas para docentes: 5 motores de Inglés con Audio Nativo TTS (MCER / Saber 11°) y 7 motores de Lenguaje (Lectura Crítica, Drag & Drop, Conectores, Ortografía y Cómics SVG).',
      image: './assets/screenshots/nexoexp-ingles.jpg',
      highlights: [
        'Generación asistida de talleres con IA o carga instantánea de plantillas',
        'Enlaces compartibles para estudiantes sin crear cuentas adicionales',
        'Panel docente con recolección de resultados y exportación directa a Excel'
      ]
    },
    {
      id: 'ne-portal',
      tab: 'Portal Dual',
      badge: 'Catálogo Sincronizado',
      title: 'Portal NexoExp en Modo Claro y Modo Neo-Científico Oscuro',
      caption: 'Interfaz moderna con sincronización cromática por asignatura, buscador instantáneo, seguimiento de progreso, favoritos y visor Studio a pantalla completa.',
      image: './assets/screenshots/nexoexp-portal-dark.jpg',
      highlights: [
        '55 laboratorios organizados en 4 asignaturas y 10 subáreas curriculares',
        'Tema Claro y Modo Estudio Oscuro optimizado para proyectores y aulas',
        '100% web sobre Cloudflare: carga en milisegundos sin descargas ni plugins'
      ]
    }
  ],

  // Todos los 23 módulos reales de NexoAula
  nexoaulaModules: [
    // Gestión institucional (6)
    { code: 'DIR', group: 'institucional', groupLabel: 'Gestión Institucional', title: 'Directorio de Estudiantes (SIMAT)', desc: 'Fuente única de matrícula estudiantil sincronizada con toda la plataforma y verificación contra SIMAT.' },
    { code: 'USR', group: 'institucional', groupLabel: 'Gestión Institucional', title: 'Usuarios, Accesos y Códigos', desc: 'Cuentas individuales por documento, cargue masivo Excel, impresión de tirillas con códigos y acceso de emergencia.' },
    { code: 'HOR', group: 'institucional', groupLabel: 'Gestión Institucional', title: 'Horarios sin Cruces', desc: 'Generación semanal por docente, curso y aula con detección de choques y consulta de docentes libres.' },
    { code: 'CAR', group: 'institucional', groupLabel: 'Gestión Institucional', title: 'Cartera y Pagos', desc: 'Estados de cuenta institucionales, control de mensualidades y registro transparente de pagos (ideal para colegios privados).' },
    { code: 'CAL', group: 'institucional', groupLabel: 'Gestión Institucional', title: 'Calendario Institucional', desc: 'Cronograma anual por periodos visible en el portal con filtrado por estamento y exportación a Excel.' },
    { code: 'ACT', group: 'institucional', groupLabel: 'Gestión Institucional', title: 'Libro de Actas con Firmas', desc: 'Actas de consejos, comités y reuniones de área con compromisos trazables y firma digital.' },

    // Gestión académica (10)
    { code: 'ASI', group: 'academica', groupLabel: 'Gestión Académica', title: 'Asistencia Escolar (SIGAE)', desc: 'Llamado a lista por curso y asignatura, control de retardos, excusas y cruce directo con Alertas SAT.' },
    { code: 'NOT', group: 'academica', groupLabel: 'Gestión Académica', title: 'Notas y Boletines PDF (SIEE)', desc: 'Calificación por desempeños (saber, hacer, ser), carga académica y boletines oficiales listos para imprimir.' },
    { code: 'CUR', group: 'academica', groupLabel: 'Gestión Académica', title: 'Planeación Curricular', desc: 'Mallas curriculares, planes de área, estándares y secuencias didácticas centralizadas.' },
    { code: 'EVA', group: 'academica', groupLabel: 'Gestión Académica', title: 'Evaluaciones Tipo Saber', desc: 'Pruebas en línea por competencias con calificación automática e integración a nivelaciones.' },
    { code: 'EST', group: 'academica', groupLabel: 'Gestión Académica', title: 'Analítica Académica (P1–P4)', desc: 'Consolidados por periodo, promedios, comparativos, indicadores de riesgo por curso e informes ejecutivos.' },
    { code: 'AUL', group: 'academica', groupLabel: 'Gestión Académica', title: 'Aula Virtual Docente', desc: 'Publicación de tareas, guías y anuncios por curso; recepción de entregas y retroalimentación en línea.' },
    { code: 'ALU', group: 'academica', groupLabel: 'Gestión Académica', title: 'Mi Aula (Portal Estudiante)', desc: 'Espacio dedicado para que cada estudiante consulte sus materias, tareas, evaluaciones y calificaciones.' },
    { code: 'COM', group: 'academica', groupLabel: 'Gestión Académica', title: 'Comisiones de Evaluación', desc: 'Análisis por curso, seguimiento a planes de mejoramiento, sustentaciones y actas bajo Decreto 1290.' },
    { code: 'CON', group: 'academica', groupLabel: 'Gestión Académica', title: 'Consolidado del Estudiante', desc: 'Radiografía integral académica y de convivencia de un estudiante en un solo informe imprimible.' },
    { code: 'MEN', group: 'academica', groupLabel: 'Gestión Académica', title: 'Menciones de Honor', desc: 'Diseño automatizado e impresión de diplomas y reconocimientos estudiantiles por periodo.' },

    // Convivencia e inclusión (5)
    { code: 'PIAR', group: 'convivencia', groupLabel: 'Convivencia e Inclusión', title: 'PIAR e Inclusión (Decreto 1421)', desc: 'Anexos normativos oficiales, ajustes razonables, estrategias DUA y registro con firma de la familia.' },
    { code: 'REM', group: 'convivencia', groupLabel: 'Convivencia e Inclusión', title: 'Remisiones a Orientación', desc: 'Flujo confidencial para que docentes remitan casos y orientación gestione el seguimiento hasta el cierre.' },
    { code: 'SAT', group: 'convivencia', groupLabel: 'Convivencia e Inclusión', title: 'Alertas Tempranas (SAT)', desc: 'Índice de riesgo de deserción escolar calculado automáticamente desde notas, asistencia y observador.' },
    { code: '1620', group: 'convivencia', groupLabel: 'Convivencia e Inclusión', title: 'Convivencia · Ley 1620', desc: 'Ruta de atención integral, gestión de situaciones tipo I, II y III y trazabilidad del Comité de Convivencia.' },
    { code: 'OBS', group: 'convivencia', groupLabel: 'Convivencia e Inclusión', title: 'Observador del Estudiante', desc: 'Seguimiento pedagógico, reconocimientos, descargos, compromisos y firmas por curso.' },

    // Familias y comunicación (2)
    { code: 'MSG', group: 'familias', groupLabel: 'Familias y Comunicación', title: 'ConectaEscolar · Comunicados', desc: 'Circulares, citaciones y mensajería oficial a familias con confirmación de lectura y soporte multi-hijo.' },
    { code: 'ENC', group: 'familias', groupLabel: 'Familias y Comunicación', title: 'Caracterización Estudiantil', desc: 'Encuesta institucional de contexto familiar, salud y conectividad visible para docentes y orientación.' }
  ],

  // Catálogo real de las 4 áreas y 55 laboratorios de NexoExp
  nexoexpAreas: [
    {
      id: 'fisica',
      name: 'Física 2D y 3D WebGL',
      count: '27 laboratorios',
      badge: '19 en 2D · 8 en 3D WebGL',
      accent: 'cyan',
      summary: 'Mecánica, fluidos, ondas, acústica, termodinámica, óptica y electromagnetismo con 8 laboratorios inmersivos en 3D con Three.js.',
      groups: [
        {
          title: 'Entornos Inmersivos 3D WebGL (8 módulos)',
          items: [
            '3D-01 · Tiro Parabólico en 3D — Entornos Planetarios (Tierra, Luna, Marte, Júpiter)',
            '3D-02 · Péndulo Esférico y Cónico en 3D',
            '3D-03 · Fuerza de Lorentz y Ciclotrón en 3D',
            '3D-04 · Plano Inclinado y Dinámica Acoplada en 3D',
            '3D-05 · Óptica Geométrica y Dispersión Cromática en 3D',
            '3D-06 · Inducción Electromagnética y Generador CA en 3D',
            '3D-07 · Colisiones 3D y Cantidad de Movimiento',
            '3D-08 · Ondas Mecánicas y Cubeta de Ondas en 3D'
          ]
        },
        {
          title: 'Simuladores Interactivos de Física 2D (19 módulos)',
          items: [
            'Mecánica (6): Movimiento Parabólico, Caída Libre, Péndulo Simple, Plano Inclinado y Newton, Energía Cinética/Potencial, Momentum y Colisiones',
            'Fluidos y Oscilaciones (3): Hidrostática (Pascal y Arquímedes), Hidrodinámica (Bernoulli), Movimiento Armónico Simple (MAS)',
            'Ondas, Acústica y Calor (3): Ondas e Interferencia / Efecto Doppler, Acústica y Resonancia, Calor y Termodinámica',
            'Óptica (3): Naturaleza y Velocidad de la Luz, Óptica Geométrica (Espejos y Lentes), Óptica Física (Doble Rendija de Young)',
            'Electromagnetismo (4): Electrostática (Coulomb), Electrodinámica y Circuitos, Magnetostática, Inducción Faraday-Lenz y Corriente Alterna'
          ]
        }
      ]
    },
    {
      id: 'matematicas',
      name: 'Matemáticas Dinámicas',
      count: '26 laboratorios',
      badge: '6 ramas curriculares · 6° a 11°',
      accent: 'indigo',
      summary: 'Visualización algebraica, geometría dinámica, sólidos 3D, cálculo diferencial y simulación probabilística con retos tipo ICFES Saber 11°.',
      groups: [
        {
          title: 'Aritmética (4) y Álgebra (6)',
          items: [
            'Aritmética: Números Enteros (ℤ), Teoría de Números (Primos, MCD y MCM), Razones y Proporcionalidad, Potenciación y Notación Científica',
            'Álgebra: Polinomios y Productos Notables, Factorización y Cubos 3D, Regla de Ruffini y Fracciones Algebraicas, Ecuaciones e Inecuaciones 2×2, Funciones Exponenciales/Logarítmicas, Funciones Racionales e Inversas'
          ]
        },
        {
          title: 'Geometría (3), Trigonometría (2) y Cálculo (3)',
          items: [
            'Geometría: Semejanza, Tales y Pitágoras Dinámico; Áreas Sombreadas, Redes Planas y Sólidos 3D; Transformaciones Rígidas y Homotecias',
            'Trigonometría: Círculo Unitario e Identidades, Geometría Analítica y Secciones Cónicas (10°–11°)',
            'Cálculo 11°: Límites y Continuidad, La Derivada y Razón de Cambio, Análisis de Curvas, Concavidad y Optimización'
          ]
        },
        {
          title: 'Estadística y Probabilidad (8 módulos)',
          items: [
            'Constructor de Gráficos y Tablas de Frecuencia, Tendencia Central y Posición, Dispersión y Cajas, Probabilidad y Ley de Grandes Números',
            'Probabilidad Condicional y Teorema de Bayes, Conteo y Distribución Binomial, Correlación y Regresión Lineal, Muestreo y Teorema del Límite Central (TLC)'
          ]
        }
      ]
    },
    {
      id: 'ingles',
      name: 'Suite de Inglés v2.0',
      count: '5 motores completos',
      badge: 'MCER · Audio TTS · Saber 11°',
      accent: 'emerald',
      summary: 'Constructor interactivo para que los docentes creen, compartan y califiquen actividades de inglés con pronunciación nativa y reportes Excel.',
      groups: [
        {
          title: '5 Motores Interactivos de Lengua Inglesa',
          items: [
            '1. Listening Lab con Audio Nativo (en-US / en-GB) y comprensión auditiva',
            '2. Simulacro ICFES Saber 11° con gráficas vectoriales SVG',
            '3. Sentence Builder (construcción sintáctica interactiva)',
            '4. Grammar Cloze (práctica contextualizada de tiempos y estructuras)',
            '5. Vocab Match + Panel Docente con exportación instantánea a Excel'
          ]
        }
      ]
    },
    {
      id: 'lenguaje',
      name: 'Suite de Lengua Castellana v2.0',
      count: '7 motores completos',
      badge: 'Lectura Crítica · Producción Textual',
      accent: 'amber',
      summary: 'Constructor pedagógico con 7 mecánicas interactivas para lectura crítica por niveles, ortografía, conectores, figuras literarias y cómics.',
      groups: [
        {
          title: '7 Motores de Lenguaje y Competencias Comunicativas',
          items: [
            'Lectura Crítica por Niveles (Literal, Inferencial y Crítico) y tipologías textuales',
            'Dinámicas interactivas de Drag & Drop, Conectores Lógicos y Ortografía',
            'Identificación de Figuras Literarias y Lectura de Cómics SVG interactivos',
            'Generador de talleres asistido por IA, enlaces sin registro y resultados en Excel'
          ]
        }
      ]
    }
  ],

  // Galería completa con las 14 capturas reales
  gallery: [
    {
      src: './assets/screenshots/nexoaula-portal.jpg',
      product: 'nexoaula',
      tag: 'NexoAula · Portal',
      title: 'Panel Directivo y KPIs SIMAT',
      desc: 'Vista principal con indicadores en vivo, módulos organizados por gestión y agenda institucional.'
    },
    {
      src: './assets/screenshots/nexoexp-3d-optica.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · 3D WebGL',
      title: 'Óptica Geométrica y Dispersión en 3D',
      desc: 'Banco óptico láser en Three.js con ángulos de refracción, ley de Snell y gráficas de Fresnel.'
    },
    {
      src: './assets/screenshots/nexoaula-sat.jpg',
      product: 'nexoaula',
      tag: 'NexoAula · SAT Escolar',
      title: 'Sistema de Alerta Temprana de Deserción',
      desc: 'Tablero analítico que cruza asistencia, notas y convivencia para priorizar intervenciones.'
    },
    {
      src: './assets/screenshots/nexoexp-3d-ciclotron.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · 3D WebGL',
      title: 'Fuerza de Lorentz y Ciclotrón 3D',
      desc: 'Simulación tridimensional de partículas cargadas en campos magnéticos con telemetría en vivo.'
    },
    {
      src: './assets/screenshots/nexoexp-portal-dark.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · Modo Oscuro',
      title: 'Catálogo Sincronizado (Modo Neo-Científico)',
      desc: 'Interfaz de estudio oscuro diseñada para proyectores, televisores de aula y sesiones STEM.'
    },
    {
      src: './assets/screenshots/nexoaula-notas.jpg',
      product: 'nexoaula',
      tag: 'NexoAula · SIEE',
      title: 'Planilla de Notas, Carga Docente y Boletines',
      desc: 'Estructura académica con cargue masivo desde Excel y boletines oficiales en PDF.'
    },
    {
      src: './assets/screenshots/nexoexp-3d-parabolico.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · 3D WebGL',
      title: 'Tiro Parabólico en Entornos Planetarios 3D',
      desc: 'Experimentación balística comparando gravedad real en Tierra, Luna, Marte y Júpiter.'
    },
    {
      src: './assets/screenshots/nexoaula-horarios.jpg',
      product: 'nexoaula',
      tag: 'NexoAula · Horarios',
      title: 'Horarios Institucionales sin Cruces',
      desc: 'Programación automática por docente, curso y aula con buscador de docentes disponibles.'
    },
    {
      src: './assets/screenshots/nexoexp-matematicas.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · Matemáticas',
      title: 'Laboratorio de Cálculo (ICFES Saber 11°)',
      desc: 'Derivadas, rectas secantes y tangentes con misiones guiadas y retos tipo Saber 11°.'
    },
    {
      src: './assets/screenshots/nexoaula-login.jpg',
      product: 'nexoaula',
      tag: 'NexoAula · Seguridad',
      title: 'Inicio de Sesión Único Institucional',
      desc: 'Acceso personalizado con identidad del colegio para Personal, Acudientes y Estudiantes.'
    },
    {
      src: './assets/screenshots/nexoexp-portal.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · Modo Claro',
      title: 'Portal Interactivo de Laboratorios Virtuales',
      desc: 'Navegación por asignaturas, buscador rápido, progreso estudiantil y acceso directo a 3D.'
    },
    {
      src: './assets/screenshots/nexoexp-2d-optica.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · Física 2D',
      title: 'Simulador Interactivo de Óptica 2D',
      desc: 'Propagación de luz, sombras, espejos y lentes delgadas con gráficas de intensidad lumínica.'
    },
    {
      src: './assets/screenshots/nexoexp-ingles.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · Inglés',
      title: 'Constructor de Actividades de Inglés v2.0',
      desc: '5 motores interactivos con audio nativo TTS, niveles MCER y simulacros Saber 11°.'
    },
    {
      src: './assets/screenshots/nexoexp-lenguaje.jpg',
      product: 'nexoexp',
      tag: 'NexoExp · Lenguaje',
      title: 'Constructor de Lengua Castellana v2.0',
      desc: '7 motores de lectura crítica, ortografía, figuras literarias y cómics interactivos.'
    }
  ]
};
