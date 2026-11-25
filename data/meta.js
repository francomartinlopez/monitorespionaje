// Datos generales del monitor: fecha de corte, alertas, categorías y escalas.
// Las alertas son hechos reales de los últimos días, con fuente (u, st).
// Siempre 4, 8 o 12. Para completar se suman hechos de menor nivel o ya resueltos (nivel 0).
window.MONITOR_META = {
  updated: "2026-11-23",
  updatedLabel: "23 nov 2026 · 06:00 ART",
  next: "semanal, lunes 06:00 ART",
  edition: "Edición 2",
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
  {"level":4,"tag":"Expulsión","date":"2026-11-23","countries":["Chipre","Rusia"],"target":"cy","title":"Chipre expulsa a dos diplomáticos rusos por espionaje","text":"Dos funcionarios chipriotas dijeron a Politico que los diplomáticos, sospechados de trabajar para la inteligencia rusa, dejaron la isla la semana pasada. Según esas fuentes, buscaban secretos sobre la seguridad de Chipre y la UE y tecnología sancionada.","u":"https://www.ukrinform.net/rubric-polytics/4187487-cyprus-expels-two-russian-diplomats-over-suspected-espionage-politico.html","st":"Ukrinform (con Politico)"},
  {"level":4,"tag":"Vínculo falso","date":"2026-11-22","countries":["China","EE.UU."],"target":"cn","title":"EE.UU. confirma que investiga a la supuesta espía cercana al ex CEO de Nvidia","text":"El director de Inteligencia Nacional, Jay Clayton, dijo en ABC que el gobierno investiga a Alice Huang como supuesta espía china. Jensen Huang, que dejó Nvidia el 12 de noviembre, declarará a puerta cerrada ante comités de la Cámara el 1 de diciembre. China lo niega.","u":"https://spokesman.com/stories/2026/nov/22/us-probing-alleged-spy-tied-to-ex-nvidia-ceo-spy-c","st":"Bloomberg vía The Spokesman-Review"},
  {"level":3,"tag":"Contraespionaje","date":"2026-11-18","countries":["EE.UU.","Rusia"],"target":"us","title":"Acusan a un ruso de vigilar a empleados de Palantir","text":"El Departamento de Justicia acusó a Igor D'iu de actuar como agente de Moscú sin registrarse y de acosar a empleados de una empresa de defensa de Silicon Valley que ayuda a Ucrania. Reuters la identifica como Palantir.","u":"https://wtvbam.com/2026/11/18/us-department-of-justice-charges-russian-for-targeting-palantir-as-foreign-agent/","st":"Reuters vía WTVB"},
  {"level":3,"tag":"Contraespionaje","date":"2026-11-17","countries":["Reino Unido","EE.UU.","Rusia"],"target":"uk","title":"El Reino Unido entrega a EE.UU. al militar acusado de espiar para Rusia","text":"La policía antiterrorista británica detuvo el 10 de noviembre, cerca de Gloucester, a un militar estadounidense destinado en la OTAN. El 17 lo entregó a las autoridades militares de EE.UU. Participaron el MI5 y el FBI.","u":"https://www.aljazeera.com/news/2026/11/17/uk-hands-nato-assigned-us-soldier-accused-of-russia-spying-to-us-military","st":"Al Jazeera"},
  {"level":2,"tag":"Contraespionaje","date":"2026-11-15","countries":["Israel","Irán"],"target":"ir","title":"Israel acusa a otro ciudadano de espiar para Irán","text":"La fiscalía de Haifa acusó a un árabe israelí de fotografiar bases militares para la inteligencia iraní, tras una investigación del Shin Bet iniciada en octubre. Es uno más de una serie de casos desde la guerra de 2025.","u":"https://nxnoticias.com/acusan-israeli-espionaje-inteligencia-iran/","st":"NX Noticias"},
  {"level":3,"tag":"Represalia","date":"2026-11-11","countries":["Irán","Argentina"],"target":"ar","title":"Irán declara terroristas a la Armada y la Fuerza Aérea argentinas","text":"La cancillería iraní aplicó una ley de reciprocidad de 2019, en respuesta a la decisión argentina de marzo de declarar terrorista a la Guardia Revolucionaria. Argentina ya había expulsado a un diplomático iraní.","u":"https://www.emol.com/noticias/Internacional/2026/11/11/1216723/iran-argentina-terroristas.html","st":"Emol (AFP)"},
  {"level":2,"tag":"Condena","date":"2026-11-23","countries":["China"],"target":"cn","title":"China condena a muerte a un funcionario por espiar","text":"Un funcionario de apellido Ma, de un organismo del gobierno central, pasó más de cien informaciones a un servicio extranjero a cambio de más de un millón de yuanes, según la plataforma oficial de secretos de Estado. No se dijo qué país.","u":"https://news.sbs.co.kr/english/article.do?news_id=N1008859487","st":"SBS News (con Lianhe Zaobao)"},
  {"level":2,"tag":"Ciber","date":"2026-11-17","countries":["España","Rusia"],"target":"es","title":"Detienen en Burgos a un miembro del grupo prorruso NoName057(16)","text":"La Policía Nacional detuvo al primer integrante en España del grupo de ciberataques, al que se atribuyen al menos 447 ataques desde 2024. La UE había sancionado al grupo el día anterior.","u":"https://es.euronews.com/2026/11/20/detienen-en-espana-al-primer-integrante-en-el-pais-del-grupo-ciberterrorista-ruso-noname05","st":"Euronews"}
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
