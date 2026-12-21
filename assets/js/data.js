/*
 * Floristería Flor de Luna de la Rosa — datos centralizados.
 * Edita este archivo para cambiar contacto, horario, productos, categorías, precios orientativos e imágenes.
 * Todo lo marcado como PENDIENTE debe confirmarlo la floristería.
 */
window.SITE = (() => {
  const BUSINESS = {
    name: 'Floristería Flor de Luna de la Rosa',
    shortName: 'Flor de Luna de la Rosa',
    owner: 'Miguel Ángel',
    city: 'Valladolid',
    // URL pública. Debe coincidir con SITE_URL de scripts/set-domain.sh (que actualiza index.html, robots.txt y sitemap.xml).
    siteUrl: 'https://flordelunadelarosa.netlify.app',
    // WhatsApp (móvil) en formato internacional sin "+" ni espacios.
    whatsappNumber: '34609841566',
    mobileDisplay: '609 84 15 66',
    phone: '+34983310635',
    phoneDisplay: '983 31 06 35',
    address: { street: 'Calle Lope de Rueda, 2', postalCode: '47010', city: 'Valladolid', area: 'Santa Clara · La Rondilla' },
    // Se genera desde la dirección. Sustituir por el enlace «Compartir» de la ficha de Google Maps.
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Floristería Flor de Luna de la Rosa, Calle Lope de Rueda 2, 47010 Valladolid'),
    rating: '4,9',
    reviews: 'más de 260', // Opiniones en Google (dato facilitado en diciembre de 2026). Actualizar de vez en cuando.
    // PENDIENTE: rango de precio orientativo de un ramo, p. ej. { min: 25, max: 40 }.
    // Mientras sea null, la web no muestra cifras y dice que el precio se confirma por WhatsApp o teléfono.
    bouquetRange: null
  };

  // Horario semanal (hora de Madrid). 0 = domingo … 6 = sábado. Festivos: 10:00–14:00.
  // Lo usa el aviso «Abierto ahora». El horario visible también está escrito en index.html para los buscadores.
  const HOURS = {
    0: [['10:00', '14:00']],
    1: [['09:00', '14:00'], ['17:00', '21:00']],
    2: [['09:00', '14:00'], ['17:00', '21:00']],
    3: [['09:00', '14:00'], ['17:00', '21:00']],
    4: [['09:00', '14:00'], ['17:00', '21:00']],
    5: [['09:00', '14:00'], ['17:00', '21:00']],
    6: [['09:00', '14:00'], ['17:00', '20:30']]
  };

  // Imágenes: rutas, dimensiones de la versión 800 px, encuadre y créditos.
  const L = {
    'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
    'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
    'CC BY-SA 2.5 dk': 'https://creativecommons.org/licenses/by-sa/2.5/dk/',
    'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
    'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
    'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/',
    'Dominio público': null
  };
  const img = (file, w, h, alt, author, license, commons, extra = {}) => ({
    file, w, h, alt, author, license, licenseUrl: L[license], commons,
    commonsUrl: 'https://commons.wikimedia.org/wiki/' + encodeURI(commons.replace(/ /g, '_')),
    modified: extra.modified || 'Redimensionada y recomprimida (JPEG, 1600 y 800 px).',
    position: extra.position || 'center'
  });
  const IMAGES = {
    florista: img('02-florista-preparando-ramo', 800, 533, 'Florista sosteniendo un ramo envuelto con orquídea morada, rosas, lirios y crisantemo verde', 'direct2Florist', 'CC BY 2.0', 'File:Florist working on a bouquet of flowers.jpg', { position: '40% 50%' }),
    pastel: img('04-detalle-floral-tonos-suaves', 800, 534, 'Detalle de un ramo en tonos suaves con rosas crema, malva y blancas, astilbe y semillas secas', 'Jez Timms', 'CC0', 'File:Pastel rose bouquet (Unsplash).jpg', { position: '35% 50%' }),
    rojas: img('05-ramo-rosas-rojas', 800, 800, 'Ramo de tres rosas rojas rodeadas de paniculata blanca y fibra natural', 'Kristig', 'CC BY 3.0', 'File:Roses are red.jpg', { modified: 'Recortada en formato cuadrado para centrar el ramo; redimensionada y recomprimida.' }),
    rosadas: img('06-ramo-rosas-rosas', 800, 600, 'Ramo abundante de rosas en tono rosa empolvado vistas desde arriba', 'Jebulon', 'CC BY-SA 3.0', 'File:Bouquet de roses roses.jpg'),
    blancas: img('07-ramo-rosas-blancas', 800, 600, 'Gran arreglo de rosas blancas sobre una mesa de madera en un vestíbulo', 'David Adam Kess', 'CC BY-SA 4.0', 'File:Roses of Ecuador, Interior (Palacio de Pizarro).jpg', { position: '50% 40%' }),
    tulipanes: img('08-ramo-tulipanes', 800, 800, 'Ramo de tulipanes blancos, rosas y lilas sobre fondo negro', 'Jebulon', 'CC0', 'File:Bunch tulip Paris 2011.jpg'),
    gerberas: img('09-ramo-gerberas', 800, 600, 'Cinco gerberas blancas, naranjas, rosa pálido y roja con lazo', 'Bff', 'CC BY-SA 4.0', 'File:Gerbera20140311 05.jpg', { position: '50% 30%' }),
    peonias: img('10-ramo-peonias', 600, 800, 'Peonías rosas en un jarrón de cristal tallado al aire libre', 'Kor!An (Андрей Корзун)', 'CC BY-SA 3.0', 'File:Bouquet of peonies 01.jpg', { position: '50% 25%' }),
    silvestre: img('11-ramo-silvestre', 532, 800, 'Manos sosteniendo un pequeño ramo de flores silvestres rojas, azules y blancas', 'USDA NRCS Texas', 'Dominio público', 'File:A handful of beautiful Texas wildflowers on the Birdwell Clark Ranch in Henrietta, Texas. (25084701886).jpg', { position: '50% 40%' }),
    orquidea: img('12-orquidea-phalaenopsis', 800, 553, 'Flores de orquídea Phalaenopsis en tono melocotón con vetas rosas', 'Arne and Bent Larsen', 'CC BY-SA 2.5 dk', 'File:A and B Larsen orchids - Phalaenopsis Nivacolor Colibri 796-20.jpg', { position: '45% 50%' }),
    espatifilo: img('14-espatifilo', 600, 800, 'Espatifilo con flores blancas en una maceta de barro', 'CesarAlbertoHerrera', 'CC0', 'File:Maseta.jpg', { position: '50% 35%' }),
    centro: img('15-centro-de-mesa', 800, 533, 'Centro de mesa alargado con peonías, rosas y orquídeas blancas en una mesa de banquete', 'Bhullargraphic', 'CC BY-SA 4.0', 'File:Legant table setting with white floral centerpiece.jpg', { position: '50% 55%' }),
    novia: img('16-ramo-de-novia', 800, 600, 'Ramo de novia redondo con rosas rosas y alstroemerias blancas', 'Mehwish ali', 'CC BY-SA 3.0', 'File:Asim+Silke 138.jpg'),
    cumple: img('18-ramo-cumpleanos', 800, 533, 'Tarta de chocolate con tres velas encendidas junto a un jarrón de tulipanes rojos', 'Puschinka', 'CC BY-SA 3.0', 'File:Schokoladentorte Buttercreme Tulpen dritter Geburtstag 007.JPG', { position: '60% 50%' }),
    condolencias: img('19-corona-condolencias', 800, 450, 'Arreglo funerario blanco con rosas, lirios, margaritas y paniculata', 'Acabashi', 'CC BY-SA 4.0', 'File:City of London Cemetery and Crematorium ~ floral tribute - White wreath.jpg'),
    envoltorio: img('20-envoltorio-ramo', 533, 800, 'Ramo de rosas naranjas y claveles blancos envuelto en papel kraft rosado', 'Lizzie amianyuhua', 'CC0', 'File:Paper-wrapped bouquet (Unsplash).jpg', { position: '50% 40%' })
  };

  // Catálogo por emociones y ocasiones.
  const CATEGORIES = [
    { id: 'todo', label: 'Todo' },
    { id: 'amor', label: 'Te quiero' },
    { id: 'celebrar', label: 'Cumpleaños y nacimientos' },
    { id: 'condolencias', label: 'Condolencias' },
    { id: 'plantas', label: 'Plantas y orquídeas' },
    { id: 'preservadas', label: 'Secas y preservadas' },
    { id: 'eventos', label: 'Eventos' }
  ];

  // price: 'ramo' = usa bouquetRange si existe; 'consulta' = se presupuesta. image: null = tarjeta sin foto (pedir fotos por WhatsApp).
  const PRODUCTS = [
    { id: 'rosas-rojas', name: 'Rosas rojas con paniculata', category: 'amor', image: 'rojas', price: 'ramo', flower: 'rosas',
      short: 'Para decir te quiero sin rodeos.',
      description: 'Rosas rojas rodeadas de paniculata blanca. Elige cuántas rosas quieres y cómo envolverlas, y lo llevamos a la hora que nos digas.',
      keywords: 'rojo amor aniversario san valentin pareja te quiero' },
    { id: 'rosas-rosadas', name: 'Rosas rosa empolvado', category: 'amor', image: 'rosadas', price: 'ramo', flower: 'rosas',
      short: 'Un tono suave para aniversarios.',
      description: 'Ramo de rosas en rosa empolvado. Delicado para un aniversario, para dar las gracias o para decir «eres especial».',
      keywords: 'rosa pastel aniversario gracias madre especial' },
    { id: 'peonias', name: 'Peonías de temporada', category: 'amor', image: 'peonias', price: 'ramo', flower: 'peonias',
      short: 'Solo cuando es su momento.',
      description: 'Peonías rosas de flor grande y perfumada. Son de temporada: si no las hay, te proponemos una alternativa con la misma intención.',
      keywords: 'peonia rosa primavera perfume amor' },
    { id: 'gerberas', name: 'Gerberas para celebrar', category: 'celebrar', image: 'gerberas', price: 'ramo', flower: 'gerberas',
      short: 'Color y alegría.',
      description: 'Gerberas en blanco, naranja, rosa pálido y rojo. Un ramo alegre para un cumpleaños, una recuperación o un «me alegro».',
      keywords: 'naranja amarillo color alegre cumpleanos animo me alegro' },
    { id: 'tulipanes', name: 'Ramo de tulipanes', category: 'celebrar', image: 'tulipanes', price: 'ramo', flower: 'tulipanes',
      short: 'Blancos, rosas y lilas.',
      description: 'Tulipanes combinados en blanco, rosa y lila. Dependen de la temporada; te confirmamos la disponibilidad al pedir.',
      keywords: 'tulipan lila primavera cumpleanos nacimiento bebe' },
    { id: 'silvestre', name: 'Ramillete silvestre', category: 'celebrar', image: 'silvestre', price: 'ramo', flower: 'temporada',
      short: 'Pequeño, natural y con encanto.',
      description: 'Flores de aire campestre en un ramillete informal. Un detalle para una visita, un nacimiento o porque sí. Cambia con la flor de temporada.',
      keywords: 'campo natural pequeno detalle nacimiento cesta visita hospital' },
    { id: 'corona', name: 'Coronas y centros para tanatorio', category: 'condolencias', image: 'condolencias', price: 'consulta', flower: null,
      short: 'Entrega urgente en tanatorios.',
      description: 'Coronas, centros y ramos para despedir. Llámanos o escríbenos: te ayudamos con el texto de la cinta y lo llevamos al tanatorio a la hora que nos indiques.',
      keywords: 'funeral corona tanatorio pesame blanco despedida urgente centro' },
    { id: 'centro-blanco', name: 'Centro de rosas blancas', category: 'condolencias', image: 'blancas', price: 'consulta', flower: 'rosas',
      short: 'Sobrio y luminoso.',
      description: 'Centro de rosas blancas para tanatorio, iglesia o para acompañar a la familia en casa. Lo presupuestamos según tamaño.',
      keywords: 'blanco rosas centro iglesia condolencias funeral' },
    { id: 'orquidea', name: 'Orquídea Phalaenopsis', category: 'plantas', image: 'orquidea', price: 'consulta', flower: null,
      short: 'Una planta que dura meses.',
      description: 'Orquídea Phalaenopsis, fácil de cuidar en casa. Te contamos los colores que tenemos y cómo mantenerla.',
      keywords: 'planta orquidea interior regalo duradero' },
    { id: 'espatifilo', name: 'Plantas de interior', category: 'plantas', image: 'espatifilo', price: 'consulta', flower: null,
      short: 'Verdes que alegran la casa.',
      description: 'Espatifilos y otras plantas de interior y exterior. Te asesoramos sobre la maceta, la luz y el riego.',
      keywords: 'planta interior exterior verde maceta espatifilo' },
    { id: 'bonsai', name: 'Bonsáis', category: 'plantas', image: null, price: 'consulta', flower: null,
      short: 'Pregunta qué tenemos hoy.',
      description: 'Bonsáis para regalar o para empezar a cuidarlos. Escríbenos y te mandamos fotos de los que tenemos en la tienda.',
      keywords: 'bonsai arbol planta regalo' },
    { id: 'preservadas', name: 'Flores secas y preservadas', category: 'preservadas', image: null, price: 'consulta', flower: null,
      short: 'Duran mucho sin agua.',
      description: 'Ramos y composiciones de flor seca y preservada, que se mantienen bonitos durante mucho tiempo. Te enviamos fotos de lo disponible.',
      keywords: 'seca preservada eterna duradera decoracion' },
    { id: 'centro-mesa', name: 'Decoración para eventos', category: 'eventos', image: 'centro', price: 'consulta', flower: null,
      short: 'Bodas, celebraciones y asociaciones.',
      description: 'Centros y decoración floral para celebraciones, peñas y asociaciones de Valladolid. Cuéntanos fecha, lugar y estilo y te preparamos una propuesta.',
      keywords: 'centro mesa banquete comunion boda evento pena asociacion decoracion' },
    { id: 'ramo-novia', name: 'Ramo de novia', category: 'eventos', image: 'novia', price: 'consulta', flower: null,
      short: 'Diseñado contigo, con calma.',
      description: 'Ramos de novia hechos a medida. Hablamos de flores, colores y forma, y te damos un presupuesto cerrado.',
      keywords: 'boda novia ramo nupcial rosa blanco' }
  ];

  // Configurador. Las ocasiones son las frases del manifiesto de Miguel Ángel.
  const CONFIGURATOR = {
    occasions: ['Te quiero', 'Gracias', 'Lo siento', 'Me alegro', 'Eres especial', 'Feliz cumpleaños', 'Bienvenida al bebé', 'Condolencias'],
    sizes: [
      { id: 'pequeno', label: 'Pequeño', hint: 'Un detalle' },
      { id: 'mediano', label: 'Mediano', hint: 'El más pedido' },
      { id: 'grande', label: 'Grande', hint: 'Para impresionar' }
    ],
    flowers: [
      { id: 'rosas', label: 'Rosas' },
      { id: 'tulipanes', label: 'Tulipanes' },
      { id: 'gerberas', label: 'Gerberas' },
      { id: 'peonias', label: 'Peonías (temporada)' },
      { id: 'temporada', label: 'Flor de temporada' },
      { id: 'sorpresa', label: 'Que elija Miguel Ángel' }
    ],
    tones: ['Blancos', 'Rosas y pastel', 'Rojos', 'Variados y alegres'],
    wraps: ['Ramo', 'Centro', 'Cesta', 'Corona'],
    delivery: [
      { id: 'recoger', label: 'Recoger en la tienda' },
      { id: 'valladolid', label: 'Envío en Valladolid' },
      { id: 'provincia', label: 'Envío a la provincia' }
    ]
  };

  return { BUSINESS, HOURS, IMAGES, CATEGORIES, PRODUCTS, CONFIGURATOR };
})();
