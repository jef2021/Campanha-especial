/**
 * data.js
 * Fonte única de dados do site: as 11 congregações, suas senhas de acesso
 * e a programação de cada uma.
 *
 * ESQUEMA DE CADA CONGREGAÇÃO
 * ---------------------------
 * slug              identificador único usado na URL (?c=slug)
 * name              nome exibido (sem o prefixo "Esp.")
 * password          senha de acesso à página da congregação
 * city              "sao-paulo" | "benjamin-constant" — define a qual página
 *                     de cidade (pages/sao-paulo.html ou
 *                     pages/benjamin-constant.html) esta congregação pertence
 * infoCardPdf       caminho relativo ao PDF com informações úteis da zona
 * code              (opcional) código da congregação, ex.: "ESP-007"
 * extraLinks        (opcional) [{ label, href }] — links extra exibidos
 *                     logo após a tabela "Programa para el servicio del
 *                     campo" (ex.: asignaciones de reuniones, arreglos de
 *                     conferencia)
 *
 * meetingHall        { address }
 *                     — endereço do Salón del Reino. null se ainda não há dados.
 *
 * congregationMeetings  [{ day, time, label?, note? }]
 *                     — reuniões congregacionais regulares (Vida y Ministerio,
 *                       Reunión Pública, etc.)
 *
 * congregationEvent   { address?, schedule?, note } | null
 *                     — evento próprio da congregação (ex.: desayuno,
 *                       reunión especial), quando existe separado do
 *                       evento de hospitalidad.
 *
 * hospitalityEvent    { address?, schedule?, note } | null
 *                     — evento de hospitalidad da campanha.
 *
 * fieldService        {
 *                        meetingPoints: [{ label, address }],
 *                        schedule: [{ period, time, note?, days: {
 *                           lunes, martes, miercoles, jueves, viernes,
 *                           sabado, domingo
 *                        }}],
 *                        notes: [string]
 *                      } | null
 *
 * contact             { name, phone? } | [{ name, phone? }, ...] | null
 *                     — pode ser um único contato ou uma lista, quando há
 *                       mais de um anciano de contacto. phone, quando
 *                       existir, no formato só-dígitos com código do país
 *                       (ex.: "5511999998888"), usado para gerar os botões
 *                       de ligar/WhatsApp.
 */

// Dados do Evento de Hospitalidad — compartilhados por todas as congregações
const HOSPITALITY_EVENT = {
  venueName: "Grupo Escolar Visconde de Itaúna",
  address: "Calle Silva Bueno, 1412 – Ipiranga – São Paulo – SP",
  parking: "Calle Almirante Lobo, 777 – Ipiranga – São Paulo – SP",
  metro: "Estación Sacomã (1,4 km | 19 min caminando)",
  schedule: "Domingos 12, 26/07 (17:00 h) · sábado 18/07 y 01/08 (16:30 h)",
  note: "El anciano de contacto te dará más detalles sobre cuándo podrás asistir a ese evento.",
};
window.HOSPITALITY_EVENT = HOSPITALITY_EVENT;

const CONGREGATIONS = [
  // ------------------------------------------------------------------
  {
    slug: "vila-guilherme",
    name: "Vila Guilherme",
    password: "gui75p",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-vila-guilherme.pdf",
    meetingHall: { address: "Av. Angelina, 581 – Vila Leonor – São Paulo – SP" },
    congregationMeetings: [
      { day: "Jueves", time: "19:45", label: "Vida y Ministerio Cristiano" },
      { day: "Domingo", time: "10:00", label: "Reunión Pública" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Salón del Reino – Av. Angelina, 581 – Vila Leonor – São Paulo – SP" },
        { label: "Punto de salida para la predicación", address: "Salón del Reino – Rua Gávea, 1012 – Vila Maria – São Paulo – SP" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Reunión" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Casa en casa", martes: "Predicación pública / feria *", miercoles: "Casa en casa", jueves: "Libre", viernes: "Casa en casa", sabado: "Parque trote *", domingo: "Evento *" },
        },
        {
          period: "Noche", time: "18:30",
          days: { lunes: "Libre", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Reunión", viernes: "Libre", sabado: "Libre", domingo: "Libre" },
        },
      ],
      notes: ["(*) Estos horarios serán informados durante la semana."],
    },
    contact: { name: "Joel Amador V.", phone: "5511917237691" },
  },

  // ------------------------------------------------------------------
  {
    slug: "vila-sabrina",
    name: "Vila Sabrina",
    password: "sab92a",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-vila-sabrina.pdf",
    meetingHall: { address: "Avenida Gustavo Adolfo, 2720 – Vila Sabrina – São Paulo – SP" },
    congregationMeetings: [
      { day: "Miércoles", time: "19:45" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida principal", address: "Salón del Reino – Avenida Gustavo Adolfo, 2720 – Vila Sabrina – São Paulo – SP" },
        { label: "10/07 y 17/07 (consideración y predicación)", address: "Salón Serra da Cantareira – Av. Antonelo da Messina, 1121 – Sítio do Piqueri – São Paulo – SP" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Casa en casa" },
        },
        {
          period: "Tardecita", time: "15:45",
          days: { lunes: "Casa en casa, estudios o revisitas", martes: "Casa en casa, estudios o revisitas", miercoles: "Casa en casa, estudios o revisitas", jueves: "Casa en casa, estudios o revisitas", viernes: "Casa en casa, estudios o revisitas", sabado: "Casa en casa, estudios o revisitas", domingo: "Casa en casa, estudios o revisitas" },
        },
        {
          period: "Noche", time: "19:00",
          days: { lunes: "Estudios / Libre", martes: "Carrito", miercoles: "Estudios / Libre", jueves: "Carrito", viernes: "Estudios / Libre", sabado: "Estudios / Libre", domingo: "Estudios / Libre" },
        },
      ],
      notes: ["(*) Estos horarios serán informados durante la semana."],
    },
    contact: { name: "Ubirajara Cardoso", phone: "5511917677270" },
  },

  // ------------------------------------------------------------------
  {
    slug: "central",
    name: "Central",
    password: "cen12j",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-central.pdf",
    meetingHall: { address: "Rua Camomil, 51 – Canindé – São Paulo – SP – CEP: 03032-010" },
    congregationMeetings: [
      { day: "Miércoles", time: "19:45" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Rua Camomil, 51 – Canindé – São Paulo – SP – CEP: 03032-010" },
        { label: "Jueves (mañana y tarde)", address: "R. Barão de Tatuí, 120 – Santa Cecília – São Paulo – SP – CEP: 01226-030" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Casa en casa" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "no hay salida de campo", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Casa en casa" },
        },
      ],
      notes: ["(*) Estos horarios serán informados durante la semana."],
    },
    contact: { name: "Kevin Tarquino", phone: "5511963262027" },
  },

  // ------------------------------------------------------------------
  {
    slug: "casa-verde",
    name: "Casa Verde",
    password: "ver61f",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-casa-verde.pdf",
    meetingHall: { address: "Santa Eudóxia, 1023 – Parque Peruche – CEP 02533-011 – São Paulo – SP" },
    congregationMeetings: [
      { day: "Jueves", time: "19:30" },
      { day: "Sábado", time: "16:30" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Santa Eudóxia, 1023 – Parque Peruche – CEP 02533-011 – São Paulo – SP" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa / Pred. público", domingo: "Casa en casa / Pred. público" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Libre", viernes: "Casa en casa", sabado: "Reunión *", domingo: "Evento de hospitalidad" },
        },
        {
          period: "Noche", time: "19:30",
          days: { lunes: "Libre", martes: "Libre", miercoles: "Libre", jueves: "Reunión", viernes: "Libre", sabado: "Libre", domingo: "Libre" },
        },
      ],
      notes: ["* Excepto el último sábado, en que la reunión pasa al domingo, porque el evento de hospitalidad ocurre ese sábado."],
    },
    contact: { name: "Cristian Ticona", phone: "5511962995259" },
  },

  // ------------------------------------------------------------------
  {
    slug: "belem",
    name: "Belém",
    password: "bel46h",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-belem.pdf",
    code: "ESP-007",
    meetingHall: { address: "Calle Nicolau Barreto, 113 – Belém – São Paulo – SP – CEP: 03047-010" },
    congregationMeetings: [
      { day: "Martes", time: "20:00" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Salón del Reino – Calle Nicolau Barreto, 113 – Belém – São Paulo – SP" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45", note: "Lunes a sábado",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Libre" },
        },
        {
          period: "Tarde", time: "15:45", note: "Lunes, miércoles a viernes",
          days: { lunes: "Casa en casa", martes: "Libre", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa (14:45)", domingo: "Libre" },
        },
        {
          period: "Tarde", time: "13:45", note: "Salidas adicionales, según haya apoyo",
          days: { lunes: "Comercio / Metro / Carrito", martes: "Libre", miercoles: "Comercio / Metro / Carrito", jueves: "Libre", viernes: "Comercio / Metro / Carrito", sabado: "Libre", domingo: "Libre" },
        },
      ],
      notes: [],
    },
    contact: { name: "Marcelo Coqueiro", phone: "5511992528015" },
  },

  // ------------------------------------------------------------------
  {
    slug: "mooca",
    name: "Mooca",
    password: "moo32i",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-mooca.pdf",
    meetingHall: { address: "Rua Tamarataca, 249 – Parque da Mooca – São Paulo – SP – CEP: 03119-010" },
    congregationMeetings: [
      {
        day: "Martes", time: "20:00",
        note: "Por la visita del superintendente de circuito, esta reunión se traslada al jueves 23/07 (20:00) y al lunes 27/07 (20:00).",
      },
      { day: "Domingo", time: "09:30" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Congregación Mooca – Rua Tamarataca, 249 – Parque da Mooca – São Paulo – SP" },
        { label: "Jueves", address: "Congregación Vila das Mercês – Rua Angaturama, 347 – Vila das Mercês" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Reunión" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Casa en casa", martes: "Reunión", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Evento" },
        },
      ],
      notes: [
        "Miércoles, 17:15 — exhibidor en Armadillo Fernández / Assaí Atacadista (Rua Taquari) y en el terminal de metro Belém (Av. Alcântara Machado).",
        "Sábado, 11:45 — exhibidor en la feria de verduras (Rua Sierra de Jairé).",
      ],
    },
    contact: { name: "Lenier Acevedo", phone: "5511996205720" },
  },

  // ------------------------------------------------------------------
  {
    slug: "cambuci",
    name: "Cambuci",
    password: "cam58s",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-cambuci.pdf",
    meetingHall: { address: "Av. Lacerda Franco, 253 – Cambuci – São Paulo – SP – CEP: 01536-000" },
    congregationMeetings: [
      { day: "Martes", time: "19:45" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    // Cambuci es la única congregación con dos eventos de hospitalidad:
    // el evento estándar de la campaña y el desayuno propio de la congregación.
    hospitalityEvent: [
      HOSPITALITY_EVENT,
      {
        title: "Evento de hospitalidad, desayuno",
        address: "Av. Lacerda Franco, 253 – Cambuci – São Paulo – SP – CEP: 01536-000",
        note: "Desayuno con los hermanos en el salón, antes de la reunión de los domingos.",
      },
    ],
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Av. Lacerda Franco, 253 – Cambuci – São Paulo – SP – CEP: 01536-000" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Casa en casa" },
        },
        {
          period: "Tardecita", time: "15:45",
          days: { lunes: "Casa en casa", martes: "—", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "—" },
        },
        {
          period: "Noche", time: "19:00",
          days: { lunes: "—", martes: "—", miercoles: "—", jueves: "Casa en casa", viernes: "—", sabado: "—", domingo: "—" },
        },
        {
          period: "Madrugada", time: "04:00",
          days: { lunes: "—", martes: "—", miercoles: "—", jueves: "—", viernes: "—", sabado: "Predicación en calle", domingo: "—" },
        },
      ],
      notes: ["En algunos días y horarios saldrán del territorio asignado para predicar."],
    },
    contact: { name: "Thauan Silva", phone: "5511992600865" },
  },

  // ------------------------------------------------------------------
  {
    slug: "penha-de-franca",
    name: "Penha de França",
    password: "fra85k",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-penha-de-franca.pdf",
    meetingHall: { address: "R. Arerê, 66 – Vl. Laís – São Paulo – SP – CEP: 03611-070" },
    congregationMeetings: [
      { day: "Martes", time: "20:00" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: {
      address: "R. Arerê, 66 – Vl. Laís – São Paulo – SP – CEP: 03611-070",
      schedule: "Domingo, 09:00",
      note: "El anciano de contacto le brindará más información.",
    },
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "R. Arerê, 66 – Vl. Laís – São Paulo – SP – CEP: 03611-070" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Predicación", martes: "Predicación", miercoles: "Predicación", jueves: "Predicación", viernes: "Predicación", sabado: "Predicación", domingo: "Reunión" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Predicación", martes: "Tarde libre / Reunión", miercoles: "Predicación", jueves: "Predicación", viernes: "Predicación", sabado: "Predicación", domingo: "Evento de hospitalidad" },
        },
      ],
      notes: [],
    },
    contact: { name: "Charles Cabral", phone: "5511967001018" },
  },

  // ------------------------------------------------------------------
  {
    slug: "cangaiba",
    name: "Cangaíba",
    password: "can39y",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-cangaiba.pdf",
    meetingHall: { address: "Calle Monsenhor Tabosa, nº 62 – Vila Cisper – São Paulo – SP" },
    congregationMeetings: [
      { day: "Viernes", time: "19:45" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Punto de salida para la predicación", address: "Calle Monsenhor Tabosa, nº 62 – Vila Cisper" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Reunión" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Libre", sabado: "Parque *", domingo: "Parque *" },
        },
      ],
      notes: [
        "9 de julio (feriado): por la tarde, testimonio en el Parque Ecológico Tietê.",
        "Todos los sábados por la tarde: testimonio en el Parque Ecológico Tietê.",
        "Domingo 2 de agosto: testimonio en el Parque Ecológico Tietê.",
      ],
    },
    contact: { name: "Carlos Henrique", phone: "5511953519687" },
  },

  // ------------------------------------------------------------------
  {
    slug: "sao-miguel",
    name: "São Miguel",
    password: "mig17m",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-sao-miguel.pdf",
    meetingHall: { address: "Rua Maria Branca, 376 – Vila Rosária – São Paulo – SP – CEP: 08021-020" },
    congregationMeetings: [
      { day: "Viernes", time: "20:00" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Lunes (mañana y tarde)", address: "Av. Ipê Roxo, 1100 – Jd. dos Ipês – CEP 08160-330 – Salón Jd. Jaraguá" },
        { label: "Martes (mañana y tarde)", address: "Rua Maria Branca, 376 – Vila Rosária – CEP 08021-020 – Salón Esp. São Miguel" },
        { label: "Miércoles (mañana y tarde)", address: "Rua Guaraxaim, 410 – Cidade A. E. Carvalho – Salón Esmeraldas" },
        { label: "Jueves (mañana y tarde)", address: "Rua Estrelamim, 86 – Jd. das Camélias – CEP 08050-590 – Salón Limoeiro" },
        { label: "Viernes (mañana)", address: "Rua Dr. José de Porciúncula, 1495 – Pq. Paulistano – CEP 08080-650 – Salón Vila Mara" },
        { label: "Sábado (mañana y tarde)", address: "Rua Maria Branca, 376 – Vila Rosária – CEP 08021-020 – Salón Esp. São Miguel" },
      ],
      schedule: [
        {
          period: "Mañana", time: "09:00",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa y revisitas", jueves: "Casa en casa y testimonio público", viernes: "Casa en casa", sabado: "Casa en casa y revisitas", domingo: "Reunión" },
        },
        {
          period: "Tarde", time: "17:00",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa y revisitas", jueves: "Casa en casa", viernes: "Reunión", sabado: "Casa en casa y revisitas", domingo: "Evento de hospitalidad" },
        },
      ],
      notes: [],
    },
    contact: { name: "Rafael Souza", phone: "5511987595011" },
  },

  // ------------------------------------------------------------------
  {
    slug: "cidade-lider",
    name: "Cidade Líder",
    password: "lid84a",
    city: "sao-paulo",
    infoCardPdf: "../pdfs/card-cidade-lider.pdf",
    meetingHall: { address: "Calle Arco-Verde, 454 – Vila Guilhermina – São Paulo – SP" },
    congregationMeetings: [
      { day: "Jueves", time: "20:00" },
      { day: "Domingo", time: "10:00" },
    ],
    congregationEvent: null,
    hospitalityEvent: HOSPITALITY_EVENT,
    fieldService: {
      meetingPoints: [
        { label: "Lunes a jueves (mañana y tarde)", address: "Salón del Reino – Calle Arco-Verde, 454 – Vila Guilhermina – São Paulo – SP" },
        { label: "Viernes y sábado", address: "Calle Serra das Divisões, 475 – Cidade Líder – São Paulo – SP" },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Casa en casa", domingo: "Reunión" },
        },
        {
          period: "Tarde", time: "15:45",
          days: { lunes: "Casa en casa", martes: "Casa en casa", miercoles: "Casa en casa", jueves: "Casa en casa", viernes: "Casa en casa", sabado: "Predicar en público y carritos", domingo: "Evento de hospitalidad" },
        },
        {
          period: "Noche", time: "18:30",
          days: { lunes: "Libre", martes: "Libre", miercoles: "Predicar en público y carritos", jueves: "Reunión", viernes: "Predicar en público y carritos", sabado: "Libre", domingo: "Libre" },
        },
      ],
      notes: [],
    },
    contact: { name: "Beto", phone: "5511982737135" },
  },
];

// ------------------------------------------------------------------
// Congregación de la Campaña Especial de Predicación en Español —
// Benjamin Constant (AM)
// ------------------------------------------------------------------
const BENJAMIN_CONSTANT_CONGREGATIONS = [
  {
    slug: "benjamin-constant",
    name: "Benjamin Constant",
    password: "ben26b",
    city: "benjamin-constant",
    meetingHall: {
      address: "Av. Vinte e Um de Abril, 696 – Centro – Benjamin Constant – AM – CEP: 69630-000",
    },
    congregationMeetings: [
      { day: "Martes", time: "19:00" },
      { day: "Sábado", time: "19:30" },
    ],
    congregationEvent: null,
    hospitalityEvent: {
      address: "Salón del Reino – Av. Vinte e Um de Abril, 696 – Centro – Benjamin Constant – AM",
      schedule: "Domingo, 18:00 h",
      note: "El anciano de contacto te dará más detalles sobre este evento.",
    },
    fieldService: {
      meetingPoints: [
        {
          label: "Punto de salida para la predicación",
          address: "Salón del Reino – Av. Vinte e Um de Abril, 696 – Centro – Benjamin Constant – AM",
        },
      ],
      schedule: [
        {
          period: "Mañana", time: "08:30", note: "Domingo: 07:45",
          days: {
            lunes: "BC", martes: "BC", miercoles: "BC", jueves: "BC",
            viernes: "Islandia / Lasa / Petrópolis", sabado: "BC",
            domingo: "Islandia / Lasa / Petrópolis",
          },
        },
        {
          period: "Tarde", time: "16:30", note: "Jueves: 16:00",
          days: {
            lunes: "BC", martes: "Reunión", miercoles: "BC",
            jueves: "Islandia / Lasa / Petrópolis", viernes: "Libre",
            sabado: "Reunión", domingo: "Libre",
          },
        },
      ],
      notes: [
        "BC = territorio de la congregación Benjamin Constant.",
        "Islandia / Lasa / Petrópolis = localidades vecinas.",
      ],
    },
    // Enlaces adicionales, mostrados después de la tabla de servicio del campo
    extraLinks: [
      { label: "Asignaciones para las reuniones", href: "../pdfs/programa-julio-campana.pdf" },
      { label: "Arreglos de conferencia", href: "../assets/arreglos-conferencia-julio.jpg" },
    ],
    // Esta congregación tiene dos ancianos de contacto
    contact: [
      { name: "Jorge Reyes", phone: "559784127110" },
      { name: "Milton Gomes", phone: "556292608585" },
    ],
  },
];

// Une las congregaciones de todas las ciudades en una sola lista
CONGREGATIONS.push(...BENJAMIN_CONSTANT_CONGREGATIONS);

// Disponibiliza os dados para os outros scripts (main.js, auth.js, render.js)
window.CONGREGATIONS = CONGREGATIONS;

// Ordem e rótulos dos dias da semana, usados pelo render.js para montar
// a tabela de programação sempre na mesma ordem.
window.WEEK_DAYS = [
  { key: "lunes", label: "Lunes" },
  { key: "martes", label: "Martes" },
  { key: "miercoles", label: "Miércoles" },
  { key: "jueves", label: "Jueves" },
  { key: "viernes", label: "Viernes" },
  { key: "sabado", label: "Sábado" },
  { key: "domingo", label: "Domingo" },
];
