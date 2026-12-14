// Datos generales del monitor: fecha de corte, alertas, categorías y escalas.
// Las alertas son hechos reales de los últimos días, con fuente (u, st).
// Siempre 4, 8 o 12. Para completar se suman hechos de menor nivel o ya resueltos (nivel 0).
window.MONITOR_META = {
  updated: "2026-12-14",
  updatedLabel: "14 dic 2026 · 06:00 ART",
  next: "semanal, lunes 06:00 ART",
  edition: "Edición 5",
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
  {"level":4,"tag":"Atentado","date":"2026-12-11","countries":["Ucrania","Rusia"],"target":"ua","title":"Un coche bomba mata a un general ucraniano en Kiev","text":"La explosión mató a cuatro personas, entre ellas el general de brigada Serhii Sirchenko, según AFP. El SBU lo vinculó con Rusia. Zelenski dijo que el sospechoso huyó por Polonia y Bielorrusia.","u":"https://kyivindependent.com/deadly-car-explosion-rocks-central-kyiv-kills-4/","st":"The Kyiv Independent"},
  {"level":4,"tag":"Sabotaje","date":"2026-12-10","countries":["Alemania","Ucrania"],"target":"de","title":"Alemania identifica a tres buzos más por el Nord Stream","text":"Los investigadores compararon fotos de pasaportes ucranianos falsos con redes sociales. El juicio contra Serhii Kuznietsov sigue en Hamburgo; la defensa objeta escuchas hechas en Italia.","u":"https://www.brusselstimes.com/justice-world/2443329/three-more-suspects-shortlisted-in-the-nord-stream-sabotage-case/","st":"The Brussels Times"},
  {"level":4,"tag":"Atentado","date":"2026-12-06","countries":["Pakistán","India"],"target":"pk","title":"Pakistán acusa a India por el ataque a la mina Reko Diq","text":"El ministro del Interior culpó a la inteligencia india (R&AW) sin publicar pruebas. India lo niega y el grupo separatista BLF se adjudicó el ataque del 5 de diciembre. Barrick suspendió las operaciones en la mina.","u":"https://www.aljazeera.com/news/2026/12/7/pakistan-says-huge-car-bomb-used-in-mine-attack-blames-india","st":"Al Jazeera"},
  {"level":4,"tag":"Ciber","date":"2026-12-04","countries":["EE.UU.","China"],"target":"us","title":"EE.UU. sospecha de China por intrusiones en la CIA y el FBI","text":"Funcionarios dijeron a The New York Times que hackers vinculados a China son los autores más probables. Usaron Artex, una herramienta de inteligencia artificial. Ningún organismo lo atribuyó en público y la embajada china lo niega.","u":"https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt","st":"The Next Web (con The New York Times)"},
  {"level":3,"tag":"Reforma","date":"2026-12-10","countries":["Canadá"],"target":"ca","title":"Canadá crea su primer servicio de espionaje en el exterior","text":"Mark Carney anunció un servicio de inteligencia humana en el exterior que nacerá dentro del CSIS. Era el único país del G7 sin uno. El proyecto irá al Parlamento a comienzos de 2027.","u":"https://aljazeera.com/news/2026/12/10/gap-is-being-filled-canadas-carney-to-launch-foreign-spy-service","st":"Al Jazeera"},
  {"level":3,"tag":"Acusación","date":"2026-12-09","countries":["Reino Unido","Irán"],"target":"uk","title":"Acusan en Londres a un hombre de vigilar a diplomáticos para Irán","text":"Siavash Rastinifard habría vigilado a personal de la Cancillería que trabaja sobre Irán. El Reino Unido convocó al embajador iraní; la embajada lo niega. Es el segundo caso iraní en Londres en una semana.","u":"https://www.itv.com/news/2026-12-09/suspect-charged-with-spying-on-uk-foreign-office-staff-for-iran","st":"ITV News"},
  {"level":3,"tag":"Injerencia","date":"2026-12-08","countries":["Australia","China"],"target":"au","title":"Australia detiene a un acusado de trabajar para el MSS chino","text":"La Policía Federal acusó a Shen Yixin de apoyar al Ministerio de Seguridad del Estado y de hacer seguir a un activista de Hong Kong. China dijo no conocer el caso.","u":"https://www.abc.net.au/news/2026-12-09/china-spy-agency-ministry-of-state-security/107475034","st":"ABC News (Australia)"},
  {"level":3,"tag":"Vínculo falso","date":"2026-12-11","countries":["EE.UU.","China"],"target":"cn","title":"Nvidia anuncia controles tras el caso Alice Huang","text":"Jensen Huang declaró a puertas cerradas ante el Comité de Inteligencia de la Cámara y pidió disculpas por usar dispositivos personales en China. China dice que la acusación no tiene sustento. Howard Lutnick declara en el Senado el 17 de diciembre.","u":"https://www.aljazeera.com/economy/2026/12/11/nvidias-huang-announces-new-safeguards-to-prevent-chip-transfers-to-china","st":"Al Jazeera"},
  {"level":3,"tag":"Contraespionaje","date":"2026-12-07","countries":["Israel","Irán"],"target":"il","title":"Acusan en Israel a seis jóvenes por espiar para Irán","text":"La fiscalía presentó cargos en el tribunal de Lod contra seis personas de 19 a 22 años, entre ellas un soldado. Según el Shin Bet, fotografiaron bases y un puerto deportivo a cambio de criptomonedas.","u":"https://www.thejc.com/news/israel/israelis-soldier-charged-spying-iran-s3rqinnx","st":"The Jewish Chronicle"},
  {"level":2,"tag":"Condena","date":"2026-12-10","countries":["EE.UU.","China"],"target":"us","title":"Setenta meses de prisión para un ex soldado que vendió secretos a China","text":"Ruoyu Duan reclutó a dos militares en actividad y vendió documentos sobre los sistemas Stryker, Bradley y HIMARS a compradores en China. Recibió más de 50.000 dólares.","u":"https://www.yahoo.com/news/us/articles/us-veteran-gets-70-months-005535730.html","st":"Newsmax, vía Yahoo News"},
  {"level":2,"tag":"Sistema","date":"2026-12-11","countries":["Argentina"],"target":"ar","title":"La SIDE prepara la salida de unos 150 agentes","text":"Según La Nación, también dejarían sus cargos el jefe de la Agencia Nacional de Contrainteligencia y otros dos jerárquicos. La SIDE busca reemplazo para Diego Kravetz, que renunció el 1 de diciembre.","u":"https://www.lanacion.com.ar/politica/la-side-prepara-la-sucesion-de-kravetz-y-preve-una-purga-de-mas-de-150-agentes-nid11122026/","st":"La Nación"},
  {"level":2,"tag":"Contraespionaje","date":"2026-12-09","countries":["Rusia","Japón"],"target":"jp","title":"Moscú prorroga la detención del periodista japonés","text":"Un tribunal extendió hasta el 13 de marzo la prisión preventiva de Yuki Imai, detenido en Sajalín en octubre y acusado de espionaje. Japón protestó y su diario niega que espiara.","u":"https://www.themoscowtimes.com/2026/12/09/moscow-court-extends-detention-of-japanese-reporter-yuki-imai-a812490","st":"The Moscow Times"}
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
