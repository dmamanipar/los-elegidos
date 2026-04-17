// ═══════════════════════════════════════════════════════════
// LOS ELEGIDOS - App principal (JSONBin + PIN + Recuperación)
// ═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// DATOS DEL CURSO - 8 LECCIONES
// ═══════════════════════════════════════════════════════════

const LESSONS = [
  {
    id: 1,
    title: "Elegidos para Escuchar la Historia",
    subtitle: "La Biblia y el plan de Dios",
    questions: [
      {
        question: "¿Quién inspiró la Biblia?",
        verse: "2 Timoteo 3:16",
        options: [
          "Fue escrita únicamente por hombres sabios",
          "Toda la Escritura es inspirada por Dios",
          "Fue dictada por ángeles a los profetas",
          "Proviene de la tradición oral antigua"
        ],
        correct: 1,
        explanation: "Según 2 Timoteo 3:16, toda la Escritura es inspirada por Dios y útil para enseñar, redargüir, corregir e instruir en justicia."
      },
      {
        question: "¿Qué gran historia presenta la Biblia?",
        verse: "Génesis 1:31; Apocalipsis 12:7",
        options: [
          "La historia de una civilización antigua",
          "Una recopilación de mitos religiosos",
          "El Gran Conflicto entre el bien y el mal",
          "Leyes para organizar la sociedad"
        ],
        correct: 2,
        explanation: "La Biblia narra el Gran Conflicto cósmico: desde una creación buena (Génesis 1:31) hasta la guerra en el cielo (Apocalipsis 12:7) y su resolución final."
      },
      {
        question: "¿Cuál es el mensaje eterno para hoy según Apocalipsis 14:6-7?",
        verse: "Apocalipsis 14:6-7",
        options: [
          "Temer a Dios, darle gloria y adorarle como Creador",
          "Construir templos en toda nación",
          "Buscar riquezas materiales",
          "Guardar silencio ante Dios"
        ],
        correct: 0,
        explanation: "El mensaje eterno llama a temer a Dios, darle gloria y adorarle como Creador del cielo, la tierra, el mar y las fuentes de las aguas."
      },
      {
        question: "Según Lucas 24:27, ¿sobre quién trata toda la Escritura?",
        verse: "Lucas 24:27",
        options: [
          "Sobre los profetas del Antiguo Testamento",
          "Sobre el pueblo de Israel",
          "Sobre Jesucristo, desde Moisés y los profetas",
          "Sobre la creación del mundo"
        ],
        correct: 2,
        explanation: "En Lucas 24:27, Jesús mismo les declara que toda la Escritura, desde Moisés y todos los profetas, habla de Él."
      }
    ]
  },
  {
    id: 2,
    title: "Elegidos para Conocer al Dios Verdadero",
    subtitle: "El Padre, el Hijo y el Espíritu Santo",
    questions: [
      {
        question: "¿Cómo nos enseñó Jesús a dirigirnos al Padre?",
        verse: "Mateo 6:9",
        options: [
          "Oh, gran espíritu del universo",
          "Padre nuestro que estás en los cielos",
          "Señor todopoderoso de los ejércitos",
          "Creador de la tierra"
        ],
        correct: 1,
        explanation: "En Mateo 6:9, Jesús nos enseñó a orar: 'Padre nuestro que estás en los cielos, santificado sea tu nombre'."
      },
      {
        question: "¿Qué revela Jesús de Dios según Juan 14:9?",
        verse: "Juan 14:9",
        options: [
          "Que Dios es invisible y desconocido",
          "Quien ha visto a Jesús, ha visto al Padre",
          "Que Dios solo habla a los profetas",
          "Que el Padre está lejos"
        ],
        correct: 1,
        explanation: "Jesús le dijo a Felipe: 'El que me ha visto a mí, ha visto al Padre'. Jesús es la revelación perfecta del Padre."
      },
      {
        question: "¿Qué obra realiza el Espíritu Santo según Juan 16:13?",
        verse: "Juan 16:13",
        options: [
          "Guiar a toda la verdad",
          "Crear ángeles",
          "Juzgar a las naciones",
          "Escribir nuevos libros"
        ],
        correct: 0,
        explanation: "El Espíritu Santo, el Espíritu de verdad, guía a toda la verdad y anuncia las cosas que han de venir."
      },
      {
        question: "Según 2 Corintios 13:14, ¿qué recibimos de cada miembro de la Deidad?",
        verse: "2 Corintios 13:14",
        options: [
          "Leyes, reglas y castigos",
          "Gracia de Cristo, amor del Padre y comunión del Espíritu",
          "Riqueza, fama y poder",
          "Conocimiento, sabiduría y fuerza"
        ],
        correct: 1,
        explanation: "La bendición apostólica menciona: la gracia de Jesucristo, el amor de Dios y la comunión del Espíritu Santo."
      }
    ]
  },
  {
    id: 3,
    title: "Elegidos en Cristo",
    subtitle: "Vida, muerte, resurrección y regreso de Jesús",
    questions: [
      {
        question: "Según Isaías 53:5, ¿por qué murió Jesús?",
        verse: "Isaías 53:5",
        options: [
          "Por sus propios errores",
          "Por defender a su pueblo políticamente",
          "Herido por nuestras rebeliones, molido por nuestros pecados",
          "Como ejemplo de sufrimiento humano"
        ],
        correct: 2,
        explanation: "Isaías 53:5 declara que Él fue herido por nuestras rebeliones y molido por nuestros pecados; por su llaga fuimos nosotros curados."
      },
      {
        question: "¿Qué significa la resurrección de Cristo según 1 Corintios 15:20?",
        verse: "1 Corintios 15:20",
        options: [
          "Que es primicias de los que durmieron",
          "Que solo Él resucitaría",
          "Que fue un evento simbólico",
          "Que volvió al cielo inmediatamente"
        ],
        correct: 0,
        explanation: "Cristo ha resucitado de los muertos, primicias de los que durmieron, garantizando así nuestra resurrección futura."
      },
      {
        question: "¿Qué promesa nos dejó Jesús sobre su regreso en Juan 14:1-3?",
        verse: "Juan 14:1-3",
        options: [
          "Que enviaría a sus ángeles en su lugar",
          "Que vendrá otra vez y nos tomará consigo",
          "Que permanecería en la tierra para siempre",
          "Que solo algunos lo verían"
        ],
        correct: 1,
        explanation: "Jesús prometió: 'Vendré otra vez, y os tomaré a mí mismo, para que donde yo estoy, vosotros también estéis'."
      },
      {
        question: "Según 1 Tesalonicenses 4:16-17, ¿cómo será el regreso de Jesús?",
        verse: "1 Tesalonicenses 4:16-17",
        options: [
          "En secreto, solo para unos pocos",
          "De manera espiritual e invisible",
          "Con aclamación, voz de arcángel y trompeta de Dios",
          "Silenciosamente durante la noche"
        ],
        correct: 2,
        explanation: "El Señor descenderá del cielo con voz de mando, con voz de arcángel y con trompeta de Dios. Será visible y glorioso."
      }
    ]
  },
  {
    id: 4,
    title: "Elegidos para ser Guiados",
    subtitle: "El Espíritu Santo y la vida cristiana",
    questions: [
      {
        question: "¿Qué prometió Jesús sobre el Espíritu Santo en Juan 14:26?",
        verse: "Juan 14:26",
        options: [
          "Que nos enseñará todas las cosas",
          "Que vendría solo una vez",
          "Que reemplazaría la Biblia",
          "Que solo guiaría a los apóstoles"
        ],
        correct: 0,
        explanation: "El Consolador, el Espíritu Santo, nos enseñará todas las cosas y nos recordará lo que Jesús dijo."
      },
      {
        question: "¿Cuál es el fruto del Espíritu según Gálatas 5:22-23?",
        verse: "Gálatas 5:22-23",
        options: [
          "Riqueza, fama y éxito",
          "Conocimiento y sabiduría mundana",
          "Amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza",
          "Poder, autoridad y dominio"
        ],
        correct: 2,
        explanation: "El fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre y templanza."
      },
      {
        question: "¿De qué nos convence el Espíritu Santo según Juan 16:8?",
        verse: "Juan 16:8",
        options: [
          "De pecado, justicia y juicio",
          "De nuestra superioridad",
          "De los placeres del mundo",
          "De nuestros derechos"
        ],
        correct: 0,
        explanation: "El Espíritu Santo convence al mundo de pecado, de justicia y de juicio."
      },
      {
        question: "¿Qué promete Dios en Apocalipsis 21:5 sobre las cosas malas en nosotros?",
        verse: "Apocalipsis 21:5",
        options: [
          "Que las dejará igual",
          "He aquí, yo hago nuevas todas las cosas",
          "Que solo cambiará algunas",
          "Que es imposible cambiarlas"
        ],
        correct: 1,
        explanation: "Dios declara: 'He aquí, yo hago nuevas todas las cosas'. Nada es imposible para Él."
      }
    ]
  },
  {
    id: 5,
    title: "Elegidos para la Comunidad",
    subtitle: "La Iglesia verdadera y su misión",
    questions: [
      {
        question: "¿Cuál es el mensaje especial para este tiempo según Apocalipsis 14:6-7?",
        verse: "Apocalipsis 14:6-7",
        options: [
          "El evangelio eterno para toda nación, tribu, lengua y pueblo",
          "Un mensaje secreto para pocos elegidos",
          "Una doctrina nueva y distinta",
          "Un mensaje solo para los judíos"
        ],
        correct: 0,
        explanation: "El evangelio eterno es anunciado a todos los moradores de la tierra: a toda nación, tribu, lengua y pueblo."
      },
      {
        question: "¿Cuál es la misión de todo creyente según Mateo 28:19-20?",
        verse: "Mateo 28:19-20",
        options: [
          "Permanecer silencioso",
          "Guardar la fe solo para sí mismo",
          "Ir y hacer discípulos a todas las naciones, bautizándolos",
          "Esperar pasivamente la segunda venida"
        ],
        correct: 2,
        explanation: "La Gran Comisión: 'Id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, del Hijo y del Espíritu Santo'."
      },
      {
        question: "¿Por cuántas iglesias viene Jesús según Efesios 5:25-27?",
        verse: "Efesios 5:25-27",
        options: [
          "Por muchas iglesias diferentes",
          "Por una sola iglesia, sin mancha ni arruga",
          "Por las iglesias más grandes",
          "Por las iglesias más antiguas"
        ],
        correct: 1,
        explanation: "Cristo viene por una sola iglesia gloriosa, que no tuviese mancha ni arruga, sino que fuese santa y sin mancha."
      },
      {
        question: "¿Qué describe a la iglesia verdadera según Apocalipsis 12:17?",
        verse: "Apocalipsis 12:17",
        options: [
          "Los que guardan los mandamientos de Dios y el testimonio de Jesús",
          "Los que tienen más miembros",
          "Los que tienen más dinero",
          "Los más antiguos"
        ],
        correct: 0,
        explanation: "El remanente guarda los mandamientos de Dios y tiene el testimonio de Jesucristo."
      }
    ]
  },
  {
    id: 6,
    title: "Elegidos para un Ritmo Diferente",
    subtitle: "El sábado y la mayordomía cristiana",
    questions: [
      {
        question: "¿Por qué Dios estableció el sábado según Éxodo 20:8-11?",
        verse: "Éxodo 20:8-11",
        options: [
          "Como día de trabajo obligatorio",
          "Porque Dios creó los cielos y la tierra en seis días y reposó el séptimo",
          "Solo para el pueblo judío del Antiguo Testamento",
          "Como castigo por los pecados"
        ],
        correct: 1,
        explanation: "En seis días hizo Jehová los cielos y la tierra, y en el séptimo día reposó; por eso bendijo el día de reposo."
      },
      {
        question: "¿Qué promete Dios sobre la fidelidad en los diezmos según Malaquías 3:10?",
        verse: "Malaquías 3:10",
        options: [
          "No promete nada especial",
          "Que abrirá las ventanas de los cielos y derramará bendición",
          "Que los fieles serán ricos materialmente",
          "Que los diezmos no son necesarios"
        ],
        correct: 1,
        explanation: "Dios invita: 'probadme ahora en esto... si no os abriré las ventanas de los cielos, y derramaré sobre vosotros bendición'."
      },
      {
        question: "¿Qué revela tu uso del tiempo y dinero según Mateo 6:21?",
        verse: "Mateo 6:21",
        options: [
          "Nada en particular",
          "Solo tu educación",
          "Donde está tu tesoro, allí estará también tu corazón",
          "Tu condición social"
        ],
        correct: 2,
        explanation: "Jesús enseñó que donde está nuestro tesoro, allí estará también nuestro corazón. El uso de los recursos revela nuestras prioridades."
      },
      {
        question: "¿Qué declaración hizo Jesús sobre el sábado en Marcos 2:27-28?",
        verse: "Marcos 2:27-28",
        options: [
          "El sábado fue abolido",
          "El sábado es solo para Israel",
          "El sábado fue hecho por causa del hombre, y el Hijo del Hombre es Señor del sábado",
          "El sábado es una carga"
        ],
        correct: 2,
        explanation: "'El día de reposo fue hecho por causa del hombre, y no el hombre por causa del día de reposo. Por tanto, el Hijo del Hombre es Señor aun del día de reposo'."
      }
    ]
  },
  {
    id: 7,
    title: "Elegidos para Entender la Muerte",
    subtitle: "El estado de los muertos y la esperanza",
    questions: [
      {
        question: "¿Qué enseña Eclesiastés 9:5 sobre los muertos?",
        verse: "Eclesiastés 9:5",
        options: [
          "Los muertos nada saben",
          "Los muertos observan a los vivos",
          "Los muertos siguen trabajando en otro lugar",
          "Los muertos se comunican con los vivos"
        ],
        correct: 0,
        explanation: "'Porque los que viven saben que han de morir; pero los muertos nada saben, ni tienen más paga'."
      },
      {
        question: "¿Qué prometió Jesús en Juan 11:25?",
        verse: "Juan 11:25",
        options: [
          "Que nunca moriríamos físicamente",
          "Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá",
          "Que los muertos regresarían pronto",
          "Que la muerte no existe"
        ],
        correct: 1,
        explanation: "Jesús declaró: 'Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá'."
      },
      {
        question: "¿Qué esperanza nos da 1 Tesalonicenses 4:16?",
        verse: "1 Tesalonicenses 4:16",
        options: [
          "Que los muertos permanecerán inconscientes",
          "Que las almas ya están en el cielo",
          "El Señor descenderá del cielo y los muertos en Cristo resucitarán primero",
          "Que el alma es inmortal por naturaleza"
        ],
        correct: 2,
        explanation: "'El Señor mismo con voz de mando... descenderá del cielo; y los muertos en Cristo resucitarán primero'."
      },
      {
        question: "¿Qué declaró Job con esperanza en Job 19:25-27?",
        verse: "Job 19:25-27",
        options: [
          "Que la muerte es el fin absoluto",
          "Yo sé que mi Redentor vive, y al fin se levantará sobre el polvo",
          "Que nunca volvería a ver a Dios",
          "Que todo era vanidad"
        ],
        correct: 1,
        explanation: "Job declaró con fe: 'Yo sé que mi Redentor vive, y al fin se levantará sobre el polvo... en mi carne he de ver a Dios'."
      }
    ]
  },
  {
    id: 8,
    title: "Elegidos para un Futuro de Esperanza",
    subtitle: "Bautismo, restauración y nueva creación",
    questions: [
      {
        question: "¿Qué representa el bautismo según Romanos 6:3-4?",
        verse: "Romanos 6:3-4",
        options: [
          "Una ceremonia simbólica sin significado",
          "Solo una tradición cultural",
          "Somos sepultados con Cristo, para andar en nueva vida",
          "Un requisito social"
        ],
        correct: 2,
        explanation: "Somos sepultados juntamente con él para muerte por el bautismo, a fin de que... así también nosotros andemos en vida nueva."
      },
      {
        question: "¿Qué promete Dios sobre el futuro en Apocalipsis 21:1-4?",
        verse: "Apocalipsis 21:1-4",
        options: [
          "Que seguiremos en este mundo de dolor",
          "Cielo nuevo y tierra nueva; enjugará toda lágrima, no habrá muerte ni llanto",
          "Que algunos irán al cielo temporalmente",
          "Que el mundo seguirá igual"
        ],
        correct: 1,
        explanation: "Dios hará un cielo nuevo y una tierra nueva. Enjugará toda lágrima; ya no habrá muerte, ni llanto, ni clamor, ni dolor."
      },
      {
        question: "¿Qué hará Dios con el pecado según Nahúm 1:9?",
        verse: "Nahúm 1:9",
        options: [
          "Lo permitirá eternamente",
          "Lo ignorará completamente",
          "No se levantará dos veces la tribulación; el pecado terminará para siempre",
          "Lo transformará en algo bueno"
        ],
        correct: 2,
        explanation: "Dios asegura que no se levantará dos veces la aflicción. El pecado y sus consecuencias serán erradicados para siempre."
      },
      {
        question: "Según Marcos 16:16, ¿es necesario ser bautizado?",
        verse: "Marcos 16:16",
        options: [
          "No, es totalmente opcional",
          "El que creyere y fuere bautizado, será salvo",
          "Solo para los líderes religiosos",
          "Solo como tradición"
        ],
        correct: 1,
        explanation: "Jesús dijo: 'El que creyere y fuere bautizado, será salvo; mas el que no creyere, será condenado'."
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════
// ESTADO GLOBAL
// ═══════════════════════════════════════════════════════════

const state = {
  currentUser: null,
  pendingDNI: null,
  loginAttempts: 0,
  currentLesson: null,
  currentQuestion: 0,
  answered: false,
  currentLessonScore: 0,
  currentLessonCorrect: 0,
  currentLessonStars: 0,
  starsEarned: []
};

const MAX_LOGIN_ATTEMPTS = 5;

// ═══════════════════════════════════════════════════════════
// SEGURIDAD: Hash del PIN con SHA-256 + salt
// ═══════════════════════════════════════════════════════════

async function hashPin(pin, salt) {
  const encoder = new TextEncoder();
  const data = encoder.encode(pin + ':' + salt);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Generar PIN aleatorio de 4 dígitos
function generateRandomPIN() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

// ═══════════════════════════════════════════════════════════
// BASE DE DATOS (JSONBIN.IO)
// ═══════════════════════════════════════════════════════════

const DB = {
  _headers() {
    return {
      'Content-Type': 'application/json',
      'X-Master-Key': JSONBIN_CONFIG.API_KEY,
      'X-Bin-Versioning': 'false'
    };
  },

  async testConnection() {
    if (!JSONBIN_CONFIG.API_KEY || JSONBIN_CONFIG.API_KEY.includes('PEGA_AQUI')) return false;
    if (!JSONBIN_CONFIG.BIN_ID || JSONBIN_CONFIG.BIN_ID.includes('PEGA_AQUI')) return false;
    try {
      const res = await fetch(`${JSONBIN_URL}/latest`, {
        method: 'GET',
        headers: this._headers()
      });
      return res.ok;
    } catch (e) {
      return false;
    }
  },

  async readAll() {
    try {
      const res = await fetch(`${JSONBIN_URL}/latest`, {
        method: 'GET',
        headers: this._headers(),
        cache: 'no-store'
      });
      if (!res.ok) throw new Error('Error HTTP ' + res.status);
      const json = await res.json();
      const data = json.record || {};
      if (!Array.isArray(data.participants)) data.participants = [];
      return data;
    } catch (e) {
      console.error('Error leyendo JSONBin:', e);
      return { participants: [] };
    }
  },

  async writeAll(data) {
    try {
      const res = await fetch(JSONBIN_URL, {
        method: 'PUT',
        headers: this._headers(),
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Error HTTP ' + res.status);
      return true;
    } catch (e) {
      console.error('Error escribiendo JSONBin:', e);
      return false;
    }
  },

  async getParticipant(dni) {
    const data = await this.readAll();
    return data.participants.find(p => p.dni === dni) || null;
  },

  async createParticipant(dni, nombre, email, pin) {
    const data = await this.readAll();
    if (data.participants.find(p => p.dni === dni)) {
      return { error: 'Este DNI ya está registrado' };
    }

    const salt = Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    const pinHash = await hashPin(pin, salt);

    const participant = {
      dni,
      nombre,
      email: email.toLowerCase(),
      pinHash,
      salt,
      totalScore: 0,
      totalStars: 0,
      lessonsCompleted: [],
      lessonScores: {},
      registeredAt: new Date().toISOString(),
      lastActive: new Date().toISOString()
    };

    data.participants.push(participant);
    const ok = await this.writeAll(data);
    if (!ok) return { error: 'No se pudo guardar. Revisa tu conexión.' };
    return { participant };
  },

  async verifyPin(dni, pin) {
    const participant = await this.getParticipant(dni);
    if (!participant) return { error: 'DNI no encontrado' };
    if (!participant.pinHash || !participant.salt) {
      return { error: 'Cuenta sin PIN. Contacta al administrador.' };
    }
    const hash = await hashPin(pin, participant.salt);
    if (hash !== participant.pinHash) return { error: 'PIN incorrecto' };

    // Actualizar última actividad
    const data = await this.readAll();
    const p = data.participants.find(x => x.dni === dni);
    if (p) {
      p.lastActive = new Date().toISOString();
      await this.writeAll(data);
    }
    return { participant };
  },

  // Resetear PIN generando uno nuevo y guardándolo hasheado
  async resetPin(dni, emailProvided) {
    const data = await this.readAll();
    const p = data.participants.find(x => x.dni === dni);
    if (!p) return { error: 'DNI no encontrado' };

    if (!p.email) {
      return { error: 'Esta cuenta no tiene correo registrado. Contacta al administrador.' };
    }

    if (p.email.toLowerCase() !== emailProvided.toLowerCase()) {
      return { error: 'El correo no coincide con el registrado' };
    }

    // Generar nuevo PIN + nuevo salt + nuevo hash
    const newPin = generateRandomPIN();
    const newSalt = Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    const newHash = await hashPin(newPin, newSalt);

    p.pinHash = newHash;
    p.salt = newSalt;
    p.pinResetAt = new Date().toISOString();

    const ok = await this.writeAll(data);
    if (!ok) return { error: 'No se pudo guardar el nuevo PIN.' };

    return { newPin, participant: p };
  },

  async changePin(dni, currentPin, newPin) {
    const verify = await this.verifyPin(dni, currentPin);
    if (verify.error) return { error: 'El PIN actual es incorrecto' };

    const data = await this.readAll();
    const p = data.participants.find(x => x.dni === dni);
    if (!p) return { error: 'DNI no encontrado' };

    const newSalt = Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    const newHash = await hashPin(newPin, newSalt);
    p.pinHash = newHash;
    p.salt = newSalt;
    p.pinChangedAt = new Date().toISOString();

    const ok = await this.writeAll(data);
    if (!ok) return { error: 'No se pudo guardar el nuevo PIN' };
    return { success: true };
  },

  async saveLessonResult(dni, lessonId, score, correct, total, stars) {
    const data = await this.readAll();
    const participant = data.participants.find(p => p.dni === dni);
    if (!participant) return null;

    if (!participant.lessonScores) participant.lessonScores = {};
    if (!participant.lessonsCompleted) participant.lessonsCompleted = [];

    const lessonKey = `lesson_${lessonId}`;
    const previous = participant.lessonScores[lessonKey];

    if (!previous || score >= previous.score) {
      participant.lessonScores[lessonKey] = {
        score, correct, total, stars,
        completedAt: new Date().toISOString()
      };
      if (!participant.lessonsCompleted.includes(lessonId)) {
        participant.lessonsCompleted.push(lessonId);
      }
      participant.totalScore = Object.values(participant.lessonScores)
        .reduce((sum, l) => sum + (l.score || 0), 0);
      participant.totalStars = Object.values(participant.lessonScores)
        .reduce((sum, l) => sum + (l.stars || 0), 0);
      participant.lastActive = new Date().toISOString();
      await this.writeAll(data);
    }
    return participant;
  },

  async getAllParticipants() {
    const data = await this.readAll();
    return data.participants || [];
  }
};

// ═══════════════════════════════════════════════════════════
// ENVÍO DE CORREO (EmailJS)
// ═══════════════════════════════════════════════════════════

async function sendPinByEmail(toEmail, toName, newPin) {
  // Verificar que EmailJS esté configurado
  if (!EMAILJS_CONFIG.PUBLIC_KEY || EMAILJS_CONFIG.PUBLIC_KEY.includes('PEGA_AQUI')) {
    return { error: '⚠️ EmailJS no está configurado. Revisa emailjs-config.js' };
  }
  if (typeof emailjs === 'undefined') {
    return { error: '⚠️ La librería de EmailJS no se cargó' };
  }

  try {
    const result = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      {
        to_email: toEmail,
        to_name: toName,
        new_pin: newPin
      }
    );
    return { success: true, result };
  } catch (e) {
    console.error('Error enviando correo:', e);
    return { error: 'No se pudo enviar el correo. Intenta más tarde.' };
  }
}

// ═══════════════════════════════════════════════════════════
// UTILIDADES
// ═══════════════════════════════════════════════════════════

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message, type = 'default') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function validateDNI(dni) { return /^\d{7,12}$/.test(dni.trim()); }
function validatePIN(pin) { return /^\d{4}$/.test(pin); }
function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()); }

function shakeElement(el) {
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 500);
}

function enforceNumericOnly(el) {
  el.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
  });
}

['inp-dni', 'inp-pin', 'inp-pin-confirm', 'inp-pin-login',
 'inp-current-pin', 'inp-new-pin', 'inp-new-pin-confirm'].forEach(id => {
  const el = document.getElementById(id);
  if (el) enforceNumericOnly(el);
});

// ═══════════════════════════════════════════════════════════
// CONEXIÓN INICIAL
// ═══════════════════════════════════════════════════════════

async function initConnection() {
  const statusEl = document.getElementById('connection-status');
  const txt = statusEl.querySelector('.txt');

  if (!JSONBIN_CONFIG.API_KEY || JSONBIN_CONFIG.API_KEY.includes('PEGA_AQUI')) {
    statusEl.classList.add('error');
    txt.textContent = '⚠️ Falta configurar jsonbin-config.js';
    return;
  }
  if (!JSONBIN_CONFIG.BIN_ID || JSONBIN_CONFIG.BIN_ID.includes('PEGA_AQUI')) {
    statusEl.classList.add('error');
    txt.textContent = '⚠️ Falta configurar BIN_ID';
    return;
  }

  const connected = await DB.testConnection();
  if (connected) {
    statusEl.classList.add('connected');
    txt.textContent = 'Conectado a la base de datos';
    setTimeout(() => { statusEl.style.display = 'none'; }, 2000);
  } else {
    statusEl.classList.add('error');
    txt.textContent = '⚠️ Error de conexión';
  }
}

// ═══════════════════════════════════════════════════════════
// PASO 1: Verificar DNI
// ═══════════════════════════════════════════════════════════

document.getElementById('btn-check-dni').addEventListener('click', async () => {
  const dni = document.getElementById('inp-dni').value.trim();

  if (!validateDNI(dni)) {
    showToast('DNI inválido. Entre 7 y 12 dígitos.', 'error');
    shakeElement(document.getElementById('inp-dni'));
    return;
  }

  const btn = document.getElementById('btn-check-dni');
  btn.disabled = true;
  btn.innerHTML = 'Verificando<span class="loading-dots"></span>';

  try {
    const participant = await DB.getParticipant(dni);
    state.pendingDNI = dni;
    state.loginAttempts = 0;

    if (participant) {
      document.getElementById('login-name').textContent = participant.nombre.split(' ')[0];
      document.getElementById('login-dni-display').textContent = dni;
      document.getElementById('inp-pin-login').value = '';
      const hint = document.getElementById('pin-attempts-hint');
      hint.textContent = 'Ingresa el PIN que creaste al registrarte';
      hint.style.color = '';
      showScreen('screen-login');
      setTimeout(() => document.getElementById('inp-pin-login').focus(), 400);
    } else {
      document.getElementById('register-dni-display').textContent = dni;
      document.getElementById('inp-nombre').value = '';
      document.getElementById('inp-email').value = '';
      document.getElementById('inp-pin').value = '';
      document.getElementById('inp-pin-confirm').value = '';
      showScreen('screen-register');
      setTimeout(() => document.getElementById('inp-nombre').focus(), 400);
    }
  } catch (e) {
    console.error(e);
    showToast('Error de conexión. Intenta de nuevo.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Continuar →';
  }
});

document.getElementById('inp-dni').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-check-dni').click();
});

// ═══════════════════════════════════════════════════════════
// PASO 2a: Registro
// ═══════════════════════════════════════════════════════════

document.getElementById('btn-back-register').addEventListener('click', () => {
  showScreen('screen-welcome');
});

document.getElementById('btn-register').addEventListener('click', async () => {
  const nombre = document.getElementById('inp-nombre').value.trim();
  const email = document.getElementById('inp-email').value.trim();
  const pin = document.getElementById('inp-pin').value.trim();
  const pinConfirm = document.getElementById('inp-pin-confirm').value.trim();

  if (nombre.length < 3) {
    showToast('Por favor ingresa tu nombre completo.', 'error');
    shakeElement(document.getElementById('inp-nombre'));
    return;
  }
  if (!validateEmail(email)) {
    showToast('Correo inválido. Revisa el formato.', 'error');
    shakeElement(document.getElementById('inp-email'));
    return;
  }
  if (!validatePIN(pin)) {
    showToast('El PIN debe tener exactamente 4 dígitos.', 'error');
    shakeElement(document.getElementById('inp-pin'));
    return;
  }
  if (pin !== pinConfirm) {
    showToast('Los PINes no coinciden.', 'error');
    shakeElement(document.getElementById('inp-pin-confirm'));
    document.getElementById('inp-pin-confirm').value = '';
    return;
  }
  if (pin === '0000' || pin === '1234' || /^(\d)\1{3}$/.test(pin)) {
    if (!confirm('⚠️ El PIN "' + pin + '" es muy fácil de adivinar. ¿Deseas usarlo de todos modos?')) {
      return;
    }
  }

  const btn = document.getElementById('btn-register');
  btn.disabled = true;
  btn.innerHTML = 'Creando cuenta<span class="loading-dots"></span>';

  try {
    const result = await DB.createParticipant(state.pendingDNI, nombre, email, pin);
    if (result.error) {
      showToast(result.error, 'error');
    } else {
      state.currentUser = result.participant;
      showToast(`¡Bienvenido, ${nombre.split(' ')[0]}!`, 'success');
      await renderLessonsScreen();
      showScreen('screen-lessons');
    }
  } catch (e) {
    console.error(e);
    showToast('Error al registrar.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Crear cuenta →';
  }
});

['inp-nombre', 'inp-email', 'inp-pin', 'inp-pin-confirm'].forEach(id => {
  document.getElementById(id).addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      if (id === 'inp-pin-confirm') {
        document.getElementById('btn-register').click();
      } else {
        const order = ['inp-nombre', 'inp-email', 'inp-pin', 'inp-pin-confirm'];
        const idx = order.indexOf(id);
        if (idx < order.length - 1) document.getElementById(order[idx + 1]).focus();
      }
    }
  });
});

// ═══════════════════════════════════════════════════════════
// PASO 2b: Login con PIN
// ═══════════════════════════════════════════════════════════

document.getElementById('btn-back-login').addEventListener('click', () => {
  state.loginAttempts = 0;
  showScreen('screen-welcome');
});

document.getElementById('btn-login').addEventListener('click', async () => {
  const pin = document.getElementById('inp-pin-login').value.trim();

  if (!validatePIN(pin)) {
    showToast('El PIN debe tener 4 dígitos.', 'error');
    shakeElement(document.getElementById('inp-pin-login'));
    return;
  }
  if (state.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
    showToast('Demasiados intentos fallidos.', 'error');
    return;
  }

  const btn = document.getElementById('btn-login');
  btn.disabled = true;
  btn.innerHTML = 'Verificando<span class="loading-dots"></span>';

  try {
    const result = await DB.verifyPin(state.pendingDNI, pin);
    if (result.error) {
      state.loginAttempts++;
      const remaining = MAX_LOGIN_ATTEMPTS - state.loginAttempts;
      const hint = document.getElementById('pin-attempts-hint');
      if (remaining > 0) {
        hint.innerHTML = `❌ PIN incorrecto. Te quedan <strong>${remaining}</strong> intento${remaining === 1 ? '' : 's'}.`;
        hint.style.color = 'var(--accent)';
        shakeElement(document.getElementById('inp-pin-login'));
        document.getElementById('inp-pin-login').value = '';
        document.getElementById('inp-pin-login').focus();
      } else {
        hint.innerHTML = '🚫 Cuenta bloqueada temporalmente.';
        hint.style.color = 'var(--accent)';
        showToast('Demasiados intentos fallidos.', 'error');
      }
    } else {
      state.currentUser = result.participant;
      state.loginAttempts = 0;
      showToast(`¡Bienvenido de vuelta, ${result.participant.nombre.split(' ')[0]}!`, 'success');
      await renderLessonsScreen();
      showScreen('screen-lessons');
    }
  } catch (e) {
    console.error(e);
    showToast('Error de conexión.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Ingresar →';
  }
});

document.getElementById('inp-pin-login').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-login').click();
});

// ═══════════════════════════════════════════════════════════
// RECUPERAR PIN
// ═══════════════════════════════════════════════════════════

document.getElementById('btn-forgot-pin').addEventListener('click', () => {
  document.getElementById('recover-dni-display').textContent = state.pendingDNI;
  document.getElementById('inp-email-recover').value = '';
  const hint = document.getElementById('recover-hint');
  hint.textContent = 'Debe ser el mismo correo con el que te registraste';
  hint.style.color = '';
  showScreen('screen-recover');
  setTimeout(() => document.getElementById('inp-email-recover').focus(), 400);
});

document.getElementById('btn-back-recover').addEventListener('click', () => {
  showScreen('screen-login');
});

document.getElementById('btn-send-pin').addEventListener('click', async () => {
  const email = document.getElementById('inp-email-recover').value.trim();
  const hint = document.getElementById('recover-hint');

  if (!validateEmail(email)) {
    hint.textContent = '❌ Formato de correo inválido';
    hint.style.color = 'var(--accent)';
    shakeElement(document.getElementById('inp-email-recover'));
    return;
  }

  const btn = document.getElementById('btn-send-pin');
  btn.disabled = true;
  btn.innerHTML = 'Enviando<span class="loading-dots"></span>';

  try {
    // Paso 1: Resetear el PIN en la base de datos
    const reset = await DB.resetPin(state.pendingDNI, email);

    if (reset.error) {
      hint.textContent = '❌ ' + reset.error;
      hint.style.color = 'var(--accent)';
      shakeElement(document.getElementById('inp-email-recover'));
      btn.disabled = false;
      btn.innerHTML = 'Enviar PIN por correo →';
      return;
    }

    // Paso 2: Enviar el nuevo PIN por correo
    const sendResult = await sendPinByEmail(
      reset.participant.email,
      reset.participant.nombre,
      reset.newPin
    );

    if (sendResult.error) {
      // Rollback no es posible fácilmente; avisar al usuario
      hint.innerHTML = '❌ ' + sendResult.error + '<br>Tu PIN fue reseteado pero no se pudo enviar. Contacta al administrador.';
      hint.style.color = 'var(--accent)';
      btn.disabled = false;
      btn.innerHTML = 'Enviar PIN por correo →';
      console.log('Nuevo PIN (solo para debug):', reset.newPin);
      return;
    }

    // Éxito → mostrar pantalla de confirmación
    document.getElementById('sent-email-display').textContent = reset.participant.email;
    showScreen('screen-pin-sent');
  } catch (e) {
    console.error(e);
    hint.textContent = '❌ Error de conexión. Intenta de nuevo.';
    hint.style.color = 'var(--accent)';
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Enviar PIN por correo →';
  }
});

document.getElementById('inp-email-recover').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-send-pin').click();
});

document.getElementById('btn-go-login').addEventListener('click', () => {
  // Reset login attempts y volver al login
  state.loginAttempts = 0;
  document.getElementById('inp-pin-login').value = '';
  const hint = document.getElementById('pin-attempts-hint');
  hint.textContent = 'Usa el nuevo PIN que llegó a tu correo';
  hint.style.color = '';
  showScreen('screen-login');
  setTimeout(() => document.getElementById('inp-pin-login').focus(), 400);
});

// ═══════════════════════════════════════════════════════════
// PANTALLA DE LECCIONES
// ═══════════════════════════════════════════════════════════

async function renderLessonsScreen() {
  try {
    const fresh = await DB.getParticipant(state.currentUser.dni);
    if (fresh) state.currentUser = fresh;
  } catch (e) { /* caché */ }

  document.getElementById('display-name').textContent = state.currentUser.nombre;
  document.getElementById('display-score').textContent = state.currentUser.totalScore || 0;
  document.getElementById('display-stars').textContent = '⭐ ' + (state.currentUser.totalStars || 0);
  document.getElementById('display-completed').textContent =
    `${(state.currentUser.lessonsCompleted || []).length}/8`;

  const grid = document.getElementById('lessons-grid');
  grid.innerHTML = '';

  const completedIds = state.currentUser.lessonsCompleted || [];

  LESSONS.forEach((lesson, idx) => {
    const completed = completedIds.includes(lesson.id);
    const scoreData = state.currentUser.lessonScores?.[`lesson_${lesson.id}`];
    const unlocked = lesson.id === 1 || completedIds.includes(lesson.id - 1);

    const card = document.createElement('div');
    card.className = 'lesson-card' + (completed ? ' completed' : '') + (!unlocked ? ' locked' : '');

    const starsHtml = scoreData
      ? Array.from({length: lesson.questions.length}, (_, i) =>
          `<span class="star ${i < (scoreData.stars || 0) ? 'filled' : ''}">⭐</span>`
        ).join('')
      : Array.from({length: lesson.questions.length}, () => '<span class="star">⭐</span>').join('');

    card.innerHTML = `
      <div class="lesson-number">0${lesson.id}</div>
      <div class="lesson-title">${lesson.title}</div>
      <div class="lesson-subtitle">${lesson.subtitle}</div>
      <div class="lesson-stars">${starsHtml}</div>
      <div class="lesson-meta">
        <span class="lesson-status">${
          !unlocked ? 'Bloqueada' :
          completed ? '✓ Completada' : 'Iniciar →'
        }</span>
        ${scoreData ? `<span class="lesson-score">${scoreData.correct}/${scoreData.total} · ${scoreData.score}pts</span>` : ''}
      </div>
    `;

    if (unlocked) {
      card.addEventListener('click', () => startLesson(idx));
    } else {
      card.addEventListener('click', () => {
        showToast(`Primero completa la Lección ${lesson.id - 1}`, 'error');
      });
    }
    grid.appendChild(card);
  });
}

document.getElementById('btn-view-ranking').addEventListener('click', async () => {
  await renderResultsScreen(false);
  showScreen('screen-results');
});

// ═══════════════════════════════════════════════════════════
// MODAL: Cambiar PIN
// ═══════════════════════════════════════════════════════════

function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

document.getElementById('btn-change-pin').addEventListener('click', () => {
  document.getElementById('inp-current-pin').value = '';
  document.getElementById('inp-new-pin').value = '';
  document.getElementById('inp-new-pin-confirm').value = '';
  openModal('modal-change-pin');
  setTimeout(() => document.getElementById('inp-current-pin').focus(), 300);
});

document.getElementById('btn-cancel-change-pin').addEventListener('click', () => {
  closeModal('modal-change-pin');
});

document.getElementById('btn-save-new-pin').addEventListener('click', async () => {
  const current = document.getElementById('inp-current-pin').value.trim();
  const newPin = document.getElementById('inp-new-pin').value.trim();
  const confirm = document.getElementById('inp-new-pin-confirm').value.trim();

  if (!validatePIN(current)) {
    showToast('PIN actual inválido.', 'error');
    shakeElement(document.getElementById('inp-current-pin'));
    return;
  }
  if (!validatePIN(newPin)) {
    showToast('El nuevo PIN debe tener 4 dígitos.', 'error');
    shakeElement(document.getElementById('inp-new-pin'));
    return;
  }
  if (newPin !== confirm) {
    showToast('Los PINes no coinciden.', 'error');
    shakeElement(document.getElementById('inp-new-pin-confirm'));
    return;
  }
  if (newPin === current) {
    showToast('El nuevo PIN debe ser diferente.', 'error');
    return;
  }

  const btn = document.getElementById('btn-save-new-pin');
  btn.disabled = true;
  btn.innerHTML = 'Guardando<span class="loading-dots"></span>';

  try {
    const result = await DB.changePin(state.currentUser.dni, current, newPin);
    if (result.error) {
      showToast(result.error, 'error');
    } else {
      showToast('✓ PIN cambiado correctamente', 'success');
      closeModal('modal-change-pin');
    }
  } catch (e) {
    console.error(e);
    showToast('Error. Intenta de nuevo.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Cambiar PIN';
  }
});

// ═══════════════════════════════════════════════════════════
// LECCIÓN / PREGUNTAS
// ═══════════════════════════════════════════════════════════

function startLesson(lessonIdx) {
  state.currentLesson = lessonIdx;
  state.currentQuestion = 0;
  state.currentLessonScore = 0;
  state.currentLessonCorrect = 0;
  state.currentLessonStars = 0;
  state.starsEarned = [];
  renderQuestion();
  showScreen('screen-question');
}

function renderQuestion() {
  const lesson = LESSONS[state.currentLesson];
  const q = lesson.questions[state.currentQuestion];
  state.answered = false;

  document.getElementById('q-lesson-label').textContent = `Lección ${lesson.id}`;
  document.getElementById('q-lesson-name').textContent = lesson.title;
  document.getElementById('q-counter').textContent =
    `Pregunta ${state.currentQuestion + 1} de ${lesson.questions.length}`;
  document.getElementById('q-text').textContent = q.question;
  document.getElementById('q-verse').textContent = `📖 ${q.verse}`;

  const starsLive = document.getElementById('q-stars-live');
  starsLive.innerHTML = '';
  for (let i = 0; i < lesson.questions.length; i++) {
    const star = document.createElement('span');
    star.className = 'live-star' + (state.starsEarned[i] ? ' earned' : '');
    star.textContent = '⭐';
    starsLive.appendChild(star);
  }

  const progress = (state.currentQuestion / lesson.questions.length) * 100;
  document.getElementById('q-progress').style.width = progress + '%';

  const optionsContainer = document.getElementById('q-options');
  optionsContainer.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, idx) => {
    const optEl = document.createElement('div');
    optEl.className = 'option';
    optEl.innerHTML = `<span class="option-letter">${letters[idx]}.</span><span>${opt}</span>`;
    optEl.addEventListener('click', () => selectAnswer(idx, optEl));
    optionsContainer.appendChild(optEl);
  });

  document.getElementById('q-feedback').classList.remove('show');
  document.getElementById('btn-next-question').style.display = 'none';
}

function selectAnswer(idx, element) {
  if (state.answered) return;
  state.answered = true;

  const lesson = LESSONS[state.currentLesson];
  const q = lesson.questions[state.currentQuestion];
  const isCorrect = idx === q.correct;

  const allOptions = document.querySelectorAll('#q-options .option');
  allOptions.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === q.correct) opt.classList.add('correct');
    else if (i === idx && !isCorrect) opt.classList.add('incorrect');
  });

  const fb = document.getElementById('q-feedback');
  if (isCorrect) {
    state.currentLessonScore += 10;
    state.currentLessonCorrect += 1;
    state.currentLessonStars += 1;
    state.starsEarned[state.currentQuestion] = true;
    const liveStars = document.querySelectorAll('#q-stars-live .live-star');
    if (liveStars[state.currentQuestion]) {
      liveStars[state.currentQuestion].classList.add('earned');
    }
    fb.className = 'feedback correct-fb show';
    fb.innerHTML = `
      <div class="fb-title">¡Correcto! +10 puntos <span class="star-earned">⭐</span></div>
      <div>${q.explanation}</div>
    `;
  } else {
    state.starsEarned[state.currentQuestion] = false;
    fb.className = 'feedback incorrect-fb show';
    fb.innerHTML = `
      <div class="fb-title">✗ Respuesta incorrecta</div>
      <div>${q.explanation}</div>
    `;
  }

  const nextBtn = document.getElementById('btn-next-question');
  const isLast = state.currentQuestion === lesson.questions.length - 1;
  nextBtn.textContent = isLast ? 'Finalizar lección →' : 'Siguiente pregunta →';
  nextBtn.style.display = 'inline-flex';

  const progress = ((state.currentQuestion + 1) / lesson.questions.length) * 100;
  document.getElementById('q-progress').style.width = progress + '%';
}

document.getElementById('btn-next-question').addEventListener('click', async () => {
  const lesson = LESSONS[state.currentLesson];
  if (state.currentQuestion < lesson.questions.length - 1) {
    state.currentQuestion++;
    renderQuestion();
  } else {
    await finishLesson();
  }
});

document.getElementById('btn-back-to-lessons').addEventListener('click', async () => {
  if (!state.answered || confirm('¿Seguro que deseas salir? Perderás el progreso.')) {
    await renderLessonsScreen();
    showScreen('screen-lessons');
  }
});

// ═══════════════════════════════════════════════════════════
// FIN DE LECCIÓN
// ═══════════════════════════════════════════════════════════

async function finishLesson() {
  const lesson = LESSONS[state.currentLesson];
  const nextBtn = document.getElementById('btn-next-question');
  const originalText = nextBtn.textContent;
  nextBtn.disabled = true;
  nextBtn.textContent = 'Guardando...';

  try {
    await DB.saveLessonResult(
      state.currentUser.dni,
      lesson.id,
      state.currentLessonScore,
      state.currentLessonCorrect,
      lesson.questions.length,
      state.currentLessonStars
    );
    const fresh = await DB.getParticipant(state.currentUser.dni);
    if (fresh) state.currentUser = fresh;
  } catch (e) {
    console.error(e);
    showToast('No se pudo guardar.', 'error');
  } finally {
    nextBtn.disabled = false;
    nextBtn.textContent = originalText;
  }

  showLessonCompleteScreen();
}

function showLessonCompleteScreen() {
  const lesson = LESSONS[state.currentLesson];
  const totalQuestions = lesson.questions.length;
  const pct = (state.currentLessonCorrect / totalQuestions) * 100;

  let title, message;
  if (state.currentLessonStars === totalQuestions) {
    title = '¡Perfecto! ✦';
    message = 'Has obtenido todas las estrellas posibles. ¡Tu conocimiento bíblico es ejemplar!';
  } else if (pct >= 75) {
    title = '¡Excelente!';
    message = 'Vas muy bien en tu estudio bíblico. Continúa profundizando.';
  } else if (pct >= 50) {
    title = '¡Buen trabajo!';
    message = 'Buen progreso. Repasa los textos bíblicos.';
  } else {
    title = 'Sigue estudiando';
    message = 'No te desanimes. Cada estudio te acerca más a Dios.';
  }

  document.getElementById('complete-title').textContent = title;
  document.getElementById('complete-subtitle').textContent = `Lección ${lesson.id}: ${lesson.title}`;
  document.getElementById('complete-correct').textContent = `${state.currentLessonCorrect}/${totalQuestions}`;
  document.getElementById('complete-points').textContent = state.currentLessonScore;
  document.getElementById('complete-stars').textContent = `${state.currentLessonStars}/${totalQuestions}`;
  document.getElementById('complete-message').textContent = message;

  const starsReveal = document.getElementById('stars-reveal');
  starsReveal.innerHTML = '';
  for (let i = 0; i < totalQuestions; i++) {
    const star = document.createElement('span');
    star.className = 'big-star';
    star.textContent = '⭐';
    starsReveal.appendChild(star);
    setTimeout(() => {
      if (state.starsEarned[i]) star.classList.add('earned');
    }, 300 + (i * 250));
  }

  const isLastLesson = state.currentLesson >= LESSONS.length - 1;
  if (isLastLesson) {
    document.getElementById('continue-block').style.display = 'none';
    document.getElementById('final-question').style.display = 'block';
  } else {
    document.getElementById('continue-block').style.display = 'block';
    document.getElementById('final-question').style.display = 'none';
    const nextLesson = LESSONS[state.currentLesson + 1];
    document.getElementById('continue-question').textContent =
      `¿Deseas continuar con la Lección ${nextLesson.id}: "${nextLesson.title}"?`;
  }

  showScreen('screen-lesson-complete');
}

document.getElementById('btn-continue-next').addEventListener('click', () => {
  startLesson(state.currentLesson + 1);
});

document.getElementById('btn-back-menu').addEventListener('click', async () => {
  await renderLessonsScreen();
  showScreen('screen-lessons');
});

document.getElementById('btn-final-ranking').addEventListener('click', async () => {
  await renderResultsScreen(true, true);
  showScreen('screen-results');
});

// ═══════════════════════════════════════════════════════════
// RANKING
// ═══════════════════════════════════════════════════════════

async function renderResultsScreen(showPersonal = false, isFinal = false) {
  try {
    const fresh = await DB.getParticipant(state.currentUser.dni);
    if (fresh) state.currentUser = fresh;
  } catch (e) { /* ignorar */ }

  if (isFinal) {
    document.getElementById('results-title').textContent = '✦ ¡Curso Completado! ✦';
    document.getElementById('results-subtitle').textContent = state.currentUser.nombre;
    document.getElementById('results-score').textContent = state.currentUser.totalScore || 0;
    document.getElementById('results-message').textContent =
      `Has completado las 8 lecciones con ${state.currentUser.totalStars || 0} estrellas. ¡Dios te ha elegido para un propósito eterno!`;
  } else if (showPersonal) {
    document.getElementById('results-title').textContent = '✦ Tu Progreso ✦';
    document.getElementById('results-subtitle').textContent = state.currentUser.nombre;
    document.getElementById('results-score').textContent = state.currentUser.totalScore || 0;
    document.getElementById('results-message').textContent =
      `${(state.currentUser.lessonsCompleted || []).length} de 8 lecciones · ${state.currentUser.totalStars || 0} estrellas`;
  } else {
    document.getElementById('results-title').textContent = 'Tabla de los Elegidos';
    document.getElementById('results-subtitle').textContent = 'Clasificación general en tiempo real';
    document.getElementById('results-score').textContent = state.currentUser.totalScore || 0;
    document.getElementById('results-message').textContent =
      `Tu puntaje actual · ${state.currentUser.totalStars || 0} estrellas`;
  }

  const all = await DB.getAllParticipants();
  const sorted = all
    .filter(p => p && p.dni)
    .sort((a, b) => {
      const scoreDiff = (b.totalScore || 0) - (a.totalScore || 0);
      if (scoreDiff !== 0) return scoreDiff;
      const starsDiff = (b.totalStars || 0) - (a.totalStars || 0);
      if (starsDiff !== 0) return starsDiff;
      return (b.lessonsCompleted?.length || 0) - (a.lessonsCompleted?.length || 0);
    });

  const tbody = document.getElementById('ranking-body');
  tbody.innerHTML = '';

  if (sorted.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:30px; font-style:italic; color:var(--ink-soft)">Sin participantes aún</td></tr>';
  } else {
    sorted.forEach((p, idx) => {
      const isCurrent = p.dni === state.currentUser.dni;
      const rank = idx + 1;
      const rankDisplay = rank <= 3
        ? `<span class="rank-medal rank-${rank}">${rank}</span>`
        : rank;

      const dniMask = p.dni.length > 4 ? '•••' + p.dni.slice(-4) : p.dni;

      const tr = document.createElement('tr');
      if (isCurrent) tr.classList.add('current-user');
      tr.innerHTML = `
        <td>${rankDisplay}</td>
        <td>${p.nombre}${isCurrent ? ' <em style="color:var(--burgundy); font-size:12px;">(Tú)</em>' : ''}</td>
        <td style="font-family:'JetBrains Mono',monospace;font-size:14px;">${dniMask}</td>
        <td>${(p.lessonsCompleted || []).length}/8</td>
        <td>⭐ ${p.totalStars || 0}</td>
        <td>${p.totalScore || 0}</td>
      `;
      tbody.appendChild(tr);
    });
  }
}

document.getElementById('btn-continue-lessons').addEventListener('click', async () => {
  await renderLessonsScreen();
  showScreen('screen-lessons');
});

document.getElementById('btn-logout').addEventListener('click', () => {
  if (confirm('¿Cerrar sesión? Tu progreso queda guardado.')) {
    state.currentUser = null;
    state.pendingDNI = null;
    state.loginAttempts = 0;
    document.getElementById('inp-dni').value = '';
    const statusEl = document.getElementById('connection-status');
    statusEl.style.display = 'flex';
    statusEl.className = 'connection-status connected';
    statusEl.querySelector('.txt').textContent = 'Conectado';
    setTimeout(() => { statusEl.style.display = 'none'; }, 1500);
    showScreen('screen-welcome');
  }
});

// ═══════════════════════════════════════════════════════════
// INICIALIZACIÓN
// ═══════════════════════════════════════════════════════════

initConnection();
