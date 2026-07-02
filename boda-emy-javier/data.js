/* ============================================================
   DATOS DE LA BODA — EDITA AQUÍ
   ============================================================
   Este es el único archivo que necesitas tocar para personalizar
   toda la página. No es necesario saber programar: solo cambia
   el texto entre comillas " " y guarda el archivo.

   Si algo no aplica todavía, déjalo como está (los placeholders
   ya están listos) y vuelve a editarlo cuando tengas la info.
   ============================================================ */

window.WEDDING_DATA = {

  // -----------------------------------------------------------
  // PAREJA Y FECHA
  // -----------------------------------------------------------
  novios: {
    nombre1: "Emy",
    nombre2: "Javier",
  },

  // Formato: "AAAA-MM-DDTHH:MM:SS" (24 horas). Esta fecha alimenta
  // la cuenta atrás y el botón de "Agregar al calendario".
  fechaEvento: "2026-12-12T12:00:00",

  fechaTextoCorto: "12 / 12 / 2026",
  ciudad: "Oaxaca, Oaxaca",

  // -----------------------------------------------------------
  // FRASE / NOTA DE LOS NOVIOS
  // -----------------------------------------------------------
  fraseApertura: "Nos casamos",
  notaPersonal:
    "Con el corazón lleno de alegría, te invitamos a celebrar la continuación de nuestra nueva vida juntos...",

  // -----------------------------------------------------------
  // ITINERARIO
  // -----------------------------------------------------------
  itinerario: [
    {
      hora: "12:00 PM",
      titulo: "Ceremonia religiosa",
      lugar: "Parroquia del Carmen Alto",
      direccion: "C. de Manuel García Vigil 600-Interior Sn, Ruta Independencia, Centro, 68000 Oaxaca de Juárez, Oax.",
      mapaUrl: "https://maps.google.com/?q=Parroquia+del+Carmen+Alto+Oaxaca",
    },
    {
      hora: "2:00 PM",
      titulo: "Recepción y cena",
      lugar: "Jardín Etnobotánico de Oaxaca",
      direccion: "Reforma s/n, esquina Constitución, Centro, 68000 Oaxaca de Juárez, Oax.",
      mapaUrl: "https://maps.google.com/?q=Jardin+Etnobotanico+de+Oaxaca",
    },
  ],

  // -----------------------------------------------------------
  // CÓDIGO DE VESTIMENTA (opcional, deja "" para ocultar)
  // -----------------------------------------------------------
  codigoVestimenta: "Casual elegante",
  vestimentaDetalle: [
    { genero: "Hombres", descripcion: "Semi formal / Guayabera" },
    { genero: "Mujeres", descripcion: "Formal / Casual tipo cocktail" },
  ],
  notaVestimenta: "Evitar colores blanco y beige, reservados para la novia.",

  // -----------------------------------------------------------
  // HOSPEDAJE
  // -----------------------------------------------------------
  // "preferencial": hoteles con código de reserva y tarifa especial
  // negociada para la boda. "general": otras opciones cercanas al
  // centro, sin tarifa preferencial, por si las anteriores se llenan.
  hospedaje: {
    notaGeneral:
      "Recomendamos reservar con anticipación: diciembre es temporada alta en Oaxaca. Las tarifas preferenciales vencen el 10 de noviembre de 2026; después de esa fecha aplica la tarifa pública.",

    preferencial: [
      {
        nombre: "Grand Fiesta Americana Oaxaca",
        direccion: "Calle de José María Pino Suárez 702, Ruta de la Independencia, Centro, 68000 Oaxaca de Juárez, Oax.",
        tarifa: "Desde $6,307 MXN / noche (1 o 2 personas, Deluxe Plan Europeo)",
        notaTarifa: "También disponible Grand Club desde $6,545 MXN/noche con acceso a área VIP, desayuno americano y bebidas. Persona extra: $535.50 MXN.",
        codigoReserva: "G1WQSP ó BODA EMY Y JAVIER",
        contacto: [
          "Correo: banquetesfgoa@posadas.com",
          "Tel: 01 800 504 5000",
          "Central de reservaciones: 4431108019",
          "WhatsApp: 4431378728",
        ],
        enlace: "https://www.corpo-rate.com/login?groupId=G1WQSP@FGO",
      },
      {
        nombre: "Hotel City Centro by Marriott",
        direccion: "Aldama 410, Barrio de Jalatlaco, 68080 Oaxaca de Juárez, Oax.",
        tarifa: "Desde $3,689 MXN / noche (Sencilla, 1 cama King, 1-2 personas)",
        notaTarifa: "También disponibles: Doble $3,927, Triple $4,284, Cuádruple $4,641 MXN/noche. Incluye internet, centro de negocios y transportación de cortesía 10km a la redonda (sujeto a disponibilidad). Tarifas con IVA e ISH incluidos; desayuno con costo adicional.",
        codigoReserva: "BODA EMY Y JAVIER",
        contacto: [
          "Tel: 951 502 22 70",
          "Correo: ccoax.ventas1@norte19.com",
          "Contacto directo: Susana Vásquez González, +52 951 502 2270 opción 2",
        ],
        enlace: "https://www.marriott.com/es/event-reservations/reservation-link.mi?id=1777316594786&key=GRP&guestreslink2=true&app=resvlink",
      },
      {
        nombre: "Hotel Oaxaca Real",
        direccion: "Calle de Manuel García Vigil 306, Ruta Independencia, Centro, 68000 Oaxaca de Juárez, Oax.",
        tarifa: "Desde $2,000 MXN / noche (Estándar, sencilla o doble, Plan Europeo)",
        notaTarifa: "También disponible Superior desde $2,500 MXN/noche. Bloqueo abierto sujeto a disponibilidad; mínimo 2 noches para mantener tarifa preferente. Pago de la primera noche por depósito o transferencia al confirmar.",
        codigoReserva: "BODA EMY & JAVIER",
        contacto: [
          "ventas@oaxacareal.com / grupos@oaxacareal.com",
          "Tel: 951 506 07 08 ext. 403",
          "951 100 97 78 / 951 506 07 08",
        ],
        enlace: "",
      },
    ],

    // Opciones sin tarifa preferencial, todas en el centro histórico,
    // por si los hoteles de arriba se llenan o buscas otro presupuesto.
    general: [
      { nombre: "Hotel Maela", direccion: "C. de la Constitución 206, Ruta Independencia, Centro, Oaxaca", telefono: "951 516 6022", tarifa: "Desde $1,635/noche" },
      { nombre: "Hotel Casa de los Frailes", direccion: "C. de la Constitución 203, Ruta Independencia, Centro, Oaxaca", telefono: "951 513 6670", tarifa: "Desde $2,500/noche" },
      { nombre: "Hotel Casa Vértiz", direccion: "Reforma 404, Ruta Independencia, Centro, Oaxaca", telefono: "951 516 2525", tarifa: "Desde $2,500/noche" },
      { nombre: "Bakal Hotel Boutique", direccion: "C. de Mariano Abasolo 217, Ruta Independencia, Centro, Oaxaca", telefono: "951 478 6937", tarifa: "Desde $1,800/noche" },
      { nombre: "Hotel Casa Puga", direccion: "C. de Mariano Abasolo 119, Ruta Independencia, Centro, Oaxaca", telefono: "951 746 6719", tarifa: "Desde $2,800/noche" },
      { nombre: "Hotel Los Amantes / Posada Dos Palmas, Casa Índigo y Casa Zanate", direccion: "C. Ignacio Allende 108, Ruta Independencia, Centro, Oaxaca", telefono: "951 514 88 99", tarifa: "$3,000–$4,000/noche" },
      { nombre: "Casa Esmeralda", direccion: "C. de Manuel García Vigil 517, Ruta Independencia, Centro, Oaxaca", telefono: "951 207 6455", tarifa: "Desde $1,700/noche" },
      { nombre: "Hotel Parador Monte Carmelo", direccion: "C. de Manuel García Vigil 705, Ruta Independencia, Centro, Oaxaca", telefono: "951 501 0514", tarifa: "Desde $3,000/noche" },
      { nombre: "Majagua Hotel Boutique Oaxaca", direccion: "Calle de José María Pino Suárez 519, Ruta Independencia, Centro, Oaxaca", telefono: "55 1328 4105", tarifa: "Desde $4,300/noche" },
    ],
  },

  // -----------------------------------------------------------
  // MESA DE REGALOS
  // -----------------------------------------------------------
  mesaDeRegalos: {
	mostrar: false, // cambia a true si quieres mostrar datos bancarios
    textoIntro:
      "Tu presencia es nuestro mejor regalo. Si deseas hacernos un obsequio, contamos con las siguientes opciones:",
    opciones: [
      { tienda: "Liverpool", enlace: "https://www.liverpool.com.mx/mesaderegalos" },
      { tienda: "Amazon", enlace: "https://www.amazon.com.mx" },
    ],
    datosTransferencia: {
      mostrar: false, // cambia a true si quieres mostrar datos bancarios
      banco: "Nombre del banco",
      titular: "Nombre del titular",
      cuenta: "0000 0000 0000 0000",
      clabe: "000000000000000000",
    },
  },

  // -----------------------------------------------------------
  // GALERÍA DE FOTOS
  // -----------------------------------------------------------
  // Coloca tus fotos dentro de la carpeta /assets/gallery/
  // y agrega aquí el nombre de archivo + una descripción corta (alt).
  // Mientras no tengas fotos propias, se muestran marcadores de posición.
  galeria: [
    { archivo: "gallery/foto-1.jpg", alt: "Emy y Javier" },
    { archivo: "gallery/foto-2.jpg", alt: "Emy y Javier" },
    { archivo: "gallery/foto-3.jpg", alt: "Emy y Javier" },
  ],

  // -----------------------------------------------------------
  // RSVP — confirmación de asistencia
  // -----------------------------------------------------------
  rsvp: {
    fechaLimite: "1 de noviembre de 2026",
    // Pega aquí la URL de "Formulario" de Google Forms, o de un
    // Google Sheet conectado a un Apps Script Web App. Mientras
    // esté vacío ("") el formulario solo mostrará un mensaje
    // local de "gracias" sin guardar datos en ningún servidor.
    endpointURL: "",
    whatsappContacto: "5219211820995", // Srita. Mariana
  },

  // -----------------------------------------------------------
  // CONTACTO / DUDAS
  // -----------------------------------------------------------
  contacto: {
    nombre: "Padrinos o persona de contacto",
    telefono: "",
    correo: "",
  },
};
