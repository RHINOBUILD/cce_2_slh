/**
 * CCE 2.0 · Ruta "Inglés para la atención hospitalaria" (5 cursos).
 *
 * Está separada de Catalogo.gs para que "Actualizar catálogo" no la publique por accidente.
 * 1. agregarInglesBorrador()  carga los cursos y la ruta INACTIVOS: el personal no los ve.
 * 2. publicarIngles()         los activa cuando estén aprobados.
 * 3. ocultarIngles()          los vuelve a desactivar.
 * No borran avances, calificaciones ni constancias, ni tocan otros cursos.
 */
function agregarInglesBorrador() {
  var t = table_('CURSOS', true);
  CCE_INGLES.forEach(function (c) {
    var v = {
      TITULO: c.titulo, AREA: c.area, HORAS: c.horas, DESCRIPCION: c.descripcion,
      LECCIONES_JSON: JSON.stringify(c.lecciones), EVALUACION_JSON: JSON.stringify(c.evaluacion),
      OBJETIVOS: c.objetivos.join('\n'), DIRIGIDO_A: c.dirigido, NIVEL: c.nivel
    };
    var row = t.find(function (r) { return String(r.ID).trim() === c.id; });
    if (row) { t.update(row, v); return; }
    v.ID = c.id; v.OBLIGATORIO = 'NO'; v.EMPRESAS = ''; v.ACTIVO = 'NO'; v.ORDEN = c.orden; v.IMAGEN = '';
    t.append(v);
  });
  var r = table_('RUTAS', true), k = CCE_RUTA_INGLES;
  if (!r.find(function (x) { return String(x.ID).trim() === k.id; })) {
    r.append({ ID: k.id, TITULO: k.titulo, DESCRIPCION: k.descripcion, CURSOS: k.cursos.join(', '), PUESTOS: '', AREAS: '', EMPRESAS: '', ACTIVO: 'NO', ORDEN: k.orden });
  }
}
function publicarIngles() { activarIngles_('SI'); }
function ocultarIngles() { activarIngles_('NO'); }
function activarIngles_(valor) {
  var ids = CCE_INGLES.map(function (c) { return c.id; });
  [['CURSOS', ids], ['RUTAS', [CCE_RUTA_INGLES.id]]].forEach(function (x) {
    x[1].forEach(function (id) {
      var t = table_(x[0], true), row = t.find(function (r) { return String(r.ID).trim() === id; });
      if (!row) throw new Error('Falta "' + id + '". Ejecuta primero agregarInglesBorrador().');
      t.update(row, { ACTIVO: valor });
    });
  });
}

var CCE_RUTA_INGLES = {
  "id": "ingles-atencion-hospitalaria",
  "titulo": "Inglés para la atención hospitalaria",
  "descripcion": "Frases útiles para recibir, orientar y atender a pacientes que hablan inglés: básico, admisión, atención clínica, urgencias, teléfono y trato.",
  "cursos": [
    "ingles-basico",
    "ingles-admision",
    "ingles-clinico",
    "ingles-urgencias",
    "ingles-telefono-trato"
  ],
  "orden": 20
};

var CCE_INGLES = [
  {
    "id": "ingles-basico",
    "titulo": "Inglés básico para el hospital",
    "area": "Inglés",
    "horas": 0.5,
    "obligatorio": false,
    "descripcion": "Saludar, pedir datos, manejar números y fechas, y orientar a un visitante que habla inglés.",
    "orden": 400,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Saludar y presentarte",
        "duracion": "1:54 min",
        "texto": "Vas a aprender a dar la bienvenida, presentarte y pedir que te repitan. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-basico-1.mp4",
        "segundosMinimos": 102,
        "subtitulos": [
          [
            0.8,
            4.9,
            "Inglés básico para el hospital. Módulo 1: Saludar y presentarte."
          ],
          [
            5.3,
            9.3,
            "Vas a aprender a dar la bienvenida, presentarte y pedir que te repitan."
          ],
          [
            10.4,
            13.8,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.7,
            16.7,
            "Buenos días. ¿En qué puedo ayudarle?"
          ],
          [
            17.2,
            19.7,
            "Good morning. How can I help you?"
          ],
          [
            22.9,
            24.9,
            "Good morning. How can I help you?"
          ],
          [
            25.9,
            26.9,
            "¿Cómo se llama?"
          ],
          [
            27.4,
            28.6,
            "What is your name?"
          ],
          [
            30.8,
            31.8,
            "What is your name?"
          ],
          [
            32.8,
            33.9,
            "Mucho gusto."
          ],
          [
            34.3,
            35.9,
            "Nice to meet you."
          ],
          [
            38.1,
            39.2,
            "Nice to meet you."
          ],
          [
            40.2,
            41.9,
            "Tome asiento, por favor."
          ],
          [
            42.4,
            43.8,
            "Please have a seat."
          ],
          [
            46.0,
            47.2,
            "Please have a seat."
          ],
          [
            48.2,
            49.7,
            "Un momento, por favor."
          ],
          [
            50.2,
            51.9,
            "One moment, please."
          ],
          [
            54.1,
            55.4,
            "One moment, please."
          ],
          [
            56.4,
            58.1,
            "¿Puede repetirlo, por favor?"
          ],
          [
            58.6,
            60.5,
            "Could you repeat that, please?"
          ],
          [
            63.0,
            64.6,
            "Could you repeat that, please?"
          ],
          [
            65.6,
            67.9,
            "¿Puede hablar más despacio, por favor?"
          ],
          [
            68.3,
            70.8,
            "Could you speak more slowly, please?"
          ],
          [
            74.0,
            75.8,
            "Could you speak more slowly, please?"
          ],
          [
            76.8,
            78.3,
            "Hablo un poco de inglés."
          ],
          [
            78.8,
            80.6,
            "I speak a little English."
          ],
          [
            82.9,
            84.3,
            "I speak a little English."
          ],
          [
            85.4,
            87.8,
            "Ahora escucha la conversación completa."
          ],
          [
            88.4,
            90.3,
            "Good morning. How can I help you?"
          ],
          [
            90.8,
            92.8,
            "Hi. I'm here to see a doctor."
          ],
          [
            93.3,
            94.9,
            "Of course. What is your name?"
          ],
          [
            95.4,
            97.3,
            "My name is David Miller."
          ],
          [
            97.8,
            100.6,
            "Nice to meet you, Mister Miller. Please have a seat."
          ],
          [
            101.2,
            102.0,
            "Thank you."
          ],
          [
            103.1,
            103.8,
            "Recuerda."
          ],
          [
            104.1,
            108.3,
            "No finjas que entendiste. Pedir que repitan es más seguro que adivinar"
          ],
          [
            109.0,
            113.2,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-basico-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Números, fechas y horas",
        "duracion": "2:00 min",
        "texto": "Vas a pedir fechas, teléfonos y horarios, y a confirmarlos sin errores. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-basico-2.mp4",
        "segundosMinimos": 108,
        "subtitulos": [
          [
            0.8,
            4.7,
            "Inglés básico para el hospital. Módulo 2: Números, fechas y horas."
          ],
          [
            5.1,
            9.3,
            "Vas a pedir fechas, teléfonos y horarios, y a confirmarlos sin errores."
          ],
          [
            10.4,
            13.8,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.7,
            16.5,
            "¿Cuál es su fecha de nacimiento?"
          ],
          [
            17.0,
            18.8,
            "What is your date of birth?"
          ],
          [
            21.0,
            22.4,
            "What is your date of birth?"
          ],
          [
            23.4,
            24.8,
            "¿Cuántos años tiene?"
          ],
          [
            25.2,
            26.7,
            "How old are you?"
          ],
          [
            28.9,
            30.1,
            "How old are you?"
          ],
          [
            31.1,
            32.9,
            "¿Cuál es su número de teléfono?"
          ],
          [
            33.3,
            35.0,
            "What is your phone number?"
          ],
          [
            37.2,
            38.4,
            "What is your phone number?"
          ],
          [
            39.4,
            41.2,
            "¿Puede escribirlo, por favor?"
          ],
          [
            41.6,
            43.7,
            "Could you write it down, please?"
          ],
          [
            46.3,
            47.9,
            "Could you write it down, please?"
          ],
          [
            48.9,
            50.9,
            "Su cita es a las tres y media."
          ],
          [
            51.4,
            54.0,
            "Your appointment is at three thirty."
          ],
          [
            57.2,
            59.1,
            "Your appointment is at three thirty."
          ],
          [
            60.1,
            62.2,
            "Su cuarto es el doscientos cinco."
          ],
          [
            62.6,
            65.0,
            "Your room number is two oh five."
          ],
          [
            68.0,
            69.9,
            "Your room number is two oh five."
          ],
          [
            70.9,
            72.6,
            "¿Por la mañana o por la tarde?"
          ],
          [
            73.1,
            75.5,
            "In the morning or in the afternoon?"
          ],
          [
            78.5,
            80.3,
            "In the morning or in the afternoon?"
          ],
          [
            81.3,
            82.2,
            "¿Es correcto?"
          ],
          [
            82.7,
            84.1,
            "Is that correct?"
          ],
          [
            86.3,
            87.4,
            "Is that correct?"
          ],
          [
            88.5,
            90.8,
            "Ahora escucha la conversación completa."
          ],
          [
            91.4,
            92.8,
            "What is your date of birth?"
          ],
          [
            93.4,
            95.3,
            "March fourth, nineteen eighty."
          ],
          [
            95.8,
            98.6,
            "March fourth, nineteen eighty. Is that correct?"
          ],
          [
            99.1,
            100.4,
            "Yes, that's correct."
          ],
          [
            100.9,
            102.9,
            "Your appointment is at three thirty."
          ],
          [
            103.4,
            104.6,
            "Great, thank you."
          ],
          [
            105.6,
            106.4,
            "Recuerda."
          ],
          [
            106.6,
            114.3,
            "En Estados Unidos la fecha se escribe mes, día y año: 03/04 es 4 de marzo. Confirma el mes con palabras"
          ],
          [
            115.0,
            119.2,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-basico-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Orientar dentro del hospital",
        "duracion": "1:53 min",
        "texto": "Vas a dar indicaciones sencillas y a acompañar a una persona que no conoce el hospital. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-basico-3.mp4",
        "segundosMinimos": 101,
        "subtitulos": [
          [
            0.8,
            5.1,
            "Inglés básico para el hospital. Módulo 3: Orientar dentro del hospital."
          ],
          [
            5.5,
            10.7,
            "Vas a dar indicaciones sencillas y a acompañar a una persona que no conoce el hospital."
          ],
          [
            11.8,
            15.1,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            16.0,
            17.3,
            "¿Qué está buscando?"
          ],
          [
            17.8,
            19.3,
            "What are you looking for?"
          ],
          [
            21.5,
            22.8,
            "What are you looking for?"
          ],
          [
            23.8,
            24.8,
            "Siga derecho."
          ],
          [
            25.2,
            26.7,
            "Go straight ahead."
          ],
          [
            28.9,
            30.0,
            "Go straight ahead."
          ],
          [
            31.0,
            32.5,
            "Dé vuelta a la izquierda."
          ],
          [
            33.0,
            34.2,
            "Turn left."
          ],
          [
            36.4,
            37.2,
            "Turn left."
          ],
          [
            38.2,
            39.8,
            "Dé vuelta a la derecha."
          ],
          [
            40.2,
            41.4,
            "Turn right."
          ],
          [
            43.6,
            44.4,
            "Turn right."
          ],
          [
            45.4,
            47.7,
            "El baño está al fondo del pasillo."
          ],
          [
            48.1,
            50.8,
            "The restroom is at the end of the hall."
          ],
          [
            54.2,
            56.2,
            "The restroom is at the end of the hall."
          ],
          [
            57.2,
            58.8,
            "Está en el segundo piso."
          ],
          [
            59.3,
            61.3,
            "It is on the second floor."
          ],
          [
            63.8,
            65.4,
            "It is on the second floor."
          ],
          [
            66.4,
            68.0,
            "Acompáñeme, por favor."
          ],
          [
            68.4,
            70.1,
            "Please come with me."
          ],
          [
            72.3,
            73.4,
            "Please come with me."
          ],
          [
            74.4,
            76.0,
            "Espere aquí, por favor."
          ],
          [
            76.4,
            77.9,
            "Please wait here."
          ],
          [
            80.1,
            81.1,
            "Please wait here."
          ],
          [
            82.2,
            84.6,
            "Ahora escucha la conversación completa."
          ],
          [
            85.2,
            87.6,
            "Excuse me. Where is the pharmacy?"
          ],
          [
            88.1,
            89.9,
            "Go straight ahead and turn left."
          ],
          [
            90.4,
            92.1,
            "Sorry, could you repeat that?"
          ],
          [
            92.7,
            95.9,
            "Of course. Straight ahead, then left. Please come with me."
          ],
          [
            96.4,
            97.7,
            "Thank you so much."
          ],
          [
            98.2,
            99.2,
            "You're welcome."
          ],
          [
            100.2,
            101.0,
            "Recuerda."
          ],
          [
            101.2,
            106.7,
            "Si la persona se ve confundida, con dolor o mareada, no solo le indiques el camino: acompáñala"
          ],
          [
            107.5,
            111.7,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-basico-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "practica",
        "titulo": "Práctica: elige la frase correcta",
        "duracion": "5 min",
        "texto": "Responde antes de presentar la evaluación. Puedes repetirla las veces que necesites.",
        "segundosMinimos": 0,
        "preguntas": [
          {
            "pregunta": "Elige cómo se dice en inglés: “Buenos días. ¿En qué puedo ayudarle?”",
            "opciones": [
              "Good morning. How can I help you?",
              "Please have a seat.",
              "Could you repeat that, please?",
              "Could you speak more slowly, please?"
            ],
            "correcta": 0,
            "explicacion": "“Good morning. How can I help you?” suena parecido a: gud mórning. jáu can ái jelp iú."
          },
          {
            "pregunta": "Elige qué significa: “Could you repeat that, please?”",
            "opciones": [
              "Buenos días. ¿En qué puedo ayudarle?",
              "Mucho gusto.",
              "Tome asiento, por favor.",
              "¿Puede repetirlo, por favor?"
            ],
            "correcta": 3,
            "explicacion": "“Could you repeat that, please?” suena parecido a: cud iú ripíit dat, plíis."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “¿Cuántos años tiene?”",
            "opciones": [
              "Your appointment is at three thirty.",
              "In the morning or in the afternoon?",
              "How old are you?",
              "Is that correct?"
            ],
            "correcta": 2,
            "explicacion": "“How old are you?” suena parecido a: jáu óuld ar iú."
          },
          {
            "pregunta": "Elige qué significa: “Your appointment is at three thirty.”",
            "opciones": [
              "¿Es correcto?",
              "Su cita es a las tres y media.",
              "¿Cuántos años tiene?",
              "¿Cuál es su número de teléfono?"
            ],
            "correcta": 1,
            "explicacion": "“Your appointment is at three thirty.” suena parecido a: iór apóintment is at zríi zérti."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “¿Qué está buscando?”",
            "opciones": [
              "What are you looking for?",
              "Turn right.",
              "It is on the second floor.",
              "Please come with me."
            ],
            "correcta": 0,
            "explicacion": "“What are you looking for?” suena parecido a: uát ar iú lúking for."
          },
          {
            "pregunta": "Elige qué significa: “Turn right.”",
            "opciones": [
              "Acompáñeme, por favor.",
              "¿Qué está buscando?",
              "Siga derecho.",
              "Dé vuelta a la derecha."
            ],
            "correcta": 3,
            "explicacion": "“Turn right.” suena parecido a: tern ráit."
          }
        ]
      }
    ],
    "evaluacion": [
      {
        "pregunta": "Un visitante habla muy rápido y no le entendiste. ¿Qué haces?",
        "opciones": [
          "Le dices “Could you speak more slowly, please?”",
          "Le dices “Yes, okay” y sigues",
          "Te retiras a buscar otra tarea",
          "Repites en español más fuerte"
        ],
        "correcta": 0
      },
      {
        "pregunta": "Un paciente de Estados Unidos escribe 03/04/1980 como fecha de nacimiento. ¿Qué significa normalmente?",
        "opciones": [
          "3 de abril de 1980",
          "4 de marzo de 1980",
          "Marzo de 1904",
          "No se puede registrar"
        ],
        "correcta": 1
      },
      {
        "pregunta": "¿Cuál es la mejor forma de confirmar una fecha de nacimiento?",
        "opciones": [
          "Darla por buena si se ve clara",
          "Preguntar solo el año",
          "Repetirla con el nombre del mes y preguntar “Is that correct?”",
          "Pedir que firme sin leer"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Alguien pregunta por la farmacia y se ve mareado. ¿Qué frase usas?",
        "opciones": [
          "Go straight ahead.",
          "It is on the second floor.",
          "What is your phone number?",
          "Please come with me."
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige qué significa: “Nice to meet you.”",
        "opciones": [
          "¿Puede repetirlo, por favor?",
          "Mucho gusto.",
          "Hablo un poco de inglés.",
          "Buenos días. ¿En qué puedo ayudarle?"
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Puede hablar más despacio, por favor?”",
        "opciones": [
          "What is your name?",
          "Please have a seat.",
          "Could you speak more slowly, please?",
          "One moment, please."
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige qué significa: “What is your date of birth?”",
        "opciones": [
          "¿Puede escribirlo, por favor?",
          "Su cuarto es el doscientos cinco.",
          "¿Por la mañana o por la tarde?",
          "¿Cuál es su fecha de nacimiento?"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Es correcto?”",
        "opciones": [
          "Is that correct?",
          "What is your phone number?",
          "Your appointment is at three thirty.",
          "Your room number is two oh five."
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige qué significa: “The restroom is at the end of the hall.”",
        "opciones": [
          "Espere aquí, por favor.",
          "El baño está al fondo del pasillo.",
          "Siga derecho.",
          "Dé vuelta a la izquierda."
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Acompáñeme, por favor.”",
        "opciones": [
          "Go straight ahead.",
          "Turn right.",
          "Please come with me.",
          "The restroom is at the end of the hall."
        ],
        "correcta": 2
      }
    ],
    "objetivos": [
      "Saludar y presentarte con frases cortas y claras.",
      "Pedir que repitan o hablen más despacio.",
      "Preguntar y confirmar fechas, horas y números.",
      "Orientar a una persona dentro del hospital."
    ],
    "dirigido": "Todo el personal que tiene contacto con pacientes y visitantes.",
    "nivel": "Básico"
  },
  {
    "id": "ingles-admision",
    "titulo": "Inglés para recepción y admisión",
    "area": "Inglés",
    "horas": 0.5,
    "obligatorio": false,
    "descripcion": "Registrar al paciente, hablar de seguro y pagos, y manejar la sala de espera en inglés.",
    "orden": 410,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Registrar al paciente",
        "duracion": "2:01 min",
        "texto": "Vas a pedir los datos del registro de forma clara y amable. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-admision-1.mp4",
        "segundosMinimos": 109,
        "subtitulos": [
          [
            0.8,
            5.1,
            "Inglés para recepción y admisión. Módulo 1: Registrar al paciente."
          ],
          [
            5.5,
            9.1,
            "Vas a pedir los datos del registro de forma clara y amable."
          ],
          [
            10.2,
            13.5,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.4,
            15.4,
            "¿Tiene cita?"
          ],
          [
            15.8,
            17.5,
            "Do you have an appointment?"
          ],
          [
            19.7,
            21.1,
            "Do you have an appointment?"
          ],
          [
            22.1,
            23.6,
            "¿Es su primera visita?"
          ],
          [
            24.1,
            26.1,
            "Is this your first visit?"
          ],
          [
            28.7,
            30.2,
            "Is this your first visit?"
          ],
          [
            31.2,
            33.7,
            "¿Me permite una identificación, por favor?"
          ],
          [
            34.1,
            36.7,
            "May I see your ID, please?"
          ],
          [
            40.0,
            42.0,
            "May I see your ID, please?"
          ],
          [
            43.0,
            44.6,
            "¿Cómo se escribe su apellido?"
          ],
          [
            45.1,
            47.2,
            "How do you spell your last name?"
          ],
          [
            49.8,
            51.4,
            "How do you spell your last name?"
          ],
          [
            52.4,
            53.6,
            "¿Dónde se hospeda?"
          ],
          [
            54.0,
            55.4,
            "Where are you staying?"
          ],
          [
            57.6,
            58.8,
            "Where are you staying?"
          ],
          [
            59.8,
            61.7,
            "¿Quién es su contacto de emergencia?"
          ],
          [
            62.2,
            64.7,
            "Who is your emergency contact?"
          ],
          [
            67.9,
            69.9,
            "Who is your emergency contact?"
          ],
          [
            70.9,
            72.8,
            "Llene este formato, por favor."
          ],
          [
            73.2,
            75.2,
            "Please fill out this form."
          ],
          [
            77.6,
            79.1,
            "Please fill out this form."
          ],
          [
            80.1,
            81.5,
            "Firme aquí, por favor."
          ],
          [
            82.0,
            83.5,
            "Please sign here."
          ],
          [
            85.7,
            86.7,
            "Please sign here."
          ],
          [
            87.8,
            90.2,
            "Ahora escucha la conversación completa."
          ],
          [
            90.8,
            92.6,
            "Hello. Do you have an appointment?"
          ],
          [
            93.2,
            94.3,
            "No, I don't."
          ],
          [
            94.8,
            97.5,
            "That's okay. May I see your ID, please?"
          ],
          [
            98.1,
            99.1,
            "Here you go."
          ],
          [
            99.7,
            101.2,
            "How do you spell your last name?"
          ],
          [
            101.8,
            104.4,
            "It's Miller. M, I, L, L, E, R."
          ],
          [
            105.5,
            106.2,
            "Recuerda."
          ],
          [
            106.5,
            115.3,
            "Pide que el paciente diga su nombre completo y su fecha de nacimiento. No se los sugieras, igual que en AESP 1"
          ],
          [
            116.1,
            120.3,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-admision-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Seguro y formas de pago",
        "duracion": "2:02 min",
        "texto": "Vas a preguntar por el seguro y a explicar costos sin comprometerte de más. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-admision-2.mp4",
        "segundosMinimos": 110,
        "subtitulos": [
          [
            0.8,
            5.0,
            "Inglés para recepción y admisión. Módulo 2: Seguro y formas de pago."
          ],
          [
            5.4,
            9.7,
            "Vas a preguntar por el seguro y a explicar costos sin comprometerte de más."
          ],
          [
            10.8,
            14.2,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.1,
            16.5,
            "¿Tiene seguro médico?"
          ],
          [
            16.9,
            19.1,
            "Do you have medical insurance?"
          ],
          [
            21.9,
            23.6,
            "Do you have medical insurance?"
          ],
          [
            24.6,
            26.7,
            "¿Me permite su tarjeta del seguro?"
          ],
          [
            27.2,
            29.4,
            "May I see your insurance card?"
          ],
          [
            32.2,
            34.0,
            "May I see your insurance card?"
          ],
          [
            35.0,
            37.2,
            "Necesitamos verificar su cobertura."
          ],
          [
            37.6,
            40.1,
            "We need to verify your coverage."
          ],
          [
            43.2,
            45.1,
            "We need to verify your coverage."
          ],
          [
            46.1,
            47.9,
            "Puede tardar unos minutos."
          ],
          [
            48.3,
            50.2,
            "It may take a few minutes."
          ],
          [
            52.7,
            54.1,
            "It may take a few minutes."
          ],
          [
            55.1,
            56.8,
            "Este es el costo estimado."
          ],
          [
            57.2,
            59.7,
            "This is the estimated cost."
          ],
          [
            62.8,
            64.6,
            "This is the estimated cost."
          ],
          [
            65.6,
            66.9,
            "¿Cómo desea pagar?"
          ],
          [
            67.4,
            69.1,
            "How would you like to pay?"
          ],
          [
            71.3,
            72.7,
            "How would you like to pay?"
          ],
          [
            73.7,
            75.2,
            "¿Efectivo o tarjeta?"
          ],
          [
            75.6,
            77.0,
            "Cash or card?"
          ],
          [
            79.2,
            80.3,
            "Cash or card?"
          ],
          [
            81.3,
            82.6,
            "Aquí tiene su recibo."
          ],
          [
            83.1,
            84.8,
            "Here is your receipt."
          ],
          [
            87.0,
            88.2,
            "Here is your receipt."
          ],
          [
            89.3,
            91.6,
            "Ahora escucha la conversación completa."
          ],
          [
            92.2,
            94.0,
            "Do you have medical insurance?"
          ],
          [
            94.6,
            96.8,
            "Yes. Will my insurance cover this?"
          ],
          [
            97.3,
            100.8,
            "We need to verify your coverage. It may take a few minutes."
          ],
          [
            101.3,
            102.8,
            "Okay. How much is it?"
          ],
          [
            103.4,
            105.2,
            "This is the estimated cost."
          ],
          [
            105.8,
            107.2,
            "I will pay by card."
          ],
          [
            108.3,
            109.0,
            "Recuerda."
          ],
          [
            109.3,
            116.1,
            "No prometas que el seguro va a pagar. Di que vas a verificar. En una urgencia, primero la atención y después el trámite"
          ],
          [
            116.8,
            121.0,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-admision-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Sala de espera",
        "duracion": "1:58 min",
        "texto": "Vas a informar tiempos de espera y a estar atento a quien se siente peor. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-admision-3.mp4",
        "segundosMinimos": 106,
        "subtitulos": [
          [
            0.8,
            4.6,
            "Inglés para recepción y admisión. Módulo 3: Sala de espera."
          ],
          [
            5.0,
            9.0,
            "Vas a informar tiempos de espera y a estar atento a quien se siente peor."
          ],
          [
            10.1,
            13.5,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.4,
            15.9,
            "El doctor lo verá pronto."
          ],
          [
            16.4,
            18.6,
            "The doctor will see you shortly."
          ],
          [
            21.3,
            23.1,
            "The doctor will see you shortly."
          ],
          [
            24.1,
            25.4,
            "Disculpe la espera."
          ],
          [
            25.8,
            27.5,
            "Sorry about the wait."
          ],
          [
            29.7,
            31.0,
            "Sorry about the wait."
          ],
          [
            32.0,
            33.8,
            "Hay un paciente antes que usted."
          ],
          [
            34.3,
            36.7,
            "There is one patient ahead of you."
          ],
          [
            39.7,
            41.3,
            "There is one patient ahead of you."
          ],
          [
            42.3,
            44.5,
            "La enfermera lo llamará por su nombre."
          ],
          [
            45.0,
            46.9,
            "The nurse will call your name."
          ],
          [
            49.3,
            50.9,
            "The nurse will call your name."
          ],
          [
            51.9,
            53.8,
            "¿Necesita una silla de ruedas?"
          ],
          [
            54.3,
            55.8,
            "Do you need a wheelchair?"
          ],
          [
            58.0,
            59.2,
            "Do you need a wheelchair?"
          ],
          [
            60.2,
            61.8,
            "¿Viene alguien con usted?"
          ],
          [
            62.2,
            63.9,
            "Is anyone with you?"
          ],
          [
            66.1,
            67.3,
            "Is anyone with you?"
          ],
          [
            68.3,
            70.0,
            "Si se siente peor, avíseme."
          ],
          [
            70.5,
            73.1,
            "If you feel worse, please tell me."
          ],
          [
            76.3,
            78.1,
            "If you feel worse, please tell me."
          ],
          [
            79.1,
            80.5,
            "Que se mejore pronto."
          ],
          [
            80.9,
            83.1,
            "I hope you feel better soon."
          ],
          [
            85.8,
            87.4,
            "I hope you feel better soon."
          ],
          [
            88.5,
            90.9,
            "Ahora escucha la conversación completa."
          ],
          [
            91.5,
            92.9,
            "How long is the wait?"
          ],
          [
            93.5,
            95.2,
            "There is one patient ahead of you."
          ],
          [
            95.7,
            98.1,
            "I don't feel well. I have chest pain."
          ],
          [
            98.7,
            100.3,
            "I will get the nurse right now."
          ],
          [
            100.8,
            101.7,
            "Thank you."
          ],
          [
            102.3,
            103.6,
            "Please stay here with me."
          ],
          [
            104.7,
            105.4,
            "Recuerda."
          ],
          [
            105.7,
            111.7,
            "Dolor de pecho, falta de aire, sangrado o desmayo no esperan turno: avisa de inmediato a enfermería"
          ],
          [
            112.5,
            116.6,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-admision-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "practica",
        "titulo": "Práctica: elige la frase correcta",
        "duracion": "5 min",
        "texto": "Responde antes de presentar la evaluación. Puedes repetirla las veces que necesites.",
        "segundosMinimos": 0,
        "preguntas": [
          {
            "pregunta": "Elige cómo se dice en inglés: “¿Tiene cita?”",
            "opciones": [
              "How do you spell your last name?",
              "Do you have an appointment?",
              "Who is your emergency contact?",
              "Please fill out this form."
            ],
            "correcta": 1,
            "explicacion": "“Do you have an appointment?” suena parecido a: du iú jav an apóintment."
          },
          {
            "pregunta": "Elige qué significa: “Who is your emergency contact?”",
            "opciones": [
              "¿Quién es su contacto de emergencia?",
              "¿Tiene cita?",
              "¿Me permite una identificación, por favor?",
              "¿Cómo se escribe su apellido?"
            ],
            "correcta": 0,
            "explicacion": "“Who is your emergency contact?” suena parecido a: ju is iór emérllensi cóntact."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “¿Me permite su tarjeta del seguro?”",
            "opciones": [
              "This is the estimated cost.",
              "Cash or card?",
              "Here is your receipt.",
              "May I see your insurance card?"
            ],
            "correcta": 3,
            "explicacion": "“May I see your insurance card?” suena parecido a: méi ái síi iór inshúrans card."
          },
          {
            "pregunta": "Elige qué significa: “This is the estimated cost.”",
            "opciones": [
              "Aquí tiene su recibo.",
              "¿Me permite su tarjeta del seguro?",
              "Este es el costo estimado.",
              "Necesitamos verificar su cobertura."
            ],
            "correcta": 2,
            "explicacion": "“This is the estimated cost.” suena parecido a: dis is di éstimeited cost."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “El doctor lo verá pronto.”",
            "opciones": [
              "The nurse will call your name.",
              "The doctor will see you shortly.",
              "Is anyone with you?",
              "If you feel worse, please tell me."
            ],
            "correcta": 1,
            "explicacion": "“The doctor will see you shortly.” suena parecido a: de dóctor uil síi iú shórtli."
          },
          {
            "pregunta": "Elige qué significa: “The nurse will call your name.”",
            "opciones": [
              "La enfermera lo llamará por su nombre.",
              "Si se siente peor, avíseme.",
              "El doctor lo verá pronto.",
              "Disculpe la espera."
            ],
            "correcta": 0,
            "explicacion": "“The nurse will call your name.” suena parecido a: de ners uil col iór néim."
          }
        ]
      }
    ],
    "evaluacion": [
      {
        "pregunta": "El paciente pregunta: “Will my insurance cover this?” ¿Qué respondes?",
        "opciones": [
          "Yes, everything is covered.",
          "We need to verify your coverage.",
          "No, it is not covered.",
          "I don’t know. Next, please."
        ],
        "correcta": 1
      },
      {
        "pregunta": "En la sala de espera alguien dice: “I have chest pain.” ¿Qué haces primero?",
        "opciones": [
          "Le pides la tarjeta del seguro",
          "Le dices que espere su turno",
          "Avisas de inmediato a enfermería",
          "Le ofreces agua"
        ],
        "correcta": 2
      },
      {
        "pregunta": "No sabes escribir el apellido del paciente. ¿Qué preguntas?",
        "opciones": [
          "How do you spell your last name?",
          "Where are you staying?",
          "Is anyone with you?",
          "Do you have an appointment?"
        ],
        "correcta": 0
      },
      {
        "pregunta": "¿Cuál es la forma correcta de confirmar la identidad?",
        "opciones": [
          "Decir “You are David Miller, right?”",
          "Usar el número de cuarto",
          "Aceptar un gesto con la cabeza",
          "Preguntar “What is your name?” y “What is your date of birth?”"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige qué significa: “May I see your ID, please?”",
        "opciones": [
          "¿Quién es su contacto de emergencia?",
          "Firme aquí, por favor.",
          "¿Me permite una identificación, por favor?",
          "¿Tiene cita?"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Llene este formato, por favor.”",
        "opciones": [
          "Is this your first visit?",
          "How do you spell your last name?",
          "Where are you staying?",
          "Please fill out this form."
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige qué significa: “Do you have medical insurance?”",
        "opciones": [
          "¿Tiene seguro médico?",
          "Puede tardar unos minutos.",
          "¿Cómo desea pagar?",
          "¿Efectivo o tarjeta?"
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Aquí tiene su recibo.”",
        "opciones": [
          "We need to verify your coverage.",
          "Here is your receipt.",
          "This is the estimated cost.",
          "How would you like to pay?"
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige qué significa: “Do you need a wheelchair?”",
        "opciones": [
          "Que se mejore pronto.",
          "Disculpe la espera.",
          "¿Necesita una silla de ruedas?",
          "Hay un paciente antes que usted."
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Si se siente peor, avíseme.”",
        "opciones": [
          "Sorry about the wait.",
          "The nurse will call your name.",
          "Do you need a wheelchair?",
          "If you feel worse, please tell me."
        ],
        "correcta": 3
      }
    ],
    "objetivos": [
      "Pedir identificación, datos y firma.",
      "Preguntar por el seguro sin prometer cobertura.",
      "Explicar costos, pagos y tiempos de espera.",
      "Detectar en la recepción a quien necesita atención inmediata."
    ],
    "dirigido": "Recepción, Admisión, Caja y Cuentas por Cobrar.",
    "nivel": "Básico"
  },
  {
    "id": "ingles-clinico",
    "titulo": "Inglés para la atención clínica",
    "area": "Inglés",
    "horas": 0.5,
    "obligatorio": false,
    "descripcion": "Preguntar por síntomas, dolor, alergias y antecedentes, y explicar procedimientos sencillos en inglés.",
    "orden": 420,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Síntomas y dolor",
        "duracion": "1:52 min",
        "texto": "Vas a preguntar qué siente el paciente, desde cuándo y qué tan fuerte es. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-clinico-1.mp4",
        "segundosMinimos": 100,
        "subtitulos": [
          [
            0.8,
            4.6,
            "Inglés para la atención clínica. Módulo 1: Síntomas y dolor."
          ],
          [
            5.0,
            9.0,
            "Vas a preguntar qué siente el paciente, desde cuándo y qué tan fuerte es."
          ],
          [
            10.1,
            13.5,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.4,
            15.9,
            "¿Qué lo trae hoy por aquí?"
          ],
          [
            16.4,
            18.2,
            "What brings you in today?"
          ],
          [
            20.6,
            22.0,
            "What brings you in today?"
          ],
          [
            23.0,
            24.0,
            "¿Dónde le duele?"
          ],
          [
            24.5,
            25.7,
            "Where does it hurt?"
          ],
          [
            27.9,
            28.9,
            "Where does it hurt?"
          ],
          [
            29.9,
            31.0,
            "¿Cuándo empezó?"
          ],
          [
            31.4,
            32.9,
            "When did it start?"
          ],
          [
            35.1,
            36.3,
            "When did it start?"
          ],
          [
            37.3,
            39.9,
            "Del cero al diez, ¿qué tan fuerte es el dolor?"
          ],
          [
            40.3,
            43.6,
            "From zero to ten, how bad is your pain?"
          ],
          [
            47.8,
            50.3,
            "From zero to ten, how bad is your pain?"
          ],
          [
            51.3,
            52.8,
            "¿El dolor es constante?"
          ],
          [
            53.3,
            55.1,
            "Is the pain constant?"
          ],
          [
            57.4,
            58.8,
            "Is the pain constant?"
          ],
          [
            59.8,
            60.9,
            "¿Ha tenido fiebre?"
          ],
          [
            61.4,
            63.0,
            "Have you had a fever?"
          ],
          [
            65.2,
            66.3,
            "Have you had a fever?"
          ],
          [
            67.3,
            68.3,
            "¿Ha vomitado?"
          ],
          [
            68.8,
            70.2,
            "Have you vomited?"
          ],
          [
            72.4,
            73.5,
            "Have you vomited?"
          ],
          [
            74.5,
            75.8,
            "¿Se siente mareado?"
          ],
          [
            76.2,
            77.8,
            "Do you feel dizzy?"
          ],
          [
            80.0,
            81.1,
            "Do you feel dizzy?"
          ],
          [
            82.2,
            84.6,
            "Ahora escucha la conversación completa."
          ],
          [
            85.2,
            87.0,
            "Hello. What brings you in today?"
          ],
          [
            87.5,
            88.8,
            "My stomach hurts."
          ],
          [
            89.4,
            90.5,
            "When did it start?"
          ],
          [
            91.0,
            92.0,
            "Last night."
          ],
          [
            92.5,
            95.0,
            "From zero to ten, how bad is your pain?"
          ],
          [
            95.6,
            96.8,
            "It's about a seven."
          ],
          [
            97.9,
            98.6,
            "Recuerda."
          ],
          [
            98.9,
            105.8,
            "Explica la escala: cero es sin dolor y diez es el peor dolor. Anota el número que diga el paciente, no el que tú supongas"
          ],
          [
            106.5,
            110.7,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-clinico-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Alergias y antecedentes",
        "duracion": "2:05 min",
        "texto": "Vas a hacer las preguntas de seguridad que no se pueden omitir. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-clinico-2.mp4",
        "segundosMinimos": 112,
        "subtitulos": [
          [
            0.8,
            5.1,
            "Inglés para la atención clínica. Módulo 2: Alergias y antecedentes."
          ],
          [
            5.5,
            9.2,
            "Vas a hacer las preguntas de seguridad que no se pueden omitir."
          ],
          [
            10.3,
            13.7,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.6,
            16.7,
            "¿Es alérgico a algún medicamento?"
          ],
          [
            17.2,
            19.9,
            "Are you allergic to any medication?"
          ],
          [
            23.3,
            25.2,
            "Are you allergic to any medication?"
          ],
          [
            26.2,
            27.9,
            "¿Qué le pasa cuando lo toma?"
          ],
          [
            28.3,
            30.3,
            "What happens when you take it?"
          ],
          [
            32.9,
            34.5,
            "What happens when you take it?"
          ],
          [
            35.5,
            36.9,
            "¿Qué medicamentos toma?"
          ],
          [
            37.4,
            39.6,
            "What medications do you take?"
          ],
          [
            42.3,
            43.9,
            "What medications do you take?"
          ],
          [
            44.9,
            46.5,
            "¿Toma anticoagulantes?"
          ],
          [
            47.0,
            48.9,
            "Do you take blood thinners?"
          ],
          [
            51.4,
            52.8,
            "Do you take blood thinners?"
          ],
          [
            53.8,
            55.4,
            "¿Tiene alguna enfermedad?"
          ],
          [
            55.8,
            58.2,
            "Do you have any medical conditions?"
          ],
          [
            61.2,
            63.1,
            "Do you have any medical conditions?"
          ],
          [
            64.1,
            65.9,
            "¿Le han hecho alguna cirugía?"
          ],
          [
            66.3,
            68.3,
            "Have you had any surgeries?"
          ],
          [
            70.9,
            72.4,
            "Have you had any surgeries?"
          ],
          [
            73.4,
            75.5,
            "¿Está embarazada o podría estarlo?"
          ],
          [
            76.0,
            78.5,
            "Are you pregnant, or could you be?"
          ],
          [
            81.7,
            83.7,
            "Are you pregnant, or could you be?"
          ],
          [
            84.7,
            86.5,
            "¿Cuándo comió por última vez?"
          ],
          [
            86.9,
            88.5,
            "When did you last eat?"
          ],
          [
            90.7,
            92.1,
            "When did you last eat?"
          ],
          [
            93.2,
            95.5,
            "Ahora escucha la conversación completa."
          ],
          [
            96.1,
            98.1,
            "Are you allergic to any medication?"
          ],
          [
            98.6,
            100.8,
            "Yes. I'm allergic to penicillin."
          ],
          [
            101.4,
            103.0,
            "What happens when you take it?"
          ],
          [
            103.5,
            104.9,
            "My face swells up."
          ],
          [
            105.5,
            107.1,
            "What medications do you take?"
          ],
          [
            107.7,
            109.7,
            "Just one, for high blood pressure."
          ],
          [
            110.8,
            111.5,
            "Recuerda."
          ],
          [
            111.8,
            118.4,
            "Si no entendiste una alergia o un medicamento, detente. Pide que lo escriba y confírmalo antes de administrar algo"
          ],
          [
            119.2,
            123.4,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-clinico-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Signos vitales y procedimientos",
        "duracion": "2:05 min",
        "texto": "Vas a avisar cada paso antes de hacerlo, para que el paciente esté tranquilo. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-clinico-3.mp4",
        "segundosMinimos": 112,
        "subtitulos": [
          [
            0.8,
            5.7,
            "Inglés para la atención clínica. Módulo 3: Signos vitales y procedimientos."
          ],
          [
            6.1,
            10.2,
            "Vas a avisar cada paso antes de hacerlo, para que el paciente esté tranquilo."
          ],
          [
            11.3,
            14.7,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.6,
            17.2,
            "Voy a tomarle la presión."
          ],
          [
            17.6,
            20.3,
            "I'm going to take your blood pressure."
          ],
          [
            23.8,
            25.8,
            "I'm going to take your blood pressure."
          ],
          [
            26.8,
            28.6,
            "Voy a tomarle la temperatura."
          ],
          [
            29.1,
            31.6,
            "I'm going to take your temperature."
          ],
          [
            34.8,
            36.7,
            "I'm going to take your temperature."
          ],
          [
            37.7,
            39.0,
            "Respire profundo."
          ],
          [
            39.4,
            41.1,
            "Take a deep breath."
          ],
          [
            43.3,
            44.5,
            "Take a deep breath."
          ],
          [
            45.5,
            46.7,
            "Relaje el brazo."
          ],
          [
            47.2,
            48.7,
            "Relax your arm."
          ],
          [
            50.9,
            51.9,
            "Relax your arm."
          ],
          [
            52.9,
            54.8,
            "Necesito una muestra de sangre."
          ],
          [
            55.3,
            57.0,
            "I need a blood sample."
          ],
          [
            59.2,
            60.5,
            "I need a blood sample."
          ],
          [
            61.5,
            62.9,
            "Va a sentir un piquete."
          ],
          [
            63.4,
            65.2,
            "You will feel a small pinch."
          ],
          [
            67.5,
            68.9,
            "You will feel a small pinch."
          ],
          [
            69.9,
            71.8,
            "¿Está bien? ¿Podemos continuar?"
          ],
          [
            72.2,
            74.8,
            "Are you okay? Can we continue?"
          ],
          [
            78.0,
            80.0,
            "Are you okay? Can we continue?"
          ],
          [
            81.0,
            82.7,
            "Voy a llamar a un intérprete."
          ],
          [
            83.2,
            85.1,
            "I will get an interpreter."
          ],
          [
            87.4,
            88.8,
            "I will get an interpreter."
          ],
          [
            89.9,
            92.3,
            "Ahora escucha la conversación completa."
          ],
          [
            92.9,
            96.0,
            "I'm going to take your blood pressure. Relax your arm."
          ],
          [
            96.5,
            97.3,
            "Okay."
          ],
          [
            97.8,
            101.0,
            "Now I need a blood sample. You will feel a small pinch."
          ],
          [
            101.6,
            102.9,
            "I don't like needles."
          ],
          [
            103.5,
            106.7,
            "I understand. Take a deep breath. Can we continue?"
          ],
          [
            107.3,
            108.4,
            "Yes, go ahead."
          ],
          [
            109.4,
            110.2,
            "Recuerda."
          ],
          [
            110.4,
            119.0,
            "Estas frases no sustituyen a un intérprete. Para consentimiento informado, diagnóstico, malas noticias o indicaciones de alta, solicita uno"
          ],
          [
            119.8,
            123.9,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-clinico-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "practica",
        "titulo": "Práctica: elige la frase correcta",
        "duracion": "5 min",
        "texto": "Responde antes de presentar la evaluación. Puedes repetirla las veces que necesites.",
        "segundosMinimos": 0,
        "preguntas": [
          {
            "pregunta": "Elige cómo se dice en inglés: “¿Qué lo trae hoy por aquí?”",
            "opciones": [
              "From zero to ten, how bad is your pain?",
              "Have you had a fever?",
              "What brings you in today?",
              "Have you vomited?"
            ],
            "correcta": 2,
            "explicacion": "“What brings you in today?” suena parecido a: uát brings iú in tudéi."
          },
          {
            "pregunta": "Elige qué significa: “Have you had a fever?”",
            "opciones": [
              "¿Qué lo trae hoy por aquí?",
              "¿Ha tenido fiebre?",
              "¿Cuándo empezó?",
              "Del cero al diez, ¿qué tan fuerte es el dolor?"
            ],
            "correcta": 1,
            "explicacion": "“Have you had a fever?” suena parecido a: jav iú jad a fíver."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “¿Qué le pasa cuando lo toma?”",
            "opciones": [
              "What happens when you take it?",
              "Do you have any medical conditions?",
              "Are you pregnant, or could you be?",
              "When did you last eat?"
            ],
            "correcta": 0,
            "explicacion": "“What happens when you take it?” suena parecido a: uát jápens uén iú téik it."
          },
          {
            "pregunta": "Elige qué significa: “Do you have any medical conditions?”",
            "opciones": [
              "¿Cuándo comió por última vez?",
              "¿Qué le pasa cuando lo toma?",
              "¿Qué medicamentos toma?",
              "¿Tiene alguna enfermedad?"
            ],
            "correcta": 3,
            "explicacion": "“Do you have any medical conditions?” suena parecido a: du iú jav éni médical condíshons."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “Voy a tomarle la presión.”",
            "opciones": [
              "Relax your arm.",
              "You will feel a small pinch.",
              "I'm going to take your blood pressure.",
              "Are you okay? Can we continue?"
            ],
            "correcta": 2,
            "explicacion": "“I'm going to take your blood pressure.” suena parecido a: áim góuing tu téik iór blad présher."
          },
          {
            "pregunta": "Elige qué significa: “Relax your arm.”",
            "opciones": [
              "¿Está bien? ¿Podemos continuar?",
              "Relaje el brazo.",
              "Voy a tomarle la presión.",
              "Voy a tomarle la temperatura."
            ],
            "correcta": 1,
            "explicacion": "“Relax your arm.” suena parecido a: riláx iór arm."
          }
        ]
      }
    ],
    "evaluacion": [
      {
        "pregunta": "El paciente dice: “My face swells up.” ¿Qué te está describiendo?",
        "opciones": [
          "Que le duele la cara",
          "Que se le hincha la cara",
          "Que tiene fiebre",
          "Que está mareado"
        ],
        "correcta": 1
      },
      {
        "pregunta": "No entendiste el nombre de un medicamento al que es alérgico. ¿Qué haces?",
        "opciones": [
          "Lo omites del registro",
          "Escribes el que más se parece",
          "Pides que lo escriba y lo confirmas antes de administrar algo",
          "Continúas porque hay prisa"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Hay que explicar un consentimiento informado a un paciente que solo habla inglés. ¿Qué corresponde?",
        "opciones": [
          "Usar las frases de este curso",
          "Pedir que firme y explicar después",
          "Que lo traduzca otro paciente",
          "Solicitar un intérprete: “I will get an interpreter.”"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Vas a tomar una muestra de sangre. ¿Qué le avisas justo antes?",
        "opciones": [
          "You will feel a small pinch.",
          "When did you last eat?",
          "Is the pain constant?",
          "Have you had a fever?"
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige qué significa: “When did it start?”",
        "opciones": [
          "¿Ha tenido fiebre?",
          "¿Se siente mareado?",
          "¿Qué lo trae hoy por aquí?",
          "¿Cuándo empezó?"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Ha vomitado?”",
        "opciones": [
          "Have you vomited?",
          "Where does it hurt?",
          "From zero to ten, how bad is your pain?",
          "Is the pain constant?"
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige qué significa: “Are you allergic to any medication?”",
        "opciones": [
          "¿Toma anticoagulantes?",
          "¿Es alérgico a algún medicamento?",
          "¿Le han hecho alguna cirugía?",
          "¿Está embarazada o podría estarlo?"
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Cuándo comió por última vez?”",
        "opciones": [
          "What medications do you take?",
          "Do you have any medical conditions?",
          "When did you last eat?",
          "Have you had any surgeries?"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige qué significa: “I need a blood sample.”",
        "opciones": [
          "Voy a llamar a un intérprete.",
          "Voy a tomarle la temperatura.",
          "Respire profundo.",
          "Necesito una muestra de sangre."
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Está bien? ¿Podemos continuar?”",
        "opciones": [
          "Are you okay? Can we continue?",
          "I'm going to take your temperature.",
          "Relax your arm.",
          "I need a blood sample."
        ],
        "correcta": 0
      }
    ],
    "objetivos": [
      "Preguntar por síntomas y usar la escala de dolor.",
      "Preguntar por alergias, medicamentos y embarazo.",
      "Avisar lo que vas a hacer antes de tocar al paciente.",
      "Reconocer cuándo se necesita un intérprete."
    ],
    "dirigido": "Enfermería, médicos, técnicos y personal de apoyo clínico.",
    "nivel": "Básico"
  },
  {
    "id": "ingles-urgencias",
    "titulo": "Inglés para urgencias y ambulancia",
    "area": "Inglés",
    "horas": 0.5,
    "obligatorio": false,
    "descripcion": "Primer contacto, preguntas rápidas y traslado de un paciente que habla inglés.",
    "orden": 430,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Primer contacto en la escena",
        "duracion": "1:50 min",
        "texto": "Vas a presentarte, dar calma y saber qué pasó en pocas palabras. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-urgencias-1.mp4",
        "segundosMinimos": 99,
        "subtitulos": [
          [
            0.8,
            5.4,
            "Inglés para urgencias y ambulancia. Módulo 1: Primer contacto en la escena."
          ],
          [
            5.8,
            9.6,
            "Vas a presentarte, dar calma y saber qué pasó en pocas palabras."
          ],
          [
            10.7,
            14.0,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.9,
            17.4,
            "Soy paramédico. Estoy aquí para ayudarle."
          ],
          [
            17.8,
            20.6,
            "I'm a paramedic. I'm here to help."
          ],
          [
            24.1,
            26.2,
            "I'm a paramedic. I'm here to help."
          ],
          [
            27.2,
            28.1,
            "¿Me escucha?"
          ],
          [
            28.6,
            30.0,
            "Can you hear me?"
          ],
          [
            32.2,
            33.1,
            "Can you hear me?"
          ],
          [
            34.1,
            35.7,
            "No se mueva, por favor."
          ],
          [
            36.2,
            37.7,
            "Please don't move."
          ],
          [
            39.9,
            41.0,
            "Please don't move."
          ],
          [
            42.0,
            42.8,
            "¿Qué pasó?"
          ],
          [
            43.3,
            44.4,
            "What happened?"
          ],
          [
            46.6,
            47.5,
            "What happened?"
          ],
          [
            48.5,
            49.8,
            "¿Puede respirar bien?"
          ],
          [
            50.3,
            52.1,
            "Can you breathe okay?"
          ],
          [
            54.3,
            55.5,
            "Can you breathe okay?"
          ],
          [
            56.5,
            57.9,
            "¿Se golpeó la cabeza?"
          ],
          [
            58.4,
            59.9,
            "Did you hit your head?"
          ],
          [
            62.1,
            63.2,
            "Did you hit your head?"
          ],
          [
            64.2,
            65.7,
            "¿Perdió el conocimiento?"
          ],
          [
            66.2,
            67.6,
            "Did you pass out?"
          ],
          [
            69.8,
            70.9,
            "Did you pass out?"
          ],
          [
            71.9,
            73.3,
            "¿Hay alguien más herido?"
          ],
          [
            73.8,
            75.5,
            "Is anyone else hurt?"
          ],
          [
            77.7,
            78.9,
            "Is anyone else hurt?"
          ],
          [
            80.0,
            82.4,
            "Ahora escucha la conversación completa."
          ],
          [
            83.0,
            85.8,
            "I'm a paramedic. I'm here to help. What happened?"
          ],
          [
            86.3,
            87.8,
            "I fell down the stairs."
          ],
          [
            88.4,
            90.4,
            "Please don't move. Did you hit your head?"
          ],
          [
            91.0,
            92.0,
            "Yes, I did."
          ],
          [
            92.6,
            93.7,
            "Did you pass out?"
          ],
          [
            94.2,
            96.1,
            "I think so. I don't remember."
          ],
          [
            97.2,
            97.9,
            "Recuerda."
          ],
          [
            98.2,
            104.2,
            "Frases cortas, una pregunta a la vez. Las preguntas no retrasan la atención: tu protocolo va primero"
          ],
          [
            105.0,
            109.1,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-urgencias-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Preguntas rápidas de alarma",
        "duracion": "1:51 min",
        "texto": "Vas a detectar señales de alarma con preguntas de sí o no. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-urgencias-2.mp4",
        "segundosMinimos": 99,
        "subtitulos": [
          [
            0.8,
            5.4,
            "Inglés para urgencias y ambulancia. Módulo 2: Preguntas rápidas de alarma."
          ],
          [
            5.8,
            9.2,
            "Vas a detectar señales de alarma con preguntas de sí o no."
          ],
          [
            10.3,
            13.6,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            14.5,
            16.1,
            "¿Tiene dolor en el pecho?"
          ],
          [
            16.6,
            18.3,
            "Do you have chest pain?"
          ],
          [
            20.5,
            21.9,
            "Do you have chest pain?"
          ],
          [
            22.9,
            24.7,
            "¿El dolor se va hacia el brazo?"
          ],
          [
            25.2,
            27.4,
            "Does the pain spread to your arm?"
          ],
          [
            30.2,
            31.8,
            "Does the pain spread to your arm?"
          ],
          [
            32.8,
            34.0,
            "¿Le falta el aire?"
          ],
          [
            34.5,
            36.1,
            "Are you short of breath?"
          ],
          [
            38.3,
            39.6,
            "Are you short of breath?"
          ],
          [
            40.6,
            41.6,
            "¿Es diabético?"
          ],
          [
            42.0,
            43.6,
            "Are you diabetic?"
          ],
          [
            45.8,
            46.9,
            "Are you diabetic?"
          ],
          [
            47.9,
            49.4,
            "¿Puede mover las piernas?"
          ],
          [
            49.9,
            51.5,
            "Can you move your legs?"
          ],
          [
            53.7,
            55.0,
            "Can you move your legs?"
          ],
          [
            56.0,
            57.1,
            "Apriete mi mano."
          ],
          [
            57.6,
            59.1,
            "Squeeze my hand."
          ],
          [
            61.3,
            62.4,
            "Squeeze my hand."
          ],
          [
            63.4,
            65.3,
            "¿Tomó alcohol o alguna droga?"
          ],
          [
            65.7,
            68.4,
            "Have you had any alcohol or drugs?"
          ],
          [
            71.7,
            73.8,
            "Have you had any alcohol or drugs?"
          ],
          [
            74.8,
            76.4,
            "¿Estuvo dentro del agua?"
          ],
          [
            76.8,
            78.3,
            "Were you in the water?"
          ],
          [
            80.5,
            81.7,
            "Were you in the water?"
          ],
          [
            82.8,
            85.1,
            "Ahora escucha la conversación completa."
          ],
          [
            85.7,
            87.1,
            "Do you have chest pain?"
          ],
          [
            87.6,
            89.3,
            "Yes. It feels very tight."
          ],
          [
            89.9,
            91.5,
            "Does the pain spread to your arm?"
          ],
          [
            92.0,
            93.4,
            "Yes, my left arm."
          ],
          [
            94.0,
            95.2,
            "Are you short of breath?"
          ],
          [
            95.8,
            96.6,
            "A little."
          ],
          [
            97.6,
            98.4,
            "Recuerda."
          ],
          [
            98.6,
            102.6,
            "Al preguntar por alcohol o drogas, aclara que es por su seguridad"
          ],
          [
            102.8,
            104.4,
            "“It helps us treat you safely.”"
          ],
          [
            105.2,
            109.3,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-urgencias-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Traslado y familiares",
        "duracion": "1:59 min",
        "texto": "Vas a explicar cada movimiento y a hablar con quien acompaña al paciente. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-urgencias-3.mp4",
        "segundosMinimos": 107,
        "subtitulos": [
          [
            0.8,
            5.1,
            "Inglés para urgencias y ambulancia. Módulo 3: Traslado y familiares."
          ],
          [
            5.5,
            9.8,
            "Vas a explicar cada movimiento y a hablar con quien acompaña al paciente."
          ],
          [
            10.9,
            14.3,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.2,
            17.1,
            "Lo vamos a llevar al hospital."
          ],
          [
            17.6,
            19.9,
            "We are taking you to the hospital."
          ],
          [
            22.8,
            24.6,
            "We are taking you to the hospital."
          ],
          [
            25.6,
            27.5,
            "Lo vamos a subir a la camilla."
          ],
          [
            28.0,
            30.6,
            "We are going to lift you onto the stretcher."
          ],
          [
            33.8,
            35.9,
            "We are going to lift you onto the stretcher."
          ],
          [
            36.9,
            38.6,
            "Voy a ajustar los cinturones."
          ],
          [
            39.1,
            41.4,
            "I'm going to fasten the straps."
          ],
          [
            44.2,
            46.0,
            "I'm going to fasten the straps."
          ],
          [
            47.0,
            48.5,
            "Voy a ponerle oxígeno."
          ],
          [
            49.0,
            51.3,
            "I'm going to give you oxygen."
          ],
          [
            54.2,
            56.0,
            "I'm going to give you oxygen."
          ],
          [
            57.0,
            58.2,
            "Quédese conmigo."
          ],
          [
            58.6,
            59.9,
            "Stay with me."
          ],
          [
            62.1,
            63.0,
            "Stay with me."
          ],
          [
            64.0,
            65.3,
            "¿Usted es familiar?"
          ],
          [
            65.8,
            67.5,
            "Are you a family member?"
          ],
          [
            69.7,
            71.0,
            "Are you a family member?"
          ],
          [
            72.0,
            73.6,
            "Puede venir con nosotros."
          ],
          [
            74.0,
            75.7,
            "You can come with us."
          ],
          [
            77.9,
            79.1,
            "You can come with us."
          ],
          [
            80.1,
            81.8,
            "Llegamos en diez minutos."
          ],
          [
            82.3,
            84.4,
            "We will arrive in ten minutes."
          ],
          [
            87.0,
            88.7,
            "We will arrive in ten minutes."
          ],
          [
            89.8,
            92.2,
            "Ahora escucha la conversación completa."
          ],
          [
            92.8,
            94.6,
            "We are taking you to the hospital."
          ],
          [
            95.1,
            96.4,
            "Can my wife come?"
          ],
          [
            96.9,
            98.5,
            "Yes. She can come with us."
          ],
          [
            99.0,
            100.2,
            "Where are we going?"
          ],
          [
            100.8,
            103.5,
            "To the hospital. We will arrive in ten minutes."
          ],
          [
            104.1,
            105.3,
            "Okay. Thank you."
          ],
          [
            106.3,
            107.1,
            "Recuerda."
          ],
          [
            107.3,
            113.0,
            "Avisa antes de mover, sujetar o colocar algo. Un paciente que sabe qué sigue coopera más"
          ],
          [
            113.7,
            117.9,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-urgencias-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "practica",
        "titulo": "Práctica: elige la frase correcta",
        "duracion": "5 min",
        "texto": "Responde antes de presentar la evaluación. Puedes repetirla las veces que necesites.",
        "segundosMinimos": 0,
        "preguntas": [
          {
            "pregunta": "Elige cómo se dice en inglés: “Soy paramédico. Estoy aquí para ayudarle.”",
            "opciones": [
              "What happened?",
              "Did you hit your head?",
              "Did you pass out?",
              "I'm a paramedic. I'm here to help."
            ],
            "correcta": 3,
            "explicacion": "“I'm a paramedic. I'm here to help.” suena parecido a: áim a paramédic. áim jíer tu jelp."
          },
          {
            "pregunta": "Elige qué significa: “Did you hit your head?”",
            "opciones": [
              "Soy paramédico. Estoy aquí para ayudarle.",
              "No se mueva, por favor.",
              "¿Se golpeó la cabeza?",
              "¿Qué pasó?"
            ],
            "correcta": 2,
            "explicacion": "“Did you hit your head?” suena parecido a: did iú jit iór jed."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “¿El dolor se va hacia el brazo?”",
            "opciones": [
              "Can you move your legs?",
              "Does the pain spread to your arm?",
              "Have you had any alcohol or drugs?",
              "Were you in the water?"
            ],
            "correcta": 1,
            "explicacion": "“Does the pain spread to your arm?” suena parecido a: das de péin spred tu iór arm."
          },
          {
            "pregunta": "Elige qué significa: “Can you move your legs?”",
            "opciones": [
              "¿Puede mover las piernas?",
              "¿Estuvo dentro del agua?",
              "¿El dolor se va hacia el brazo?",
              "¿Le falta el aire?"
            ],
            "correcta": 0,
            "explicacion": "“Can you move your legs?” suena parecido a: can iú múuv iór legs."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “Lo vamos a llevar al hospital.”",
            "opciones": [
              "I'm going to give you oxygen.",
              "Are you a family member?",
              "You can come with us.",
              "We are taking you to the hospital."
            ],
            "correcta": 3,
            "explicacion": "“We are taking you to the hospital.” suena parecido a: uí ar téiking iú tu de jóspital."
          },
          {
            "pregunta": "Elige qué significa: “I'm going to give you oxygen.”",
            "opciones": [
              "Puede venir con nosotros.",
              "Lo vamos a llevar al hospital.",
              "Voy a ponerle oxígeno.",
              "Lo vamos a subir a la camilla."
            ],
            "correcta": 2,
            "explicacion": "“I'm going to give you oxygen.” suena parecido a: áim góuing tu guiv iú óxillen."
          }
        ]
      }
    ],
    "evaluacion": [
      {
        "pregunta": "El paciente dice: “I think so. I don’t remember.” después de que preguntaste “Did you pass out?” ¿Qué entiendes?",
        "opciones": [
          "Que posiblemente perdió el conocimiento",
          "Que no le duele nada",
          "Que quiere irse a su hotel",
          "Que no te escucha"
        ],
        "correcta": 0
      },
      {
        "pregunta": "Vas a colocar oxígeno. ¿Qué le dices?",
        "opciones": [
          "Squeeze my hand.",
          "I’m going to give you oxygen.",
          "Are you a family member?",
          "Were you in the water?"
        ],
        "correcta": 1
      },
      {
        "pregunta": "¿Cuál es la mejor forma de preguntar en la escena?",
        "opciones": [
          "Varias preguntas juntas para ahorrar tiempo",
          "Frases largas y muy formales",
          "Una pregunta corta a la vez",
          "Solo en español y con señas"
        ],
        "correcta": 2
      },
      {
        "pregunta": "El paciente responde “Yes, my left arm.” ¿A qué pregunta corresponde?",
        "opciones": [
          "Are you diabetic?",
          "Can you hear me?",
          "Is anyone else hurt?",
          "Does the pain spread to your arm?"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige qué significa: “Please don't move.”",
        "opciones": [
          "No se mueva, por favor.",
          "¿Se golpeó la cabeza?",
          "¿Hay alguien más herido?",
          "Soy paramédico. Estoy aquí para ayudarle."
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Perdió el conocimiento?”",
        "opciones": [
          "Can you hear me?",
          "Did you pass out?",
          "What happened?",
          "Can you breathe okay?"
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige qué significa: “Do you have chest pain?”",
        "opciones": [
          "¿Es diabético?",
          "Apriete mi mano.",
          "¿Tiene dolor en el pecho?",
          "¿Tomó alcohol o alguna droga?"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Estuvo dentro del agua?”",
        "opciones": [
          "Are you short of breath?",
          "Can you move your legs?",
          "Squeeze my hand.",
          "Were you in the water?"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige qué significa: “Stay with me.”",
        "opciones": [
          "Quédese conmigo.",
          "Llegamos en diez minutos.",
          "Lo vamos a subir a la camilla.",
          "Voy a ajustar los cinturones."
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Puede venir con nosotros.”",
        "opciones": [
          "We are going to lift you onto the stretcher.",
          "You can come with us.",
          "I'm going to give you oxygen.",
          "Stay with me."
        ],
        "correcta": 1
      }
    ],
    "objetivos": [
      "Presentarte y dar instrucciones cortas en la escena.",
      "Preguntar por síntomas de alarma.",
      "Explicar cada movimiento durante el traslado.",
      "Hablar con familiares o acompañantes."
    ],
    "dirigido": "Paramédicos, operadores de ambulancia y personal de Urgencias.",
    "nivel": "Básico"
  },
  {
    "id": "ingles-telefono-trato",
    "titulo": "Inglés para teléfono y trato al paciente",
    "area": "Inglés",
    "horas": 0.5,
    "obligatorio": false,
    "descripcion": "Contestar llamadas, agendar citas y responder con empatía a una inconformidad en inglés.",
    "orden": 440,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Contestar el teléfono",
        "duracion": "2:03 min",
        "texto": "Vas a contestar, transferir una llamada y tomar un recado completo. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-telefono-trato-1.mp4",
        "segundosMinimos": 110,
        "subtitulos": [
          [
            0.8,
            5.5,
            "Inglés para teléfono y trato al paciente. Módulo 1: Contestar el teléfono."
          ],
          [
            5.9,
            9.9,
            "Vas a contestar, transferir una llamada y tomar un recado completo."
          ],
          [
            11.0,
            14.4,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.3,
            17.2,
            "Gracias por llamar al hospital."
          ],
          [
            17.6,
            20.1,
            "Thank you for calling the hospital."
          ],
          [
            23.3,
            25.2,
            "Thank you for calling the hospital."
          ],
          [
            26.2,
            27.6,
            "¿Quién habla, por favor?"
          ],
          [
            28.1,
            30.0,
            "May I ask who is calling?"
          ],
          [
            32.5,
            34.0,
            "May I ask who is calling?"
          ],
          [
            35.0,
            36.4,
            "¿Con quién lo comunico?"
          ],
          [
            36.9,
            39.0,
            "How may I direct your call?"
          ],
          [
            41.7,
            43.3,
            "How may I direct your call?"
          ],
          [
            44.3,
            45.8,
            "No cuelgue, por favor."
          ],
          [
            46.2,
            48.0,
            "Please stay on the line."
          ],
          [
            50.3,
            51.7,
            "Please stay on the line."
          ],
          [
            52.7,
            54.0,
            "Lo voy a transferir."
          ],
          [
            54.5,
            56.3,
            "I will transfer your call."
          ],
          [
            58.6,
            59.9,
            "I will transfer your call."
          ],
          [
            60.9,
            62.4,
            "¿Quiere dejar un recado?"
          ],
          [
            62.8,
            64.8,
            "Would you like to leave a message?"
          ],
          [
            67.4,
            69.1,
            "Would you like to leave a message?"
          ],
          [
            70.1,
            71.6,
            "¿A qué número le llamamos?"
          ],
          [
            72.0,
            74.4,
            "What number can we call you back at?"
          ],
          [
            77.3,
            79.1,
            "What number can we call you back at?"
          ],
          [
            80.1,
            81.4,
            "¿Es una emergencia?"
          ],
          [
            81.9,
            83.9,
            "Is this an emergency?"
          ],
          [
            86.4,
            87.9,
            "Is this an emergency?"
          ],
          [
            89.0,
            91.4,
            "Ahora escucha la conversación completa."
          ],
          [
            92.0,
            95.6,
            "Thank you for calling the hospital. How may I direct your call?"
          ],
          [
            96.1,
            98.2,
            "I need to speak with billing, please."
          ],
          [
            98.8,
            100.3,
            "May I ask who is calling?"
          ],
          [
            100.9,
            102.3,
            "This is Sarah Johnson."
          ],
          [
            102.9,
            106.4,
            "Thank you. Please stay on the line. I will transfer your call."
          ],
          [
            106.9,
            107.8,
            "Thank you."
          ],
          [
            108.8,
            109.6,
            "Recuerda."
          ],
          [
            109.8,
            117.2,
            "Repite el teléfono dígito por dígito. No des información de un paciente por teléfono sin seguir el procedimiento de tu área"
          ],
          [
            117.9,
            122.1,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-telefono-trato-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Agendar y cambiar citas",
        "duracion": "2:10 min",
        "texto": "Vas a ofrecer horarios, confirmar una cita y dar indicaciones para llegar. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-telefono-trato-2.mp4",
        "segundosMinimos": 116,
        "subtitulos": [
          [
            0.8,
            5.6,
            "Inglés para teléfono y trato al paciente. Módulo 2: Agendar y cambiar citas."
          ],
          [
            6.0,
            10.4,
            "Vas a ofrecer horarios, confirmar una cita y dar indicaciones para llegar."
          ],
          [
            11.5,
            14.8,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.7,
            17.3,
            "¿Qué día le conviene más?"
          ],
          [
            17.7,
            19.8,
            "What day works best for you?"
          ],
          [
            22.3,
            23.8,
            "What day works best for you?"
          ],
          [
            24.8,
            26.6,
            "Tenemos un espacio el lunes."
          ],
          [
            27.0,
            29.3,
            "We have an opening on Monday."
          ],
          [
            32.1,
            33.8,
            "We have an opening on Monday."
          ],
          [
            34.8,
            36.5,
            "Su cita está confirmada."
          ],
          [
            37.0,
            39.3,
            "Your appointment is confirmed."
          ],
          [
            42.2,
            43.9,
            "Your appointment is confirmed."
          ],
          [
            44.9,
            46.6,
            "¿Necesita cambiar su cita?"
          ],
          [
            47.1,
            48.9,
            "Do you need to reschedule?"
          ],
          [
            51.2,
            52.5,
            "Do you need to reschedule?"
          ],
          [
            53.5,
            55.9,
            "Llegue quince minutos antes, por favor."
          ],
          [
            56.4,
            58.9,
            "Please arrive fifteen minutes early."
          ],
          [
            62.0,
            63.9,
            "Please arrive fifteen minutes early."
          ],
          [
            64.9,
            67.1,
            "Traiga su identificación, por favor."
          ],
          [
            67.6,
            69.6,
            "Please bring your ID."
          ],
          [
            72.1,
            73.6,
            "Please bring your ID."
          ],
          [
            74.6,
            76.8,
            "Siga las indicaciones de preparación."
          ],
          [
            77.3,
            80.5,
            "Please follow the preparation instructions."
          ],
          [
            84.5,
            86.9,
            "Please follow the preparation instructions."
          ],
          [
            87.9,
            89.4,
            "¿Tiene alguna pregunta?"
          ],
          [
            89.9,
            91.7,
            "Do you have any questions?"
          ],
          [
            94.1,
            95.5,
            "Do you have any questions?"
          ],
          [
            96.6,
            99.0,
            "Ahora escucha la conversación completa."
          ],
          [
            99.6,
            101.4,
            "I need to make an appointment."
          ],
          [
            101.9,
            104.1,
            "Of course. What day works best for you?"
          ],
          [
            104.6,
            106.1,
            "Monday, if possible."
          ],
          [
            106.6,
            108.6,
            "We have an opening on Monday at ten."
          ],
          [
            109.1,
            109.9,
            "Perfect."
          ],
          [
            110.5,
            114.4,
            "Your appointment is confirmed. Please arrive fifteen minutes early."
          ],
          [
            115.5,
            116.2,
            "Recuerda."
          ],
          [
            116.5,
            117.3,
            "“Fifteen”"
          ],
          [
            117.4,
            118.2,
            "“fifty”"
          ],
          [
            118.3,
            120.6,
            "se confunden por teléfono. Confirma"
          ],
          [
            120.7,
            122.1,
            "“fifteen, one five”"
          ],
          [
            122.2,
            123.7,
            "“fifty, five zero”"
          ],
          [
            124.5,
            128.7,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-telefono-trato-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Responder a una inconformidad",
        "duracion": "2:06 min",
        "texto": "Vas a escuchar, reconocer la molestia y decir qué vas a hacer. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-telefono-trato-3.mp4",
        "segundosMinimos": 113,
        "subtitulos": [
          [
            0.8,
            5.9,
            "Inglés para teléfono y trato al paciente. Módulo 3: Responder a una inconformidad."
          ],
          [
            6.3,
            9.8,
            "Vas a escuchar, reconocer la molestia y decir qué vas a hacer."
          ],
          [
            10.9,
            14.3,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.2,
            16.8,
            "Entiendo su preocupación."
          ],
          [
            17.2,
            19.3,
            "I understand your concern."
          ],
          [
            21.9,
            23.4,
            "I understand your concern."
          ],
          [
            24.4,
            25.7,
            "Lamento la demora."
          ],
          [
            26.2,
            28.2,
            "I'm sorry about the delay."
          ],
          [
            30.7,
            32.2,
            "I'm sorry about the delay."
          ],
          [
            33.2,
            34.6,
            "Permítame ayudarle."
          ],
          [
            35.1,
            36.4,
            "Let me help you."
          ],
          [
            38.6,
            39.6,
            "Let me help you."
          ],
          [
            40.6,
            42.0,
            "Permítame averiguarlo."
          ],
          [
            42.5,
            44.2,
            "Let me find out for you."
          ],
          [
            46.5,
            47.9,
            "Let me find out for you."
          ],
          [
            48.9,
            50.7,
            "Voy a llamar a mi supervisor."
          ],
          [
            51.1,
            53.2,
            "I will call my supervisor."
          ],
          [
            55.8,
            57.4,
            "I will call my supervisor."
          ],
          [
            58.4,
            60.2,
            "Regreso en cinco minutos."
          ],
          [
            60.6,
            62.9,
            "I will be back in five minutes."
          ],
          [
            65.6,
            67.3,
            "I will be back in five minutes."
          ],
          [
            68.3,
            69.9,
            "Gracias por decírnoslo."
          ],
          [
            70.4,
            72.5,
            "Thank you for letting us know."
          ],
          [
            75.1,
            76.7,
            "Thank you for letting us know."
          ],
          [
            77.7,
            80.0,
            "¿Hay algo más en que pueda ayudarle?"
          ],
          [
            80.5,
            83.5,
            "Is there anything else I can help you with?"
          ],
          [
            87.3,
            89.6,
            "Is there anything else I can help you with?"
          ],
          [
            90.7,
            93.0,
            "Ahora escucha la conversación completa."
          ],
          [
            93.6,
            95.5,
            "I have been waiting for two hours!"
          ],
          [
            96.1,
            99.4,
            "I'm sorry about the delay. I understand your concern."
          ],
          [
            99.9,
            101.8,
            "Nobody has told me anything."
          ],
          [
            102.4,
            105.5,
            "Let me find out for you. I will be back in five minutes."
          ],
          [
            106.1,
            107.3,
            "Okay. Thank you."
          ],
          [
            107.9,
            109.4,
            "Thank you for your patience."
          ],
          [
            110.5,
            111.2,
            "Recuerda."
          ],
          [
            111.5,
            114.8,
            "Escucha, reconoce, resuelve y canaliza. Si dijiste"
          ],
          [
            114.9,
            115.8,
            "“five minutes”"
          ],
          [
            116.0,
            119.6,
            "regresa en cinco minutos aunque aún no tengas la respuesta"
          ],
          [
            120.3,
            124.5,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-telefono-trato-guia-rapida.pdf"
          }
        ]
      },
      {
        "tipo": "practica",
        "titulo": "Práctica: elige la frase correcta",
        "duracion": "5 min",
        "texto": "Responde antes de presentar la evaluación. Puedes repetirla las veces que necesites.",
        "segundosMinimos": 0,
        "preguntas": [
          {
            "pregunta": "Elige cómo se dice en inglés: “Gracias por llamar al hospital.”",
            "opciones": [
              "Thank you for calling the hospital.",
              "Please stay on the line.",
              "Would you like to leave a message?",
              "What number can we call you back at?"
            ],
            "correcta": 0,
            "explicacion": "“Thank you for calling the hospital.” suena parecido a: zank iú for cóling de jóspital."
          },
          {
            "pregunta": "Elige qué significa: “Would you like to leave a message?”",
            "opciones": [
              "Gracias por llamar al hospital.",
              "¿Con quién lo comunico?",
              "No cuelgue, por favor.",
              "¿Quiere dejar un recado?"
            ],
            "correcta": 3,
            "explicacion": "“Would you like to leave a message?” suena parecido a: wud iú láik tu líiv a mésill."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “Tenemos un espacio el lunes.”",
            "opciones": [
              "Please arrive fifteen minutes early.",
              "Please follow the preparation instructions.",
              "We have an opening on Monday.",
              "Do you have any questions?"
            ],
            "correcta": 2,
            "explicacion": "“We have an opening on Monday.” suena parecido a: uí jav an óupening on mándei."
          },
          {
            "pregunta": "Elige qué significa: “Please arrive fifteen minutes early.”",
            "opciones": [
              "¿Tiene alguna pregunta?",
              "Llegue quince minutos antes, por favor.",
              "Tenemos un espacio el lunes.",
              "Su cita está confirmada."
            ],
            "correcta": 1,
            "explicacion": "“Please arrive fifteen minutes early.” suena parecido a: plíis aráiv fiftíin mínits érli."
          },
          {
            "pregunta": "Elige cómo se dice en inglés: “Entiendo su preocupación.”",
            "opciones": [
              "I understand your concern.",
              "Let me find out for you.",
              "I will be back in five minutes.",
              "Thank you for letting us know."
            ],
            "correcta": 0,
            "explicacion": "“I understand your concern.” suena parecido a: ái anderstánd iór consérn."
          },
          {
            "pregunta": "Elige qué significa: “Let me find out for you.”",
            "opciones": [
              "Gracias por decírnoslo.",
              "Entiendo su preocupación.",
              "Lamento la demora.",
              "Permítame averiguarlo."
            ],
            "correcta": 3,
            "explicacion": "“Let me find out for you.” suena parecido a: let mi fáind áut for iú."
          }
        ]
      }
    ],
    "evaluacion": [
      {
        "pregunta": "Un paciente dice molesto: “I have been waiting for two hours!” ¿Cuál es la mejor respuesta?",
        "opciones": [
          "It is not my fault.",
          "I’m sorry about the delay. Let me find out for you.",
          "Please calm down.",
          "You have to wait."
        ],
        "correcta": 1
      },
      {
        "pregunta": "Te dan un teléfono y no sabes si dijeron “fifteen” o “fifty”. ¿Qué haces?",
        "opciones": [
          "Anotas el que suene más lógico",
          "Cuelgas y esperas otra llamada",
          "Confirmas dígito por dígito: “one five” o “five zero”",
          "Anotas los dos"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Llaman pidiendo informes sobre un paciente internado. ¿Qué haces?",
        "opciones": [
          "Sigues el procedimiento de tu área antes de dar información",
          "Das el diagnóstico si dice ser familiar",
          "Das solo el número de cuarto",
          "Lees el expediente completo"
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige qué significa: “Do you need to reschedule?”",
        "opciones": [
          "¿Necesita un recibo?",
          "¿Necesita un intérprete?",
          "¿Necesita ambulancia?",
          "¿Necesita cambiar su cita?"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige qué significa: “How may I direct your call?”",
        "opciones": [
          "¿Quiere dejar un recado?",
          "¿Con quién lo comunico?",
          "¿Es una emergencia?",
          "Gracias por llamar al hospital."
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿A qué número le llamamos?”",
        "opciones": [
          "May I ask who is calling?",
          "Please stay on the line.",
          "What number can we call you back at?",
          "I will transfer your call."
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige qué significa: “What day works best for you?”",
        "opciones": [
          "¿Necesita cambiar su cita?",
          "Traiga su identificación, por favor.",
          "Siga las indicaciones de preparación.",
          "¿Qué día le conviene más?"
        ],
        "correcta": 3
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “¿Tiene alguna pregunta?”",
        "opciones": [
          "Do you have any questions?",
          "Your appointment is confirmed.",
          "Please arrive fifteen minutes early.",
          "Please bring your ID."
        ],
        "correcta": 0
      },
      {
        "pregunta": "Elige qué significa: “I will call my supervisor.”",
        "opciones": [
          "¿Hay algo más en que pueda ayudarle?",
          "Voy a llamar a mi supervisor.",
          "Lamento la demora.",
          "Permítame ayudarle."
        ],
        "correcta": 1
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Gracias por decírnoslo.”",
        "opciones": [
          "I'm sorry about the delay.",
          "Let me find out for you.",
          "Thank you for letting us know.",
          "I will call my supervisor."
        ],
        "correcta": 2
      }
    ],
    "objetivos": [
      "Contestar, transferir y tomar recados.",
      "Agendar, confirmar y cambiar citas.",
      "Responder con calma a una inconformidad.",
      "Cuidar la información confidencial por teléfono."
    ],
    "dirigido": "Recepción, Admisión, central telefónica, Relaciones Públicas y supervisores.",
    "nivel": "Básico"
  }
];
