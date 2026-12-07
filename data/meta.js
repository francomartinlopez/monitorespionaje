// Datos generales del monitor: fecha de corte, alertas, categorías y escalas.
// Las alertas son hechos reales de los últimos días, con fuente (u, st).
// Siempre 4, 8 o 12. Para completar se suman hechos de menor nivel o ya resueltos (nivel 0).
window.MONITOR_META = {
  updated: "2026-12-07",
  updatedLabel: "7 dic 2026 · 06:00 ART",
  next: "semanal, lunes 06:00 ART",
  edition: "Edición 4",
  skeleton: false
};

// Rubros operativos para medir el poder de cada país (1 a 5).
// Escala de poder: qué significa cada valor (vale para los seis rubros).
window.POWER_SCALE = {
  5: "Alcance global y sostenido: opera en casi cualquier país, con capacidades propias de primer nivel y resultados documentados.",
  4: "Alcance global o regional fuerte, con capacidades propias avanzadas pero con límites de escala o dependencia de aliados.",
  3: "Capacidad regional sólida, con operaciones documentadas fuera de sus fronteras en ese rubro.",
  2: "Capacidad sobre todo nacional o cercana, con operaciones externas puntuales.",
  1: "Capacidad mínima o sin evidencia pública de actividad relevante en ese rubro."
};
// Interés estratégico de un servicio sobre otro país (capa del mapa de operaciones).
window.INTEREST_SCALE = {
  3: "Alto: país señalado como amenaza o prioridad en documentos oficiales de estrategia, con operaciones documentadas o presencia sostenida.",
  2: "Medio: aliado clave, competidor regional o escenario de conflicto donde el servicio sigue de cerca lo que pasa.",
  1: "Bajo: interés puntual, por un tema concreto (terrorismo, narcotráfico, tecnología, diáspora)."
};

// Cómo operan: aspectos que cada ficha describe en "modus"
window.MODUS = [
  { k: "embajadas", n: "Embajadas y cobertura", x: "Oficiales con pasaporte diplomático, agregados y otras coberturas oficiales en el exterior." },
  { k: "campo", n: "Trabajo de campo", x: "Oficiales de caso, agentes sin cobertura oficial, fuentes y equipos operativos." },
  { k: "oficina", n: "Sede y análisis", x: "Analistas, técnicos y conducción en la sede; cómo llega la información a quien decide." },
  { k: "reclutamiento", n: "Reclutamiento", x: "A quién buscan como fuente y con qué incentivos." },
  { k: "tecnica", n: "Medios técnicos", x: "Interceptación, ciber, satélites y bases propias." },
  { k: "enlaces", n: "Enlaces y apoyos", x: "Servicios aliados, fuerzas armadas, policía, empresas e intermediarios." }
];

window.DINERO = [
  { k: "presupuesto", n: "Presupuesto y transparencia", x: "Cuánto les asigna el Estado, qué parte es pública y quién la controla." },
  { k: "uso", n: "En qué se gasta", x: "Personal, técnica, operaciones, pagos a fuentes y gastos reservados." },
  { k: "ingresos", n: "Otras fuentes de ingreso", x: "Ingresos propios, negocios, fondos de otros países o de actividades ilegales." },
  { k: "empresas", n: "Empresas propias y de fachada", x: "Compañías controladas por el servicio o usadas como cobertura." },
  { k: "bancos", n: "Bancos y circuitos financieros", x: "Cuentas, bancos amigos, paraísos fiscales y seguimiento del dinero ajeno." },
  { k: "crimen", n: "Relación con el crimen organizado", x: "Uso de mafias, contrabandistas o extremistas como fuentes, socios o instrumentos." },
  { k: "cobertura", n: "ONG y organizaciones de cobertura", x: "Fundaciones, asociaciones, medios y ONG usadas como pantalla o canal de fondos." }
];

// Qué hacen y a quién espían. ev 0 = sin casos documentados encontrados; 1 a 4 = escala de evidencia.
window.PRACTICAS = [
  { g: "A quién espían", k: "propios", n: "Funcionarios del propio gobierno", x: "Ministros, diplomáticos, militares y empleados del propio Estado." },
  { g: "A quién espían", k: "politicos", n: "Políticos y partidos", x: "Legisladores, candidatos y partidos, oficialistas u opositores." },
  { g: "A quién espían", k: "periodistas", n: "Periodistas", x: "Periodistas, medios y sus fuentes." },
  { g: "A quién espían", k: "activistas", n: "Activistas y ONG", x: "Movimientos sociales, defensores de derechos, sindicatos y ONG." },
  { g: "A quién espían", k: "aliados", n: "Gobiernos aliados", x: "Funcionarios, embajadas y organismos de países amigos." },
  { g: "A quién espían", k: "rivales", n: "Rivales y enemigos", x: "Gobiernos, fuerzas armadas y servicios adversarios." },
  { g: "A quién espían", k: "economico", n: "Empresas, tecnología y ciencia", x: "Espionaje económico, industrial y científico: secretos comerciales, patentes, programas de armas." },
  { g: "Qué métodos usan", k: "extorsion", n: "Extorsión y chantaje", x: "Presión con información comprometedora, amenazas a familiares, sobornos forzados." },
  { g: "Qué métodos usan", k: "vinculo", n: "Vínculo falso", x: "Acercarse a un blanco con una relación armada a propósito: seducción o pareja, amistad, falsos periodistas, académicos o reclutadores, o infiltración en un grupo haciéndose pasar por militante o fiel." },
  { g: "Qué métodos usan", k: "asesinato", n: "Asesinatos selectivos", x: "Muertes planificadas dentro o fuera del país." },
  { g: "Qué métodos usan", k: "sabotaje", n: "Sabotajes", x: "Daños a infraestructura, industria, redes, transporte o equipos militares, físicos o informáticos." },
  { g: "Qué métodos usan", k: "infraestructura", n: "Infraestructura civil como plataforma", x: "Puertos, antenas, cables, bases, empresas de tecnología o cadenas de suministro propias usadas para recolectar información u operar desde otro país." },
  { g: "Qué métodos usan", k: "tortura", n: "Tortura y malos tratos", x: "Propia o por complicidad con otros servicios." },
  { g: "Qué métodos usan", k: "secuestro", n: "Secuestros y detenciones secretas", x: "Capturas sin proceso, traslados clandestinos y cárceles secretas." },
  { g: "Qué métodos usan", k: "engano", n: "Engaño y agentes dobles", x: "Operaciones para hacerle creer algo falso a otro servicio: agentes dobles, organizaciones falsas, material alterado." },
  { g: "Qué métodos usan", k: "ilegales", n: "Ilegales y cobertura no oficial", x: "Agentes con identidad falsa, sin protección diplomática." },
  { g: "Qué métodos usan", k: "financiera", n: "Inteligencia financiera", x: "Rastreo de bancos y transferencias, y uso de sanciones como herramienta." },
  { g: "Cómo influyen en otras sociedades", k: "propaganda", n: "Propaganda y desinformación", x: "Mensajes, medios, cuentas falsas o noticias inventadas dirigidas a la población de otro país." },
  { g: "Cómo influyen en otras sociedades", k: "conflictos", n: "Fomentar divisiones y conflictos", x: "Avivar tensiones políticas, étnicas o religiosas, desestabilizar gobiernos o provocar choques." },
  { g: "Cómo influyen en otras sociedades", k: "cultural", n: "Influencia cultural, religiosa e ideológica", x: "Institutos, becas, revistas, fundaciones, centros de estudio, iglesias o movimientos culturales, religiosos, ideológicos y filosóficos financiados en secreto o usados para influir." },
  { g: "Cómo influyen en otras sociedades", k: "golpes", n: "Derrocar gobiernos", x: "Golpes de Estado, intentos de derrocamiento o desestabilización de un gobierno extranjero." },
  { g: "Cómo influyen en otras sociedades", k: "elecciones", n: "Intervención en elecciones", x: "Hackeos, filtraciones, desinformación, dinero o presión para torcer una elección, propia o ajena." },
  { g: "Cómo influyen en otras sociedades", k: "partidos", n: "Financiamiento de partidos y candidatos", x: "Dinero, apoyo o campañas a favor de partidos, candidatos o movimientos políticos de otro país." },
  { g: "Cómo influyen en otras sociedades", k: "mediacion", n: "Diplomacia secreta y mediación", x: "El servicio como canal paralelo: negociar con enemigos, mediar entre terceros, organizar canjes." },
  { g: "A quién usan como agentes", k: "diaspora", n: "Emigrantes y diáspora", x: "Ciudadanos propios o sus descendientes que viven en otro país, usados como fuentes, agentes o para vigilar a otros emigrantes." },
  { g: "A quién usan como agentes", k: "empresarios", n: "Empresarios y empresas", x: "Hombres de negocios, ejecutivos o compañías usados como fuentes, agentes o cobertura." },
  { g: "A quién usan como agentes", k: "religiosos", n: "Religiosos e instituciones religiosas", x: "Sacerdotes, misioneros, imanes o iglesias usados como fuentes, agentes, cobertura o canal de influencia." },
  { g: "A quién usan como agentes", k: "privados", n: "Contratistas y empresas privadas", x: "Empresas militares o de inteligencia privadas, contratistas y compra de datos comerciales." },
  { g: "Qué dan a otros", k: "armas", n: "Entrega o venta de armas", x: "Envíos encubiertos de armas o equipos militares." },
  { g: "Qué dan a otros", k: "inteligencia", n: "Asistencia de inteligencia", x: "Información compartida con otros países o fuerzas." },
  { g: "Qué dan a otros", k: "tecnologia", n: "Tecnología de vigilancia", x: "Equipos, software espía o cifrado entregados a otros." },
  { g: "Qué dan a otros", k: "entrenamiento", n: "Entrenamiento de servicios extranjeros", x: "Formación y creación de servicios de otros países." }
];
window.PRAC_NONE = { n: "Sin casos documentados", c: "#5b6f63" };

window.RUBROS = [
  { k: "humana", n: "Inteligencia humana", s: "HUMINT", x: "Agentes, informantes y redes de reclutamiento." },
  { k: "senales", n: "Señales y comunicaciones", s: "SIGINT", x: "Interceptación de comunicaciones y señales electrónicas." },
  { k: "ciber", n: "Ciberoperaciones", s: "CYBER", x: "Intrusión, sabotaje y defensa en redes." },
  { k: "imagenes", n: "Imágenes y satélites", s: "GEOINT", x: "Satélites, reconocimiento aéreo y análisis geoespacial." },
  { k: "encubierta", n: "Acción encubierta", s: "COVERT", x: "Operaciones clandestinas, paramilitares y de influencia." },
  { k: "contra", n: "Contrainteligencia", s: "CI", x: "Detectar y neutralizar el espionaje ajeno." }
];

// Tipos de hecho del mapa de operaciones.
window.EV_TYPES = {
  encubierta: { n: "Acción encubierta o letal", c: "#ff4d3d" },
  sabotaje:   { n: "Sabotaje", c: "#ff9433" },
  ciber:      { n: "Ciberespionaje o ciberataque", c: "#ffd23f" },
  senales:    { n: "Interceptación de señales", c: "#4fd1e8" },
  humana:     { n: "Reclutamiento o red de agentes", c: "#c9a7ff" },
  contra:     { n: "Captura de espías o expulsión", c: "#e6efe9" }
};

// Escala de evidencia para los casos controvertidos.
window.EVIDENCE = {
  1: { n: "Demostrado", c: "#6af59a", x: "Lo confirman documentos desclasificados, fallos judiciales, investigaciones oficiales o el propio organismo." },
  2: { n: "Con sustento sólido", c: "#ffd23f", x: "Sin confirmación oficial, pero con investigaciones serias, varias fuentes independientes, atribuciones de gobiernos o evidencia técnica." },
  3: { n: "Denuncia sin pruebas firmes", c: "#ff9433", x: "Tiene lógica o indicios circunstanciales, sin fuente importante ni evidencia directa. Se presenta como hipótesis." },
  4: { n: "Teoría conspirativa", c: "#ff4d3d", x: "Sin evidencia ni lógica que resista el análisis, o contradicha por la evidencia. Se explica de dónde salió y qué la desmiente." }
};

// Tipos de relación entre servicios.
window.REL_TYPES = {
  coop: { n: "Cooperación", c: "#6af59a" },
  amb:  { n: "Ambigua", c: "#ffd23f" },
  enf:  { n: "Enfrentamiento", c: "#ff4d3d" }
};

window.LV = { 0: "#6f7d76", 5: "#ff4d3d", 4: "#ff9433", 3: "#ffd23f", 2: "#6af59a", 1: "#4f8f6c" };
window.LV_LABEL = { 0: "Resuelto", 5: "Crítico", 4: "Alto", 3: "Elevado", 2: "Moderado", 1: "Bajo" };

window.ALERTS = [
  {"level":4,"tag":"Ciber","date":"2026-12-04","countries":["EE.UU.","China"],"target":"us","title":"EE.UU. sospecha de China por intrusiones en la CIA y el FBI","text":"Funcionarios dijeron a The New York Times que hackers vinculados a China son los autores más probables. Usaron Artex, una herramienta de inteligencia artificial. Ningún organismo lo atribuyó en público y la embajada china lo niega.","u":"https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt","st":"The Next Web (con The New York Times)"},
  {"level":4,"tag":"Atentado","date":"2026-12-06","countries":["Pakistán","India"],"target":"pk","title":"Pakistán acusa a India por el ataque a la mina Reko Diq","text":"El ministro del Interior culpó a la inteligencia india (R&AW) sin publicar pruebas. India lo niega y el grupo separatista BLF se adjudicó el ataque del 5 de diciembre. Barrick suspendió las operaciones en la mina.","u":"https://www.aljazeera.com/news/2026/12/7/pakistan-says-huge-car-bomb-used-in-mine-attack-blames-india","st":"Al Jazeera"},
  {"level":4,"tag":"Sabotaje","date":"2026-12-04","countries":["Ucrania","Polonia","Rusia"],"target":"ua","title":"Ucrania y Polonia desarman una red de reclutas rusos","text":"La policía ucraniana dice haber identificado a 42 integrantes que planeaban asesinatos con bombas y veneno. Investiga 23 ataques, con 13 militares muertos. La red respondía al FSB, el SVR y el GRU, según el SBU.","u":"https://english.nv.ua/nation/ukraine-and-poland-expose-russian-intelligence-network-50665273.html","st":"NV"},
  {"level":4,"tag":"Acusación","date":"2026-12-01","countries":["Alemania","Rusia"],"target":"de","title":"Acusan en Alemania a dos personas de preparar un asesinato para Rusia","text":"La Fiscalía Federal dice que vigilaron para un servicio ruso a un empresario que envía drones a Ucrania. La acusación se presentó en Múnich el 12 de noviembre y se difundió esta semana. Los dos están detenidos.","u":"https://www.rechtundpolitik.com/justiz/generalbundesanwalt/mutmasslich-geplante-toetungsoperation-bundesanwaltschaft-erhebt-anklage-wegen-spionage-fuer-russland/","st":"Recht & Politik (JPD)"},
  {"level":3,"tag":"Ciber","date":"2026-12-01","countries":["Canadá"],"target":"ca","title":"Canadá confirma el robo de datos de sus redes oficiales","text":"Los atacantes usaron herramientas de inteligencia artificial y afectaron unos 125.000 documentos del sistema de permisos de exportación. El gobierno no identificó a los responsables.","u":"https://www.thestar.com.my/tech/tech-news/2026/12/02/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat","st":"AP, vía The Star"},
  {"level":3,"tag":"Vínculo falso","date":"2026-12-06","countries":["EE.UU.","China"],"target":"cn","title":"El CEO de Nvidia niega ante el Congreso haber dado secretos","text":"Jensen Huang, repuesto en el cargo el 23 de noviembre, dijo que no cree que Alice Huang fuera espía china. El 6 de diciembre el fiscal general afirmó que no hay pruebas de delitos de Huang ni de Nvidia. Megaspeed sigue investigada.","u":"https://abcnews.com/Politics/blanche-justice-department-absolutely-evidence-huang-nvidia-committed/story?id=138701442","st":"ABC News"},
  {"level":3,"tag":"Contraespionaje","date":"2026-12-06","countries":["Israel","Irán"],"target":"il","title":"Israel detiene a seis ciudadanos por espiar para Irán","text":"Uno es soldado. Según el Shin Bet y la policía, vigilaron lugares de Eilat, Ashdod y Netanya a cambio de criptomonedas. Cinco serían acusados ante un tribunal de Lod.","u":"https://worldisraelnews.com/israeli-soldier-among-six-arrested-in-iranian-cryptocurrency-spy-plot/","st":"World Israel News"},
  {"level":3,"tag":"Software espía","date":"2026-12-01","countries":["Azerbaiyán"],"target":"az","title":"Un programa espía apunta a familiares de presos en Azerbaiyán","text":"Access Now, Citizen Lab y Qurium hallaron Protopterus, que graba teclas, pantalla y audio. Citizen Lab considera que lo más probable es que el autor esté ligado al gobierno.","u":"https://www.accessnow.org/azerbaijan-malware/","st":"Access Now"},
  {"level":3,"tag":"Presión","date":"2026-12-05","countries":["EE.UU.","Cuba"],"target":"cu","title":"El jefe de la CIA cuenta que advirtió a Cuba con el caso Maduro","text":"John Ratcliffe dijo que advirtió a las autoridades cubanas en una visita a La Habana en mayo. Cuba sostiene que no es una amenaza para EE.UU.","u":"https://hispanicpost.com/2026/12/06/el-director-de-la-cia-advirtio-a-las-autoridades-de-cuba-que-podrian-enfrentarse-a-una-operacion-similar-a-la-de-venezuela/","st":"Hispanic Post (con Reuters)"},
  {"level":2,"tag":"Justicia","date":"2026-12-04","countries":["Argentina"],"target":"ar","title":"La Corte reabre la causa por espionaje en cárceles federales","text":"Un tribunal de conjueces anuló el fallo que había cerrado parte de la causa por espionaje a presos kirchneristas durante el gobierno de Macri. Casación debe revisar los sobreseimientos de nueve acusados.","u":"https://www.lanacion.com.ar/politica/la-corte-reabrio-la-causa-por-espionaje-ilegal-a-presos-del-kirchnerismo-en-carceles-federales-nid04122026/","st":"La Nación"},
  {"level":2,"tag":"Juicio","date":"2026-12-04","countries":["Reino Unido","Irán"],"target":"uk","title":"Se declara inocente un acusado de ofrecer ayuda a Irán","text":"La fiscalía británica dice que escribió al consulado iraní en Londres para ofrecerse a la inteligencia de ese país. El juicio será en 2027.","u":"https://whtc.com/2026/12/04/british-iranian-national-pleads-not-guilty-to-assisting-iranian-intelligence/","st":"Reuters, vía WHTC"},
  {"level":2,"tag":"Contraespionaje","date":"2026-12-02","countries":["Rusia","Japón"],"target":"jp","title":"Rusia insiste en acusar a un periodista japonés de espionaje","text":"La Cancillería rusa dijo que Yuki Imai, detenido en Sajalín en octubre, no actuaba como periodista. El embajador de EE.UU. en Japón habló de intimidación a la prensa.","u":"https://www.aljazeera.com/news/2026/12/2/russia-says-detained-japanese-reporter-was-not-operating-as-a-journalist","st":"Al Jazeera"}
];

// Organizaciones proxy (campo proxies de cada ficha)
window.PROXY_TIPOS = {
  armado: { n: "Grupo armado", c: "#ff5a5f" },
  terrorista: { n: "Organización terrorista", c: "#d0342c" },
  crimen: { n: "Crimen organizado", c: "#f5b83d" },
  empresa: { n: "Empresa", c: "#4fa3ff" },
  ong: { n: "ONG o fundación", c: "#9a8cff" },
  institucion: { n: "Institución o medio", c: "#7fd1c7" },
  academia: { n: "Academia, laboratorio o centro de estudios", c: "#c8b6ff" }
};
window.PROXY_ROLES = {
  patrocina: { n: "Lo financia o arma", c: "#ff5a5f" },
  usa: { n: "Lo usa o lo creó", c: "#4fa3ff" },
  doble: { n: "Doble juego o cambio de bando", c: "#c084fc" }
};

// Rendición de cuentas (campo cuentas de cada ficha)
window.CUENTAS = { 1: { n: "Sin consecuencias", c: "#ff5a5f" }, 2: { n: "Parcial", c: "#f5b83d" }, 3: { n: "Con condenas o reformas", c: "#6af59a" } };

// Secciones opcionales de la ficha: "Hechos en el país" (locales) y "Empresas e infraestructura" (infra)
window.LOCAL_AREAS = {
  politico: { n: "Espionaje político", c: "var(--red)" },
  social: { n: "Protesta y sindicatos", c: "var(--amber)" },
  judicial: { n: "Justicia y operaciones judiciales", c: "var(--violet)" },
  periodistas: { n: "Periodistas", c: "var(--magenta)" },
  sistema: { n: "Sistema de inteligencia", c: "var(--cyan)" }
};
window.LOCAL_ROLES = { abuso: "Abuso o espionaje ilegal", control: "Reforma o control" };
window.INFRA_SECTORES = {
  energia: { n: "Energía", c: "var(--amber)" },
  telecom: { n: "Telecomunicaciones", c: "var(--cyan)" },
  puertos: { n: "Puertos y vías navegables", c: "var(--blue)" },
  espacio: { n: "Espacio", c: "var(--violet)" },
  datos: { n: "Datos del Estado", c: "var(--magenta)" }
};
window.INFRA_ROLES = { presion: "Presión de otro país", plataforma: "Uso extranjero en el país", blanco: "Ataque", vigilancia: "Vigilancia propia" };
