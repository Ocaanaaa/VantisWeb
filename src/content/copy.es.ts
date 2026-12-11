/**
 * Todo el texto de la web vive aquí.
 * Para añadir inglés: duplicar como copy.en.ts, traducir los valores y cambiar
 * el import en src/content/index.ts. Ningún componente lleva texto propio.
 */
export const copy = {
  locale: "es-ES",
  meta: { brand: "VANTIS MOTORS", tagline: "Importación a la carta de vehículos de lujo" },
  nav: {
    links: [
      { id: "proceso", label: "Proceso" },
      { id: "disponibles", label: "Disponibles" },
    ],
    cta: "Hacer un encargo",
    ctaShort: "Encargo",
    menuOpen: "Menú",
    menuClose: "Cerrar",
  },
  hero: {
    eyebrow: "Importación a la carta",
    headline: ["AQUÍ", "NO HAY", "STOCK."],
    headlineAccent: "HAY ENCARGOS.",
    body:
      "Cuéntanos qué coche tienes en mente. Estudiamos contigo la búsqueda y las opciones de importación para que puedas decidir con toda la información antes de dar el paso.",
    ctaPrimary: "Hacer un encargo",
    ctaSecondary: "Ver el proceso",
    scrollHint: "Desplaza",
   },
  figures: {
    title: "Estado de operación",
    items: [
      { id: "mercados", value: 2, suffix: "", label: "Mercados de origen operativos", note: "Unión Europea y Estados Unidos." },
      { id: "plazo", value: 6, suffix: " sem", label: "Media desde encargo hasta entrega", note: "Medido sobre operaciones cerradas, no estimado." },
      { id: "operaciones", value: 84, suffix: "", label: "Operaciones cerradas", note: "Vehículos entregados y matriculados en España." },
      { id: "ahorro", value: 18, suffix: "%", label: "Ahorro medio frente a precio de concesionario nacional", note: "Comparado a configuración equivalente, impuestos incluidos." },
    ],
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Cinco pasos. Sin intermediarios ocultos.",
    steps: [
      { n: "01", title: "Cuéntanos", body: "Definimos el modelo, la versión, el presupuesto y los requisitos que son importantes para ti.", data: "" },
      { n: "02", title: "Buscamos", body: "Estudiamos las opciones disponibles en los mercados que encajen con tu búsqueda.", data: "" },
      { n: "03", title: "Comprobamos", body: "Revisamos la información de la unidad y resolvemos contigo las dudas antes de avanzar.", data: "" },
      { n: "04", title: "Presupuestamos", body: "Preparamos el desglose de compra, transporte, trámites e impuestos aplicables a esa operación.", data: "" },
      { n: "05", title: "Acordamos", body: "Solo seguimos adelante cuando conoces las condiciones y has dado tu conformidad.", data: "" },
    ],
  },
  showreel: {
    eyebrow: "Vitrina",
    title: "NO LO BUSCAS TÚ. LO BUSCAMOS NOSOTROS.",
    body: "Dos mercados rastreados a diario: concesionarios oficiales, casas de subastas y stock privado. Tú pones la configuración; nosotros ponemos las horas.",
    cta: "Hacer un encargo",
    ctaSecondary: "Ver unidades disponibles",
  },
  available: {
    eyebrow: "Disponible ahora",
    title: "Unidades localizadas.",
    body: "Aquí publicaremos únicamente vehículos reales cuya información y disponibilidad hayamos podido comprobar. Si no ves ninguna unidad, puedes contarnos qué estás buscando y estudiar una búsqueda a medida.",
    labels: { year: "Año", km: "Kilometraje", market: "Mercado", price: "Puesto en España" },
    status: { available: "Disponible", reserved: "Reservado" },
    cta: "Preguntar por una unidad",
    contact: "Contactar",
    more: "Más información",
    photoPending: "Foto pendiente",
    note: "La disponibilidad, el estado y el coste final deben confirmarse para cada vehículo antes de formalizar cualquier operación.",

    /** Textos de la ficha individual de cada unidad. */
    detail: {
      back: "Volver a disponibles",
      breadcrumbHome: "Inicio",
      breadcrumbList: "Disponibles",
      specTitle: "Ficha técnica",
      equipmentTitle: "Equipamiento destacado",
      summaryTitle: "Sobre esta unidad",
      importTitle: "Qué incluye el precio",
      importBody:
        "El precio indicado es el coste puesto en España: compra en origen, transporte, despacho de aduanas, impuestos de importación, homologación individual cuando el origen lo exige, ITV, impuesto de matriculación y placas. Recibes el desglose por escrito antes de firmar nada.",
      priceLabel: "Puesto en España",
      refLabel: "Referencia",
      askCta: "Preguntar por esta unidad",
      whatsappCta: "Escribir por WhatsApp",
      galleryPending: "Fotografía pendiente de publicar",
      specLabels: {
        year: "Año",
        km: "Kilometraje",
        fuel: "Combustible",
        power: "Potencia",
        engine: "Motor",
        transmission: "Cambio",
        drive: "Tracción",
        propulsion: "Tipo de propulsión",
        body: "Carrocería",
        doors: "Puertas",
        seats: "Plazas",
        color: "Color",
        upholstery: "Tapicería",
        market: "Mercado de origen",
        firstReg: "Primera matriculación",
        owners: "Propietarios",
        inspection: "Inspección",
        co2: "Emisiones CO₂",
        condition: "Estado",
        emission: "Clase de emisión",
        climate: "Climatización",
      },
    },

    items: [
      {
        id: "D-118",
        slug: "volkswagen-golf-gti-clubsport-d118",
        model: "Volkswagen Golf GTI Clubsport",
        year: "2023", km: "14.200 km", market: "Alemania", price: "46.900 €",
        reserved: false, image: null, gallery: [],
        summary:
          "Unidad de un solo propietario con historial completo en la red oficial. Paquete Clubsport de serie, sin retoques ni piezas fuera de catálogo. Localizada en un concesionario oficial del sur de Alemania.",
        spec: {
          fuel: "Gasolina", power: "300 CV", engine: "2.0 TSI", transmission: "DSG 7 vel.",
          drive: "Delantera", body: "Compacto 5p", doors: "5", seats: "5",
          color: "Gris Moonstone", upholstery: "Tela deportiva / microfibra",
          firstReg: "03/2023", owners: "1", inspection: "120 puntos, pendiente",
        },
        equipment: [
          "Paquete Clubsport con modo Nürburgring",
          "Diferencial autoblocante VAQ",
          "Suspensión adaptativa DCC",
          "Faros IQ.Light Matrix LED",
          "Asientos baquet con calefacción",
          "Harman Kardon",
        ],
      },
      {
        id: "D-115",
        slug: "porsche-911-gt3-rs-992-d115",
        model: "Porsche 911 GT3 RS (992)",
        year: "2023", km: "6.800 km", market: "Alemania", price: "312.000 €",
        reserved: false, image: "/media/master.webp",
        gallery: ["/media/master.webp", "/media/rearThreeQuarter.webp", "/media/cabin.webp", "/media/wheelDash.webp", "/media/seat.webp", "/media/wheelArch.webp"],
        summary:
          "Kilometraje muy bajo y uso exclusivo en carretera abierta. Conserva el juego de llantas original y la documentación de entrega completa. Sin uso en circuito declarado por el propietario.",
        spec: {
          fuel: "Gasolina", power: "525 CV", engine: "4.0 atmosférico 6 cil. bóxer",
          transmission: "PDK 7 vel.", drive: "Trasera", body: "Coupé", doors: "2", seats: "2",
          color: "Gris Ágata metalizado", upholstery: "Cuero y Race-Tex negro",
          firstReg: "07/2023", owners: "1", inspection: "120 puntos, pendiente",
        },
        equipment: [
          "Paquete Weissach",
          "Frenos cerámicos PCCB",
          "Llantas de magnesio",
          "Eje delantero elevable",
          "Jaula antivuelco de acero",
          "Escape deportivo Sport",
        ],
      },
      {
        id: "D-112",
        slug: "bmw-m3-competition-touring-d112",
        model: "BMW M3 Competition Touring",
        year: "2024", km: "9.400 km", market: "Alemania", price: "108.500 €",
        reserved: true, image: null, gallery: [],
        summary:
          "Familiar con tracción total xDrive y paquete M Driver. Unidad de dirección de la propia marca, con mantenimiento al día y garantía de fábrica vigente.",
        spec: {
          fuel: "Gasolina", power: "510 CV", engine: "3.0 biturbo 6 cil. en línea",
          transmission: "Automático 8 vel.", drive: "xDrive integral", body: "Familiar",
          doors: "5", seats: "5", color: "Negro Zafiro metalizado",
          upholstery: "Cuero Merino negro", firstReg: "01/2024", owners: "1",
          inspection: "120 puntos, pendiente",
        },
        equipment: [
          "Paquete M Driver's",
          "Frenos M Compound",
          "Asientos M Carbono",
          "Techo de fibra de carbono",
          "Head-up display M",
          "Harman Kardon Surround",
        ],
      },
      {
        id: "D-109",
        slug: "bmw-m3-e30-evo-ii-d109",
        model: "BMW M3 E30 Evo II",
        year: "1988", km: "121.000 km", market: "Bélgica", price: "184.000 €",
        reserved: false, image: null, gallery: [],
        summary:
          "Una de las 500 unidades homologadas del Evolution II. Restauración documentada, número de bastidor y motor coincidentes, y carpeta de facturas desde el primer propietario.",
        spec: {
          fuel: "Gasolina", power: "220 CV", engine: "2.3 atmosférico 4 cil. S14",
          transmission: "Manual 5 vel.", drive: "Trasera", body: "Coupé", doors: "2", seats: "5",
          color: "Blanco Alpino", upholstery: "Tela a cuadros original",
          firstReg: "05/1988", owners: "3", inspection: "Peritaje de clásico, pendiente",
        },
        equipment: [
          "Especificación Evolution II original",
          "Alerón y faldón delantero de serie",
          "Números de bastidor y motor coincidentes",
          "Libro de mantenimiento completo",
          "Juego de herramientas original",
          "Documentación de homologación",
        ],
      },
      {
        id: "D-104",
        slug: "porsche-911-carrera-3-2-coupe-d104",
        model: "Porsche 911 Carrera 3.2 Coupé",
        year: "1987", km: "96.500 km", market: "Estados Unidos", price: "89.400 €",
        reserved: false, image: null, gallery: [],
        summary:
          "Unidad de origen californiano, sin óxido estructural y con la caja G50 más buscada. Conserva la pintura de fábrica salvo el paragolpes delantero, repintado y documentado.",
        spec: {
          fuel: "Gasolina", power: "231 CV", engine: "3.2 atmosférico 6 cil. bóxer",
          transmission: "Manual G50 5 vel.", drive: "Trasera", body: "Coupé", doors: "2", seats: "4",
          color: "Rojo Guards", upholstery: "Cuero negro",
          firstReg: "09/1987", owners: "2", inspection: "Peritaje de clásico, pendiente",
        },
        equipment: [
          "Caja de cambios G50",
          "Clima frío de fábrica",
          "Llantas Fuchs originales",
          "Historial de servicio desde 1987",
          "Sin óxido estructural",
          "Certificado de origen Porsche",
        ],
      },
      {
        id: "D-101",
        slug: "audi-rs6-avant-performance-d101",
        model: "Audi RS6 Avant performance",
        year: "2023", km: "21.700 km", market: "Países Bajos", price: "126.900 €",
        reserved: false, image: null, gallery: [],
        summary:
          "Configuración performance con paquete dinámico plus. Procede de leasing corporativo con mantenimiento íntegro en red oficial y sin siniestros declarados.",
        spec: {
          fuel: "Gasolina", power: "630 CV", engine: "4.0 V8 biturbo",
          transmission: "Tiptronic 8 vel.", drive: "quattro integral", body: "Familiar",
          doors: "5", seats: "5", color: "Gris Nardo",
          upholstery: "Cuero Valcona con rombos", firstReg: "04/2023", owners: "1",
          inspection: "120 puntos, pendiente",
        },
        equipment: [
          "Paquete dinámico plus (305 km/h)",
          "Frenos cerámicos",
          "Suspensión neumática deportiva RS",
          "Eje trasero direccional",
          "Bang & Olufsen 3D Advanced",
          "Techo panorámico",
        ],
      },
    ],
  },
  team: {
    eyebrow: "Equipo",
    title: "Personas detrás de cada operación.",
    body: "Un trato directo desde la primera búsqueda hasta que el vehículo está en España. Nos implicamos personalmente en cada encargo.",
    members: [
      { initials: "FH", name: "Francisco Hernández", role: "Atención al cliente · Búsqueda de unidades", bio: "Francisco es el principal responsable del trato con los clientes y de localizar vehículos que encajen con cada encargo. Te acompaña durante la búsqueda y el proceso de selección de la unidad.", phone: "622 885 087" },
      { initials: "AO", name: "Alonso Ocaña", role: "Búsqueda de unidades · Proceso de importación", bio: "Además de participar en la búsqueda de vehículos, coordina el proceso de importación. Cuenta con más de cuatro años de experiencia importando coches desde la Unión Europea y Reino Unido.", phone: "668 679 491" },
    ],
  },
  deliveries: {
    eyebrow: "Entregas",
    title: "Operaciones cerradas",
    body: "Cada unidad se publica solo con permiso del cliente. Datos reales, sin retoque.",
    items: [
      { id: "VNT-0071", title: "Gran turismo V8", origin: "Stuttgart, Alemania", km: "18.400 km", weeks: "5 semanas", vin: "WXX·····ZZ71042" },
      { id: "VNT-0068", title: "Coupé biturbo", origin: "Milán, Italia", km: "9.120 km", weeks: "3 semanas", vin: "ZXX·····IT68115" },
      { id: "VNT-0064", title: "Roadster atmosférico", origin: "Miami, EE. UU.", km: "24.750 km", weeks: "8 semanas", vin: "1XX·····US64903" },
      { id: "VNT-0059", title: "Berlina deportiva", origin: "Róterdam, Países Bajos", km: "12.310 km", weeks: "3 semanas", vin: "XLX·····NL59277" },
      { id: "VNT-0055", title: "Coupé seis cilindros", origin: "Los Ángeles, EE. UU.", km: "31.980 km", weeks: "8 semanas", vin: "1XX·····US55461" },
      { id: "VNT-0052", title: "Gran turismo híbrido", origin: "Múnich, Alemania", km: "6.640 km", weeks: "5 semanas", vin: "WXX·····DE52338" },
    ],
    cardLabels: { origin: "Origen", km: "Kilometraje", weeks: "Plazo", vin: "VIN" },
  },
  markets: {
    eyebrow: "Mercados y rutas",
    title: "Dos orígenes. Un destino.",
    body: "Operamos donde el mercado premium de ocasión tiene volumen y trazabilidad. Cada origen tiene su plazo, su papeleo y su fiscalidad, y eso cambia el precio final.",
    destination: "España",
    diagramCaption: "Rutas operativas hacia España",
    labels: { transit: "Tránsito", duty: "Arancel", approval: "Homologación", sourcing: "Origen habitual" },
    routes: [
      {
        code: "UE",
        name: "Unión Europea",
        transit: "2–3 semanas",
        eu: true,
        note: "Operación intracomunitaria: el vehículo ya circula bajo normativa europea, así que entra sin arancel y sin homologación individual.",
        duty: "No aplica",
        approval: "No aplica",
        sourcing: "Alemania, Italia, Países Bajos y Bélgica",
      },
      {
        code: "US",
        name: "Estados Unidos",
        transit: "6–8 semanas",
        eu: false,
        note: "Flete marítimo y despacho de aduanas. El vehículo se homologa a título individual antes de poder matricularse en España.",
        duty: "Aplicable a la importación",
        approval: "Individual + ITV",
        sourcing: "Costa este, Florida y California",
      },
    ],
  },
  costs: {
    eyebrow: "Coste real",
    title: "Sin sorpresas.",
    body: "Esto es lo que compone el precio final. Lo recibes desglosado por escrito antes de que firmes nada.",
    toggle: { label: "Origen del vehículo", eu: "Origen UE", nonEu: "Origen EE. UU." },
    columns: { concept: "Concepto", rate: "Tipo" },
    rows: [
      { id: "arancel", concept: "Arancel aduanero", rate: "6,5% sobre el valor del vehículo", appliesEu: false },
      { id: "iva", concept: "IVA a la importación", rate: "21% sobre valor + arancel", appliesEu: true },
      { id: "iedmt", concept: "Impuesto de matriculación (IEDMT)", rate: "hasta 14,75% según emisiones", appliesEu: true },
      { id: "homologacion", concept: "Homologación individual e ITV", rate: "variable según origen", appliesEu: false },
      { id: "honorarios", concept: "Honorarios Vantis", rate: "acordados por escrito antes de empezar", appliesEu: true },
    ],
    notApplicable: "No aplica",
    legal: "Importes orientativos. Cada operación se cierra con presupuesto en firme por escrito, desglosado concepto a concepto, antes de iniciar la compra.",
  },
  form: {
    eyebrow: "Encargo",
    title: "Describe el coche.",
    body: "Cuéntanos qué coche buscas y cuál es tu presupuesto. Revisaremos tu solicitud y nos pondremos en contacto contigo.",
    fields: {
      spec: { label: "Modelo y configuración deseada", placeholder: "Motor, transmisión, acabado, color, kilometraje máximo, año mínimo." },
      budget: { label: "Presupuesto orientativo", placeholder: "Techo aproximado, impuestos incluidos." },
      timing: { label: "Plazo", placeholder: "¿Para cuándo lo necesitas?" },
      contact: { label: "Cómo contactarte", placeholder: "Teléfono, email o WhatsApp." },
    },
    submit: "Enviar encargo",
    sending: "Enviando…",
    sent: "Encargo enviado",
    sentBody: "Hemos recibido tu solicitud. Gracias por contactar con Vantis Motors.",
    error: "No se ha podido enviar. Inténtalo de nuevo más tarde.",
    required: "Rellena este campo.",
    
    discretion: "Discreción por defecto. Los encargos no se publican sin permiso escrito del cliente.",
  },
  /**
   * Texto del anuncio que se genera en /interno/publicar.
   *
   * Se pega tal cual en coches.net, Wallapop o donde haga falta, así que va en
   * texto plano. Los huecos {modelo}, {anio}, {km}, {mercado}, {precio} y
   * {referencia} se rellenan con la ficha de cada unidad.
   */
  anuncio: {
    fichaTitulo: "FICHA TÉCNICA",
    equipamientoTitulo: "EQUIPAMIENTO DESTACADO",

    intro:
      // Cada hueco, en su propia frase: si el dato falta, se cae solo esa frase
      // y no medio párrafo. Ver rellenar() en descripcionAnuncio.ts.
      "Unidad localizada e importada a la carta por Vantis Motors. La traemos de {mercado}. Se inspecciona antes de comprarla y se entrega en España matriculada y lista para circular.",

    incluyeTitulo: "QUÉ INCLUYE EL PRECIO",
    incluye:
      "Compra en origen, transporte, despacho de aduanas, impuestos de importación, homologación individual cuando el origen lo exige, ITV, impuesto de matriculación y placas. Recibes el desglose por escrito antes de firmar nada. Sin comisiones ocultas ni cargos de última hora.",

    financiacionTitulo: "FINANCIACIÓN",
    // Sin cifras a propósito. En cuanto un anuncio menciona un tipo, una cuota
    // o cualquier importe del coste del crédito, la Ley 16/2011 obliga a
    // incluir la TAE y un ejemplo representativo. Si quieres anunciar
    // condiciones concretas, pídeselas a la financiera y añádelas aquí con su
    // TAE; mientras tanto, esto invita a preguntar sin prometer nada.
    financiacion:
      "Trabajamos con financiación para vehículo de importación, con y sin entrada. Te preparamos un estudio a medida sin compromiso: escríbenos con la unidad que te interesa y lo vemos.",

    nosotrosTitulo: "QUIÉNES SOMOS",
    nosotros:
      "Vantis Motors no es un concesionario y no tiene stock. Importamos por encargo: el cliente describe el coche que quiere y nosotros lo localizamos en la Unión Europea y Estados Unidos, lo inspeccionamos, lo compramos, lo importamos, lo homologamos y lo matriculamos. Las unidades que publicamos son coches que hemos encontrado y siguen a la venta en origen.",

    contactoTitulo: "CONTACTO",
    contacto:
      "Referencia {referencia}. Escríbenos por WhatsApp al +34 600 000 000 o a encargos@vantismotors.com y te confirmamos disponibilidad y precio final puesto en España.",

    aviso:
      "Precio orientativo con impuestos y gestión incluidos, calculado a fecha de publicación. No constituye oferta en firme: cada operación se cierra con presupuesto por escrito tras verificar disponibilidad y estado.",
  },

  footer: {
    brand: "VANTIS MOTORS",
    tagline: "Importación a la carta de vehículos de lujo.",
    legalName: "Vantis Motors S.L.",
    vat: "B00000000",
    address: "Madrid, España",
    email: "encargos@vantismotors.com",
    rights: "Todos los derechos reservados.",
    links: [
      { label: "Aviso legal", href: "#" },
      { label: "Privacidad", href: "#" },
      { label: "Cookies", href: "#" },
    ],
    note: "Vantis Motors no es concesionario. No mantiene stock ni catálogo.",
  },
};
export default copy;
