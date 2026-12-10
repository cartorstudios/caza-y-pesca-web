/* ==========================================================
   CACYP — Contenido editable del sitio
   Para actualizar disciplinas o noticias, modificar solo este archivo.
   ========================================================== */

const CLUB = {
  nombre: "Club Atlético Caza y Pesca",
  sigla: "CACYP",
  lema: "Deporte, familia y comunidad, formando personas a través de los valores del club.",
  fundacion: 1958,
  direccion: "Av. Ángel T. de Alvear 2100",
  localidad: "Don Torcuato, Tigre, Buenos Aires",
  telefono: "11 6695-2232",
  telefonoLink: "+5491166952232",
  // Completar cuando el club confirme estos datos. Si quedan vacíos, el botón no se muestra.
  whatsapp: "",          // ej.: "5491100000000"
  email: "cacyp@cacyp.com.ar",
  horario: "lunes a viernes de 12 a 20 hs",
  instagram: "",         // ej.: "https://www.instagram.com/usuario"
  facebook: ""           // ej.: "https://www.facebook.com/usuario"
};

/*
  DISCIPLINAS
  Fuente: listado "Deportes y actividades" de cacyp.com.ar.
  - "categorias": solo lo que publica el club.
  - "descripcion": descripción general de la disciplina (no del club).
  - Horarios, edades y profesores: completar cuando el club los confirme.
*/
const DISCIPLINAS = [
  { id: "basquet", nombre: "Básquet", grupo: "equipo", icono: "basket",
    categorias: "Masculino y femenino",
    descripcion: "Deporte de equipo que combina velocidad, técnica y juego colectivo." },
  { id: "futbol-masculino", nombre: "Fútbol masculino", grupo: "equipo", icono: "futbol",
    categorias: "Masculino",
    descripcion: "El deporte más popular del país, con eje en el trabajo en equipo y la competencia." },
  { id: "futbol-femenino", nombre: "Fútbol femenino", grupo: "equipo", icono: "futbol",
    categorias: "Infantil y adultas",
    descripcion: "Fútbol para chicas y mujeres, desde la iniciación hasta la categoría de adultas." },
  { id: "hockey", nombre: "Hockey", grupo: "equipo", icono: "hockey",
    categorias: "Ambos sexos",
    descripcion: "Deporte de equipo con palo y bocha que desarrolla coordinación, estrategia y resistencia." },
  { id: "voley-femenino", nombre: "Vóley femenino", grupo: "equipo", icono: "voley",
    categorias: "Infantil y adultas",
    descripcion: "Deporte de red que trabaja la coordinación, los reflejos y la comunicación en equipo." },
  { id: "tenis", nombre: "Tenis", grupo: "raqueta", icono: "tenis",
    categorias: "",
    descripcion: "Deporte de raqueta que combina técnica, concentración y estado físico." },
  { id: "gimnasia-artistica", nombre: "Gimnasia artística", grupo: "gimnasia", icono: "gimnasia",
    categorias: "",
    descripcion: "Disciplina que desarrolla fuerza, flexibilidad, equilibrio y expresión corporal." },
  { id: "patin", nombre: "Patín", grupo: "gimnasia", icono: "patin",
    categorias: "",
    descripcion: "Disciplina sobre ruedas que combina destreza técnica, ritmo y coreografía." },
  { id: "iniciacion-deportiva", nombre: "Iniciación deportiva", grupo: "gimnasia", icono: "iniciacion",
    categorias: "",
    descripcion: "Primer contacto con el deporte a través del juego y el desarrollo de habilidades motrices." },
  { id: "aikido", nombre: "Aikido", grupo: "marciales", icono: "marcial",
    categorias: "",
    descripcion: "Arte marcial de origen japonés basado en el control, el equilibrio y la armonía de movimiento." },
  { id: "taekwondo", nombre: "Taekwondo", grupo: "marciales", icono: "marcial",
    categorias: "",
    descripcion: "Arte marcial de origen coreano que trabaja técnica, disciplina y respeto." },
  { id: "funcional", nombre: "Funcional", grupo: "bienestar", icono: "funcional",
    categorias: "Turno mañana y turno tarde",
    descripcion: "Entrenamiento de fuerza, resistencia y movilidad con ejercicios basados en movimientos naturales." },
  { id: "entrenamiento-personalizado", nombre: "Entrenamiento personalizado", grupo: "bienestar", icono: "personal",
    categorias: "",
    descripcion: "Planificación de entrenamiento adaptada a los objetivos de cada persona." },
  { id: "yoga", nombre: "Yoga", grupo: "bienestar", icono: "yoga",
    categorias: "",
    descripcion: "Práctica que integra posturas, respiración y relajación." },
  { id: "adulma", nombre: "ADULMA", grupo: "bienestar", icono: "adulma",
    categorias: "",
    descripcion: "Actividad del club. Consultá en secretaría por la modalidad, los días y los horarios." }
];

const GRUPOS = {
  todas: "Todas",
  equipo: "Deportes de equipo",
  raqueta: "Raqueta",
  gimnasia: "Gimnasia y patín",
  marciales: "Artes marciales",
  bienestar: "Entrenamiento y bienestar"
};

/*
  NOVEDADES
  Para agregar una noticia: copiar un bloque y completarlo.
  "fecha" es opcional (formato libre, ej.: "15 de enero de 2027").
*/
const NOVEDADES = [
  {
    categoria: "Verano",
    titulo: "Colonia de Verano",
    fecha: "",
    imagen: "img/club/colonia.jpg",
    resumen: "Una propuesta para chicos con juegos, actividades recreativas y deportivas, y tiempo al aire libre en un entorno seguro y familiar.",
    texto: [
      "La Colonia de Verano del Club Atlético Caza y Pesca es una propuesta pensada para que los chicos disfruten del verano con juegos, actividades recreativas y deportivas, y tiempo al aire libre, en un entorno seguro y familiar.",
      "La colonia promueve la diversión, la socialización y el desarrollo integral de cada chico.",
      "Informes e inscripción: cacyp@cacyp.com.ar o al 11 6695-2232, de lunes a viernes de 12 a 20 hs."
    ]
  },
  {
    categoria: "Comunidad",
    titulo: "Gran Sorteo Navideño CACYP",
    fecha: "",
    imagen: "img/club/sorteo.jpg",
    resumen: "Sacate una foto con la decoración navideña del club, compartila y participá. Los ganadores se anuncian el 30 de diciembre.",
    texto: [
      "Para participar del Gran Sorteo Navideño CACYP:",
      "1. Sacate una foto con la decoración navideña del club.",
      "2. Compartila en tus historias y etiquetá al club.",
      "3. Mencioná a dos amigos en la publicación.",
      "Si los amigos que etiquetás empiezan a seguir al club, sumás más chances.",
      "Se puede participar hasta el 30 de diciembre, día en que se anuncian los ganadores."
    ]
  }
];

/* Imágenes de la historia del club (carpeta img/club) */
const HISTORIA_IMAGENES = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `img/club/historia-${n}.jpg`);
