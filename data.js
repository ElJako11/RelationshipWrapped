/**
 * ============================================================
 *  CONFIGURACIÓN DE "SWEET HOME: NUESTRO 2026 WRAPPED"
 * ============================================================
 *  Aquí puedes editar TODOS los textos, fechas, fotos y música
 *  en un solo lugar sin tocar el resto del código.
 *
 *  CONSEJO PARA FOTOS:
 *  Crea una carpeta llamada "images" junto a index.html y guarda
 *  tus fotos ahí (ej: images/rio.jpg). Si una imagen aún no existe,
 *  la app mostrará automáticamente un placeholder visual bonito.
 */

const CONFIG = {
  // ----------------------------------------------------------
  // AUDIO DE FONDO
  // ----------------------------------------------------------
  audio: {
    // Reemplaza por la ruta local (ej: './musica.mp3') o un enlace directo MP3
    src: './musica.mp3',
    title: 'Sweet Home Playlist',
    volume: 0.45,
  },

  // ----------------------------------------------------------
  // PANTALLA 1: APERTURA
  // ----------------------------------------------------------
  intro: {
    titleLine1: 'Sweet Home:',
    titleLine2: 'Nuestro 2026 Wrapped',
    recipientLabel: 'Para',
    recipientName: 'Isabel Rangel',
    recipientSub: '(el amor de mi vida)',
    buttonText: 'Empezar',
    hint: 'Toca los lados o desliza para navegar',
  },

  // ----------------------------------------------------------
  // PANTALLA 2: EL TIEMPO JUNTOS
  // ----------------------------------------------------------
  timeTogether: {
    title: 'Nuestro tiempo en números',
    subtitle: 'Desde 01/05/23, cada segundo ha contado.',
    // Fecha exacta para el modo dinámico (YYYY-MM-DDTHH:MM:SS)
    startDateISO: '2023-05-01T00:00:00',
    // false = usa los valores fijos exactos de abajo
    // true  = calcula y actualiza los números en tiempo real desde startDateISO
    useLiveCounter: false,
    fixedValues: {
      yearsLabel: '3 años y 7 meses',
      months: 43,
      days: 1310,
      hours: 31440,
      minutes: 1886400,
      seconds: 113184000,
    },
    closingQuote:
      'Y apenas estamos empezando... Queda mucho camino por delante para nosotros.',
  },

  // ----------------------------------------------------------
  // PANTALLA 3: TOP 3 PLANES DEL AÑO
  // ----------------------------------------------------------
  topPlans: {
    title: 'Nuestros 3 mejores planes de 2026',
    items: [
      {
        rank: '#1',
        title: 'Salida al Río',
        date: '02/08/2026',
        quote:
          'Uno de los mejores días de mi vida, y uno muy esperado por ambos. Disfruté mucho contigo esta experiencia tan diferente para mí',
      },
      {
        rank: '#2',
        title: 'Encendido del arbolito',
        date: '14/11/2026',
        quote:
          'Recordaré siempre verte grabando el video y abrazandome mientras los fuegos artificiales sonaban',
      },
      {
        rank: '#3',
        title: 'Bazar navideño',
        date: '27/11/2026',
        quote:
          'Fue un bazar muy bonito, destaco lo tierna que te veías comiendo el mochi, y descifrando si te gustaba mucho o no',
      },
    ],
  },

  // ----------------------------------------------------------
  // PANTALLA 4: UNIVERSO SWEET HOME (GAMING)
  // ----------------------------------------------------------
  gaming: {
    title: 'Universo Sweet Home',
    subtitle: 'El mismo nombre, dos mundos compartidos.',
    cards: [
      {
        game: 'Minecraft',
        worldLabel: 'Mundo "Sweet Home"',
        anecdote:
          'La construcción de nuestra majestuosa torre, y será una más grande cada día que juguemos',
        theme: 'minecraft',
        tag: 'SURVIVAL COZY',
      },
      {
        game: 'Stardew Valley',
        worldLabel: 'Granja "Sweet Home"',
        anecdote:
          'Las expediciones a la mina eran la cosa más graciosa contigo',
        theme: 'stardew',
        tag: 'CO-OP FARM',
      },
    ],
    footerQuote: 'No importa el juego, contigo siempre será mi dulce hogar.',
  },

  // ----------------------------------------------------------
  // PANTALLA 5: ARTISTA #1 DEL AÑO (MÚSICA)
  // ----------------------------------------------------------
  music: {
    title: 'Nuestro grupo #1 del año',
    spotifyTag: 'Top 0.1% de fans en pareja',
    artist: 'Stray Kids',
    listeningLabel: 'Tiempo de escucha',
    listeningValue: 'Muchísimo JAJAJAJAJA',
    playlistNote: 'Playlist compartida: Sweet Home',
    // Opcional: agrega una portada en './images/straykids.jpg'
    coverImage: './images/straykids.jpg',
  },

  // ----------------------------------------------------------
  // PANTALLA 6: HITOS SIMBÓLICOS DE 2026
  // ----------------------------------------------------------
  milestones: {
    title: 'Lo que marcó nuestro 2026',
    items: [
      {
        icon: 'river',
        title: 'La salida al río',
        text: 'Fue algo que teníamos años esperando, había demasiada expectativa por el viaje y ambos amamos bañarnos juntos, por lo que fue casi que una meta o sueño cumplido para nuestra relación',
      },
      {
        icon: 'tree',
        title: 'Nuestro primer encendido del arbolito juntos',
        text: 'La navidad siempre ha sido algo que nos gusta mucho a ambos, llevarte a un evento como lo es ese encendido, fue algo totalmente nuevo y refrescante para disfrutar la navidad como pareja',
      },
      {
        icon: 'home',
        title: 'La creación de Sweet Home',
        text: 'Siento que inició un punto importante en la relación, ya que cualquier juego o playlist que compartamos, siempre será un acercamiento a ese hogar que deseamos construir juntos como pareja',
      },
    ],
  },

  // ----------------------------------------------------------
  // PANTALLA 7: TOP 3 COSAS FAVORITAS DE TI
  // ----------------------------------------------------------
  favorites: {
    title: 'Mis 3 cosas favoritas de ti este año',
    subtitle: 'Lo que más amo de compartir mi vida contigo.',
    items: [
      {
        num: '01',
        title: 'Tu compañía',
        text: 'Disfruto tu compañía más que la de cualquier persona, me haces sentir en casa siempre',
      },
      {
        num: '02',
        title: 'Tu dedicación con lo que te interesa',
        text: 'Me hace sentir orgulloso y a la vez mucha admiración por el empeño que le pones a todo lo que te interesa',
      },
      {
        num: '03',
        title: 'Tus locuras',
        text: 'Sin duda alguna extrañaría mucho esto, me río un montón de ellas, y son una parte fundamental e importantísima de nuestros momentos juntos',
      },
    ],
  },

  // ----------------------------------------------------------
  // PANTALLA 8: FOTOS ESPECIALES + MENSAJE
  // ----------------------------------------------------------
  memories: {
    message: 'Espero seguir contigo muchos años más, te amo con toda mi alma y mi ser',
    photos: [
      { src: './images/momento-1.jpg', alt: 'Nosotros dos' },
      { src: './images/momento-2.jpg', alt: 'Frente al espejo' },
      { src: './images/momento-3.jpg', alt: 'En el río' },
    ],
  },

  // ----------------------------------------------------------
  // PANTALLA 9: TARJETA RESUMEN FINAL + MENSAJE DE NAVIDAD
  // ----------------------------------------------------------
  summary: {
    title: 'Nuestro 2026 en un vistazo',
    posterBrand: 'SWEET HOME • 2026 WRAPPED',
    posterStats: [
      { label: 'Tiempo juntos', value: '3 años y 7 meses / 1.310 días' },
      { label: 'Hogar virtual', value: 'Sweet Home (Minecraft & Stardew Valley)' },
      { label: 'Banda sonora', value: 'Stray Kids + Playlist Sweet Home' },
      { label: 'Plan #1', value: 'Salida al Río' },
    ],
    // Personaliza tu mensaje de Navidad aquí
    christmasLabel: 'Feliz Navidad, mi amor',
    christmasMessage:
      'Gracias por cada risa, cada abrazo y cada momento que construimos juntos este año. Eres mi lugar favorito en el mundo y mi mejor regalo. ¡Por muchos años más construyendo nuestro Sweet Home!',
    signaturePrefix: 'Con amor,',
    signatureName: 'Joaquim Juha',
    replayButton: 'Volver a ver',
    saveButton: 'Guardar recuerdo',
  },
};
