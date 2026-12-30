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
    "orden": 550,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Saludar y presentarte",
        "duracion": "1:55 min",
        "texto": "Vas a aprender a dar la bienvenida, presentarte y pedir que te repitan. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-basico-1.mp4",
        "segundosMinimos": 103,
        "subtitulos": [
          [
            0.8,
            5.7,
            "Inglés básico para el hospital. Módulo 1: Saludar y presentarte."
          ],
          [
            6.1,
            10.6,
            "Vas a aprender a dar la bienvenida, presentarte y pedir que te repitan."
          ],
          [
            11.7,
            15.4,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            16.3,
            18.4,
            "Buenos días. ¿En qué puedo ayudarle?"
          ],
          [
            18.8,
            21.4,
            "Good morning. How can I help you?"
          ],
          [
            24.6,
            26.5,
            "Good morning. How can I help you?"
          ],
          [
            27.5,
            28.3,
            "¿Cómo se llama?"
          ],
          [
            28.7,
            30.0,
            "What is your name?"
          ],
          [
            32.2,
            33.2,
            "What is your name?"
          ],
          [
            34.2,
            34.9,
            "Mucho gusto."
          ],
          [
            35.4,
            37.0,
            "Nice to meet you."
          ],
          [
            39.2,
            40.3,
            "Nice to meet you."
          ],
          [
            41.3,
            42.5,
            "Tome asiento, por favor."
          ],
          [
            43.0,
            44.5,
            "Please have a seat."
          ],
          [
            46.7,
            47.8,
            "Please have a seat."
          ],
          [
            48.8,
            50.0,
            "Un momento, por favor."
          ],
          [
            50.4,
            52.2,
            "One moment, please."
          ],
          [
            54.4,
            55.6,
            "One moment, please."
          ],
          [
            56.6,
            57.9,
            "¿Puede repetirlo, por favor?"
          ],
          [
            58.3,
            60.3,
            "Could you repeat that, please?"
          ],
          [
            62.8,
            64.4,
            "Could you repeat that, please?"
          ],
          [
            65.4,
            67.2,
            "¿Puede hablar más despacio, por favor?"
          ],
          [
            67.6,
            70.1,
            "Could you speak more slowly, please?"
          ],
          [
            73.3,
            75.1,
            "Could you speak more slowly, please?"
          ],
          [
            76.1,
            77.3,
            "Hablo un poco de inglés."
          ],
          [
            77.8,
            79.6,
            "I speak a little English."
          ],
          [
            81.9,
            83.3,
            "I speak a little English."
          ],
          [
            84.4,
            86.8,
            "Ahora escucha la conversación completa."
          ],
          [
            87.4,
            89.3,
            "Good morning. How can I help you?"
          ],
          [
            89.8,
            91.8,
            "Hi. I'm here to see a doctor."
          ],
          [
            92.4,
            93.9,
            "Of course. What is your name?"
          ],
          [
            94.4,
            96.3,
            "My name is David Miller."
          ],
          [
            96.8,
            99.6,
            "Nice to meet you, Mister Miller. Please have a seat."
          ],
          [
            100.2,
            101.0,
            "Thank you."
          ],
          [
            102.1,
            102.8,
            "Recuerda."
          ],
          [
            103.0,
            107.8,
            "No finjas que entendiste. Pedir que repitan es más seguro que adivinar"
          ],
          [
            108.5,
            113.5,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-basico-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-basico-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-basico-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-basico-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-basico-frases-para-el-puesto.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Números, fechas y horas",
        "duracion": "2:03 min",
        "texto": "Vas a pedir fechas, teléfonos y horarios, y a confirmarlos sin errores. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-basico-2.mp4",
        "segundosMinimos": 110,
        "subtitulos": [
          [
            0.8,
            6.2,
            "Inglés básico para el hospital. Módulo 2: Números, fechas y horas."
          ],
          [
            6.6,
            11.5,
            "Vas a pedir fechas, teléfonos y horarios, y a confirmarlos sin errores."
          ],
          [
            12.6,
            16.3,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            17.2,
            18.8,
            "¿Cuál es su fecha de nacimiento?"
          ],
          [
            19.2,
            21.0,
            "What is your date of birth?"
          ],
          [
            23.3,
            24.7,
            "What is your date of birth?"
          ],
          [
            25.7,
            26.7,
            "¿Cuántos años tiene?"
          ],
          [
            27.1,
            28.6,
            "How old are you?"
          ],
          [
            30.8,
            32.0,
            "How old are you?"
          ],
          [
            33.0,
            34.4,
            "¿Cuál es su número de teléfono?"
          ],
          [
            34.9,
            36.5,
            "What is your phone number?"
          ],
          [
            38.7,
            40.0,
            "What is your phone number?"
          ],
          [
            41.0,
            42.2,
            "¿Puede escribirlo, por favor?"
          ],
          [
            42.7,
            44.7,
            "Could you write it down, please?"
          ],
          [
            47.3,
            48.9,
            "Could you write it down, please?"
          ],
          [
            49.9,
            51.4,
            "Su cita es a las tres y media."
          ],
          [
            51.9,
            54.5,
            "Your appointment is at three thirty."
          ],
          [
            57.7,
            59.6,
            "Your appointment is at three thirty."
          ],
          [
            60.6,
            62.6,
            "Su cuarto es el doscientos cinco."
          ],
          [
            63.0,
            65.4,
            "Your room number is two oh five."
          ],
          [
            68.4,
            70.3,
            "Your room number is two oh five."
          ],
          [
            71.3,
            72.6,
            "¿Por la mañana o por la tarde?"
          ],
          [
            73.0,
            75.4,
            "In the morning or in the afternoon?"
          ],
          [
            78.4,
            80.3,
            "In the morning or in the afternoon?"
          ],
          [
            81.3,
            82.1,
            "¿Es correcto?"
          ],
          [
            82.5,
            83.9,
            "Is that correct?"
          ],
          [
            86.1,
            87.2,
            "Is that correct?"
          ],
          [
            88.3,
            90.7,
            "Ahora escucha la conversación completa."
          ],
          [
            91.3,
            92.6,
            "What is your date of birth?"
          ],
          [
            93.2,
            95.1,
            "March fourth, nineteen eighty."
          ],
          [
            95.7,
            98.4,
            "March fourth, nineteen eighty. Is that correct?"
          ],
          [
            99.0,
            100.2,
            "Yes, that's correct."
          ],
          [
            100.8,
            102.7,
            "Your appointment is at three thirty."
          ],
          [
            103.3,
            104.4,
            "Great, thank you."
          ],
          [
            105.5,
            106.1,
            "Recuerda."
          ],
          [
            106.4,
            116.1,
            "En Estados Unidos la fecha se escribe mes, día y año: 03/04 es 4 de marzo. Confirma el mes con palabras"
          ],
          [
            116.9,
            121.9,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-basico-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-basico-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-basico-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-basico-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-basico-frases-para-el-puesto.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Orientar dentro del hospital",
        "duracion": "1:56 min",
        "texto": "Vas a dar indicaciones sencillas y a acompañar a una persona que no conoce el hospital. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-basico-3.mp4",
        "segundosMinimos": 104,
        "subtitulos": [
          [
            0.8,
            6.7,
            "Inglés básico para el hospital. Módulo 3: Orientar dentro del hospital."
          ],
          [
            7.1,
            13.3,
            "Vas a dar indicaciones sencillas y a acompañar a una persona que no conoce el hospital."
          ],
          [
            14.4,
            18.1,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            19.0,
            19.9,
            "¿Qué está buscando?"
          ],
          [
            20.4,
            21.9,
            "What are you looking for?"
          ],
          [
            24.1,
            25.4,
            "What are you looking for?"
          ],
          [
            26.4,
            27.2,
            "Siga derecho."
          ],
          [
            27.7,
            29.1,
            "Go straight ahead."
          ],
          [
            31.3,
            32.4,
            "Go straight ahead."
          ],
          [
            33.4,
            34.7,
            "Dé vuelta a la izquierda."
          ],
          [
            35.1,
            36.3,
            "Turn left."
          ],
          [
            38.5,
            39.4,
            "Turn left."
          ],
          [
            40.4,
            41.5,
            "Dé vuelta a la derecha."
          ],
          [
            42.0,
            43.2,
            "Turn right."
          ],
          [
            45.4,
            46.2,
            "Turn right."
          ],
          [
            47.2,
            49.3,
            "El baño está al fondo del pasillo."
          ],
          [
            49.8,
            52.5,
            "The restroom is at the end of the hall."
          ],
          [
            55.9,
            57.9,
            "The restroom is at the end of the hall."
          ],
          [
            58.9,
            60.1,
            "Está en el segundo piso."
          ],
          [
            60.6,
            62.6,
            "It is on the second floor."
          ],
          [
            65.1,
            66.6,
            "It is on the second floor."
          ],
          [
            67.6,
            68.8,
            "Acompáñeme, por favor."
          ],
          [
            69.3,
            70.9,
            "Please come with me."
          ],
          [
            73.1,
            74.3,
            "Please come with me."
          ],
          [
            75.3,
            76.3,
            "Espere aquí, por favor."
          ],
          [
            76.8,
            78.2,
            "Please wait here."
          ],
          [
            80.4,
            81.5,
            "Please wait here."
          ],
          [
            82.6,
            84.9,
            "Ahora escucha la conversación completa."
          ],
          [
            85.5,
            87.9,
            "Excuse me. Where is the pharmacy?"
          ],
          [
            88.5,
            90.2,
            "Go straight ahead and turn left."
          ],
          [
            90.8,
            92.4,
            "Sorry, could you repeat that?"
          ],
          [
            93.0,
            96.2,
            "Of course. Straight ahead, then left. Please come with me."
          ],
          [
            96.8,
            98.0,
            "Thank you so much."
          ],
          [
            98.6,
            99.5,
            "You're welcome."
          ],
          [
            100.5,
            101.2,
            "Recuerda."
          ],
          [
            101.5,
            108.7,
            "Si la persona se ve confundida, con dolor o mareada, no solo le indiques el camino: acompáñala"
          ],
          [
            109.5,
            114.5,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-basico-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-basico-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-basico-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-basico-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-basico-frases-para-el-puesto.pdf"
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
    "orden": 560,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Registrar al paciente",
        "duracion": "2:03 min",
        "texto": "Vas a pedir los datos del registro de forma clara y amable. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-admision-1.mp4",
        "segundosMinimos": 111,
        "subtitulos": [
          [
            0.8,
            6.3,
            "Inglés para recepción y admisión. Módulo 1: Registrar al paciente."
          ],
          [
            6.7,
            10.2,
            "Vas a pedir los datos del registro de forma clara y amable."
          ],
          [
            11.3,
            15.0,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.9,
            16.7,
            "¿Tiene una cita?"
          ],
          [
            17.1,
            18.9,
            "Do you have an appointment?"
          ],
          [
            21.1,
            22.5,
            "Do you have an appointment?"
          ],
          [
            23.5,
            24.6,
            "¿Es su primera visita?"
          ],
          [
            25.0,
            27.0,
            "Is this your first visit?"
          ],
          [
            29.6,
            31.1,
            "Is this your first visit?"
          ],
          [
            32.1,
            34.3,
            "¿Me permite una identificación, por favor?"
          ],
          [
            34.7,
            37.3,
            "May I see your ID, please?"
          ],
          [
            40.6,
            42.5,
            "May I see your ID, please?"
          ],
          [
            43.5,
            45.0,
            "¿Cómo se escribe su apellido?"
          ],
          [
            45.4,
            47.5,
            "How do you spell your last name?"
          ],
          [
            50.1,
            51.7,
            "How do you spell your last name?"
          ],
          [
            52.7,
            53.7,
            "¿Dónde se hospeda?"
          ],
          [
            54.2,
            55.6,
            "Where are you staying?"
          ],
          [
            57.8,
            58.9,
            "Where are you staying?"
          ],
          [
            59.9,
            61.6,
            "¿Quién es su contacto de emergencia?"
          ],
          [
            62.0,
            64.6,
            "Who is your emergency contact?"
          ],
          [
            67.7,
            69.7,
            "Who is your emergency contact?"
          ],
          [
            70.7,
            72.3,
            "Por favor, llene este formato."
          ],
          [
            72.7,
            74.7,
            "Please fill out this form."
          ],
          [
            77.1,
            78.6,
            "Please fill out this form."
          ],
          [
            79.6,
            80.7,
            "Firme aquí, por favor."
          ],
          [
            81.2,
            82.6,
            "Please sign here."
          ],
          [
            84.8,
            85.9,
            "Please sign here."
          ],
          [
            87.0,
            89.3,
            "Ahora escucha la conversación completa."
          ],
          [
            89.9,
            91.8,
            "Hello. Do you have an appointment?"
          ],
          [
            92.3,
            93.4,
            "No, I don't."
          ],
          [
            94.0,
            96.7,
            "That's okay. May I see your ID, please?"
          ],
          [
            97.2,
            98.3,
            "Here you go."
          ],
          [
            98.8,
            100.4,
            "How do you spell your last name?"
          ],
          [
            100.9,
            103.6,
            "It's Miller. M, I, L, L, E, R."
          ],
          [
            104.6,
            105.3,
            "Recuerda."
          ],
          [
            105.6,
            116.4,
            "Pide que el paciente diga su nombre completo y su fecha de nacimiento. No se los sugieras, igual que en AESP 1"
          ],
          [
            117.2,
            122.2,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-admision-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-admision-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-admision-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-admision-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-admision-frases-para-el-puesto.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Seguro y formas de pago",
        "duracion": "2:04 min",
        "texto": "Vas a preguntar por el seguro y a explicar costos sin comprometerte de más. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-admision-2.mp4",
        "segundosMinimos": 111,
        "subtitulos": [
          [
            0.8,
            5.9,
            "Inglés para recepción y admisión. Módulo 2: Seguro y formas de pago."
          ],
          [
            6.3,
            11.3,
            "Vas a preguntar por el seguro y a explicar costos sin comprometerte de más."
          ],
          [
            12.4,
            16.1,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            17.0,
            18.1,
            "¿Tiene seguro médico?"
          ],
          [
            18.5,
            20.7,
            "Do you have medical insurance?"
          ],
          [
            23.5,
            25.3,
            "Do you have medical insurance?"
          ],
          [
            26.3,
            27.9,
            "¿Me permite su tarjeta del seguro?"
          ],
          [
            28.3,
            30.6,
            "May I see your insurance card?"
          ],
          [
            33.4,
            35.1,
            "May I see your insurance card?"
          ],
          [
            36.1,
            38.4,
            "Necesitamos verificar su cobertura."
          ],
          [
            38.8,
            41.3,
            "We need to verify your coverage."
          ],
          [
            44.4,
            46.3,
            "We need to verify your coverage."
          ],
          [
            47.3,
            48.6,
            "Puede tardar unos minutos."
          ],
          [
            49.1,
            51.0,
            "It may take a few minutes."
          ],
          [
            53.4,
            54.9,
            "It may take a few minutes."
          ],
          [
            55.9,
            57.2,
            "Este es el costo estimado."
          ],
          [
            57.7,
            60.1,
            "This is the estimated cost."
          ],
          [
            63.2,
            65.0,
            "This is the estimated cost."
          ],
          [
            66.0,
            66.9,
            "¿Cómo desea pagar?"
          ],
          [
            67.3,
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
            74.8,
            "¿Efectivo o tarjeta?"
          ],
          [
            75.2,
            76.6,
            "Cash or card?"
          ],
          [
            78.8,
            79.8,
            "Cash or card?"
          ],
          [
            80.8,
            81.9,
            "Aquí tiene su recibo."
          ],
          [
            82.3,
            84.0,
            "Here is your receipt."
          ],
          [
            86.2,
            87.4,
            "Here is your receipt."
          ],
          [
            88.5,
            90.8,
            "Ahora escucha la conversación completa."
          ],
          [
            91.4,
            93.2,
            "Do you have medical insurance?"
          ],
          [
            93.8,
            96.0,
            "Yes. Will my insurance cover this?"
          ],
          [
            96.5,
            100.0,
            "We need to verify your coverage. It may take a few minutes."
          ],
          [
            100.6,
            102.0,
            "Okay. How much is it?"
          ],
          [
            102.6,
            104.4,
            "This is the estimated cost."
          ],
          [
            105.0,
            106.5,
            "I will pay by card."
          ],
          [
            107.5,
            108.2,
            "Recuerda."
          ],
          [
            108.5,
            117.3,
            "No prometas que el seguro va a pagar. Di que vas a verificar. En una urgencia, primero la atención y después el trámite"
          ],
          [
            118.0,
            123.0,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-admision-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-admision-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-admision-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-admision-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-admision-frases-para-el-puesto.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Sala de espera",
        "duracion": "2:00 min",
        "texto": "Vas a informar tiempos de espera y a estar atento a quien se siente peor. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-admision-3.mp4",
        "segundosMinimos": 107,
        "subtitulos": [
          [
            0.8,
            5.6,
            "Inglés para recepción y admisión. Módulo 3: Sala de espera."
          ],
          [
            6.0,
            10.6,
            "Vas a informar tiempos de espera y a estar atento a quien se siente peor."
          ],
          [
            11.7,
            15.4,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            16.3,
            17.6,
            "El doctor lo verá pronto."
          ],
          [
            18.0,
            20.2,
            "The doctor will see you shortly."
          ],
          [
            23.0,
            24.7,
            "The doctor will see you shortly."
          ],
          [
            25.7,
            26.9,
            "Disculpe la espera."
          ],
          [
            27.3,
            29.0,
            "Sorry about the wait."
          ],
          [
            31.2,
            32.5,
            "Sorry about the wait."
          ],
          [
            33.5,
            35.1,
            "Hay un paciente antes que usted."
          ],
          [
            35.5,
            37.9,
            "There is one patient ahead of you."
          ],
          [
            40.9,
            42.5,
            "There is one patient ahead of you."
          ],
          [
            43.5,
            45.8,
            "La enfermera lo llamará por su nombre."
          ],
          [
            46.2,
            48.2,
            "The nurse will call your name."
          ],
          [
            50.6,
            52.1,
            "The nurse will call your name."
          ],
          [
            53.1,
            54.6,
            "¿Necesita una silla de ruedas?"
          ],
          [
            55.1,
            56.6,
            "Do you need a wheelchair?"
          ],
          [
            58.8,
            60.0,
            "Do you need a wheelchair?"
          ],
          [
            61.0,
            62.1,
            "¿Viene alguien con usted?"
          ],
          [
            62.6,
            64.2,
            "Is anyone with you?"
          ],
          [
            66.4,
            67.7,
            "Is anyone with you?"
          ],
          [
            68.7,
            70.3,
            "Si se siente peor, avíseme."
          ],
          [
            70.7,
            73.3,
            "If you feel worse, please tell me."
          ],
          [
            76.5,
            78.4,
            "If you feel worse, please tell me."
          ],
          [
            79.4,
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
            98.2,
            "I don't feel well. I have chest pain."
          ],
          [
            98.7,
            100.3,
            "I will get the nurse right now."
          ],
          [
            100.9,
            101.8,
            "Thank you."
          ],
          [
            102.3,
            103.7,
            "Please stay here with me."
          ],
          [
            104.8,
            105.4,
            "Recuerda."
          ],
          [
            105.7,
            113.0,
            "Dolor de pecho, falta de aire, sangrado o desmayo no esperan turno: avisa de inmediato a enfermería"
          ],
          [
            113.7,
            118.7,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-admision-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-admision-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-admision-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-admision-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-admision-frases-para-el-puesto.pdf"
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
            "pregunta": "Elige cómo se dice en inglés: “¿Tiene una cita?”",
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
              "¿Tiene una cita?",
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
          "¿Tiene una cita?"
        ],
        "correcta": 2
      },
      {
        "pregunta": "Elige cómo se dice en inglés: “Por favor, llene este formato.”",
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
    "orden": 570,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Síntomas y dolor",
        "duracion": "1:54 min",
        "texto": "Vas a preguntar qué siente el paciente, desde cuándo y qué tan fuerte es. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-clinico-1.mp4",
        "segundosMinimos": 102,
        "subtitulos": [
          [
            0.8,
            5.4,
            "Inglés para la atención clínica. Módulo 1: Síntomas y dolor."
          ],
          [
            5.8,
            10.2,
            "Vas a preguntar qué siente el paciente, desde cuándo y qué tan fuerte es."
          ],
          [
            11.3,
            15.0,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            15.9,
            17.1,
            "¿Qué lo trae hoy por aquí?"
          ],
          [
            17.6,
            19.5,
            "What brings you in today?"
          ],
          [
            21.8,
            23.2,
            "What brings you in today?"
          ],
          [
            24.2,
            25.1,
            "¿Dónde le duele?"
          ],
          [
            25.5,
            26.8,
            "Where does it hurt?"
          ],
          [
            29.0,
            30.0,
            "Where does it hurt?"
          ],
          [
            31.0,
            31.8,
            "¿Cuándo empezó?"
          ],
          [
            32.2,
            33.7,
            "When did it start?"
          ],
          [
            35.9,
            37.0,
            "When did it start?"
          ],
          [
            38.0,
            40.2,
            "Del cero al diez, ¿qué tan fuerte es el dolor?"
          ],
          [
            40.7,
            44.0,
            "From zero to ten, how bad is your pain?"
          ],
          [
            48.1,
            50.7,
            "From zero to ten, how bad is your pain?"
          ],
          [
            51.7,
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
            58.7,
            "Is the pain constant?"
          ],
          [
            59.7,
            60.6,
            "¿Ha tenido fiebre?"
          ],
          [
            61.0,
            62.6,
            "Have you had a fever?"
          ],
          [
            64.8,
            66.0,
            "Have you had a fever?"
          ],
          [
            67.0,
            67.7,
            "¿Ha vomitado?"
          ],
          [
            68.1,
            69.6,
            "Have you vomited?"
          ],
          [
            71.8,
            72.9,
            "Have you vomited?"
          ],
          [
            73.9,
            74.8,
            "¿Se siente mareado?"
          ],
          [
            75.3,
            76.8,
            "Do you feel dizzy?"
          ],
          [
            79.0,
            80.2,
            "Do you feel dizzy?"
          ],
          [
            81.3,
            83.6,
            "Ahora escucha la conversación completa."
          ],
          [
            84.2,
            86.0,
            "Hello. What brings you in today?"
          ],
          [
            86.6,
            87.9,
            "My stomach hurts."
          ],
          [
            88.4,
            89.6,
            "When did it start?"
          ],
          [
            90.1,
            91.0,
            "Last night."
          ],
          [
            91.6,
            94.1,
            "From zero to ten, how bad is your pain?"
          ],
          [
            94.6,
            95.9,
            "It's about a seven."
          ],
          [
            97.0,
            97.6,
            "Recuerda."
          ],
          [
            97.9,
            106.8,
            "Explica la escala: cero es sin dolor y diez es el peor dolor. Anota el número que diga el paciente, no el que tú supongas"
          ],
          [
            107.6,
            112.6,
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
            6.1,
            "Inglés para la atención clínica. Módulo 2: Alergias y antecedentes."
          ],
          [
            6.5,
            10.4,
            "Vas a hacer las preguntas de seguridad que no se pueden omitir."
          ],
          [
            11.5,
            15.2,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            16.1,
            17.8,
            "¿Es alérgico a algún medicamento?"
          ],
          [
            18.3,
            21.0,
            "Are you allergic to any medication?"
          ],
          [
            24.4,
            26.3,
            "Are you allergic to any medication?"
          ],
          [
            27.3,
            28.5,
            "¿Qué le pasa cuando lo toma?"
          ],
          [
            29.0,
            31.0,
            "What happens when you take it?"
          ],
          [
            33.6,
            35.2,
            "What happens when you take it?"
          ],
          [
            36.2,
            37.3,
            "¿Qué medicamentos toma?"
          ],
          [
            37.8,
            39.9,
            "What medications do you take?"
          ],
          [
            42.7,
            44.3,
            "What medications do you take?"
          ],
          [
            45.3,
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
            54.9,
            "¿Tiene alguna enfermedad?"
          ],
          [
            55.4,
            57.8,
            "Do you have any medical conditions?"
          ],
          [
            60.8,
            62.7,
            "Do you have any medical conditions?"
          ],
          [
            63.7,
            64.9,
            "¿Le han hecho alguna cirugía?"
          ],
          [
            65.3,
            67.4,
            "Have you had any surgeries?"
          ],
          [
            69.9,
            71.4,
            "Have you had any surgeries?"
          ],
          [
            72.4,
            74.2,
            "¿Está embarazada o podría estarlo?"
          ],
          [
            74.6,
            77.2,
            "Are you pregnant, or could you be?"
          ],
          [
            80.4,
            82.3,
            "Are you pregnant, or could you be?"
          ],
          [
            83.3,
            84.6,
            "¿Cuándo comió por última vez?"
          ],
          [
            85.1,
            86.7,
            "When did you last eat?"
          ],
          [
            88.9,
            90.2,
            "When did you last eat?"
          ],
          [
            91.3,
            93.7,
            "Ahora escucha la conversación completa."
          ],
          [
            94.3,
            96.2,
            "Are you allergic to any medication?"
          ],
          [
            96.7,
            99.0,
            "Yes. I'm allergic to penicillin."
          ],
          [
            99.5,
            101.1,
            "What happens when you take it?"
          ],
          [
            101.7,
            103.0,
            "My face swells up."
          ],
          [
            103.6,
            105.2,
            "What medications do you take?"
          ],
          [
            105.8,
            107.8,
            "Just one, for high blood pressure."
          ],
          [
            108.9,
            109.6,
            "Recuerda."
          ],
          [
            109.8,
            118.0,
            "Si no entendiste una alergia o un medicamento, detente. Pide que lo escriba y confírmalo antes de administrar algo"
          ],
          [
            118.8,
            123.8,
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
        "duracion": "2:08 min",
        "texto": "Vas a avisar cada paso antes de hacerlo, para que el paciente esté tranquilo. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-clinico-3.mp4",
        "segundosMinimos": 115,
        "subtitulos": [
          [
            0.8,
            6.7,
            "Inglés para la atención clínica. Módulo 3: Signos vitales y procedimientos."
          ],
          [
            7.1,
            12.1,
            "Vas a avisar cada paso antes de hacerlo, para que el paciente esté tranquilo."
          ],
          [
            13.2,
            16.9,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            17.8,
            19.1,
            "Voy a tomarle la presión."
          ],
          [
            19.6,
            22.3,
            "I'm going to take your blood pressure."
          ],
          [
            25.7,
            27.7,
            "I'm going to take your blood pressure."
          ],
          [
            28.7,
            30.4,
            "Voy a tomarle la temperatura."
          ],
          [
            30.8,
            33.3,
            "I'm going to take your temperature."
          ],
          [
            36.5,
            38.4,
            "I'm going to take your temperature."
          ],
          [
            39.4,
            40.5,
            "Respire profundo."
          ],
          [
            40.9,
            42.6,
            "Take a deep breath."
          ],
          [
            44.8,
            46.0,
            "Take a deep breath."
          ],
          [
            47.0,
            47.9,
            "Relaje el brazo."
          ],
          [
            48.4,
            49.9,
            "Relax your arm."
          ],
          [
            52.1,
            53.1,
            "Relax your arm."
          ],
          [
            54.1,
            56.0,
            "Necesito una muestra de sangre."
          ],
          [
            56.4,
            58.2,
            "I need a blood sample."
          ],
          [
            60.4,
            61.6,
            "I need a blood sample."
          ],
          [
            62.6,
            63.8,
            "Va a sentir un piquete."
          ],
          [
            64.2,
            66.1,
            "You will feel a small pinch."
          ],
          [
            68.3,
            69.8,
            "You will feel a small pinch."
          ],
          [
            70.8,
            72.5,
            "¿Está bien? ¿Podemos continuar?"
          ],
          [
            72.9,
            75.5,
            "Are you okay? Can we continue?"
          ],
          [
            78.8,
            80.7,
            "Are you okay? Can we continue?"
          ],
          [
            81.7,
            83.3,
            "Voy a llamar a un intérprete."
          ],
          [
            83.7,
            85.6,
            "I will get an interpreter."
          ],
          [
            88.0,
            89.4,
            "I will get an interpreter."
          ],
          [
            90.5,
            92.8,
            "Ahora escucha la conversación completa."
          ],
          [
            93.4,
            96.5,
            "I'm going to take your blood pressure. Relax your arm."
          ],
          [
            97.0,
            97.8,
            "Okay."
          ],
          [
            98.4,
            101.6,
            "Now I need a blood sample. You will feel a small pinch."
          ],
          [
            102.1,
            103.5,
            "I don't like needles."
          ],
          [
            104.1,
            107.3,
            "I understand. Take a deep breath. Can we continue?"
          ],
          [
            107.9,
            109.0,
            "Yes, go ahead."
          ],
          [
            110.1,
            110.7,
            "Recuerda."
          ],
          [
            111.0,
            121.4,
            "Estas frases no sustituyen a un intérprete. Para consentimiento informado, diagnóstico, malas noticias o indicaciones de alta, solicita uno"
          ],
          [
            122.1,
            127.1,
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
    "orden": 580,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Primer contacto en la escena",
        "duracion": "1:53 min",
        "texto": "Vas a presentarte, dar calma y saber qué pasó en pocas palabras. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-urgencias-1.mp4",
        "segundosMinimos": 101,
        "subtitulos": [
          [
            0.8,
            6.5,
            "Inglés para urgencias y ambulancia. Módulo 1: Primer contacto en la escena."
          ],
          [
            6.9,
            11.2,
            "Vas a presentarte, dar calma y saber qué pasó en pocas palabras."
          ],
          [
            12.3,
            16.0,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            16.9,
            19.7,
            "Soy paramédico. Estoy aquí para ayudarle."
          ],
          [
            20.2,
            23.0,
            "I'm a paramedic. I'm here to help."
          ],
          [
            26.5,
            28.6,
            "I'm a paramedic. I'm here to help."
          ],
          [
            29.6,
            30.2,
            "¿Me escucha?"
          ],
          [
            30.7,
            32.1,
            "Can you hear me?"
          ],
          [
            34.3,
            35.2,
            "Can you hear me?"
          ],
          [
            36.2,
            37.4,
            "No se mueva, por favor."
          ],
          [
            37.9,
            39.4,
            "Please don't move."
          ],
          [
            41.6,
            42.7,
            "Please don't move."
          ],
          [
            43.7,
            44.3,
            "¿Qué pasó?"
          ],
          [
            44.7,
            45.9,
            "What happened?"
          ],
          [
            48.1,
            49.0,
            "What happened?"
          ],
          [
            50.0,
            51.0,
            "¿Puede respirar bien?"
          ],
          [
            51.5,
            53.2,
            "Can you breathe okay?"
          ],
          [
            55.4,
            56.7,
            "Can you breathe okay?"
          ],
          [
            57.7,
            58.8,
            "¿Se golpeó la cabeza?"
          ],
          [
            59.2,
            60.8,
            "Did you hit your head?"
          ],
          [
            63.0,
            64.1,
            "Did you hit your head?"
          ],
          [
            65.1,
            66.2,
            "¿Perdió el conocimiento?"
          ],
          [
            66.6,
            68.0,
            "Did you pass out?"
          ],
          [
            70.2,
            71.4,
            "Did you pass out?"
          ],
          [
            72.4,
            73.5,
            "¿Hay alguien más herido?"
          ],
          [
            73.9,
            75.6,
            "Is anyone else hurt?"
          ],
          [
            77.8,
            79.0,
            "Is anyone else hurt?"
          ],
          [
            80.1,
            82.5,
            "Ahora escucha la conversación completa."
          ],
          [
            83.1,
            85.9,
            "I'm a paramedic. I'm here to help. What happened?"
          ],
          [
            86.4,
            87.9,
            "I fell down the stairs."
          ],
          [
            88.5,
            90.5,
            "Please don't move. Did you hit your head?"
          ],
          [
            91.1,
            92.1,
            "Yes, I did."
          ],
          [
            92.7,
            93.8,
            "Did you pass out?"
          ],
          [
            94.3,
            96.2,
            "I think so. I don't remember."
          ],
          [
            97.3,
            97.9,
            "Recuerda."
          ],
          [
            98.2,
            106.0,
            "Frases cortas, una pregunta a la vez. Las preguntas no retrasan la atención: tu protocolo va primero"
          ],
          [
            106.8,
            111.8,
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
        "segundosMinimos": 100,
        "subtitulos": [
          [
            0.8,
            6.8,
            "Inglés para urgencias y ambulancia. Módulo 2: Preguntas rápidas de alarma."
          ],
          [
            7.2,
            11.0,
            "Vas a detectar señales de alarma con preguntas de sí o no."
          ],
          [
            12.1,
            15.8,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            16.7,
            17.9,
            "¿Tiene dolor en el pecho?"
          ],
          [
            18.4,
            20.1,
            "Do you have chest pain?"
          ],
          [
            22.3,
            23.7,
            "Do you have chest pain?"
          ],
          [
            24.7,
            26.2,
            "¿El dolor se va hacia el brazo?"
          ],
          [
            26.6,
            28.8,
            "Does the pain spread to your arm?"
          ],
          [
            31.6,
            33.2,
            "Does the pain spread to your arm?"
          ],
          [
            34.2,
            35.2,
            "¿Le falta el aire?"
          ],
          [
            35.6,
            37.2,
            "Are you short of breath?"
          ],
          [
            39.4,
            40.7,
            "Are you short of breath?"
          ],
          [
            41.7,
            42.6,
            "¿Es diabético?"
          ],
          [
            43.1,
            44.6,
            "Are you diabetic?"
          ],
          [
            46.8,
            48.0,
            "Are you diabetic?"
          ],
          [
            49.0,
            50.2,
            "¿Puede mover las piernas?"
          ],
          [
            50.7,
            52.3,
            "Can you move your legs?"
          ],
          [
            54.5,
            55.8,
            "Can you move your legs?"
          ],
          [
            56.8,
            57.6,
            "Apriete mi mano."
          ],
          [
            58.0,
            59.5,
            "Squeeze my hand."
          ],
          [
            61.7,
            62.8,
            "Squeeze my hand."
          ],
          [
            63.8,
            65.3,
            "¿Tomó alcohol o alguna droga?"
          ],
          [
            65.8,
            68.5,
            "Have you had any alcohol or drugs?"
          ],
          [
            71.8,
            73.8,
            "Have you had any alcohol or drugs?"
          ],
          [
            74.8,
            76.0,
            "¿Estuvo dentro del agua?"
          ],
          [
            76.4,
            78.0,
            "Were you in the water?"
          ],
          [
            80.2,
            81.3,
            "Were you in the water?"
          ],
          [
            82.4,
            84.8,
            "Ahora escucha la conversación completa."
          ],
          [
            85.4,
            86.7,
            "Do you have chest pain?"
          ],
          [
            87.3,
            89.0,
            "Yes. It feels very tight."
          ],
          [
            89.5,
            91.1,
            "Does the pain spread to your arm?"
          ],
          [
            91.7,
            93.0,
            "Yes, my left arm."
          ],
          [
            93.6,
            94.9,
            "Are you short of breath?"
          ],
          [
            95.4,
            96.2,
            "A little."
          ],
          [
            97.3,
            97.9,
            "Recuerda."
          ],
          [
            98.2,
            102.4,
            "Al preguntar por alcohol o drogas, aclara que es por su seguridad"
          ],
          [
            102.6,
            104.2,
            "“It helps us treat you safely.”"
          ],
          [
            105.0,
            110.0,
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
        "duracion": "2:00 min",
        "texto": "Vas a explicar cada movimiento y a hablar con quien acompaña al paciente. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-urgencias-3.mp4",
        "segundosMinimos": 108,
        "subtitulos": [
          [
            0.8,
            6.3,
            "Inglés para urgencias y ambulancia. Módulo 3: Traslado y familiares."
          ],
          [
            6.7,
            11.6,
            "Vas a explicar cada movimiento y a hablar con quien acompaña al paciente."
          ],
          [
            12.7,
            16.4,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            17.3,
            19.1,
            "Lo vamos a llevar al hospital."
          ],
          [
            19.5,
            21.8,
            "We are taking you to the hospital."
          ],
          [
            24.7,
            26.5,
            "We are taking you to the hospital."
          ],
          [
            27.5,
            29.3,
            "Lo vamos a subir a la camilla."
          ],
          [
            29.7,
            32.3,
            "We are going to lift you onto the stretcher."
          ],
          [
            35.5,
            37.6,
            "We are going to lift you onto the stretcher."
          ],
          [
            38.6,
            40.3,
            "Voy a ajustar los cinturones."
          ],
          [
            40.7,
            43.0,
            "I'm going to fasten the straps."
          ],
          [
            45.9,
            47.6,
            "I'm going to fasten the straps."
          ],
          [
            48.6,
            49.9,
            "Voy a ponerle oxígeno."
          ],
          [
            50.3,
            52.6,
            "I'm going to give you oxygen."
          ],
          [
            55.5,
            57.3,
            "I'm going to give you oxygen."
          ],
          [
            58.3,
            59.3,
            "Quédese conmigo."
          ],
          [
            59.7,
            61.0,
            "Stay with me."
          ],
          [
            63.2,
            64.1,
            "Stay with me."
          ],
          [
            65.1,
            66.0,
            "¿Usted es familiar?"
          ],
          [
            66.4,
            68.1,
            "Are you a family member?"
          ],
          [
            70.3,
            71.7,
            "Are you a family member?"
          ],
          [
            72.7,
            74.0,
            "Puede venir con nosotros."
          ],
          [
            74.4,
            76.1,
            "You can come with us."
          ],
          [
            78.3,
            79.5,
            "You can come with us."
          ],
          [
            80.5,
            81.9,
            "Llegamos en diez minutos."
          ],
          [
            82.4,
            84.5,
            "We will arrive in ten minutes."
          ],
          [
            87.1,
            88.8,
            "We will arrive in ten minutes."
          ],
          [
            89.9,
            92.2,
            "Ahora escucha la conversación completa."
          ],
          [
            92.8,
            94.6,
            "We are taking you to the hospital."
          ],
          [
            95.2,
            96.4,
            "Can my wife come?"
          ],
          [
            97.0,
            98.6,
            "Yes. She can come with us."
          ],
          [
            99.1,
            100.3,
            "Where are we going?"
          ],
          [
            100.8,
            103.6,
            "To the hospital. We will arrive in ten minutes."
          ],
          [
            104.1,
            105.4,
            "Okay. Thank you."
          ],
          [
            106.4,
            107.1,
            "Recuerda."
          ],
          [
            107.3,
            113.2,
            "Avisa antes de mover, sujetar o colocar algo. Un paciente que sabe qué sigue coopera más"
          ],
          [
            114.0,
            119.0,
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
    "orden": 590,
    "lecciones": [
      {
        "tipo": "video",
        "titulo": "Contestar el teléfono",
        "duracion": "2:05 min",
        "texto": "Vas a contestar, transferir una llamada y tomar un recado completo. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-telefono-trato-1.mp4",
        "segundosMinimos": 112,
        "subtitulos": [
          [
            0.8,
            6.3,
            "Inglés para teléfono y trato al paciente. Módulo 1: Contestar el teléfono."
          ],
          [
            6.7,
            11.3,
            "Vas a contestar, transferir una llamada y tomar un recado completo."
          ],
          [
            12.4,
            16.1,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            17.0,
            19.0,
            "Gracias por llamar al hospital."
          ],
          [
            19.5,
            22.0,
            "Thank you for calling the hospital."
          ],
          [
            25.2,
            27.0,
            "Thank you for calling the hospital."
          ],
          [
            28.0,
            29.1,
            "¿Quién habla, por favor?"
          ],
          [
            29.5,
            31.5,
            "May I ask who is calling?"
          ],
          [
            34.0,
            35.5,
            "May I ask who is calling?"
          ],
          [
            36.5,
            37.5,
            "¿Con quién lo comunico?"
          ],
          [
            38.0,
            40.1,
            "How may I direct your call?"
          ],
          [
            42.8,
            44.4,
            "How may I direct your call?"
          ],
          [
            45.4,
            46.5,
            "No cuelgue, por favor."
          ],
          [
            46.9,
            48.8,
            "Please stay on the line."
          ],
          [
            51.0,
            52.4,
            "Please stay on the line."
          ],
          [
            53.4,
            54.4,
            "Lo voy a transferir."
          ],
          [
            54.9,
            56.7,
            "I will transfer your call."
          ],
          [
            59.0,
            60.3,
            "I will transfer your call."
          ],
          [
            61.3,
            62.4,
            "¿Quiere dejar un recado?"
          ],
          [
            62.9,
            64.9,
            "Would you like to leave a message?"
          ],
          [
            67.4,
            69.1,
            "Would you like to leave a message?"
          ],
          [
            70.1,
            71.3,
            "¿A qué número le llamamos?"
          ],
          [
            71.8,
            74.2,
            "What number can we call you back at?"
          ],
          [
            77.1,
            78.9,
            "What number can we call you back at?"
          ],
          [
            79.9,
            81.0,
            "¿Es una emergencia?"
          ],
          [
            81.4,
            83.4,
            "Is this an emergency?"
          ],
          [
            85.9,
            87.4,
            "Is this an emergency?"
          ],
          [
            88.5,
            90.9,
            "Ahora escucha la conversación completa."
          ],
          [
            91.5,
            95.1,
            "Thank you for calling the hospital. How may I direct your call?"
          ],
          [
            95.6,
            97.7,
            "I need to speak with billing, please."
          ],
          [
            98.3,
            99.8,
            "May I ask who is calling?"
          ],
          [
            100.4,
            101.8,
            "This is Sarah Johnson."
          ],
          [
            102.4,
            105.9,
            "Thank you. Please stay on the line. I will transfer your call."
          ],
          [
            106.4,
            107.3,
            "Thank you."
          ],
          [
            108.3,
            109.0,
            "Recuerda."
          ],
          [
            109.3,
            118.1,
            "Repite el teléfono dígito por dígito. No des información de un paciente por teléfono sin seguir el procedimiento de tu área"
          ],
          [
            118.9,
            123.9,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-telefono-trato-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-telefono-trato-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-telefono-trato-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-telefono-trato-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-telefono-trato-frases-para-el-puesto.pdf"
          }
        ]
      },
      {
        "tipo": "video",
        "titulo": "Agendar y cambiar citas",
        "duracion": "2:11 min",
        "texto": "Vas a ofrecer horarios, confirmar una cita y dar indicaciones para llegar. Repite cada frase en voz alta durante la pausa.",
        "video": "ingles-telefono-trato-2.mp4",
        "segundosMinimos": 117,
        "subtitulos": [
          [
            0.8,
            6.7,
            "Inglés para teléfono y trato al paciente. Módulo 2: Agendar y cambiar citas."
          ],
          [
            7.1,
            12.3,
            "Vas a ofrecer horarios, confirmar una cita y dar indicaciones para llegar."
          ],
          [
            13.4,
            17.1,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            18.0,
            19.2,
            "¿Qué día le conviene más?"
          ],
          [
            19.7,
            21.7,
            "What day works best for you?"
          ],
          [
            24.2,
            25.8,
            "What day works best for you?"
          ],
          [
            26.8,
            28.2,
            "Tenemos un espacio el lunes."
          ],
          [
            28.7,
            31.0,
            "We have an opening on Monday."
          ],
          [
            33.8,
            35.5,
            "We have an opening on Monday."
          ],
          [
            36.5,
            37.8,
            "Su cita está confirmada."
          ],
          [
            38.3,
            40.6,
            "Your appointment is confirmed."
          ],
          [
            43.5,
            45.2,
            "Your appointment is confirmed."
          ],
          [
            46.2,
            47.6,
            "¿Necesita cambiar su cita?"
          ],
          [
            48.0,
            49.8,
            "Do you need to reschedule?"
          ],
          [
            52.1,
            53.5,
            "Do you need to reschedule?"
          ],
          [
            54.5,
            56.5,
            "Llegue quince minutos antes, por favor."
          ],
          [
            56.9,
            59.4,
            "Please arrive fifteen minutes early."
          ],
          [
            62.6,
            64.5,
            "Please arrive fifteen minutes early."
          ],
          [
            65.5,
            67.6,
            "Traiga su identificación, por favor."
          ],
          [
            68.1,
            70.1,
            "Please bring your ID."
          ],
          [
            72.6,
            74.1,
            "Please bring your ID."
          ],
          [
            75.1,
            77.4,
            "Siga las indicaciones de preparación."
          ],
          [
            77.8,
            81.0,
            "Please follow the preparation instructions."
          ],
          [
            85.0,
            87.5,
            "Please follow the preparation instructions."
          ],
          [
            88.5,
            89.5,
            "¿Tiene alguna pregunta?"
          ],
          [
            90.0,
            91.9,
            "Do you have any questions?"
          ],
          [
            94.2,
            95.7,
            "Do you have any questions?"
          ],
          [
            96.8,
            99.1,
            "Ahora escucha la conversación completa."
          ],
          [
            99.7,
            101.5,
            "I need to make an appointment."
          ],
          [
            102.0,
            104.2,
            "Of course. What day works best for you?"
          ],
          [
            104.8,
            106.2,
            "Monday, if possible."
          ],
          [
            106.8,
            108.7,
            "We have an opening on Monday at ten."
          ],
          [
            109.2,
            110.1,
            "Perfect."
          ],
          [
            110.6,
            114.6,
            "Your appointment is confirmed. Please arrive fifteen minutes early."
          ],
          [
            115.6,
            116.3,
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
            120.7,
            "se confunden por teléfono. Confirma"
          ],
          [
            120.8,
            122.2,
            "“fifteen, one five”"
          ],
          [
            122.4,
            123.9,
            "“fifty, five zero”"
          ],
          [
            124.6,
            129.6,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-telefono-trato-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-telefono-trato-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-telefono-trato-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-telefono-trato-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-telefono-trato-frases-para-el-puesto.pdf"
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
            7.3,
            "Inglés para teléfono y trato al paciente. Módulo 3: Responder a una inconformidad."
          ],
          [
            7.7,
            11.6,
            "Vas a escuchar, reconocer la molestia y decir qué vas a hacer."
          ],
          [
            12.7,
            16.4,
            "Escucha cada frase, repítela en la pausa y compárala."
          ],
          [
            17.3,
            18.6,
            "Entiendo su preocupación."
          ],
          [
            19.1,
            21.1,
            "I understand your concern."
          ],
          [
            23.7,
            25.3,
            "I understand your concern."
          ],
          [
            26.3,
            27.3,
            "Lamento la demora."
          ],
          [
            27.8,
            29.8,
            "I'm sorry about the delay."
          ],
          [
            32.3,
            33.8,
            "I'm sorry about the delay."
          ],
          [
            34.8,
            35.8,
            "Permítame ayudarle."
          ],
          [
            36.3,
            37.6,
            "Let me help you."
          ],
          [
            39.8,
            40.8,
            "Let me help you."
          ],
          [
            41.8,
            42.9,
            "Permítame averiguarlo."
          ],
          [
            43.4,
            45.1,
            "Let me find out for you."
          ],
          [
            47.4,
            48.8,
            "Let me find out for you."
          ],
          [
            49.8,
            51.4,
            "Voy a llamar a mi supervisor."
          ],
          [
            51.8,
            53.9,
            "I will call my supervisor."
          ],
          [
            56.5,
            58.1,
            "I will call my supervisor."
          ],
          [
            59.1,
            60.4,
            "Regreso en cinco minutos."
          ],
          [
            60.8,
            63.1,
            "I will be back in five minutes."
          ],
          [
            65.8,
            67.5,
            "I will be back in five minutes."
          ],
          [
            68.5,
            69.9,
            "Gracias por decírnoslo."
          ],
          [
            70.3,
            72.4,
            "Thank you for letting us know."
          ],
          [
            75.1,
            76.7,
            "Thank you for letting us know."
          ],
          [
            77.7,
            79.4,
            "¿Hay algo más en que pueda ayudarle?"
          ],
          [
            79.8,
            82.8,
            "Is there anything else I can help you with?"
          ],
          [
            86.6,
            88.9,
            "Is there anything else I can help you with?"
          ],
          [
            90.0,
            92.4,
            "Ahora escucha la conversación completa."
          ],
          [
            93.0,
            94.8,
            "I have been waiting for two hours!"
          ],
          [
            95.4,
            98.7,
            "I'm sorry about the delay. I understand your concern."
          ],
          [
            99.2,
            101.2,
            "Nobody has told me anything."
          ],
          [
            101.7,
            104.8,
            "Let me find out for you. I will be back in five minutes."
          ],
          [
            105.4,
            106.6,
            "Okay. Thank you."
          ],
          [
            107.2,
            108.7,
            "Thank you for your patience."
          ],
          [
            109.8,
            110.4,
            "Recuerda."
          ],
          [
            110.7,
            114.2,
            "Escucha, reconoce, resuelve y canaliza. Si dijiste"
          ],
          [
            114.3,
            115.2,
            "“five minutes”"
          ],
          [
            115.4,
            119.1,
            "regresa en cinco minutos aunque aún no tengas la respuesta"
          ],
          [
            119.8,
            124.8,
            "Repasa las frases en la guía rápida y continúa con el siguiente módulo."
          ]
        ],
        "materiales": [
          {
            "nombre": "Guía rápida (PDF)",
            "url": "materiales/ingles-telefono-trato-guia-rapida.pdf"
          },
          {
            "nombre": "Cuaderno de práctica (PDF)",
            "url": "materiales/ingles-telefono-trato-cuaderno.pdf"
          },
          {
            "nombre": "Audio de repaso (MP3)",
            "url": "materiales/ingles-telefono-trato-audio-de-repaso.mp3"
          },
          {
            "nombre": "Tarjetas para recortar (PDF)",
            "url": "materiales/ingles-telefono-trato-tarjetas.pdf"
          },
          {
            "nombre": "Frases para tu puesto (PDF)",
            "url": "materiales/ingles-telefono-trato-frases-para-el-puesto.pdf"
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
