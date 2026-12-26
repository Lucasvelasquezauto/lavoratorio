export type Category = "automatizacion" | "analisis" | "agentes" | "exploracion";

export interface FlowStep {
  es: string;
  en: string;
}

export interface ProjectVideo {
  src: string;
  poster: string;
  label: { es: string; en: string };
}

export interface Project {
  slug: string;
  category: Category;
  title: { es: string; en: string };
  short: { es: string; en: string };
  problem: { es: string; en: string };
  approach: { es: string; en: string };
  stack: string[];
  result: { es: string; en: string };
  flow: FlowStep[];
  ctaType: "reusable" | "specific" | "tester";
  color: "amber" | "cyan";
  image?: string;
  videos?: ProjectVideo[];
  gallery?: string[];
}

export const categoryLabels: Record<Category, { es: string; en: string }> = {
  automatizacion: { es: "Automatización de procesos", en: "Process automation" },
  analisis: { es: "Análisis y modelos predictivos", en: "Analysis & predictive models" },
  agentes: { es: "Herramientas y soluciones inteligentes", en: "Tools & smart solutions" },
  exploracion: { es: "Exploraciones técnicas", en: "Technical explorations" },
};

export const projects: Project[] = [
  {
    slug: "bot-pagos-psicologo",
    category: "automatizacion",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/bot-pagos.png",
    title: {
      es: "Asistente de cobros para una consulta psicológica",
      en: "Payment assistant for a psychology practice",
    },
    short: {
      es: "Cada mañana le pregunta a la psicóloga, por Telegram, si ya le pagaron las consultas del día anterior. Ella responde con un botón y el registro queda actualizado.",
      en: "Every morning it asks the psychologist, over Telegram, whether the previous day's sessions have been paid. She answers with a button and the record is updated.",
    },
    problem: {
      es: "Una psicóloga independiente revisaba a mano qué pacientes le habían pagado, comparaba esa lista con su calendario y volvía a escribir el mismo mensaje de cobro una y otra vez.",
      en: "An independent psychologist checked by hand which patients had paid, compared that list with her calendar, and kept rewriting the same payment message.",
    },
    approach: {
      es: "Son cuatro flujos en n8n, alojado en Railway. El primero lee las citas del día anterior en Google Calendar, las relaciona con la lista de pacientes en Google Sheets y le pregunta a la psicóloga si ya recibió el pago. Ella toca «Pagado», «Recordar mañana» o «No pagó», y otro flujo guarda la respuesta. Si no le han pagado, el asistente le entrega un mensaje de cobro listo para copiar, con el nombre, la fecha y el valor. El tercer flujo vuelve a preguntar cada día por los pagos pendientes y el cuarto envía por correo un informe semanal. El asistente nunca le escribe al paciente: ella decide a quién cobrarle y cuándo. Funciona con reglas fijas, sin inteligencia artificial.",
      en: "It runs on four n8n workflows hosted on Railway. The first reads the previous day's appointments from Google Calendar, matches them with the patient list in Google Sheets and asks the psychologist whether she has been paid. She taps \"Paid\", \"Remind me tomorrow\" or \"Not paid\", and another workflow saves the answer. If she has not been paid, the assistant gives her a payment message ready to copy, with the name, date and amount. The third workflow asks again every day about pending payments, and the fourth emails a weekly report. The assistant never writes to the patient: she decides whom to remind and when. It works with fixed rules, without artificial intelligence.",
    },
    stack: ["n8n", "Railway", "Google Calendar API", "Google Sheets API", "Telegram Bot API", "Gmail API"],
    result: {
      es: "Reemplaza la revisión manual de pagos por una pregunta diaria que se responde con un botón. No hay una medición del tiempo ahorrado.",
      en: "Replaces the manual payment check with a daily question answered with a button. The time saved has not been measured.",
    },
    flow: [
      { es: "Lee en Calendar las citas del día anterior", en: "Reads the previous day's appointments from Calendar" },
      { es: "Las relaciona con los pacientes en Sheets", en: "Matches them with the patients in Sheets" },
      { es: "Pregunta por Telegram si ya pagaron", en: "Asks over Telegram whether they have paid" },
      { es: "Guarda la respuesta y, si falta el pago, sugiere el mensaje de cobro", en: "Saves the answer and, if payment is missing, suggests the message to send" },
      { es: "Vuelve a preguntar cada día hasta que se registre el pago", en: "Asks again every day until the payment is recorded" },
    ],
  },
  {
    slug: "monitor-precios-supermercados",
    category: "automatizacion",
    color: "cyan",
    ctaType: "reusable",
    image: "/proyectos/monitor-precios.png",
    title: {
      es: "Monitor de precios en supermercados colombianos",
      en: "Price monitor for Colombian supermarkets",
    },
    short: {
      es: "Sistema de monitoreo que consulta el precio de un producto en distintas cadenas y envía una alerta por Telegram cuando detecta una reducción.",
      en: "A monitoring system that checks a product's price across different chains and sends a Telegram alert when it detects a drop.",
    },
    problem: {
      es: "Comparar precios de un mismo producto entre cadenas distintas (Éxito, D1, Jumbo, Euro) a mano es lento y hay que repetirlo cada vez que se quiere comprar.",
      en: "Manually comparing a product's price across different chains (Éxito, D1, Jumbo, Euro) is slow and has to be repeated every time you want to buy.",
    },
    approach: {
      es: "Playwright navega cada sitio simulando un usuario real, extrae el precio actual y lo guarda en SQLite con fecha y cadena. Un proceso programado compara contra el historial y dispara una alerta de Telegram solo cuando detecta una bajada real, evitando falsos positivos por cambios de layout.",
      en: "Playwright navigates each site simulating a real user, extracts the current price, and stores it in SQLite with date and chain. A scheduled job compares it against history and only fires a Telegram alert on a real price drop, avoiding false positives from layout changes.",
    },
    stack: ["Python", "Playwright", "SQLite", "Telegram Bot API"],
    result: {
      es: "Detecta bajadas de precio en 4 cadenas sin revisión manual diaria.",
      en: "Detects price drops across 4 chains without daily manual checking.",
    },
    flow: [
      { es: "Playwright visita cada tienda", en: "Playwright visits each store" },
      { es: "Extrae precio actual", en: "Extracts current price" },
      { es: "Guarda en SQLite con histórico", en: "Stores in SQLite with history" },
      { es: "Compara contra precio anterior", en: "Compares against previous price" },
      { es: "Alerta por Telegram si bajó", en: "Telegram alert if it dropped" },
    ],
  },
  {
    slug: "herramientas-busqueda-empleo",
    category: "agentes",
    color: "amber",
    ctaType: "reusable",
    image: "/proyectos/desarrollo-laboral.png",
    title: {
      es: "Sistema de desarrollo laboral y optimización de CV",
      en: "Career development & CV optimization system",
    },
    short: {
      es: "Sistema para perfilar experiencia profesional, adaptar el CV a cada rol y automatizar el seguimiento de oportunidades, desarrollado y probado durante una búsqueda laboral real.",
      en: "A system to profile professional experience, tailor the CV to each role, and automate opportunity tracking — developed and tested during a real job search.",
    },
    problem: {
      es: "Adaptar el CV y rastrear oportunidades relevantes para roles senior en impacto social, sostenibilidad y organismos multilaterales es un trabajo manual y repetitivo.",
      en: "Adapting a CV and tracking relevant openings for senior roles in social impact, sustainability, and multilateral agencies is manual, repetitive work.",
    },
    approach: {
      es: "Un conjunto de flujos en Claude Cowork perfila el objetivo profesional, genera versiones de CV ajustadas por tipo de rol y automatiza la búsqueda de vacantes, descartando conscientemente la automatización de LinkedIn por riesgo de bloqueo de cuenta.",
      en: "A set of Claude Cowork workflows profiles the target role, generates CV versions tailored per role type, and automates opportunity search — deliberately ruling out LinkedIn automation due to account-suspension risk.",
    },
    stack: ["Claude Cowork", "Búsqueda automatizada", "Prompt engineering"],
    result: {
      es: "Produjo una versión de CV (v5) enfocada en roles directivos de impacto social y sostenibilidad.",
      en: "Produced a CV version (v5) focused on senior social-impact and sustainability roles.",
    },
    flow: [
      { es: "Perfilado del objetivo profesional", en: "Target-role profiling" },
      { es: "Generación de versiones de CV", en: "CV version generation" },
      { es: "Búsqueda automatizada de vacantes", en: "Automated opportunity search" },
      { es: "Revisión y ajuste manual final", en: "Final manual review & tuning" },
    ],
  },
  {
    slug: "ticinco",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/ticinco.png",
    videos: [
      {
        src: "/proyectos/media/ticinco.mp4",
        poster: "/proyectos/media/poster-ticinco.jpg",
        label: { es: "Demo — Ticinco (T5)", en: "Demo — Ticinco (T5)" },
      },
    ],
    title: {
      es: "Ticinco (T5): juego de palabras con app complementaria",
      en: "Ticinco (T5): a word game with a companion app",
    },
    short: {
      es: "Juego de mesa híbrido convertido en una experiencia digital con Flutter: asigna categorías y letras, controla el tiempo de cada ronda y lleva el marcador hasta el 'ticinco'.",
      en: "A hybrid board game turned into a digital experience with Flutter: assigns categories and letters, times each round, and tracks the score toward a 'ticinco'.",
    },
    problem: {
      es: "T5 nació en papel: cartas, un dado y un cronómetro de celular. Funcionaba, pero ampliar categorías o llevar el puntaje a mano se volvía tedioso partida tras partida.",
      en: "T5 started on paper: cards, a die, and a phone stopwatch. It worked, but expanding categories or tracking scores by hand got tedious game after game.",
    },
    approach: {
      es: "Construí una app multiplataforma en Flutter (Android, iOS, web y escritorio desde el mismo código) que arbitra el juego sin reemplazar la parte social: reparte categoría y letra, corre el temporizador de 60 segundos con avisos sonoros, aplica las reglas de puntaje y penalización, y lleva el conteo hacia el 'ticinco' — dejando en la mesa lo que importa: escribir, debatir y votar palabras.",
      en: "I built a cross-platform Flutter app (Android, iOS, web and desktop from one codebase) that referees the game without replacing its social core: it deals category and letter, runs the 60-second timer with sound cues, applies scoring and penalty rules, and tracks the race to a 'ticinco' — leaving what matters on the table: writing, debating, and voting on words.",
    },
    stack: ["Flutter", "Dart", "Provider", "go_router", "audioplayers", "JSON de categorías"],
    result: {
      es: "Categorías ilimitadas y editables, conteo automático, y una app ya empaquetada para Android lista para publicar.",
      en: "Unlimited, editable categories, automatic scoring, and an app already packaged for Android and ready to publish.",
    },
    flow: [
      { es: "Reparte categoría y letra", en: "Deals category and letter" },
      { es: "Corre el temporizador de 60s", en: "Runs the 60s timer" },
      { es: "Jugadores escriben y votan palabras", en: "Players write and vote on words" },
      { es: "Calcula puntaje y penalizaciones", en: "Calculates score and penalties" },
      { es: "Suma hacia el próximo 'ticinco'", en: "Tallies toward the next 'ticinco'" },
    ],
  },
  {
    slug: "radiola",
    category: "agentes",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/radiola.png",
    videos: [
      {
        src: "/proyectos/media/radiola.mp4",
        poster: "/proyectos/media/poster-radiola.jpg",
        label: { es: "Demo — Radiola", en: "Demo — Radiola" },
      },
    ],
    title: {
      es: "Radiola: juego musical integrado con Spotify",
      en: "Radiola: a music game integrated with Spotify",
    },
    short: {
      es: "Juego híbrido para 2 a 10 personas que convierte las propias playlists de Spotify de cada grupo en retos para adivinar canciones, inspirado en la experiencia de las rockolas de los años 90.",
      en: "A hybrid game for 2 to 10 people that turns each group's own Spotify playlists into song-guessing challenges, inspired by the jukebox experience of the 90s.",
    },
    problem: {
      es: "Quería recrear la mecánica de Rockola, un juego de mesa de los 90, pero con la música real de cada grupo — no un mazo fijo de canciones que pierde interés rápido.",
      en: "I wanted to recreate the mechanics of Rockola, a 90s board game, but with each group's real music — not a fixed deck of songs that quickly loses its appeal.",
    },
    approach: {
      es: "App nativa de Android en Kotlin con Jetpack Compose, con autenticación OAuth contra la Spotify Web API para leer las playlists del usuario. Implementé ocho tipos de reto (banda, mímica, dueto, productor, pista, cita, ritmo, canto). El más complejo fue 'Pégate a la banda': busca la canción actual en el catálogo público de Deezer, la empareja por artista y título filtrando remixes, feats y versiones en vivo que confunden la búsqueda, descarga el preview real en segundo plano y lo reproduce durante exactamente 10 segundos antes de cortarlo. Uso Room y Firebase para guardar partidas y sincronizar datos.",
      en: "A native Android app in Kotlin with Jetpack Compose, using OAuth authentication against the Spotify Web API to read the user's playlists. I implemented eight challenge types (band, mime, duet, producer, clue, quote, rhythm, sing). The hardest one to build was 'Pégate a la banda' (Join the Band): it looks up the current song in Deezer's public catalog, matches it by artist and title while filtering out remixes, features, and live versions that confuse the search, downloads the real preview in the background, and plays it for exactly 10 seconds before cutting it off. I use Room and Firebase to save games and sync data.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Spotify Web API (OAuth)", "Deezer API (previews)", "Room", "Firebase Firestore", "WorkManager"],
    result: {
      es: "Ocho mecánicas de reto ya implementadas, con reproducción real de audio y playlists personalizadas por jugador vía Spotify.",
      en: "Eight challenge mechanics already implemented, with real audio playback and per-player Spotify playlists.",
    },
    flow: [
      { es: "Eliges tu playlist de Spotify", en: "Pick your Spotify playlist" },
      { es: "La app sortea un reto", en: "The app draws a challenge" },
      { es: "Suena la canción real", en: "The real song plays" },
      { es: "El grupo interactúa con el reto", en: "The group plays out the challenge" },
      { es: "Se suman los puntos", en: "Points are tallied" },
    ],
  },
  {
    slug: "timerflow",
    category: "automatizacion",
    color: "amber",
    ctaType: "reusable",
    image: "/proyectos/timerflow.png",
    videos: [
      {
        src: "/proyectos/media/timerflow.mp4",
        poster: "/proyectos/media/poster-timerflow.jpg",
        label: { es: "Demo — Timerflow", en: "Demo — Timerflow" },
      },
    ],
    title: {
      es: "Timerflow: temporizador por rondas para rutinas",
      en: "Timerflow: a per-round timer for routines",
    },
    short: {
      es: "Aplicación Android para configurar tiempos independientes en cada ronda de una rutina de ejercicio, sin publicidad y con programación flexible.",
      en: "An Android app to set independent durations for each round of an exercise routine, ad-free and fully configurable.",
    },
    problem: {
      es: "Mis rutinas de ejercicio suelen tener tres rondas, y normalmente uno va más lento conforme avanza la sesión. No encontré un temporizador simple, sin publicidad, que permitiera un tiempo distinto por ronda con descansos entre ellas.",
      en: "My workouts usually run three rounds, and pace naturally slows as the session goes on. I couldn't find a simple, ad-free timer that let each round have its own duration with rest periods in between.",
    },
    approach: {
      es: "Construí una app Android nativa en Kotlin con Views tradicionales (sin frameworks pesados), donde cada ronda tiene su propia duración configurable, con descansos programables entre etapas y avisos luminosos y sonoros al acabarse el tiempo. Colores y tamaño de fuente son personalizables, y la configuración se guarda localmente en JSON con Gson — sin backend ni anuncios.",
      en: "I built a native Android app in Kotlin with traditional Views (no heavy frameworks), where each round has its own configurable duration, with programmable rest periods between stages and visual and sound alerts when time runs out. Colors and font size are customizable, and the configuration is saved locally as JSON with Gson — no backend, no ads.",
    },
    stack: ["Kotlin", "Android Views", "ConstraintLayout", "Gson"],
    result: {
      es: "Uso diario sin fricción ni anuncios, con exactamente la configuración que la rutina necesita.",
      en: "Daily use with zero friction and no ads, with exactly the configuration each routine needs.",
    },
    flow: [
      { es: "Configura tiempo por ronda", en: "Set duration per round" },
      { es: "Agrega descansos entre rondas", en: "Add rests between rounds" },
      { es: "Corre la rutina completa", en: "Runs the full routine" },
      { es: "Avisa con luz y sonido al cambiar de etapa", en: "Alerts with light and sound on each stage change" },
    ],
  },
  {
    slug: "acronico",
    category: "automatizacion",
    color: "cyan",
    ctaType: "reusable",
    image: "/proyectos/acronico.png",
    title: {
      es: "Acronico: temporizador multietapa basado en secuencias",
      en: "Acronico: a multi-stage, sequence-based timer",
    },
    short: {
      es: "Aplicación para importar secuencias de pasos y tiempos, ejecutarlas de forma ordenada y mostrar en todo momento la etapa actual y la siguiente.",
      en: "An app to import sequences of steps and durations, run them in order, and always show the current and next stage.",
    },
    problem: {
      es: "En un curso de masajes necesitaba llevar el tiempo de cada movimiento y zona del cuerpo sin perder el ritmo ni mirar el celular todo el tiempo — y sin tener que reconfigurar la secuencia desde cero cada vez.",
      en: "In a massage course I needed to time each movement and body area without losing rhythm or checking my phone constantly — and without rebuilding the sequence from scratch every time.",
    },
    approach: {
      es: "App Android en Kotlin con Jetpack Compose, Room para guardar secuencias completas y DataStore para preferencias. El temporizador corre como un servicio en primer plano con notificación, así no se detiene al apagar la pantalla. Permite importar la secuencia de pasos y tiempos desde un archivo (exportado típicamente desde Excel), y muestra en pantalla la etapa actual, el tiempo restante y la siguiente etapa para ir preparándose.",
      en: "An Android app in Kotlin with Jetpack Compose, using Room to save full sequences and DataStore for preferences. The timer runs as a foreground service with a notification, so it keeps going even with the screen off. It imports the sequence of steps and durations from a file (typically exported from Excel), and shows the current stage, remaining time, and the next stage on screen so you can get ready.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Room", "DataStore", "Foreground Service", "importación CSV"],
    result: {
      es: "Aplicable más allá de los masajes: cualquier disciplina con varias etapas cronometradas en secuencia — fisioterapia, cocina, entrenamiento.",
      en: "Applicable beyond massage: any discipline with several timed stages in sequence — physical therapy, cooking, training.",
    },
    flow: [
      { es: "Importa la secuencia de pasos y tiempos", en: "Imports the sequence of steps and durations" },
      { es: "Corre como servicio en primer plano", en: "Runs as a foreground service" },
      { es: "Muestra etapa actual y tiempo restante", en: "Shows current stage and time left" },
      { es: "Anticipa la siguiente etapa", en: "Previews the next stage" },
    ],
  },
  {
    slug: "crossed",
    category: "exploracion",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/crossed-v4.jpg",
    gallery: [
      "/proyectos/media/crossed-1.jpg",
      "/proyectos/media/crossed-2.jpg",
      "/proyectos/media/crossed-3.jpg",
    ],
    title: {
      es: "Crossed: los crucigramas del diario, en una app para jugarlos",
      en: "Crossed: the newspaper crossword, in an app made for solving it",
    },
    short: {
      es: "App para Android con 190 crucigramas del diario ADN, uno por fecha: pistas al tocar la casilla, teclado propio, ayudas contadas y progreso guardado.",
      en: "An Android app with 190 crosswords from the newspaper ADN, one per date: tap a cell to see its clue, with its own keyboard, a limited set of hints and saved progress.",
    },
    problem: {
      es: "Soy fanático de los crucigramas que publica el diario ADN, pero solo existen como imagen. No se pueden llenar, ni guardar para retomarlos después.",
      en: "I'm a fan of the crossword in the Colombian newspaper ADN, but it only exists as an image. You can't fill it in, or save it to pick up later.",
    },
    approach: {
      es: "La primera versión leía una captura con ML Kit (OCR en el teléfono) y armaba la cuadrícula. La versión 4 cambia el enfoque: un repositorio de datos reúne los recortes, las pistas separadas por definición (leídas con un modelo de visión, Gemini) y las respuestas por casilla, con controles de longitud y de cruce entre filas y columnas. La app, en Kotlin con Jetpack Compose, descarga esa biblioteca, la guarda en el teléfono y abre el crucigrama que quedó a medias. Las reglas del juego son código puro con pruebas, y la interfaz es propia: paleta de papel y tinta en tema claro y oscuro, tipografías Newsreader y DM Sans, teclado con Ñ y un recorrido de bienvenida. Es una app de uso personal, sin licencia sobre los crucigramas.",
      en: "The first version read a screenshot with ML Kit (on-device OCR) and rebuilt the grid. Version 4 takes another route: a data repository gathers the puzzle images, the clues split by definition (read with a vision model, Gemini) and the answers cell by cell, checked for word length and row-column crossings. The app, written in Kotlin with Jetpack Compose, downloads that library, keeps it on the phone and reopens the puzzle you left halfway. The game rules are plain code with tests, and the interface is custom: a paper-and-ink palette in light and dark themes, Newsreader and DM Sans type, a keyboard with Ñ and a welcome tour. It is a personal-use app, with no license over the crosswords.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Gemini (lectura de pistas)", "ML Kit (OCR on-device)", "Python"],
    result: {
      es: "Al 23 dic 2026, la versión 4 está construida: 190 crucigramas, 169 de ellos con respuestas para verificar y pedir ayudas. La uso a diario en mi teléfono.",
      en: "As of Dec 23, 2026, version 4 is built: 190 crosswords, 169 of them with answers for checking and hints. I play it daily on my phone.",
    },
    flow: [
      { es: "Reúne los recortes y lee sus pistas y respuestas", en: "Collects the puzzle images and reads their clues and answers" },
      { es: "Valida longitudes y cruces antes de publicar los datos", en: "Validates lengths and crossings before releasing the data" },
      { es: "La app descarga la biblioteca y la guarda en el teléfono", en: "The app downloads the library and stores it on the phone" },
      { es: "Muestra la pista al tocar la casilla", en: "Shows the clue when you tap a cell" },
      { es: "Verifica al llenar y guarda el progreso", en: "Checks the filled grid and saves progress" },
    ],
  },
  {
    slug: "autoframe",
    category: "automatizacion",
    color: "cyan",
    ctaType: "reusable",
    image: "/proyectos/autoframe.jpg",
    gallery: [
      "/proyectos/media/autoframe-perrita-1.jpg",
      "/proyectos/media/autoframe-perrita-2.jpg",
      "/proyectos/media/autoframe-perrita-3.jpg",
    ],
    title: {
      es: "Autoframe: convierte cualquier foto en formato cuadrado",
      en: "Autoframe: turns any photo into square format",
    },
    short: {
      es: "Adapta automáticamente imágenes de cualquier proporción a un formato cuadrado, generando un marco a partir de los colores de sus propios bordes y sin recortar la fotografía.",
      en: "Automatically adapts images of any aspect ratio to a square format, generating a frame from the photo's own edge colors without cropping it.",
    },
    problem: {
      es: "Publicar fotos en el formato cuadrado de Instagram casi siempre significa recortar partes de la imagen, o dejar barras blancas o negras que se ven poco cuidadas.",
      en: "Publishing photos in Instagram's square format almost always means cropping parts of the image, or leaving plain white or black bars that look unpolished.",
    },
    approach: {
      es: "App Android en Kotlin con Jetpack Compose. El algoritmo (propio, sin librerías de visión) muestrea los píxeles cerca de los bordes de la foto para estimar su color ahí — más preciso que el color dominante de toda la imagen — y dibuja un degradé lineal desde ese color hacia el centro, generando el lienzo cuadrado 1:1. Conserva los metadatos EXIF originales y permite guardar en Drive, OneDrive o almacenamiento local.",
      en: "An Android app in Kotlin with Jetpack Compose. The algorithm (custom-built, no vision libraries) samples pixels near the photo's own edges to estimate the color there — more precise than the whole image's dominant color — and draws a linear gradient from that color toward the center, producing the square 1:1 canvas. It preserves the original EXIF metadata and can save to Drive, OneDrive, or local storage.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Canvas/LinearGradient nativo", "ExifInterface", "Storage Access Framework", "Coil"],
    result: {
      es: "Fotos publicables en formato cuadrado sin perder ni un pixel del encuadre original, con un acabado que se ve intencional.",
      en: "Photos ready for square format without losing a single pixel of the original framing, with a finish that looks intentional.",
    },
    flow: [
      { es: "Selecciona la foto en cualquier proporción", en: "Select a photo in any aspect ratio" },
      { es: "Estima el color en sus bordes", en: "Estimates the color at its edges" },
      { es: "Genera el degradé hacia el centro", en: "Generates the gradient toward the center" },
      { es: "Exporta el cuadro 1:1 con EXIF intacto", en: "Exports the 1:1 canvas with EXIF intact" },
    ],
  },
  {
    slug: "legend-forge",
    category: "automatizacion",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/legend-forge.png",
    title: {
      es: "Legend Forge: creación de personajes de D&D asistida por IA",
      en: "Legend Forge: AI-assisted D&D character creation",
    },
    short: {
      es: "Guía al usuario paso a paso, automatiza los cálculos según las reglas de D&D 2024 y genera una ficha lista para imprimir, acompañada de una imagen del personaje creada con IA.",
      en: "Guides the user step by step, automates calculations per the D&D 2024 rules, and generates a print-ready sheet along with an AI-generated character image.",
    },
    problem: {
      es: "Crear una ficha de personaje de Dungeons & Dragons a mano, revisando manuales y calculando modificadores, toma entre 2 y 4 horas — un obstáculo real para empezar a jugar.",
      en: "Filling out a Dungeons & Dragons character sheet by hand — flipping through rulebooks and calculating modifiers — takes 2 to 4 hours, a real barrier to just getting a game started.",
    },
    approach: {
      es: "App multiplataforma (React Native/Expo, funciona en Android y como web para PC) con una capa de datos propia que codifica el reglamento completo de D&D 2024 (especies, clases, trasfondos, dotes, hechizos, equipamiento) en 17 módulos. Un diálogo guiado de preguntas simples arma el personaje, un motor con pdf-lib rellena programáticamente la hoja oficial en PDF, y un módulo aparte construye un prompt de imagen extremadamente detallado a partir de los mismos datos del personaje (sin inventar nada fuera de la ficha) para generar su retrato con Gemini.",
      en: "A cross-platform app (React Native/Expo, works on Android and as a web build for PC) with a custom data layer encoding the full D&D 2024 ruleset (species, classes, backgrounds, feats, spells, equipment) across 17 modules. A guided dialogue of simple questions builds the character, a pdf-lib-based engine programmatically fills the official PDF sheet, and a separate module builds an extremely detailed image prompt from that same character data (inventing nothing beyond the sheet) to generate a portrait via Gemini.",
    },
    stack: ["React Native", "Expo", "react-native-web", "pdf-lib", "Gemini (generación de imagen)"],
    result: {
      es: "De 2-4 horas a menos de 15 minutos, con ficha oficial completa, historia del personaje y retrato generado a partir de sus propios datos.",
      en: "From 2-4 hours down to under 15 minutes, with a complete official sheet, character backstory, and a portrait generated from its own data.",
    },
    flow: [
      { es: "Diálogo guiado de preguntas simples", en: "Guided dialogue of simple questions" },
      { es: "Calcula reglas oficiales de D&D 2024", en: "Calculates official D&D 2024 rules" },
      { es: "Rellena el PDF oficial", en: "Fills out the official PDF" },
      { es: "Construye el prompt de imagen desde la ficha", en: "Builds the image prompt from the sheet" },
      { es: "Genera el retrato del personaje", en: "Generates the character portrait" },
    ],
  },
  {
    slug: "vector-content-engine",
    category: "automatizacion",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/vector-content-engine.png",
    title: {
      es: "Motor de contenido para LinkedIn de VECTOR Estrategia",
      en: "Content engine for VECTOR Estrategia's LinkedIn",
    },
    short: {
      es: "Pipeline automatizado que identifica noticias relevantes, genera textos e imágenes con IA y prepara publicaciones para LinkedIn, manteniendo aprobación humana antes de publicar.",
      en: "An automated pipeline that identifies relevant news, generates copy and images with AI, and prepares LinkedIn posts — keeping human approval before anything is published.",
    },
    problem: {
      es: "Mantener una cadencia constante de publicaciones relevantes en LinkedIn para una consultora nueva, sin dedicarle horas cada día a buscar noticias y redactar desde cero.",
      en: "Keeping a steady cadence of relevant LinkedIn posts for a new consultancy, without spending hours every day hunting for news and writing from scratch.",
    },
    approach: {
      es: "La lógica se prototipó en n8n local y se llevó a producción como GitHub Actions + Cloudflare Workers, sin depender de un servidor n8n encendido 24/7. Revisa varias fuentes RSS, usa Gemini 2.0 Flash para elegir el artículo más relevante según los criterios de audiencia de VECTOR, redacta el post, genera la imagen con Ideogram, y lo manda a Telegram con botones de aprobación antes de tocar LinkedIn. Una tarea programada de lunes a viernes, usando Claude en Chrome, publica el artículo aprobado más antiguo sin publicar, tal cual — sin editar texto ni imagen en esa etapa.",
      en: "The logic was prototyped in local n8n and moved to production as GitHub Actions + Cloudflare Workers, with no need for an n8n server running 24/7. It checks several RSS sources, uses Gemini 2.0 Flash to pick the most relevant article against VECTOR's audience criteria, drafts the post, generates the image with Ideogram, and sends it to Telegram with approval buttons before it ever touches LinkedIn. A Monday-to-Friday scheduled task, using Claude in Chrome, publishes the oldest approved-but-unpublished article as-is — no text or image edits at that stage.",
    },
    stack: ["n8n (prototipado)", "GitHub Actions", "Cloudflare Workers", "Gemini 2.0 Flash", "Ideogram", "Telegram Bot API", "Claude en Chrome"],
    result: {
      es: "Publicaciones constantes en LinkedIn con control humano en cada pieza, sin mantener infraestructura corriendo todo el tiempo.",
      en: "A steady stream of LinkedIn posts with human control over every piece, without keeping any infrastructure running around the clock.",
    },
    flow: [
      { es: "Revisa fuentes RSS", en: "Checks RSS sources" },
      { es: "Gemini elige el artículo más relevante", en: "Gemini picks the most relevant article" },
      { es: "Redacta post e imagen", en: "Drafts post and image" },
      { es: "Aprobación por Telegram", en: "Approval via Telegram" },
      { es: "Publicación programada en LinkedIn", en: "Scheduled LinkedIn publish" },
    ],
  },
  {
    slug: "vector-estrategia",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/vector-estrategia.jpg",
    title: {
      es: "Sitio web de VECTOR Estrategia",
      en: "VECTOR Estrategia website",
    },
    short: {
      es: "Sitio web de una consultoría de competitividad apoyada en IA, diseñado y desarrollado para atender a PYMEs y profesionales independientes.",
      en: "Website for an AI-supported competitiveness consultancy, designed and developed to serve SMEs and independent professionals.",
    },
    problem: {
      es: "VECTOR Estrategia necesitaba una presencia web que transmitiera su propuesta —consultoría de competitividad con IA— con una identidad visual propia y sólida.",
      en: "VECTOR Estrategia needed a web presence that conveyed its proposition — AI-powered competitiveness consulting — with a solid, distinctive visual identity.",
    },
    approach: {
      es: "Sitio construido con Vite, React y React Router, con GSAP, Framer Motion y Lenis para animación y scroll suave. Se trabajó de la mano en cada sección: mensaje, estructura de servicios y evaluación de madurez en IA.",
      en: "Built with Vite, React, and React Router, with GSAP, Framer Motion, and Lenis for animation and smooth scroll. Every section — messaging, service structure, and the AI-maturity assessment — was worked through together.",
    },
    stack: ["Vite", "React", "React Router", "GSAP", "Framer Motion", "Lenis"],
    result: {
      es: "Sitio en producción que sirve de vitrina y de entrada al embudo comercial de VECTOR Estrategia.",
      en: "A production site that serves as VECTOR Estrategia's showcase and the entry point to its sales funnel.",
    },
    flow: [
      { es: "Definición de mensaje y estructura", en: "Messaging and structure defined" },
      { es: "Diseño del sistema visual", en: "Visual system design" },
      { es: "Construcción con Vite + React", en: "Built with Vite + React" },
      { es: "Animación con GSAP y Lenis", en: "Animation with GSAP and Lenis" },
      { es: "Publicación en Vercel", en: "Published on Vercel" },
    ],
  },
  {
    slug: "vaticine",
    category: "analisis",
    color: "cyan",
    ctaType: "reusable",
    image: "/proyectos/vaticine.jpg",
    title: {
      es: "vatiCINE: predicción y votación colaborativa de los Oscar",
      en: "vatiCINE: collaborative Oscar prediction and voting",
    },
    short: {
      es: "Reúne las nominaciones, referencias de IMDb y Rotten Tomatoes, permite registrar predicciones y preferencias por categoría y genera un informe final con los resultados.",
      en: "Brings together nominations and IMDb/Rotten Tomatoes references, lets users record predictions and preferences per category, and generates a final results report.",
    },
    problem: {
      es: "Comparar predicciones sobre quién ganaría cada categoría del Oscar entre un grupo de amigos, y después saber quién acertó más, se hacía a mano y se perdía el registro.",
      en: "Comparing predictions about who'd win each Oscar category among a group of friends, and later checking who called it best, used to be done by hand — and the record got lost.",
    },
    approach: {
      es: "Aplicación Next.js con Supabase para autenticación y base de datos: cada usuario logueado vota, por categoría, quién cree que ganará y cuál fue su favorita, viendo el póster oficial y las calificaciones de IMDb y Rotten Tomatoes de cada nominada. Al cierre, genera un PDF bien maquetado (pdf-lib + fontkit) con el resumen de las votaciones para compartir entre amigos.",
      en: "A Next.js app with Supabase for authentication and the database: each logged-in user votes, per category, on who they think will win and which was their favorite, seeing each nominee's official poster and IMDb/Rotten Tomatoes scores. At the close, it generates a well-laid-out PDF (pdf-lib + fontkit) summarizing the votes to share with friends.",
    },
    stack: ["Next.js", "Supabase", "pdf-lib", "fontkit"],
    result: {
      es: "Un proceso que se repite cada año: votar, comparar aciertos, y guardar el PDF con los resultados de esa edición.",
      en: "A process repeated every year: vote, compare who called it best, and keep the PDF with that edition's results.",
    },
    flow: [
      { es: "Usuario inicia sesión", en: "User logs in" },
      { es: "Vota ganador y favorita por categoría", en: "Votes winner and favorite per category" },
      { es: "Se cierran las votaciones", en: "Voting closes" },
      { es: "Genera el PDF de resultados", en: "Generates the results PDF" },
    ],
  },
  {
    slug: "todoist-bowl",
    category: "agentes",
    color: "cyan",
    ctaType: "reusable",
    image: "/proyectos/todoist.jpg",
    title: {
      es: "El Bowl de los Papelitos: generador de planes para parejas y grupos",
      en: "The Bowl of Notes: a plan generator for couples and groups",
    },
    short: {
      es: "Aplicación que reúne propuestas de todos los participantes, selecciona una al azar cuando hace falta decidir y mantiene un historial de las experiencias realizadas.",
      en: "An app that gathers plan proposals from every participant, randomly selects one when a decision is needed, and keeps a history of completed experiences.",
    },
    problem: {
      es: "En pareja o entre amigos, siempre surge la pregunta de qué hacer un día cualquiera, y las ideas buenas se olvidan o nunca se anotan en ningún lado.",
      en: "Among couples or friends, the question of what to do on any given day always comes up, and good ideas get forgotten or never written down anywhere.",
    },
    approach: {
      es: "Sitio en React con TanStack Router y Tailwind, con autenticación propia. Cada persona escribe un plan en secreto y lo deja caer en el bowl del grupo o pareja; cuando alguien tira del azar, sale un plan al azar y se propone. Los planes ya hechos van quedando en una bitácora que sirve como recordatorio de las aventuras vividas juntos.",
      en: "A React site with TanStack Router and Tailwind, with its own authentication. Each person writes a plan in secret and drops it into the group's or couple's bowl; when someone pulls the lever, a random plan comes out and gets proposed. Completed plans get logged into a running record — a reminder of the adventures lived together.",
    },
    stack: ["React", "TanStack Router", "Tailwind CSS"],
    result: {
      es: "Resuelve la indecisión del día a día, y la bitácora queda como historial de los planes ya vividos.",
      en: "Solves day-to-day indecision, and the log becomes a history of plans already lived out.",
    },
    flow: [
      { es: "Cada persona aporta un plan en secreto", en: "Each person drops in a secret plan" },
      { es: "Se sortea un plan al azar", en: "A plan is drawn at random" },
      { es: "El grupo lo vive", en: "The group lives it out" },
      { es: "Queda registrado en la bitácora", en: "It's logged in the record" },
    ],
  },
  {
    slug: "automatizacion-blog-redes",
    category: "automatizacion",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/automatizacion-blog-redes.png",
    title: {
      es: "Automatización de contenido para blog y redes sociales",
      en: "Content automation for blog and social media",
    },
    short: {
      es: "Sistema de automatización 100% local que rastrea noticias, permite elegir un tema y genera borradores de blog, LinkedIn y X en un estilo editorial definido, con Notion como base de datos central.",
      en: "A fully local automation system that tracks news, lets me pick a topic, and drafts blog, LinkedIn, and X posts in a defined editorial style, with Notion as the central database.",
    },
    problem: {
      es: "Las herramientas de automatización en la nube resultaban costosas para un flujo editorial recurrente, y dependía de revisar manualmente varias fuentes de noticias antes de poder escribir sobre algún tema.",
      en: "Cloud automation tools were costly for a recurring editorial workflow, and it required manually checking multiple news sources before writing about any topic.",
    },
    approach: {
      es: "Activepieces, corriendo en Docker junto con Ollama (modelos Qwen2.5 14B y 32B locales), orquesta tres flujos: el primero rastrea fuentes RSS de áreas definidas y descarta duplicados; el segundo presenta los candidatos en Cockpit, una aplicación web propia desde la que elijo un tema, resume la selección en Notion y genera los borradores de blog, LinkedIn y X en el estilo editorial definido; el tercero publica el artículo, comparte automáticamente en LinkedIn y me envía por Telegram el borrador de X para revisión y publicación manual, dejando el estado de cada canal registrado en Notion.",
      en: "Activepieces, running in Docker alongside Ollama (local Qwen2.5 14B and 32B models), orchestrates three flows: the first tracks RSS sources across defined topic areas and filters out duplicates; the second surfaces the candidates in Cockpit, a custom web app where I pick a topic, then summarizes the selection in Notion and drafts the blog, LinkedIn, and X posts in the defined editorial style; the third publishes the article, shares it automatically on LinkedIn, and sends the X draft to me via Telegram for review and manual posting, logging each channel's status back in Notion.",
    },
    stack: ["Docker", "Activepieces", "Ollama", "Notion API", "React"],
    result: {
      es: "Un flujo editorial que corre sin costos de nube, desde el rastreo de noticias hasta la publicación en dos de tres canales.",
      en: "An editorial workflow that runs with no cloud costs, from news tracking to publishing on two of three channels.",
    },
    flow: [
      { es: "Rastrea RSS por áreas definidas", en: "Tracks RSS by defined topic areas" },
      { es: "Filtra duplicados y lista candidatos en Cockpit", en: "Filters duplicates and lists candidates in Cockpit" },
      { es: "Selecciono un tema desde Cockpit", en: "I pick a topic from Cockpit" },
      { es: "Resume en Notion y redacta blog, LinkedIn y X", en: "Summarizes in Notion and drafts blog, LinkedIn, and X copy" },
      { es: "Publica blog y LinkedIn; envía X por Telegram", en: "Publishes blog and LinkedIn; sends X draft via Telegram" },
    ],
  },
  {
    slug: "poemas-animados-ia-local",
    category: "exploracion",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/animacion-poemas.jpg",
    videos: [
      {
        src: "/proyectos/media/perderte.mp4",
        poster: "/proyectos/media/poster-perderte.jpg",
        label: { es: "Al perderte — Ernesto Cardenal", en: "Al perderte — Ernesto Cardenal (poem)" },
      },
      {
        src: "/proyectos/media/buscarte.mp4",
        poster: "/proyectos/media/poster-buscarte.jpg",
        label: { es: "No Buscarte — poema propio", en: "No Buscarte — original poem" },
      },
    ],
    title: {
      es: "Animación de poemas con IA generativa local",
      en: "Poem animation with local generative AI",
    },
    short: {
      es: "Dos poemas —uno de Ernesto Cardenal, otro propio— convertidos en animaciones verticales mediante interpolación de fotogramas, con narración propia procesada con las herramientas de IA de Adobe.",
      en: "Two poems—one by Ernesto Cardenal, one of my own—turned into vertical animations through frame interpolation, narrated in my own voice and polished with Adobe's AI audio tools.",
    },
    problem: {
      es: "Los generadores de video por IA en la nube cobran por segundo y limitan la duración de cada clip, lo que hacía inviable animar un poema completo con una narración de más de un minuto sin un costo elevado.",
      en: "Cloud AI video generators charge per second and cap each clip's length, making it costly to animate a full poem with over a minute of narration.",
    },
    approach: {
      es: "Diseñé el storyboard de cada poema —una secuencia de ilustraciones por escena— con el generador de imágenes de Gemini (Nano Banana). Localmente, en ComfyUI, encadené esas imágenes y usé el nodo FILM VFI (paquete ComfyUI-Frame-Interpolation, checkpoint film_net_fp32) para interpolar los fotogramas de transición entre cada par, agregando tramos de espera al inicio y al final para dar tiempo a la lectura, y exporté la secuencia final con VideoHelperSuite. La narración, grabada con mi propia voz, se procesó con Adobe Enhance Speech para limpiar el audio antes de integrarla al video.",
      en: "I designed each poem's storyboard—a sequence of scene illustrations—with Gemini's image generator (Nano Banana). Locally, in ComfyUI, I chained those images together and used the FILM VFI node (ComfyUI-Frame-Interpolation package, film_net_fp32 checkpoint) to interpolate the transition frames between each pair, adding hold segments at the start and end to give the narration room to breathe, and exported the final sequence with VideoHelperSuite. The narration, recorded in my own voice, was processed with Adobe Enhance Speech to clean up the audio before combining it with the video.",
    },
    stack: ["Gemini (Nano Banana)", "ComfyUI", "ComfyUI-Frame-Interpolation (FILM)", "VideoHelperSuite (VHS)", "Adobe Enhance Speech"],
    result: {
      es: "Dos animaciones de 24 y 69 segundos —muy por encima de los límites típicos de los generadores de video en la nube— sin costo de suscripción ni de cómputo en la nube.",
      en: "Two animations of 24 and 69 seconds—well beyond the typical limits of cloud video generators—with no subscription or cloud compute cost.",
    },
    flow: [
      { es: "Storyboard con Gemini (Nano Banana)", en: "Storyboard designed with Gemini (Nano Banana)" },
      { es: "Interpolación de fotogramas en ComfyUI (FILM VFI)", en: "Frame interpolation in ComfyUI (FILM VFI)" },
      { es: "Ensamblado de la secuencia con tramos de espera", en: "Sequence assembled with hold segments" },
      { es: "Narración propia procesada con Adobe Enhance Speech", en: "Own narration processed with Adobe Enhance Speech" },
      { es: "Exportación del video final", en: "Final video export" },
    ],
  },
  {
    slug: "tribuna-sur",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/tribuna-sur.jpg",
    gallery: [
      "/proyectos/media/tribuna-sur-1.jpg",
      "/proyectos/media/tribuna-sur-2.jpg",
    ],
    title: {
      es: "Tribuna Sur — agenda diaria de fútbol con canal de transmisión",
      en: "Tribuna Sur — a daily football schedule with where to watch",
    },
    short: {
      es: "Aplicación web personal que cada día muestra qué partidos de fútbol hay, si ya terminaron o a qué hora empiezan, y en qué canal o plataforma de streaming se transmiten en Colombia — con favoritos por equipo sin importar el torneo.",
      en: "A personal web app that shows, every day, which football matches are on, whether they've finished or what time they start, and which TV channel or streaming platform carries them in Colombia — with team favorites that follow across tournaments.",
    },
    problem: {
      es: "Saber qué partidos hay hoy es fácil; saber en qué canal colombiano se transmiten no lo es. Ninguna app deportiva internacional resuelve ese dato para el mercado local, así que terminaba buscándolo a mano, torneo por torneo, cada día.",
      en: "Knowing which matches are on today is easy; knowing which Colombian channel carries them isn't. No international sports app solves that for the local market, so I ended up looking it up by hand, tournament by tournament, every day.",
    },
    approach: {
      es: "Arquitectura de presupuesto $0: Supabase (Postgres) es la única fuente de verdad, alimentada por jobs de GitHub Actions en horarios escalonados; el frontend nunca llama directamente a una API deportiva ni a un modelo de IA, solo lee la base de datos. football-data.org cubre resultados y horarios de los torneos europeos; para el dato que ninguna API resuelve —el canal de transmisión en Colombia— y para los torneos sin cobertura estructurada (Liga y Copa Betplay, Libertadores, Sudamericana, Europa League), un job descarga texto de fuentes específicas y se lo pasa a Gemini u OpenRouter con un esquema JSON fijo, nunca con 'busca en internet y responde', para evitar que el modelo invente datos. La cobertura de Liga y Copa Betplay resultó ser la más difícil: terminé usando la API de búsqueda Tavily restringida a una lista curada de medios colombianos confiables, con una salvaguarda en base de datos que evita duplicar un partido cuando una fuente lo reporta con una fecha distinta a otra (típico de reprogramaciones). Los escudos de los equipos favoritos se buscan una sola vez, la primera vez que alguien favoritea un equipo, y quedan guardados en Supabase mediante un permiso de escritura acotado a esa sola columna. El frontend es HTML/CSS/JS plano, sin framework ni paso de build, desplegado en Vercel.",
      en: "$0-budget architecture: Supabase (Postgres) is the single source of truth, fed by staggered GitHub Actions jobs; the frontend never calls a sports API or an AI model directly, it only reads the database. football-data.org covers fixtures and results for the European tournaments; for the piece no API solves — TV channel in Colombia — and for the tournaments with no structured coverage (Liga and Copa Betplay, Libertadores, Sudamericana, Europa League), a job downloads text from specific sources and feeds it to Gemini or OpenRouter with a fixed JSON schema, never open 'search the web and answer,' to keep the model from inventing data. Liga and Copa Betplay turned out to be the hardest to cover: I ended up using the Tavily search API restricted to a curated list of trusted Colombian outlets, with a database safeguard that stops the same match from being saved twice when one source reports a different date than another (typical of reschedules). Favorite teams' crests are looked up once, the first time someone favorites a team, and cached in Supabase through a write permission scoped to that single column. The frontend is plain HTML/CSS/JS, no framework or build step, deployed on Vercel.",
    },
    stack: ["Supabase (Postgres)", "GitHub Actions", "football-data.org API", "Gemini", "OpenRouter", "Tavily API", "Playwright", "Vercel"],
    result: {
      es: "App en producción con 9 torneos activos, actualización automática varias veces por semana, ventana de favoritos de 14 días y escudos de equipo guardados on-demand — sin ningún método de pago vinculado en ningún proveedor.",
      en: "A production app covering 9 active tournaments with automatic updates several times a week, a 14-day favorites window, and on-demand team crests — with no payment method linked to any provider.",
    },
    flow: [
      { es: "Jobs programados leen football-data.org y fuentes específicas por torneo", en: "Scheduled jobs read football-data.org and per-tournament sources" },
      { es: "Gemini u OpenRouter extraen partido, hora y canal en JSON", en: "Gemini or OpenRouter extract match, time, and channel as JSON" },
      { es: "Todo se guarda en Supabase, la única fuente de verdad", en: "Everything is saved to Supabase, the single source of truth" },
      { es: "El frontend lee Supabase directamente y muestra el día", en: "The frontend reads Supabase directly and shows the day" },
      { es: "Favoritos y ajustes se guardan en el navegador", en: "Favorites and settings are saved in the browser" },
    ],
  },
  {
    slug: "memoria",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/memoria.jpg",
    gallery: [
      "/proyectos/media/memoria-1.jpg",
      "/proyectos/media/memoria-2.jpg",
      "/proyectos/media/memoria-3.jpg",
    ],
    title: {
      es: "Memoria — recordatorios y notas de voz para la familia",
      en: "Memoria — a voice memory app for the family",
    },
    short: {
      es: "App para Android, en piloto con mi familia, que guarda lo que dictas por voz —personas, fechas, recetas, pendientes— sin que tengas que organizarlo tú: lo clasifica sola, avisa antes de las fechas importantes y manda citas y tareas a Google.",
      en: "An Android app, piloting with my family, that saves whatever you dictate by voice — people, dates, recipes, to-dos — without you having to organize it: it sorts itself, reminds you before important dates, and sends appointments and tasks to Google.",
    },
    problem: {
      es: "Mis papás tienen las manos ocupadas casi siempre y poca paciencia con apps complicadas. Una nota genérica obliga a escribir, elegir carpeta y acordarse de revisarla; para ellos eso significa que la idea se pierde antes de guardarla.",
      en: "My parents' hands are usually full, and they have little patience for complicated apps. A generic notes app makes you type, pick a folder, and remember to check it; for them that means the idea is gone before it gets saved.",
    },
    approach: {
      es: "App nativa en Expo/React Native para Android. El gesto principal vive en un widget de pantalla de inicio: un toque abre una tarjeta translúcida nativa (sin cargar la app completa) que graba con expo-speech-recognition y guarda. Supabase (Postgres + Edge Functions en Deno) es la única fuente de verdad; una copia local en SQLite deja la app usable sin conexión. Cada nota se clasifica con un modelo gratuito de Groq (gpt-oss-120b/20b o Qwen3), con reintento automático a Cloudflare Workers AI (Qwen3-30B) si Groq falla por límite de uso, y un 'modo simple' de respaldo si ambos fallan, para que la persona nunca vea un error técnico. Los avisos antes de una fecha importante salen por notificaciones push, y citas y tareas se sincronizan con Google Calendar y Google Tasks. El sistema visual —fondo azul petróleo, un 'orbe' cálido como único acento, tipografías Fraunces y Atkinson Hyperlegible Next— sigue WCAG 2.2 AA con texto grande y toques amplios, pensado para usuarios de 40 a 70 años poco familiarizados con la tecnología.",
      en: "Native Expo/React Native Android app. The core gesture lives in a home-screen widget: one tap opens a native translucent card (without loading the full app) that records via expo-speech-recognition and saves. Supabase (Postgres + Deno Edge Functions) is the single source of truth; a local SQLite copy keeps the app usable offline. Each note is classified by a free-tier Groq model (gpt-oss-120b/20b or Qwen3), with automatic fallback to Cloudflare Workers AI (Qwen3-30B) if Groq hits its usage limit, and a backup 'simple mode' if both fail, so the person never sees a technical error. Reminders before an important date go out as push notifications, and appointments and tasks sync to Google Calendar and Google Tasks. The visual system — a deep petrol-blue background, a single warm 'orb' accent, Fraunces and Atkinson Hyperlegible Next typefaces — follows WCAG 2.2 AA with large text and generous tap targets, built for 40-to-70-year-old users who aren't comfortable with technology.",
    },
    stack: [
      "Expo / React Native",
      "Supabase (Postgres + Edge Functions)",
      "SQLite (offline)",
      "Groq",
      "Cloudflare Workers AI",
      "expo-speech-recognition",
      "Google Calendar/Tasks API",
      "Android widgets",
    ],
    result: {
      es: "En piloto familiar desde octubre de 2026: app instalada en el teléfono de mi mamá, con dictado, organización automática y avisos funcionando; costo de operación: $0.",
      en: "In family pilot since October 2026: installed on my mom's phone, with dictation, automatic organization, and reminders working; operating cost: $0.",
    },
    flow: [
      { es: "Un toque en el widget abre la tarjeta y graba la voz", en: "One tap on the widget opens the card and records your voice" },
      { es: "expo-speech-recognition transcribe en el teléfono", en: "expo-speech-recognition transcribes on the phone" },
      { es: "Un modelo de Groq (o Cloudflare si falla) clasifica y organiza la nota", en: "A Groq model (or Cloudflare if it fails) classifies and organizes the note" },
      { es: "Todo se guarda en Supabase y se cachea en SQLite local", en: "Everything is saved to Supabase and cached in local SQLite" },
      { es: "Avisos antes de fechas importantes y sincronización con Google", en: "Reminders before important dates and sync with Google" },
    ],
  },
  {
    slug: "trading-cripto",
    category: "analisis",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/trading-cripto.jpg",
    gallery: [
      "/proyectos/media/trading-cripto-1.jpg",
      "/proyectos/media/trading-cripto-2.jpg",
      "/proyectos/media/trading-cripto-3.jpg",
    ],
    title: {
      es: "Simulador de trading en cripto — probar antes de arriesgar dinero real",
      en: "A crypto trading simulator — testing before risking real money",
    },
    short: {
      es: "Quería invertir en bitcoin y ether de forma activa, no solo comprar y olvidarme. Antes de poner un dólar real, probé varias estrategias contra nueve años de precios reales, descarté las que no funcionaban, y ahora dejo correr sola —todos los días, sin que yo intervenga— la única que sí pasó la prueba, con dinero simulado, para comprobar que funciona también en vivo.",
      en: "I wanted to invest in bitcoin and ether actively, not just buy and forget. Before putting in a single real dollar, I tested several strategies against nine years of real prices, discarded the ones that didn't work, and now let the one that did pass the test run on its own — every day, with no intervention from me — using simulated money, to confirm it also holds up live.",
    },
    problem: {
      es: "Había descartado quedarme quieto con una inversión a largo plazo: quería operar de forma activa. Pero no quería confiar una decisión de dinero real a una corazonada, ni a lo primero que pareciera funcionar en un par de meses buenos. Necesitaba una forma de separar lo que de verdad funciona de lo que solo se ve bien en retrospectiva, y de comprobarlo en la práctica antes de arriesgar nada.",
      en: "I'd already ruled out sitting still with a long-term investment: I wanted to trade actively. But I didn't want to trust a real-money decision to a hunch, or to the first thing that looked good over a couple of good months. I needed a way to separate what actually works from what only looks good in hindsight, and to prove it in practice before risking anything.",
    },
    approach: {
      es: "El proyecto se construyó en tres fases con reglas fijadas por escrito antes de ver resultados, para no acomodarlas después. Fase 1 (estudio histórico, 2017–2026, partido en un periodo de diseño y uno de examen que no se toca hasta el final): se probaron cuatro hipótesis con costos reales de Binance (comisión + deslizamiento). Tres se descartaron con los números en la bitácora del proyecto: cobrar la tasa de financiación de los perpetuos (ganaba en el diseño pero se comprimió desde 2025, documentado también en fuentes públicas); una estrategia de ciclo basada en el percentil del MVRV (pasaba la prueba pero operaba solo 2–4 veces en 9 años, muestra insuficiente); y ampliar la estrategia ganadora a las 10 criptos más grandes de 2020 (diluía el resultado frente a quedarse solo con BTC+ETH). También se probó —y se descartó— vender en corto en el perpetuo dentro de la misma estrategia de tendencia: perdía en todas las variantes frente a solo comprar. La que sí pasó —gana al 11% anual de referencia (un CDT en pesos) después de costos, en las dos mitades del periodo de examen y sin su mejor mes— es una estrategia de tendencia: promedio de 8 señales (precio sobre su media de 50, 100 y 200 días; media de 20 sobre la de 100; dirección de las últimas 4, 8 y 13 semanas; ruptura del máximo de 20 días) en BTC y ETH, mitad y mitad, solo compra, rebalanceando si el peso de un activo se desvía 10 puntos de su objetivo. Fase 2 (la que corre hoy): un bot en Python (solo librería estándar, sin dependencias) que corre solo cada día en GitHub Actions (antes, como tarea de Windows en mi computador) descarga el precio de cierre de Binance, calcula las 8 señales y ajusta dos libros simulados de $100 —uno siguiendo la estrategia, otro de referencia con 'mantener BTC+ETH'— con las mismas reglas de ejecución que tendría dinero real: comisión del 0,1%, tamaño mínimo de orden de $5 y pasos de cantidad de Binance. Un tercer libro 'ideal' corre en paralelo con precios de cierre puros, para medir si la práctica en vivo se parece a lo que predijo el estudio histórico. Todo se vuelca en un informe HTML autocontenido (sin backend: se reconstruye cada día desde archivos JSON) publicado en GitHub Pages, con el estado de los dos libros, una gráfica de su evolución, y una cuenta regresiva con 5 condiciones objetivas —duración mínima, cantidad de ajustes, qué tan cerca va la práctica del libro ideal, puntualidad de las revisiones del bot, y cero errores recientes— que deben cumplirse antes de considerar pasar a dinero real.",
      en: "The project was built in three phases with rules fixed in writing before seeing any results, so they couldn't be bent afterward to fit them. Phase 1 (historical study, 2017–2026, split into a design period and an untouched test period held back until the end): four hypotheses were tested against real Binance costs (commission + slippage). Three were discarded, with the numbers logged in the project's record: collecting the perpetual futures funding rate (it won in the design period but has compressed since 2025, also documented in public sources); a cycle strategy based on the MVRV percentile (it technically passed but only traded 2–4 times in 9 years — too small a sample to trust); and extending the winning strategy to the 10 largest cryptocurrencies of 2020 (it diluted returns compared to sticking with just BTC+ETH). Shorting the perpetual within the same trend strategy was also tried and dropped — it lost against buy-only in every variant tested. The one that did pass — beating the 11%-a-year reference rate (a peso term deposit) after costs, in both halves of the held-out test period, and even with its best month removed — is a trend-following strategy: the average of 8 signals (price above its 50, 100 and 200-day moving average; 20-day average above the 100-day one; direction over the last 4, 8 and 13 weeks; breakout above the 20-day high) on BTC and ETH, split evenly, buy-only, rebalancing whenever an asset's weight drifts 10 points from its target. Phase 2 (what's running now): a Python bot (standard library only, no dependencies) running on its own every day on GitHub Actions (previously a Windows task on my computer) pulls the Binance closing price, computes the 8 signals, and adjusts two simulated $100 books — one following the strategy, one as a 'hold BTC+ETH' benchmark — under the same execution constraints real money would face: 0.1% commission, a $5 minimum order size, and Binance's quantity steps. A third 'ideal' book runs in parallel on pure closing prices, to measure whether live practice matches what the historical study predicted. Everything feeds a self-contained HTML report (no backend — it's rebuilt every day from JSON files) published on GitHub Pages, showing both books' status, a chart of how they've moved, and a countdown with 5 objective conditions — minimum duration, number of adjustments made, how closely practice tracks the ideal book, how punctual the bot's reviews have been, and zero recent errors — that all have to be met before even considering a move to real money.",
    },
    stack: [
      "Python (solo librería estándar)",
      "API histórica de Binance",
      "GitHub Actions y GitHub Pages",
      "HTML/CSS generado a medida (sin backend)",
      "MVRV (CoinMetrics) e índice de miedo/codicia (Alternative.me)",
    ],
    result: {
      es: "Día 38 de la práctica de la etapa en curso (al 23 dic 2026): libro de tendencia en $99,82 (-0,2%) contra $78,49 (-21,5%) de mantener BTC+ETH. La estrategia está casi toda en efectivo porque ninguna de las 8 señales apunta al alza. La práctica se desvía 0,12 puntos de la simulación (tolerancia: 1,5) y lleva 0 errores en la última semana. Sigue siendo dinero simulado.",
      en: "Day 38 of the current practice stage (as of Dec 23, 2026): the trend book at $99.82 (-0.2%) versus $78.49 (-21.5%) for holding BTC+ETH. The strategy sits almost entirely in cash because none of the 8 signals points up. Live practice deviates 0.12 points from the simulation (tolerance: 1.5), with zero errors in the past week. It is still simulated money.",
    },
    flow: [
      { es: "GitHub Actions corre el bot solo, todos los días", en: "GitHub Actions runs the bot on its own, every day" },
      { es: "Descarga el cierre real de Binance y calcula las 8 señales de tendencia", en: "Pulls the real Binance close and computes the 8 trend signals" },
      { es: "Ajusta el libro simulado si el peso se desvía 10 puntos del objetivo", en: "Rebalances the simulated book if weight drifts 10 points from target" },
      { es: "Compara contra 'mantener BTC+ETH' y contra el libro ideal de precios de cierre", en: "Compares against 'hold BTC+ETH' and against the ideal closing-price book" },
      { es: "Reconstruye el informe HTML con el estado y la cuenta regresiva a dinero real", en: "Rebuilds the HTML report with status and the countdown to real money" },
    ],
  },
  {
    slug: "nerve-and-node",
    category: "agentes",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/salvacion-celular.jpg",
    gallery: [
      "/proyectos/media/salvacion-celular-1.jpg",
      "/proyectos/media/salvacion-celular-2.jpg",
      "/proyectos/media/salvacion-celular-3.jpg",
    ],
    title: {
      es: "Nerve & Node — un negocio de páginas web operado por un equipo de agentes de IA",
      en: "Nerve & Node — a website business run by a team of AI agents",
    },
    short: {
      es: "Para juntar la plata de un celular nuevo construí, con ayuda de IA, un negocio de verdad: encuentra negocios locales en Estados Unidos, Puerto Rico y Colombia con buenas reseñas en Google pero sin página, les diseña y publica una de verdad con su nombre y sus estrellas, y me prepara el mensaje para preguntarles si les gusta y la compran. Yo le dedico una hora al día; el resto lo hace un equipo de agentes de IA.",
      en: "To save up for a new phone, I built, with AI, an actual business: it finds local businesses across the US, Puerto Rico and Colombia with good Google reviews but no website, designs and publishes a real one using their own name and star rating, and preps the message asking whether they'd like to buy it. I spend one hour a day on it; a team of AI agents does the rest.",
    },
    problem: {
      es: "Necesitaba juntar USD 2.000 para un celular nuevo, trabajando tiempo completo en otra cosa y con solo una hora libre al día. Un trabajo extra tradicional no alcanzaba: hacía falta un negocio que generara ventas de verdad sin que yo tuviera que estar pendiente de él todo el día.",
      en: "I needed to raise $2,000 USD for a new phone while working full-time at something else, with only one spare hour a day. A regular side gig wasn't going to cut it — I needed a business that could produce real sales without me watching over it all day.",
    },
    approach: {
      es: "La idea: encontrar negocios locales con buenas reseñas en Google pero sin página, construirles la página antes de pedirles nada, y cambiar la pregunta de \"¿necesito una web?\" a \"¿me quedo con esta?\". Todo corre sobre Claude Code, con cuatro agentes especializados (buscador, redactor, revisor, vendedor) orquestados por comandos que ejecutan la rutina diaria completa: buscar candidatos, escribir y revisar cada ficha, publicarla y armar el panel de envíos. El buscador exploraba Google Maps con Chrome controlado por el agente; se migró a la API de Google Places (con un tope propio de 900 búsquedas al mes para quedar en el nivel gratuito) para filtrar sin gastar tokens de más, y Chrome quedó solo para leer reseñas, señales de dueño latino, e Instagram o Facebook de cada candidato. El generador de páginas arma cada sitio desde una ficha con 9 temas visuales según el tipo de negocio, 3 o 4 variantes de color extraídas del logo real del negocio y tres estilos de portada, en inglés y español, con un \"sello\" giratorio que muestra la calificación real de Google (las estrellas se llenan en la proporción exacta, nunca redondeadas) y reseñas siempre citadas textualmente. Un agente de control de calidad bloquea antes de publicar: frases de plantilla, estructuras típicas de texto hecho por IA (apoyado en una skill de copywriting externa de 216 mil instalaciones, verificada con tres escáneres de seguridad antes de instalarla), emojis, exceso de puntuación, reseñas mal citadas, bajo contraste y diseños repetidos entre negocios vecinos del mismo nicho. Cada demo se publica de verdad en Cloudflare Pages, con aviso de vista previa, antes de escribirle al dueño. El embudo de ventas vive en un panel que arma los mensajes de WhatsApp, Instagram, Facebook y correo listos para enviar con un clic, respetando topes diarios, horarios legales (TCPA en EE.UU., CAN-SPAM para correo, Ley 2300 en Colombia) y rotando nichos y ciudades para no parecer spam; al principio yo revisaba y enviaba uno por uno; desde noviembre un programa puede enviar los WhatsApp del día dentro de esos topes (está en pausa desde el 28 nov), y las respuestas las paso a Claude para que prepare el siguiente paso. El precio, la oferta y el idioma del primer mensaje (español con señal latina fuerte, inglés si no) se fueron ajustando con datos reales conforme llegaban las primeras respuestas, y cada decisión y su porqué quedan escritos en una bitácora que cualquier sesión nueva lee antes de seguir.",
      en: "The idea: find local businesses with good Google reviews but no website, build them the site before asking for anything, and turn the question from \"do I need a website?\" into \"do I want to keep this one?\". Everything runs on Claude Code, with four specialized agents (a finder, a writer, a reviewer, a closer) orchestrated by commands that run the full daily routine: find candidates, draft and review each page, publish it, and build the outreach panel. The finder started out browsing Google Maps through an agent-controlled Chrome; it moved to the Google Places API (capped at 900 searches a month to stay on the free tier) to filter candidates without burning tokens, leaving Chrome just for reading reviews, spotting Latino-owner signals, and checking each candidate's Instagram or Facebook. The page generator builds each site from a data file using 9 visual themes by business type, 3-4 color variants pulled from the business's real logo, and three cover styles, in English and Spanish, with a spinning \"seal\" showing the real Google rating (stars fill to the exact proportion, never rounded) and reviews always quoted verbatim. A quality-control agent blocks publication for: template phrasing, the usual tells of AI-written text (backed by an external copywriting skill with 216,000 installs, vetted with three security scanners before installing it), emoji, excess punctuation, misquoted reviews, low contrast, and designs repeated between neighboring businesses in the same niche. Every demo gets genuinely published to Cloudflare Pages, with a preview notice, before the owner ever gets a message. The sales funnel lives in a panel that drafts WhatsApp, Instagram, Facebook and email messages ready to send with one click, respecting daily send caps, legal sending hours (TCPA in the US, CAN-SPAM for email, Colombia's Law 2300), and rotating niches and cities so it never looks like spam; at first I reviewed and sent each one by hand; since November a script can send the day's WhatsApp messages within those caps (paused since Nov 28), and I pass replies back to Claude so it can prep the next step. Pricing, the offer, and the first message's language (Spanish with a strong Latino signal, English otherwise) kept getting tuned against real data as the first replies came in, and every decision and its reasoning gets logged so any new session can pick up exactly where it left off.",
    },
    stack: [
      "Claude Code (agentes + skills)",
      "Python",
      "Google Places API",
      "Chrome automatizado",
      "Cloudflare Pages",
      "WhatsApp / Instagram / Facebook / Gmail (envío manual)",
      "PayPal / Bre-B",
    ],
    result: {
      es: "Al 23 dic 2026 (día 80): 296 negocios contactados en Colombia y EE.UU., 16 respuestas (5%) y 0 ventas. La meta de USD 2.000 no se ha cumplido. La demo hecha antes del primer mensaje limitaba el volumen, así que en noviembre el método cambió a preguntar primero; el envío por WhatsApp está en pausa desde el 28 nov.",
      en: "As of Dec 23, 2026 (day 80): 296 businesses contacted in Colombia and the US, 16 replies (5%) and 0 sales. The $2,000 goal has not been met. Building the demo before the first message capped the volume, so in November the method switched to asking first; WhatsApp sending has been paused since Nov 28.",
    },
    flow: [
      { es: "El agente buscador encuentra negocios con buenas reseñas y sin web", en: "The finder agent spots businesses with good reviews and no website" },
      { es: "El agente redactor escribe la ficha y el generador arma la página con el tema del nicho", en: "The writer agent drafts the content and the generator builds the page in the niche's theme" },
      { es: "El agente revisor bloquea lo que suena a IA o tiene errores, antes de publicar", en: "The reviewer agent blocks anything that sounds AI-written or has errors, before publishing" },
      { es: "La página se publica de verdad en Cloudflare, con el nombre y las reseñas reales del negocio", en: "The page gets genuinely published on Cloudflare, with the business's real name and reviews" },
      { es: "El panel prepara los mensajes y el envío respeta topes diarios y horarios", en: "The panel drafts the messages and sending respects daily caps and hours" },
      { es: "Pego las respuestas en Claude y el agente vendedor prepara el siguiente paso", en: "I paste replies back to Claude and the closer agent preps the next step" },
    ],
  },
  {
    slug: "instagram-ai",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/instagram-ai.jpg",
    gallery: [
      "/proyectos/media/instagram-ai-1.jpg",
      "/proyectos/media/instagram-ai-2.jpg",
      "/proyectos/media/instagram-ai-3.jpg",
    ],
    title: {
      es: "Infraestructura multiagente que investiga, escribe, anima y publica reels",
      en: "A multi-agent pipeline that researches, writes, animates and publishes reels",
    },
    short: {
      es: "Un sistema que, a partir de un tema, investiga qué funciona de verdad en Instagram, escribe el guion, le pone voz y animación con muñequitos de palitos, y publica el video solo, todos los días, sin que yo tenga que grabar, editar ni estar pendiente — y sin gastar un dólar extra.",
      en: "A system that, starting from a topic, researches what's actually working on Instagram, writes the script, adds voice and stick-figure animation, and publishes the video on its own, every day, without me having to film, edit or watch over it — and without spending an extra dollar.",
    },
    problem: {
      es: "Hacer contenido bueno y constante para redes toma tiempo que no tenía: investigar qué funciona, escribir un guion que enganche, grabarlo o animarlo, ponerle voz y publicarlo a la hora correcta es trabajo de varias personas. Quería una cuenta de Instagram real, con contenido de calidad real, sin convertirme yo en el cuello de botella de cada video.",
      en: "Making good, consistent content for social media takes time I didn't have: researching what works, writing a hook that lands, recording or animating it, voicing it and publishing it at the right time is normally several people's job. I wanted a real Instagram account with genuinely good content, without becoming the bottleneck for every single video.",
    },
    approach: {
      es: "Es un sistema multiagente sobre Claude Code con 8 agentes especializados, cada uno con el modelo que le alcanza (Haiku para ejecutar y revisar, Sonnet para escribir y diseñar, Opus solo para la estrategia), encadenados en 10 pasos reproducibles desde un solo orquestador (/ig). El investigador usa Apify para encontrar perfiles referentes del tema por seguidores e interacción, y baja sus reels más atípicos; un analista le pide a Gemini que vea cada video (Claude nunca procesa fotogramas, solo lee el JSON corto que Gemini devuelve) y saca el gancho, la estructura y el estilo de cada uno. Con eso, un estratega en Opus arma un posicionamiento, pilares de contenido y 15-20 ideas con un banco de ganchos propio; un director de arte lee el logo y los colores de la marca y genera un sistema visual completo y replicable (paleta con tres variantes, tipografías, un personaje mascota, reglas de contraste). Ahí entra la parte más vistosa: un guionista en Opus convierte cada idea aprobada en un JSON de escenas (nunca copia frases de los referentes, solo su mecánica), y un motor de animación hecho en Remotion (React) lo renderiza sin diseñar nada a mano: muñequitos de palitos con 15 poses y 8 expresiones, diálogos con globos, diagramas cuyos nodos aparecen justo cuando la voz los nombra, capturas de la página web del negocio con zoom lento, listas, comparaciones y un CTA animado. La voz es una cadena con respaldo: primero un modelo de voz de Gemini (hay tres, cada uno con su propia cuota diaria gratis) con indicaciones de acento y tono, y si falla la pieza entera pasa a un motor local (Qwen3-TTS) para no depender de un solo proveedor; subtítulos palabra por palabra, música de fondo de Freesound elegida según la emoción de la escena (divertido, tenso, emotivo…) y efectos de sonido se agregan en capas automáticas. Un productor revisa una sola imagen de control por pieza en vez de ver el video completo, para no gastar tokens de más. Todo el sistema corre con presupuesto cero: niveles gratuitos de Apify, Gemini, edge-tts, Remotion, Cloudinary (hosting temporal, se borra tras publicar) y la API oficial de Instagram. La publicación final la hace una tarea de Windows programada —sin Claude— que solo sube lo que quedó en estado \"aprobado\", y un ciclo de métricas (guardados y compartidos, que pesan más que los likes) alimenta la siguiente tanda de ideas. Todo queda en archivos planos, así que cualquier sesión nueva retoma exactamente donde iba.",
      en: "It's a multi-agent system on Claude Code with 8 specialized agents, each running the model it actually needs (Haiku to execute and review, Sonnet to write and design, Opus only for strategy), chained through 10 reproducible steps from a single orchestrator (/ig). The researcher uses Apify to find reference profiles for the topic by followers and engagement, and pulls their most unusual reels; an analyst has Gemini actually watch each video (Claude never processes frames — it only reads the short JSON Gemini returns) and extracts the hook, structure and style of each one. From that, a strategist running on Opus builds a positioning, content pillars and 15-20 ideas with its own hook bank; an art director reads the brand's logo and colors and generates a full, replicable visual system (a palette with three variants, typefaces, a mascot character, contrast rules). That's where the most visible part kicks in: a scriptwriter on Opus turns each approved idea into a scene-by-scene JSON (never copying the references' lines, only their mechanics), and an animation engine built in Remotion (React) renders it with nothing designed by hand: stick figures with 15 poses and 8 expressions, speech-bubble dialogue, diagrams whose nodes appear exactly when the voice names them, slow-zoom screenshots of the business's real website, lists, comparisons and an animated CTA. The voice is a fallback chain: first a Gemini voice model (there are three, each with its own free daily quota) with accent and tone directions, and if it fails the entire piece falls back to a local engine (Qwen3-TTS) so nothing depends on a single provider; word-by-word captions, background music from Freesound picked by the scene's mood (funny, tense, emotional…) and sound effects all get layered in automatically. A producer reviews a single control image per piece instead of watching the full video, to save tokens. The whole system runs on a zero budget: free tiers of Apify, Gemini, edge-tts, Remotion, Cloudinary (temporary hosting, deleted after publishing) and the official Instagram API. The actual publishing is handled by a scheduled Windows task — no Claude involved — that only uploads what's marked \"approved,\" and a metrics loop (saves and shares, which outweigh likes) feeds the next batch of ideas. Everything lives in plain files, so any new session picks up exactly where it left off.",
    },
    stack: [
      "Claude Code (8 agentes + skills)",
      "Apify",
      "Gemini (visión + voz)",
      "Remotion (React)",
      "edge-tts / Qwen3-TTS",
      "Cloudinary",
      "API oficial de Instagram",
      "Freesound",
    ],
    result: {
      es: "Ya corre de punta a punta en la cuenta real @nerveandnode: al 23 dic 2026, 39 piezas publicadas (reels y carruseles) y 8 más ya renderizadas, con voz, animación, música y subtítulos generados sin tocar una cámara ni un editor, a costo $0. El alcance todavía es bajo (el reel más visto suma 169 vistas); las métricas, con guardados y compartidos antes que likes, alimentan la siguiente tanda de ideas.",
      en: "It already runs end to end on the real @nerveandnode account: as of Dec 23, 2026, 39 pieces published (reels and carousels) and 8 more already rendered, with voice, animation, music and captions generated without touching a camera or an editor, at $0 cost. Reach is still low (the most viewed reel has 169 views); the metrics, with saves and shares ahead of likes, feed the next batch of ideas.",
    },
    flow: [
      { es: "El investigador usa Apify para encontrar referentes y sus reels más atípicos del tema", en: "The researcher uses Apify to find reference accounts and their most unusual reels on the topic" },
      { es: "Un analista le pide a Gemini que vea cada video y saca el gancho y la estructura", en: "An analyst has Gemini watch each video and extracts the hook and structure" },
      { es: "El estratega en Opus propone posicionamiento, pilares y 15-20 ideas", en: "The Opus-powered strategist proposes positioning, pillars and 15-20 ideas" },
      { es: "El guionista convierte cada idea en un guion de escenas en JSON", en: "The scriptwriter turns each idea into a scene-by-scene JSON script" },
      { es: "El motor en Remotion anima palitos, diagramas y capturas con voz, música y subtítulos", en: "The Remotion engine animates stick figures, diagrams and screenshots with voice, music and captions" },
      { es: "Una tarea de Windows publica sola lo aprobado, y las métricas alimentan la siguiente tanda", en: "A Windows task publishes what's approved on its own, and the metrics feed the next batch" },
    ],
  },
  {
    slug: "product-profit-check",
    category: "analisis",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/product-profit-check.jpg",
    gallery: [
      "/proyectos/media/product-profit-check-1.jpg",
      "/proyectos/media/product-profit-check-2.jpg",
      "/proyectos/media/product-profit-check-3.jpg",
    ],
    title: {
      es: "Product Profit Check: calcula cuánto deja cada venta antes de invertir en publicidad",
      en: "Product Profit Check: work out what each sale leaves you before paying for ads",
    },
    short: {
      es: "Una calculadora en línea para quienes venden por internet. Escribes el precio y los costos de un artículo, y te indica si conviene anunciarlo.",
      en: "An online calculator for people who sell on the internet. Enter an item's price and costs, and it tells you whether it is worth advertising.",
    },
    problem: {
      es: "Un artículo puede venderse bien y aun así dejar pérdidas: el envío, las comisiones, las devoluciones y la publicidad salen del mismo precio. Muchos vendedores lo descubren después de haber pagado los anuncios.",
      en: "An item can sell well and still lose money: shipping, fees, refunds and ads all come out of the same price. Many sellers only find out after paying for the ads.",
    },
    approach: {
      es: "Es una aplicación web de un solo archivo, sin servidor ni cuentas: todos los cálculos se hacen en el navegador, los datos se guardan en ese mismo equipo y funciona sin conexión después de la primera carga. A partir del precio, los costos y el presupuesto de prueba calcula el margen, el costo máximo de publicidad por venta y el retorno mínimo que deben dar los anuncios. Con esas cifras y seis preguntas de riesgo aplica reglas fijas y da uno de tres resultados, siempre con la regla que lo decidió. Permite comparar hasta 10 artículos y probar escenarios, por ejemplo qué pasa si la publicidad sube 30 %. Una hoja de cálculo repite las mismas fórmulas y una prueba automática comprueba que las dos coincidan. La ficha de presentación usa Three.js: el precio es una barra en 3D y cada bloque mide lo que cuesta.",
      en: "It is a single-file web app with no server and no accounts: every calculation runs in the browser, data stays on that device, and it works offline after the first load. From the price, costs and test budget it works out the margin, the most you can pay in ads per sale and the minimum return those ads must bring. With those figures and six risk questions it applies fixed rules and gives one of three results, always naming the rule that decided it. You can compare up to 10 items and test scenarios, such as ad costs rising 30%. A spreadsheet repeats the same formulas, and an automated test checks that both agree. The product page uses Three.js: the price is a 3D bar, and each block is as wide as what it costs.",
    },
    stack: ["JavaScript", "HTML / CSS", "Service worker", "localStorage", "Python (openpyxl)", "Three.js", "Playwright + axe-core", "Whop"],
    result: {
      es: "Publicada en Whop por suscripción desde noviembre de 2026, en inglés, con una versión gratuita. Al 24 dic 2026 pasan sus 27 pruebas de fórmulas y de control de acceso. Aún no tiene ventas: el trabajo actual es conseguir socios que la recomienden.",
      en: "Live on Whop as a subscription since November 2026, in English, with a free version. As of Dec 24, 2026, its 27 formula and access-control tests pass. It has no sales yet: the current work is finding partners to recommend it.",
    },
    flow: [
      { es: "Escribes el precio, los costos y el presupuesto de prueba del artículo", en: "You enter the item's price, costs and test budget" },
      { es: "La calculadora resta cada costo y muestra cuánto queda para publicidad y ganancia", en: "The calculator subtracts each cost and shows what is left for ads and profit" },
      { es: "Aplica reglas fijas y explica cuál decidió el resultado", en: "It applies fixed rules and explains which one decided the result" },
      { es: "Comparas artículos y pruebas escenarios antes de pagar anuncios", en: "You compare items and test scenarios before paying for ads" },
    ],
  },
  {
    slug: "ugc-rate-desk",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/ugc-rate-desk.jpg",
    gallery: [
      "/proyectos/media/ugc-rate-desk-1.jpg",
      "/proyectos/media/ugc-rate-desk-2.jpg",
      "/proyectos/media/ugc-rate-desk-3.jpg",
    ],
    title: {
      es: "UGC Rate Desk: calcula cuánto cobrar por un video y por los derechos de uso",
      en: "UGC Rate Desk: work out what to charge for a video and its usage rights",
    },
    short: {
      es: "Una aplicación web para creadores de contenido UGC, es decir, quienes graban videos por encargo para marcas. Calcula la tarifa, redacta la propuesta y sigue cada negociación hasta el pago.",
      en: "A web app for UGC creators, the people who film videos for brands. It works out the rate, drafts the pitch and tracks every deal through to payment.",
    },
    problem: {
      es: "Una marca que quiere usar un video como anuncio durante 90 días no pide lo mismo que una que solo lo publica en sus redes. Quien empieza suele cobrar solo por grabar, porque no sabe cuánto valen los derechos ni cómo explicarlos.",
      en: "A brand that wants to run a video as an ad for 90 days is not asking for the same thing as one that only posts it. People starting out often charge only for filming, because they don't know what the rights are worth or how to explain them.",
    },
    approach: {
      es: "Es un solo archivo HTML que funciona sin conexión y sin cuentas. Un motor de tarifas separa el valor del video y el de cada derecho (publicidad paga, anuncios desde la cuenta del creador, exclusividad, urgencia) y entrega tres cifras: la mínima, la sugerida y la primera propuesta. Los porcentajes se pueden modificar y sus fuentes están documentadas. Con la misma información redacta un correo de propuesta y dos mensajes de seguimiento, con versiones para siete sectores, y sigue cada negociación en seis etapas con recordatorios. La aplicación y la calculadora gratuita usan el mismo motor; una hoja de cálculo repite sus fórmulas, y una prueba automática comprueba que coincidan. La ficha de presentación usa Three.js: el video lleva detrás una lámina por cada derecho, tan gruesa como lo que cuesta.",
      en: "It is a single HTML file that works offline, with no accounts. A pricing engine separates the value of the video from each right (paid ads, ads run from the creator's account, exclusivity, rush delivery) and returns three figures: the minimum, the suggested rate and the opening quote. The percentages can be edited and their sources are documented. From the same information it drafts a pitch email and two follow-ups, with versions for seven niches, and sorts deals into six stages with reminders. The app and the free calculator share one engine; a spreadsheet repeats its formulas, and an automated test checks that they match. The product page uses Three.js: behind the video stands one sheet per right, as thick as what it costs.",
    },
    stack: ["JavaScript", "HTML / CSS", "localStorage", "Vite", "Cloudflare Workers", "Python (openpyxl)", "Three.js", "Playwright + axe-core", "Whop"],
    result: {
      es: "Publicada en Whop por suscripción desde noviembre de 2026, en inglés, con una calculadora gratuita. Al 24 dic 2026 pasan sus 62 pruebas unitarias. Aún no tiene ventas: el trabajo actual es darla a conocer entre educadores y comunidades de creadores.",
      en: "Live on Whop as a subscription since November 2026, in English, with a free calculator. As of Dec 24, 2026, its 62 unit tests pass. It has no sales yet: the current work is introducing it to educators and creator communities.",
    },
    flow: [
      { es: "Describes el video y marcas los derechos que pide la marca", en: "You describe the video and tick the rights the brand is asking for" },
      { es: "La aplicación calcula el mínimo, la tarifa sugerida y la primera propuesta", en: "The app works out the minimum, suggested and opening rates" },
      { es: "Explica cada cobro con una frase lista para enviar", en: "It explains each charge with a sentence ready to send" },
      { es: "Redacta la propuesta y los mensajes de seguimiento", en: "It drafts the pitch and the follow-up messages" },
      { es: "Sigue cada negociación desde el primer contacto hasta el pago", en: "It tracks each deal from first contact to payment" },
    ],
  },
  {
    slug: "objection-gym",
    category: "agentes",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/objection-gym.jpg",
    gallery: [
      "/proyectos/media/objection-gym-1.jpg",
      "/proyectos/media/objection-gym-2.jpg",
      "/proyectos/media/objection-gym-3.jpg",
    ],
    title: {
      es: "Objection Gym: practica cómo responder objeciones antes de tu próxima llamada de ventas",
      en: "Objection Gym: practice handling objections before your next sales call",
    },
    short: {
      es: "Un simulador para quienes venden por llamada. Escoges qué responder, el comprador reacciona y el simulador califica tu respuesta.",
      en: "A simulator for people who sell over the phone. You pick a reply, the buyer reacts and the simulator scores your answer.",
    },
    problem: {
      es: "«Está muy caro» o «lo tengo que pensar» aparecen en plena llamada, sin tiempo para buscar una buena respuesta. Practicar exige un compañero disponible, y equivocarse con un comprador real cuesta la venta.",
      en: "\"It's too expensive\" or \"I need to think about it\" come up mid-call, with no time to look for a good answer. Practicing takes an available partner, and getting it wrong with a real buyer costs the sale.",
    },
    approach: {
      es: "Es una aplicación web sin servidor ni cuentas que funciona sin conexión. Trae 42 llamadas de cuatro sectores, escritas como historias con ramas en el lenguaje ink: cada respuesta provoca una reacción distinta y puede terminar la llamada. No hay una IA contestando en vivo; las reacciones están escritas de antemano, y por eso el puntaje es siempre el mismo para la misma respuesta. Cada opción recibe puntos en empatía, diagnóstico, manejo de la objeción y siguiente paso, y al final aparece un puntaje de 0 a 100 con lo primero que conviene corregir. Un programa recorre todos los caminos posibles para comprobar que ninguno quede cortado. El audio opcional del comprador se generó con Kokoro, un modelo de voz abierto. La ficha de presentación usa Three.js: cuatro medidores de luces en 3D cambian con cada respuesta.",
      en: "It is a web app with no server and no accounts that works offline. It comes with 42 calls across four industries, written as branching stories in the ink language: each reply triggers a different reaction and may end the call. There is no live AI answering; the reactions are written in advance, so the same reply always gets the same score. Each option earns points for empathy, diagnosis, objection handling and next step, and the call ends with a score from 0 to 100 and the first thing to fix. A program walks every possible path to check that none is cut short. The buyer's optional audio was generated with Kokoro, an open voice model. The product page uses Three.js: four 3D light meters change with every reply.",
    },
    stack: ["JavaScript", "ink / inkjs", "HTML / CSS", "Kokoro-82M (voz)", "Vite", "Cloudflare Workers", "Three.js", "Playwright + axe-core", "Whop"],
    result: {
      es: "Publicado en Whop por suscripción desde noviembre de 2026, en inglés, con un ejercicio gratuito. Al 24 dic 2026 pasan sus 46 pruebas automáticas. Aún no tiene ventas, y el contenido no lo ha revisado un vendedor profesional.",
      en: "Live on Whop as a subscription since November 2026, in English, with a free drill. As of Dec 24, 2026, its 46 automated tests pass. It has no sales yet, and the content has not been reviewed by a professional salesperson.",
    },
    flow: [
      { es: "Escoges una llamada por sector, tipo de trabajo u objeción", en: "You choose a call by industry, role or objection" },
      { es: "El comprador plantea su duda y escoges qué responder", en: "The buyer raises a concern and you pick a reply" },
      { es: "El simulador muestra los puntos y cuál era una mejor opción", en: "The simulator shows your points and what a better option was" },
      { es: "Al terminar indica qué criterio corregir primero", en: "At the end it points out which skill to fix first" },
    ],
  },
  {
    slug: "cuna-de-nodos",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/cuna-de-nodos.jpg",
    title: {
      es: "Cuna de Nodos: una red de contactos para seguir conectados al terminar un curso",
      en: "Cuna de Nodos: a contact network to stay connected after a course ends",
    },
    short: {
      es: "Una plataforma web para egresados de la Beca SER ANDI, un programa de formación en inteligencia artificial de la ANDI operado por la Universidad EAFIT. Reúne a quienes tienen empresa y a quienes buscan trabajo, y les permite escribirse sin publicar su teléfono.",
      en: "A web platform for graduates of Beca SER ANDI, an artificial intelligence training program by ANDI, a Colombian business association, run by Universidad EAFIT. It brings together people who run a business and people looking for work, and lets them write to each other without publishing their phone number.",
    },
    problem: {
      es: "Cuando termina un curso, los contactos quedan repartidos en chats que se dejan de leer. Quien busca empleo no sabe qué empresas nacieron en su mismo grupo, y quien tiene una empresa no sabe a quién podría contratar.",
      en: "When a course ends, contacts are left scattered across chats nobody reads anymore. Someone looking for a job doesn't know which businesses came out of their own group, and a business owner doesn't know who they could hire.",
    },
    approach: {
      es: "Es una aplicación en Next.js 14 con Prisma y PostgreSQL. Se entra solo por invitación, y cada cuenta tiene uno de cuatro roles: emprendedor, empleable, institución o administrador. Hay un directorio de empresas y otro de talento. Para escribirle a alguien se envía una solicitud, y la conversación se abre solo si la otra persona acepta; antes hay que completar el perfil propio. La institución ve métricas y con quién se conecta cada persona, pero no el contenido de los mensajes. El administrador puede activar una vista resumida para invitados, pensada para ferias. Se construyó con Claude Code a partir de una especificación escrita para cada módulo.",
      en: "It is a Next.js 14 application with Prisma and PostgreSQL. Access is by invitation only, and each account has one of four roles: entrepreneur, job seeker, institution or administrator. There is one directory of companies and another of talent. To write to someone you send a request, and the conversation opens only if the other person accepts; you must complete your own profile first. The institution sees metrics and who is connecting with whom, but not the content of the messages. The administrator can turn on a summary view for guests, designed for fairs. It was built with Claude Code from a written specification for each module.",
    },
    stack: ["Next.js 14", "React 18", "TypeScript", "Prisma 6", "PostgreSQL (Supabase)", "NextAuth v5", "Tailwind CSS", "Vitest", "Playwright", "Vercel", "Claude Code"],
    result: {
      es: "En línea desde septiembre de 2026 como iniciativa independiente: no es un producto oficial de la ANDI ni de EAFIT. Tiene construidos sus siete módulos. Al 26 dic 2026 pasan sus 43 pruebas unitarias. Aún no hay cifras de uso que permitan decir cuántas conexiones ha generado.",
      en: "Online since September 2026 as an independent initiative: it is not an official product of ANDI or EAFIT. Its seven modules are built. As of Dec 26, 2026, its 43 unit tests pass. There are no usage figures yet to say how many connections it has created.",
    },
    flow: [
      { es: "La persona recibe una invitación y crea su cuenta", en: "The person receives an invitation and creates an account" },
      { es: "Completa su perfil o el de su empresa", en: "They complete their profile or their company's" },
      { es: "Busca en los directorios de empresas y de talento", en: "They search the company and talent directories" },
      { es: "Envía una solicitud con un primer mensaje", en: "They send a request with a first message" },
      { es: "Si la otra persona acepta, se abre la conversación", en: "If the other person accepts, the conversation opens" },
    ],
  },
  {
    slug: "ia-para-ejecutivos",
    category: "agentes",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/ia-para-ejecutivos.jpg",
    gallery: [
      "/proyectos/media/ia-para-ejecutivos-1.jpg",
      "/proyectos/media/ia-para-ejecutivos-2.jpg",
      "/proyectos/media/ia-para-ejecutivos-3.jpg",
    ],
    title: {
      es: "IA para Ejecutivos: una página donde cada cliente arma su curso y ve el precio al instante",
      en: "IA para Ejecutivos: a page where each client builds their course and sees the price instantly",
    },
    short: {
      es: "La página de mi curso individual de inteligencia artificial para directivos. Cada persona elige su situación, suma o quita sesiones y ve de inmediato las horas y el valor.",
      en: "The page for my one-on-one artificial intelligence course for executives. Each person picks their situation, adds or removes sessions, and immediately sees the hours and the price.",
    },
    problem: {
      es: "Pedir información de un curso a la medida suele terminar en una llamada y varios correos antes de conocer el precio. Para alguien con la agenda llena, eso basta para dejarlo para después.",
      en: "Asking about a custom course often means a call and several emails before you learn the price. For someone with a full calendar, that is enough to put it off.",
    },
    approach: {
      es: "Es un sitio estático en Astro y TypeScript. Las 31 sesiones, las cuatro rutas, las tarifas y las condiciones viven en un solo archivo JSON, así que el contenido y los precios se cambian sin tocar el código. El configurador suma las sesiones según su tipo y duración, aplica el recargo si asisten dos o tres personas y calcula el anticipo y las semanas. Son reglas fijas: no hay una IA decidiendo el precio. La selección cabe en un enlace, lo que permite enviarle a alguien una propuesta ya armada, y también se descarga en PDF. La solicitud sale por WhatsApp o correo y queda registrada en una hoja de Google Sheets. La página se diseñó y programó con Claude Code.",
      en: "It is a static site in Astro and TypeScript. The 31 sessions, four routes, rates and terms live in a single JSON file, so content and prices change without touching the code. The configurator adds up sessions by type and length, applies a surcharge when two or three people attend, and works out the deposit and the number of weeks. These are fixed rules: no AI decides the price. The selection fits in a link, which makes it possible to send someone a ready-made proposal, and it can also be downloaded as a PDF. The request goes out by WhatsApp or email and is logged in a Google Sheet. The page was designed and coded with Claude Code.",
    },
    stack: ["Astro 5", "TypeScript", "Tailwind CSS 4", "JSON", "Google Apps Script", "Google Sheets", "Vercel", "Claude Code"],
    result: {
      es: "Publicada en diciembre de 2026, en español. Aún no tiene testimonios, y la página no inventa ninguno: esa sección aparece solo cuando haya uno real.",
      en: "Live since December 2026, in Spanish. It has no testimonials yet, and the page does not make any up: that section appears only once there is a real one.",
    },
    flow: [
      { es: "La persona elige la situación con la que se identifica", en: "The person picks the situation they identify with" },
      { es: "La página propone una ruta de sesiones", en: "The page suggests a route of sessions" },
      { es: "Suma o quita sesiones y ve cambiar las horas y el valor", en: "They add or remove sessions and watch the hours and price change" },
      { es: "Propone días y horario", en: "They suggest days and times" },
      { es: "Envía la solicitud por WhatsApp o correo, o descarga la propuesta", en: "They send the request by WhatsApp or email, or download the proposal" },
    ],
  },
  {
    slug: "yerbateria",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/yerbateria.jpg",
    gallery: [
      "/proyectos/media/yerbateria-1.jpg",
      "/proyectos/media/yerbateria-2.jpg",
      "/proyectos/media/yerbateria-3.jpg",
    ],
    title: {
      es: "Yerbatería: plantas medicinales de Colombia, con la fuente de cada dato",
      en: "Yerbatería: medicinal plants of Colombia, with a source for every fact",
    },
    short: {
      es: "Una aplicación privada, de uso familiar, para buscar una planta o una molestia y ver cómo se prepara la receta y cuándo no usarla. Funciona sin internet.",
      en: "A private app for family use: look up a plant or an ailment and see how the remedy is prepared and when not to use it. It works offline.",
    },
    problem: {
      es: "Los remedios caseros pasan de boca en boca, sin decir de dónde salen ni a quién le pueden hacer daño. La información seria existe, pero está repartida entre libros y listados técnicos difíciles de consultar desde la cocina.",
      en: "Home remedies pass from person to person, with no word on where they come from or who they could harm. Serious information exists, but it is spread across books and technical lists that are hard to use in the kitchen.",
    },
    approach: {
      es: "Es una aplicación web instalable hecha con React 19, Vite y TypeScript. Un proceso automático extrae los datos de las fuentes, los valida contra un esquema y arma un catálogo que se guarda en el teléfono. Las indicaciones, dosis y precauciones se copian literales, cada dato lleva su cita y lo que no tiene fuente no entra. Varios agentes de Claude Code trabajaron por tareas separadas: unos construían, otros organizaban el contenido y otros lo auditaban contra las fuentes. La base es el libro «Plantas medicinales y otros recursos naturales aprobados en Colombia con fines terapéuticos», de Ramiro Fonnegra Gómez (Editorial Universidad de Antioquia, 2023), junto con los listados del Invima y el Vademécum colombiano de plantas medicinales. Las láminas del libro son de Consuelo García Ríos, Gloria María Mora González, Ana Cristina Pareja Galeano, Adriana María Sanín Escobar y Diego Armando Zapata Zapata; otras 19 ilustraciones se hicieron con IA y están señaladas en la aplicación.",
      en: "It is an installable web app built with React 19, Vite and TypeScript. An automated process extracts the data from the sources, validates it against a schema and builds a catalog stored on the phone. Indications, doses and precautions are copied word for word, every fact carries its citation, and anything without a source is left out. Several Claude Code agents worked on separate tasks: some built, others organized the content and others audited it against the sources. It is based on the book \"Plantas medicinales y otros recursos naturales aprobados en Colombia con fines terapéuticos\" by Ramiro Fonnegra Gómez (Editorial Universidad de Antioquia, 2023), along with the lists from Invima, Colombia's drug and food regulator, and the Vademécum colombiano de plantas medicinales. The book's plates are by Consuelo García Ríos, Gloria María Mora González, Ana Cristina Pareja Galeano, Adriana María Sanín Escobar and Diego Armando Zapata Zapata; another 19 illustrations were made with AI and are labeled as such in the app.",
    },
    stack: ["React 19", "Vite", "TypeScript", "Tailwind CSS v4", "MiniSearch", "IndexedDB", "zod", "Vitest", "Playwright", "Vercel", "Claude Code"],
    result: {
      es: "Al 26 dic 2026 reúne 156 especies y 199 afecciones en 17 grupos. Es de uso privado, por eso aquí no hay enlace para abrirla. No reemplaza la consulta médica. El texto y las láminas del libro son © de Ramiro Fonnegra Gómez y la Editorial Universidad de Antioquia.",
      en: "As of Dec 26, 2026, it covers 156 species and 199 ailments in 17 groups. It is for private use, so there is no link to open it here. It does not replace medical advice. The book's text and plates are © Ramiro Fonnegra Gómez and Editorial Universidad de Antioquia.",
    },
    flow: [
      { es: "Buscas una planta o una molestia", en: "You search for a plant or an ailment" },
      { es: "La aplicación muestra las opciones y qué respaldo tiene cada una", en: "The app shows the options and what supports each one" },
      { es: "Revisas las precauciones", en: "You check the precautions" },
      { es: "Sigues la receta paso a paso, con temporizador", en: "You follow the recipe step by step, with a timer" },
    ],
  },
  {
    slug: "poker-tutor",
    category: "analisis",
    color: "cyan",
    ctaType: "tester",
    image: "/proyectos/poker-tutor.jpg",
    gallery: [
      "/proyectos/media/poker-tutor-1.jpg",
      "/proyectos/media/poker-tutor-2.jpg",
      "/proyectos/media/poker-tutor-3.jpg",
      "/proyectos/media/poker-tutor-4.jpg",
      "/proyectos/media/poker-tutor-5.jpg",
      "/proyectos/media/poker-tutor-6.jpg",
    ],
    title: {
      es: "Poker Tutor: aprende póker comparando tus decisiones con las de los mejores",
      en: "Poker Tutor: learn poker by comparing your decisions with those of the best",
    },
    short: {
      es: "Una aplicación en español para aprender Texas Hold'em desde cero, sin dinero real. Busco personas mayores de 18 años, con celular Android, para probarla antes de publicarla en Google Play. Si quieres participar, escríbeme por LinkedIn.",
      en: "An app in Spanish for learning Texas Hold'em from scratch, with no real money. I'm looking for people over 18 with an Android phone to test it before it launches on Google Play. If you'd like to take part, message me on LinkedIn.",
    },
    problem: {
      es: "En el póker puedes decidir bien y perder la mano, o decidir mal y ganarla. Por eso el resultado engaña a quien empieza: no le dice si jugó bien. Y las probabilidades explican solo una parte, porque los mejores jugadores a veces se apartan de ellas.",
      en: "In poker you can decide well and lose the hand, or decide badly and win it. That makes the result misleading for beginners: it doesn't tell them whether they played well. And the odds explain only part of it, because the best players sometimes depart from them.",
    },
    approach: {
      es: "Nació como un proyecto académico de aprendizaje automático, en cuatro versiones. La primera red neuronal acertaba el 92,9 % de las decisiones, una cifra demasiado buena: los datos le mostraban información posterior a la jugada. Al corregir ese error bajó a 64,9 %. Con 440.249 manos y más variables llegó a 73,8 % y dejó de mejorar, porque no veía las cartas de cada jugador. La versión final aprendió de 10.000 manos con todas las cartas visibles, publicadas por Brown y Sandholm en Science (2019), y acierta el 87,4 %; una regla simple llega al 69,3 %. Esa red cabe en unos 700 KB y funciona dentro del teléfono, sin internet. La aplicación tiene tres partes: un curso de 66 lecciones, partidas contra cinco rivales que deciden con la misma red, y un repaso de manos reales. Después de cada decisión muestra dos lecturas: la probabilidad de ganar y lo que harían los mejores. Es una guía para aprender, no la jugada perfecta. Se construyó con Claude Code; la mesa, las fichas y los personajes son imágenes hechas con IA, y las cartas son Vectorized Playing Cards 3.2, de Chris Aguilar (LGPL 3.0).",
      en: "It began as an academic machine learning project, in four versions. The first neural network got 92.9% of decisions right, a figure too good to be true: the data was showing it information from after the play. Fixing that error brought it down to 64.9%. With 440,249 hands and more variables it reached 73.8% and stopped improving, because it couldn't see each player's cards. The final version learned from 10,000 hands with every card visible, published by Brown and Sandholm in Science (2019), and gets 87.4% right; a simple rule reaches 69.3%. That network takes up about 700 KB and runs on the phone, offline. The app has three parts: a 66-lesson course, games against five opponents that decide with the same network, and a review of real hands. After each decision it shows two readings: the odds of winning and what the best would do. It is a guide for learning, not the perfect play. It was built with Claude Code; the table, chips and characters are AI-generated images, and the cards are Vectorized Playing Cards 3.2 by Chris Aguilar (LGPL 3.0).",
    },
    stack: ["Python", "TensorFlow / Keras", "scikit-learn", "ONNX Runtime Web", "React 19", "TypeScript", "Vite", "GSAP", "Capacitor (Android)", "Vitest", "Claude Code"],
    result: {
      es: "Al 26 dic 2026 pasan sus 214 pruebas automáticas y la versión para Android funciona en un emulador. Falta probarla en celulares reales, y para eso es el grupo de prueba: Google Play pide al menos 12 personas inscritas durante 14 días seguidos. No permite apostar ni ganar dinero.",
      en: "As of Dec 26, 2026, its 214 automated tests pass and the Android version runs in an emulator. It still has to be tested on real phones, which is what the test group is for: Google Play asks for at least 12 people enrolled for 14 days in a row. It does not allow betting or winning money.",
    },
    flow: [
      { es: "Aprendes una idea en una lección corta", en: "You learn one idea in a short lesson" },
      { es: "Juegas una mano contra cinco rivales", en: "You play a hand against five opponents" },
      { es: "Decides antes de ver cualquier pista", en: "You decide before seeing any hint" },
      { es: "La aplicación compara tu decisión con las probabilidades y con los mejores", en: "The app compares your decision with the odds and with the best players" },
      { es: "Repasas manos reales, jugada por jugada", en: "You review real hands, play by play" },
    ],
  },
  {
    slug: "margarita",
    category: "agentes",
    color: "amber",
    ctaType: "specific",
    image: "/proyectos/margarita.jpg",
    gallery: [
      "/proyectos/media/margarita-1.jpg",
      "/proyectos/media/margarita-2.jpg",
      "/proyectos/media/margarita-3.jpg",
    ],
    title: {
      es: "Margarita: agenda, historia clínica y cobros para psicólogos independientes",
      en: "Margarita: scheduling, clinical records and payments for independent psychologists",
    },
    short: {
      es: "Una aplicación web para psicólogos que atienden por su cuenta en Colombia. Reúne en un solo lugar las citas, la historia clínica, los consentimientos y los pagos.",
      en: "A web app for psychologists in private practice in Colombia. It brings appointments, clinical records, consent forms and payments together in one place.",
    },
    problem: {
      es: "Quien atiende por su cuenta también es su propia secretaria: agenda en un sitio, guarda notas en otro, pide firmas en papel y persigue pagos por chat. Y la historia clínica es información delicada que no debería estar repartida así.",
      en: "Anyone in private practice is also their own secretary: scheduling in one place, keeping notes in another, asking for signatures on paper and chasing payments over chat. And a clinical record is sensitive information that should not be scattered like that.",
    },
    approach: {
      es: "Es una aplicación en Next.js y TypeScript, preparada para funcionar en Cloudflare Workers con una base PostgreSQL. Los pacientes reservan sin crear una cuenta y firman los consentimientos con un código. Las notas clínicas se guardan cifradas, y una nota firmada no se puede cambiar: las correcciones quedan como aclaraciones con fecha. Cada psicólogo ve solo sus datos, entra con verificación en dos pasos y cada acción queda en un registro. También aplica escalas clínicas con gráfica de evolución y permite reservar consultorios por horas. WhatsApp y la IA que redacta un borrador de la nota después de la consulta están detrás de adaptadores, para poder cambiar de proveedor. La construyó Claude Code, con un agente que coordina y otros que hacen cada parte.",
      en: "It is a Next.js and TypeScript app, prepared to run on Cloudflare Workers with a PostgreSQL database. Patients book without creating an account and sign consent forms with a code. Clinical notes are stored encrypted, and a signed note cannot be changed: corrections are added as dated clarifications. Each psychologist sees only their own data, signs in with two-step verification, and every action is logged. It also runs clinical scales with a progress chart and lets professionals book consulting rooms by the hour. WhatsApp and the AI that drafts the note after a session sit behind adapters, so the provider can be changed. It was built by Claude Code, with one agent coordinating and others doing each part.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "PostgreSQL", "Cloudflare Workers (OpenNext)", "pdf-lib", "Vitest", "Claude Code"],
    result: {
      es: "Al 21 dic 2026 está construida la primera etapa, con 268 pruebas automáticas aprobadas. Funciona con pacientes ficticios y se está validando con psicólogos. Aún no está publicada: WhatsApp y la IA funcionan simulados, y falta la revisión legal.",
      en: "As of Dec 21, 2026, the first stage is built, with 268 automated tests passing. It runs with fictional patients and is being validated with psychologists. It is not live yet: WhatsApp and the AI are simulated, and the legal review is pending.",
    },
    flow: [
      { es: "El paciente reserva y recibe el recordatorio", en: "The patient books and receives a reminder" },
      { es: "Firma el consentimiento con un código", en: "They sign the consent form with a code" },
      { es: "El psicólogo registra y firma la nota clínica", en: "The psychologist writes and signs the clinical note" },
      { es: "Aplica una escala y ve la evolución", en: "They run a scale and see the progress" },
      { es: "Aprueba el comprobante de pago", en: "They approve the payment receipt" },
    ],
  },
  {
    slug: "arepapp",
    category: "agentes",
    color: "cyan",
    ctaType: "specific",
    image: "/proyectos/arepapp.jpg",
    gallery: [
      "/proyectos/media/arepapp-1.jpg",
      "/proyectos/media/arepapp-2.jpg",
      "/proyectos/media/arepapp-3.jpg",
    ],
    title: {
      es: "Arepapp: pedidos y cobros para una venta de arepas de barrio",
      en: "Arepapp: orders and payments for a neighborhood arepa seller",
    },
    short: {
      es: "Los vecinos ven si hay arepas y piden desde el celular, sin crear una cuenta. Quien vende sabe qué entregar, quién le debe y cuánto comprar.",
      en: "Neighbors see whether there are arepas and order from their phones, without creating an account. The seller knows what to deliver, who owes money and how much to buy.",
    },
    problem: {
      es: "Cuando los pedidos llegan por WhatsApp, se pierden entre los mensajes. Al final del día hay que buscar en el chat quién pidió, cuántos paquetes, quién ya pagó y cuántos hay que comprar para la próxima entrega.",
      en: "When orders arrive over WhatsApp, they get lost among the messages. At the end of the day you have to search the chat for who ordered, how many packs, who has paid and how many to buy for the next delivery.",
    },
    approach: {
      es: "Tiene dos partes. La vitrina muestra el precio y si hay arepas hoy, si se reciben encargos para una fecha o si están agotadas; el vecino pide y, si quiere, avisa por WhatsApp con un mensaje ya escrito. El panel, protegido con contraseña y pensado para usarse desde el celular, reúne lo que hay que entregar, lo que falta por cobrar y los paquetes que se deben comprar en la fábrica. El pago y la entrega se marcan por separado, porque muchas veces no ocurren al mismo tiempo, y cambiar un precio no altera los pedidos ya anotados. También puede enviar un aviso al celular cuando entra un pedido, sin mostrar los datos de quien compra. Está pensada para funcionar con los planes gratuitos de Netlify y Neon. La construyó Claude Code, con un agente que coordina y otros que hacen cada parte.",
      en: "It has two parts. The storefront shows the price and whether there are arepas today, whether orders are open for a given date, or whether they are sold out; the neighbor places an order and can also send a ready-written WhatsApp message. The dashboard, password-protected and designed to be used from a phone, brings together what has to be delivered, what is still owed and how many packs to buy from the factory. Payment and delivery are marked separately, because they often don't happen at the same time, and changing a price doesn't alter orders already placed. It can also send a phone notification when an order comes in, without showing the buyer's details. It is designed to run on the free plans of Netlify and Neon. It was built by Claude Code, with one agent coordinating and others doing each part.",
    },
    stack: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL (Neon)", "Netlify", "PWA", "Web Push", "Claude Code"],
    result: {
      es: "Al 26 dic 2026 hay una versión de muestra en línea, con precios y pedidos de ejemplo. Todavía no se usa con pedidos reales, y el nombre es provisional.",
      en: "As of Dec 26, 2026, a sample version is online, with example prices and orders. It is not yet used with real orders, and the name is provisional.",
    },
    flow: [
      { es: "Quien vende marca si hay arepas o cuándo llegan", en: "The seller marks whether there are arepas or when they arrive" },
      { es: "El vecino pide desde el celular", en: "The neighbor orders from their phone" },
      { es: "El pedido queda anotado en el panel", en: "The order is recorded in the dashboard" },
      { es: "El panel suma cuántos paquetes comprar", en: "The dashboard adds up how many packs to buy" },
      { es: "Se marca la entrega y el pago", en: "Delivery and payment are marked" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
