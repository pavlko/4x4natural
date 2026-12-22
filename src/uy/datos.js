// ===== DATOS =====
const LAG2 = {x: riverX(245) + 8, z: 245};
const PLACES = [
  {id: 'vado', name: 'El paso del arroyo', x: riverX(55), z: 55, r: 18},
  {id: 'tapera', name: 'La tapera del ombú', x: -160, z: 106, r: 24},
  {id: 'palmar', name: 'Palmar de butiá', x: 185, z: 196, r: 42},
  {id: 'quebrada', name: 'La quebrada', x: riverX(-200), z: -200, r: 32},
  {id: 'gruta', name: 'La gruta', x: CAVE_X + 2, z: CAVE_Z, r: 14},
  {id: 'laguna', name: 'Laguna escondida', x: 190, z: -110, r: 46},
  {id: 'valle', name: 'Valle alto', x: -190, z: -215, r: 42},
  {id: 'laguna2', name: 'La laguna del arroyo', x: LAG2.x, z: LAG2.z, r: 30},
  {id: 'cascada', name: 'La cascada', x: riverX(-257), z: -256, r: 18, hs: [1.5, 4, 7, 10, 13]},
  {id: 'playa', name: 'La playa', x: 110, z: COASTZ(110) - 3, r: 14},
  {id: 'punta', name: 'La punta de piedra', x: PUNTA.x, z: COASTZ(PUNTA.x) + 4, r: 16},
  {id: 'barra', name: 'La barra del arroyo', x: riverX(245) + 112, z: COASTZ(riverX(245) + 112) - 1, r: 14},
  {id: 'medano', name: 'El médano', x: MEDANO.x, z: COASTZ(MEDANO.x) - 24, r: 14}
];
const PLACES_AV = () => PLACES.filter(p => !p.req || SAVE[p.req]);
const SPECIES = [
  {
    id: 'tero',
    more: 'Mide unos 37 cm. Come insectos y lombrices que encuentra en el pasto. Vive en todo Uruguay.',
    name: 'Tero',
    sci: 'Vanellus chilensis',
    size: 0.42,
    hab: 'land',
    spots: [
      [115, 165],
      [121, 171]
    ],
    wander: 9,
    walk: 1.1,
    run: 4.5,
    shy: {d: 12, v: 7},
    hint: 'Pasto corto y abierto, cerca de donde arrancaste. Son muy gritones.',
    note: 'Anida en el suelo, en el pasto abierto. Grita y hace escándalo lejos del nido para despistar: por eso se dice que el tero grita en un lado y pone los huevos en otro.'
  },
  {
    id: 'carpincho',
    more: 'Puede pesar más de 50 kg. Come pastos y plantas acuáticas, y tiene membranas entre los dedos para nadar.',
    name: 'Carpincho',
    sci: 'Hydrochoerus hydrochaeris',
    size: 0.95,
    hab: 'land',
    spots: [
      [28, 150],
      [31, 155],
      [26, 158],
      [33, 148]
    ],
    wander: 10,
    walk: 0.8,
    run: 3.5,
    shy: {d: 10, v: 8},
    hint: 'Orillas del arroyo, entre el barro y el pajonal.',
    note: 'El roedor más grande del mundo. Vive en grupo y nunca lejos del agua: si se asusta se zambulle, y en las horas de calor se queda mojándose.'
  },
  {
    id: 'nandu',
    more: 'Puede medir 1,5 m de alto y correr a unos 60 km/h. Come hojas, semillas e insectos.',
    name: 'Ñandú',
    sci: 'Rhea americana',
    size: 1.9,
    hab: 'land',
    spots: [
      [150, 60],
      [158, 66],
      [146, 70]
    ],
    wander: 25,
    walk: 1.4,
    run: 12,
    shy: {d: 34, v: 4},
    hint: 'Campo abierto al este del arroyo. Son desconfiados: acercate despacio.',
    note: 'El ave más grande de América del Sur. No vuela pero corre muy rápido. Necesita campo abierto para ver venir el peligro de lejos. El macho incuba los huevos y cuida a los charabones.'
  },
  {
    id: 'garza',
    flier: 'loops',
    more: 'Mide cerca de 1 m y abre las alas casi 1,5 m. Come peces, ranas e insectos.',
    name: 'Garza blanca',
    sci: 'Ardea alba',
    size: 1.1,
    hab: 'wade',
    spots: [[riverX(55) + 3, 50]],
    wander: 4,
    walk: 0.35,
    run: 2,
    shy: {d: 16, v: 6},
    hint: 'Aguas bajitas, justo donde se puede cruzar el arroyo.',
    note: 'Pesca parada en el agua baja, quieta como estatua, hasta que pasa un pez o una rana. Por eso la vas a ver en pasos de arroyo y orillas tranquilas, nunca en lo hondo.'
  },
  {
    id: 'zorro',
    more: 'Pesa unos 6 kg. Sale sobre todo al atardecer y de noche, a veces en pareja.',
    name: 'Zorro de monte',
    sci: 'Cerdocyon thous',
    size: 0.75,
    hab: 'land',
    spots: [[-58, -28]],
    wander: 14,
    walk: 1.2,
    run: 7,
    shy: {d: 24, v: 3.5},
    hint: 'Borde del monte, del otro lado del arroyo.',
    note: 'Vive en el borde entre el monte y el campo: en el monte se esconde y en el campo busca comida. Come de todo, desde frutos hasta insectos y ranas.'
  },
  {
    id: 'tamandua',
    more: 'Mide unos 55 cm y la cola casi lo mismo. Duerme en huecos de árboles y puede comer miles de hormigas y termitas en un día. En Uruguay es raro y difícil de ver.',
    name: 'Tamandúa',
    sci: 'Tamandua tetradactyla',
    size: 0.6,
    hab: 'tree',
    spots: [],
    shy: {d: 6, v: 0},
    hint: 'Arriba, en uno de los árboles grandes junto al arroyo. Mirá las ramas: tiene un chaleco negro.',
    note: 'Un oso hormiguero chico que vive en los árboles. Se agarra de las ramas con la cola y con sus garras abre los termiteros. Su lengua larga y pegajosa atrapa hormigas y termitas.'
  },
  {
    id: 'mulita',
    more: 'Pesa alrededor de 2 kg. Come hormigas, larvas e insectos que saca con su lengua larga.',
    name: 'Mulita',
    sci: 'Dasypus hybridus',
    size: 0.36,
    hab: 'land',
    spots: [[-100, 215]],
    wander: 5,
    walk: 0.6,
    run: 2,
    shy: {d: 20, v: 2.5},
    hides: true,
    hint: 'Tierra blanda cerca de las palmeras. Si te acercás rápido, se mete en la cueva.',
    note: 'Un tatú chico que cava su cueva con las uñas en suelos blandos y sueltos. Ante el peligro no pelea: se mete en la cueva y espera.'
  },
  {
    id: 'lechuza',
    more: 'Vuela en silencio gracias a plumas especiales. Una familia de lechuzas come muchísimos ratones por año.',
    name: 'Lechuza de campanario',
    sci: 'Tyto furcata',
    size: 0.5,
    hab: 'perch',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'Una casa abandonada, escondida detrás de una loma al oeste.',
    note: 'Anida en construcciones abandonadas, galpones y campanarios. Su cara en forma de corazón junta el sonido como una antena: caza ratones de noche, casi a ciegas.'
  },
  {
    id: 'yacare',
    more: 'Puede pasar los 2 m de largo. Come peces, caracoles y aves. La hembra cuida el nido y a las crías.',
    name: 'Yacaré overo',
    sci: 'Caiman latirostris',
    size: 1.0,
    hab: 'amph',
    spots: [[162, -104]],
    wander: 7,
    walk: 0.5,
    run: 2,
    shy: {d: 18, v: 3},
    hint: 'Una laguna rodeada de cerros. Tiene una sola entrada.',
    note: 'Busca lagunas y bañados de agua quieta, lejos del ruido. Se asolea en la orilla para calentarse y se hunde despacio si algo lo molesta. En Uruguay está protegido.'
  },
  {
    id: 'gato',
    more: 'Pesa entre 3 y 5 kg. Caza ratones, cuises y aves. Es muy buen trepador.',
    name: 'Gato montés',
    sci: 'Leopardus geoffroyi',
    size: 0.62,
    hab: 'perch',
    spots: [[CAVE_X + 2, CAVE_Z]],
    wander: 0,
    walk: 0.5,
    run: 2,
    shy: null,
    hint: 'Le gustan las piedras y las cuevas. Buscá cerca de la cascada, y mirá bien para arriba.',
    note: 'Solitario y difícil de ver. Usa pedregales, grutas y montes cerrados como refugio, y sale a cazar cuando oscurece. Las manchas negras lo camuflan entre sombras y piedras.'
  },
  {
    id: 'lobito',
    more: 'Mide más de 1 m contando la cola. Come peces y cangrejos, y deja marcas de olor en piedras de la orilla.',
    name: 'Lobito de río',
    sci: 'Lontra longicaudis',
    size: 0.55,
    hab: 'water',
    spots: [[riverX(-195), -195]],
    wander: 22,
    walk: 1.6,
    run: 4,
    shy: {d: 20, v: 2},
    hint: 'Agua limpia que corre entre piedras, al norte.',
    note: 'Necesita arroyos de agua limpia con orillas de piedras y monte para hacer su madriguera. Si hay lobitos, el agua está sana.'
  },
  {
    id: 'venado',
    more: 'Pesa unos 30 a 40 kg. El macho tiene astas que se le caen y le vuelven a crecer cada año.',
    name: 'Venado de campo',
    sci: 'Ozotoceros bezoarticus',
    size: 1.55,
    hab: 'land',
    spots: [[-190, -212]],
    wander: 16,
    walk: 1,
    run: 10,
    shy: {d: 48, v: 2.2},
    hint: 'Un valle alto en la sierra. Se llega con 4L, y es el más asustadizo de todos.',
    note: 'Vive en pastizales naturales abiertos, lejos de perros y personas. En Uruguay quedan muy pocos y está en peligro: verlo es un privilegio.'
  },
  {
    id: 'espatula',
    flier: 'hop',
    name: 'Espátula rosada',
    sci: 'Platalea ajaja',
    more: 'Mide unos 80 cm. Come camarones, insectos y pececitos: el rosado de sus plumas le viene de lo que come.',
    size: 0.85,
    hab: 'wade',
    spots: [
      [LAG2.x - 15, LAG2.z + 4],
      [LAG2.x - 12, LAG2.z + 8],
      [LAG2.x - 18, LAG2.z + 1],
      [LAG2.x - 10, LAG2.z + 11]
    ],
    wander: 6,
    walk: 0.4,
    run: 2,
    shy: {d: 22, v: 4},
    hint: 'Aguas bajitas de una laguna que forma el arroyo, al sur.',
    note: 'Camina por el agua baja moviendo el pico de lado a lado: es una cuchara que filtra el barro y atrapa bichitos. Por eso busca lagunas y bañados poco profundos.'
  },
  {
    id: 'sirir',
    name: 'Pato cara blanca',
    sci: 'Dendrocygna viduata',
    more: 'También le dicen sirirí, por el silbido que hace al volar. Come semillas y plantas acuáticas.',
    size: 0.45,
    hab: 'swim',
    spots: [
      [LAG2.x + 2, LAG2.z - 2],
      [LAG2.x + 4, LAG2.z],
      [LAG2.x + 1, LAG2.z + 2],
      [LAG2.x + 5, LAG2.z + 3],
      [LAG2.x + 3, LAG2.z - 4]
    ],
    wander: 12,
    walk: 0.6,
    run: 2.2,
    shy: {d: 20, v: 3},
    hint: 'Nadan en grupo en {laguna2|una laguna grande junto al arroyo}. Se escuchan silbidos.',
    note: 'Los patos necesitan agua quieta con plantas para comer y orillas tranquilas para descansar. Andan en bandadas y se avisan entre ellos con silbidos.'
  },
  {
    id: 'cuervo',
    name: 'Buitre de cabeza colorada',
    sci: 'Cathartes aura',
    more: 'Abre las alas casi 1,8 m. Encuentra comida por el olfato, algo raro en las aves. Mucha gente le dice cuervo, pero es un buitre.',
    size: 1.7,
    hab: 'air',
    spots: [
      [riverX(-205), -205, 28, 34],
      [riverX(-195) + 6, -195, 22, 30],
      [riverX(-215) - 4, -215, 33, 38]
    ],
    wander: 0,
    walk: 7,
    run: 7,
    shy: null,
    hint: 'Miralos volar en círculos sobre {quebrada|una quebrada de la sierra}.',
    note: 'Planea sin aletear aprovechando el aire caliente que sube de las laderas. Las quebradas le dan esas corrientes y lugares altos y tranquilos para el nido.'
  },
  {
    id: 'aguila',
    name: 'Águila mora',
    sci: 'Geranoaetus melanoleucus',
    more: 'Abre las alas cerca de 2 m y tiene la cola corta en forma de cuña. Come cuises, liebres y víboras.',
    size: 2.0,
    hab: 'air',
    spots: [[-80, -215, 52, 82]],
    wander: 0,
    walk: 9,
    run: 9,
    shy: null,
    hint: 'Muy arriba sobre la sierra. Usá mucho zoom.',
    note: 'Vuela muy alto aprovechando el viento que choca contra los cerros, y desde ahí ve presas a cientos de metros. Hace el nido en riscos y árboles altos.'
  },
  {
    id: 'bigua',
    name: 'Biguá',
    sci: 'Nannopterum brasilianum',
    more: 'Bucea persiguiendo peces y puede quedarse un rato largo bajo el agua. Sus plumas se mojan para pesar más al bucear, por eso después necesita secarlas al sol.',
    size: 0.9,
    hab: 'perch',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'En troncos secos a la orilla de las lagunas, a veces con las alas abiertas.',
    note: 'Pájaro negro y pescador. Se zambulle y nada bajo el agua persiguiendo mojarras. Al salir se para en un tronco o en la orilla con las alas abiertas, secándolas al sol.'
  },
  {
    id: 'yarara',
    name: 'Crucera',
    sci: 'Bothrops alternatus',
    more: 'Puede medir más de 1,5 m. Come ratones y otros roedores. Es venenosa: si la ves, mirala de lejos y dejala tranquila.',
    size: 0.8,
    hab: 'land',
    spots: [],
    wander: 6,
    walk: 0.3,
    run: 0.9,
    shy: {d: 16, v: -1},
    hint: 'Asoleándose sobre las piedras, en lo alto de la sierra.',
    note: 'Serpiente de pastizales y sierras, gris con dibujos negros en forma de cruz o de herradura que la camuflan entre piedras y pasto seco; por eso también le dicen crucera. Se calienta al sol sobre las rocas y no ataca si no la molestan.'
  },
  {
    id: 'arana',
    name: 'Araña pollito',
    sci: 'Grammostola sp.',
    more: 'Es una tarántula grande, peluda y tranquila. Las hembras pueden vivir más de 20 años.',
    size: 0.3,
    hab: 'land',
    spots: [],
    wander: 60,
    walk: 0.5,
    run: 0.7,
    shy: null,
    hint: 'Caminando despacio por las piedras de la sierra del noreste.',
    note: 'Vive en cuevitas entre las piedras y sale a caminar, sobre todo al atardecer. Aunque parece temible, es tranquila: se defiende soltando pelitos que pican. Come insectos y otros bichitos.'
  },
  {
    id: 'cardenal',
    name: 'Cardenal amarillo',
    sci: 'Gubernatrix cristata',
    more: 'Está en peligro de extinción: quedan muy pocos, porque durante años los atraparon para tenerlos en jaula.',
    size: 0.5,
    hab: 'perch',
    hop: {fleeD: 14},
    spots: [],
    hint: 'En pareja, volando entre los espinillos del campo.',
    note: 'Pájaro amarillo con copete y garganta negros. Vive en pareja en montes de espinillo y algarrobo, donde busca semillas e insectos. Cuidar esos montes es cuidar al cardenal amarillo.'
  },
  {
    id: 'federal',
    name: 'Federal',
    sci: 'Amblyramphus holosericeus',
    more: 'Su pico largo y fino le sirve para abrir tallos y sacar insectos escondidos.',
    size: 0.5,
    hab: 'perch',
    hop: {fleeD: 16},
    spots: [],
    hint: 'En las varas del caraguatá falso, en la orilla del arroyo.',
    note: 'Pájaro negro con la cabeza y el pecho rojo anaranjado. Vive en bañados y pajonales, posado en lo alto de plantas como el caraguatá, desde donde canta y vigila.'
  },
  {
    id: 'dragon',
    name: 'Dragón',
    sci: 'Xanthopsar flavus',
    more: 'Está amenazado: quedan pocos, porque se perdieron muchos de los pastizales húmedos donde vive.',
    size: 1.0,
    hab: 'perch',
    hop: {fleeD: 10},
    spots: [],
    hint: 'En grupo, caminando por el pastizal cerca de los postes donde se posa la viudita blanca. Vuelan juntos si te acercás.',
    note: 'Pájaro de cabeza, pecho y hombros amarillo intenso, con la espalda y las alas negras. Anda en grupitos por pastizales y bañados buscando insectos en el suelo, muchas veces acompañando a la viudita blanca grande.'
  },
  {
    id: 'viudita',
    name: 'Viudita blanca grande',
    sci: 'Heteroxolmis dominicana',
    more: 'Es una especie amenazada: depende de los pastizales húmedos y bañados que quedan en el este.',
    size: 0.5,
    hab: 'perch',
    hop: {fleeD: 30, sally: true, alarm: true},
    spots: [],
    hint: 'Blanca con las alas negras, posada en lo alto de un poste del pastizal, con los dragones cerca. Te ve desde lejos: acercate despacio.',
    note: 'Pájaro blanco con las alas y la cola negras. Vigila desde un poste o una planta alta y baja a cazar insectos. Los dragones suelen andar con ella: se cree que la siguen porque avisa de los peligros y los ayuda a encontrar comida.'
  },
  {
    id: 'hornero',
    name: 'Hornero',
    sci: 'Furnarius rufus',
    more: 'Es el ave nacional de Argentina y uno de los pájaros más queridos de Uruguay. Su nido de barro puede pesar varios kilos.',
    size: 0.4,
    hab: 'land',
    spots: [],
    wander: 9,
    walk: 0.6,
    run: 1.4,
    shy: {d: 7, v: -1},
    hint: 'Cerca de {tapera|una casa abandonada con un árbol enorme}, caminando junto a su nido de barro.',
    note: 'Pájaro color canela que camina dando pasitos. Construye con barro y pasto un nido con forma de horno, con la entrada de costado y una pared por dentro que protege a los pichones. La pareja canta a dúo.'
  },
  {
    id: 'chaja',
    name: 'Chajá',
    sci: 'Chauna torquata',
    more: 'Tiene dos espolones filosos en cada ala. Su grito, “cha-já”, se oye desde muy lejos.',
    size: 1.3,
    hab: 'land',
    spots: [],
    wander: 18,
    walk: 0.5,
    run: 1.6,
    shy: {d: 22, v: -1},
    hint: 'En pareja, en las orillas húmedas de {laguna2|una laguna grande junto al arroyo}.',
    note: 'Ave grande y gris, con un collar negro y blanco y las patas rojas. Vive en pareja en bañados y lagunas. Cuando algo se acerca, grita fuerte y avisa a todos los animales del lugar.'
  },
  {
    id: 'lagarto',
    name: 'Lagarto overo',
    sci: 'Salvator merianae',
    more: 'Puede medir más de un metro. En invierno se mete en su cueva y casi no sale hasta la primavera.',
    size: 1.0,
    hab: 'land',
    spots: [],
    wander: 10,
    walk: 0.6,
    run: 3.5,
    shy: {d: 14, v: -1},
    hint: 'Tomando sol en las piedras, al borde de la sierra.',
    note: 'El lagarto más grande de Uruguay: negro con bandas de manchitas blancas. Come de todo: insectos, frutos, huevos y animales chicos. Le gusta tomar sol sobre las piedras y, si lo asustan, corre a esconderse.'
  },
  {
    id: 'tortuga',
    name: 'Tortuga pintada',
    sci: 'Trachemys dorbigni',
    more: 'Pone sus huevos enterrados en la tierra, lejos del agua. Las tortuguitas nacen solas y caminan hasta la laguna.',
    size: 1.0,
    hab: 'perch',
    spots: [],
    hint: 'Tomando sol sobre un tronco caído, en {laguna2|una laguna grande junto al arroyo}.',
    note: 'Tortuga de agua dulce con el caparazón verde oscuro y dibujos amarillos, y una mancha naranja detrás del ojo. Pasa horas tomando sol sobre troncos y piedras, y al menor ruido se tira al agua.'
  },
  {
    id: 'aperea',
    name: 'Apereá',
    sci: 'Cavia aperea',
    more: 'Es pariente silvestre del cobayo que muchos tienen de mascota.',
    size: 0.35,
    hab: 'land',
    spots: [],
    wander: 6,
    walk: 0.5,
    run: 2.5,
    shy: {d: 12, v: -1},
    hides: true,
    hint: 'En el pasto alto y húmedo, cerca del arroyo.',
    note: 'Roedor chiquito, marrón y sin cola. Vive entre los pastos altos de bañados y orillas, donde arma caminitos. Sale a comer pasto temprano y al atardecer, y corre a esconderse ante cualquier peligro.'
  },
  {
    id: 'martin',
    name: 'Martín pescador',
    sci: 'Megaceryle torquata',
    more: 'Es el martín pescador más grande de América: mide unos 40 cm. Hace su nido en un túnel que cava en la barranca.',
    size: 0.5,
    hab: 'perch',
    hop: {fleeD: 15, sally: true, dive: true},
    spots: [],
    hint: 'Pescando desde una rama sobre el agua de {laguna|una laguna que no se ve desde el camino}. Se tira en picada.',
    note: 'Pájaro gris azulado con copete, collar blanco y panza rojiza. Se posa en una rama sobre el agua, mira fijo y se tira de cabeza para atrapar un pez. Cuando vuela sobre el arroyo hace un ruido como una matraca.'
  },
  {
    id: 'lechucita',
    name: 'Lechuza de campo',
    sci: 'Athene cunicularia',
    more: 'A diferencia de otras lechuzas, anda mucho de día. A veces usa cuevas que cavaron otros animales.',
    size: 0.35,
    hab: 'land',
    spots: [],
    wander: 0,
    walk: 0.3,
    run: 1,
    shy: {d: 14, v: -1},
    hides: true,
    hint: 'Parada sobre un tacurú en el campo, con las patas largas.',
    note: 'Lechuza chiquita de patas largas que vive en cuevas en el suelo. Se para en la entrada o sobre un montículo, gira la cabeza para mirarte y, si te acercás mucho, se mete en su cueva.'
  },
  {
    id: 'dormilon',
    name: 'Dormilón',
    sci: 'Hydropsalis torquata',
    more: 'Caza insectos en vuelo al atardecer y de noche. Pone los huevos directamente en el suelo, sin nido.',
    size: 0.4,
    hab: 'land',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'Quieto en el suelo de la sierra del noreste, camuflado entre el pasto y las piedras. Solo se ve cuando vuela.',
    note: 'Pájaro de colores tierra que de día se queda inmóvil en el suelo, tan camuflado que parece una piedra o una rama seca. Si te acercás mucho, vuela un tramito corto y se vuelve a quedar quieto.'
  },
  {
    id: 'picaflor',
    name: 'Picaflor verde',
    sci: 'Chlorostilbon lucidus',
    more: 'Bate las alas unas 50 veces por segundo y puede volar hacia atrás.',
    size: 0.25,
    hab: 'perch',
    hop: {fleeD: 4, hover: true},
    spots: [],
    hint: 'En unas flores rojas junto a {cascada|una cascada}. Es muy chiquito y rápido.',
    note: 'Pajarito verde brillante, chiquito, que se queda suspendido en el aire frente a las flores para tomar el néctar con su pico largo. Va de flor en flor a toda velocidad.'
  },
  {
    id: 'vampiro',
    name: 'Vampiro común',
    sci: 'Desmodus rotundus',
    size: 0.3,
    hab: 'air',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    more: 'En Uruguay hay 23 especies de murciélagos: 20 comen insectos, 2 comen frutas y solo una se alimenta de sangre, este vampiro.',
    hint: 'En la oscuridad de la gruta, mirando para arriba. Duermen de día colgados del techo.',
    note: 'Vive en grutas y cuevas, colgado del techo en grupos. Sale de noche a buscar vacas y caballos: les hace un corte chiquito con los dientes y lame unas gotas de sangre. Puede caminar y saltar en el suelo con mucha agilidad.'
  },
  {
    id: 'zorrillo',
    name: 'Zorrillo',
    sci: 'Conepatus chinga',
    more: 'Come insectos, lombrices y raíces que saca escarbando con sus uñas fuertes.',
    size: 0.55,
    hab: 'land',
    spots: [],
    wander: 12,
    walk: 0.5,
    run: 0.8,
    shy: null,
    hint: 'Caminando tranquilo por el campo. No le gusta que lo molesten.',
    note: 'Negro con dos rayas blancas en el lomo y cola peluda. Camina tranquilo porque casi nadie se le anima: si se siente en peligro levanta la cola y avisa que puede tirar un líquido de olor fortísimo.'
  },
  {
    id: 'comadreja',
    name: 'Comadreja overa',
    sci: 'Didelphis albiventris',
    more: 'Es un marsupial, como el canguro: las crías crecen en una bolsa en la panza de la madre.',
    size: 0.5,
    hab: 'land',
    spots: [],
    wander: 10,
    walk: 0.4,
    run: 0.8,
    shy: null,
    hint: 'En el monte cerca de {tapera|una casa abandonada}.',
    note: 'Animal gris con cara blanca, orejas negras y una cola larga y pelada que usa para agarrarse de las ramas. Cuando se asusta mucho, a veces se hace la muerta hasta que pasa el peligro.'
  },
  {
    id: 'coipo',
    name: 'Nutria',
    sci: 'Myocastor coypus',
    more: 'También le dicen nutria. Tiene los dientes de adelante color naranja.',
    size: 0.55,
    hab: 'perch',
    spots: [],
    hint: 'Nadando con la cabeza afuera en el arroyo y las lagunas.',
    note: 'Roedor grande de pelo marrón que vive en el agua. Nada con solo la cabeza afuera y, si se asusta, se sumerge y aparece más lejos. Come plantas de la orilla.'
  },
  {
    id: 'sapito',
    name: 'Sapito de Darwin',
    sci: 'Melanophryniscus montevidensis',
    more: 'Está en peligro: vive solo en una franja de la costa sur y este de Uruguay.',
    size: 0.25,
    hab: 'land',
    spots: [],
    wander: 3,
    walk: 0.12,
    run: 0.2,
    shy: null,
    hint: 'En el pasto húmedo de la orilla de {laguna2|una laguna grande junto al arroyo}, sobre todo del lado de {casita|una casita de pescador}. Es diminuto.',
    note: 'Sapito negro con puntitos amarillos, de apenas 2 cm. Cuando se siente amenazado se da vuelta y muestra la panza roja: ese color avisa que es venenoso.'
  },
  {
    id: 'cangrejo',
    name: 'Cangrejo de arroyo',
    sci: 'Aegla sp.',
    more: 'Solo vive en agua limpia y bien oxigenada: si está, el arroyo está sano.',
    size: 0.4,
    hab: 'perch',
    spots: [],
    hint: 'Bajo el agua, junto a piedras chatas del fondo del arroyo, cerca de donde se entra a bucear.',
    note: 'Crustáceo chiquito, marrón, que camina por el fondo entre las piedras. Si te acercás se esconde debajo de una piedra. Es parecido a un cangrejo, pero con la cola recogida debajo del cuerpo.'
  },
  {
    id: 'bandurria',
    name: 'Bandurria mora',
    sci: 'Theristicus caerulescens',
    more: 'Su grito metálico, como una trompeta oxidada, se escucha a más de un kilómetro.',
    size: 1.2,
    hab: 'perch',
    hop: {fleeD: 30},
    spots: [],
    hint: 'En grupo, en las orillas de {laguna|una laguna que no se ve desde el camino}. Su grito metálico se oye desde lejos, detrás de las lomas: seguilo.',
    note: 'Ave gris de pico largo y curvo, con un copete oscuro y patas rojizas. Anda en grupitos por bañados y pastizales húmedos buscando bichitos en el barro, y al volar grita fuerte.'
  },
  {
    id: 'chiricote',
    name: 'Chiricote',
    sci: 'Aramides cajaneus',
    more: 'Al atardecer los chiricotes cantan en coro y el monte entero se llena de sus gritos.',
    size: 0.6,
    hab: 'land',
    spots: [],
    wander: 6,
    walk: 0.5,
    run: 3,
    shy: {d: 14, v: -1},
    hint: 'Caminando escondido en el monte de la orilla del arroyo. Se lo oye mucho antes de verlo.',
    note: 'Ave de monte, parecida a una gallina de patas largas y rojas, con la cabeza y el cuello grises, el pecho rojizo, la cola negra, el pico verde amarillento y los ojos rojos. Mueve la cola corta para arriba y para abajo, y su canto ruidoso repite algo parecido a su nombre.'
  },
  {
    id: 'juanchiviro',
    name: 'Juan chiviro',
    sci: 'Cyclarhis gujanensis',
    more: 'Dicen que su canto pregunta “¿cómo te va, Juan Chiviro?”.',
    size: 0.5,
    hab: 'perch',
    hop: {fleeD: 9, roam: true},
    spots: [],
    hint: 'Escondido en la copa de un árbol del monte, cerca del arroyo. Seguí su canto y mirá para arriba.',
    note: 'Pajarito verde oliva con la cabeza gris, una ceja colorada y el pecho amarillento. Se queda quieto entre las hojas y canta una frase repetida que se reconoce enseguida.'
  },
  {
    id: 'pava',
    name: 'Pava de monte',
    sci: 'Penelope obscura',
    more: 'Mide unos 70 cm. Al amanecer hace un ruido con las alas, como un tamborileo, volando entre los árboles. Come frutos y tira las semillas lejos: así ayuda a sembrar el monte.',
    size: 1.1,
    hab: 'perch',
    hop: {fleeD: 24, slowD: 4, roam: true, fold: -1.35, wingK: 1.8},
    spots: [],
    hint: 'Al pie de la pared de piedra, abajo de la cascada, en el monte espeso: hay que entrar caminando. Acercate despacio, con la 🐢, que se espanta fácil.',
    note: 'Ave grande y oscura, del tamaño de una gallina, con la cola larga, el cuello largo y una mancha roja pelada en la garganta. Anda de a dos o en grupitos por la copa del monte, comiendo frutos como los del pindó, y grita fuerte cuando se asusta.'
  },

  {
    id: 'rana',
    name: 'Rana llorona',
    sci: 'Physalaemus biligonigerus',
    more: 'Los machos inflan una bolsa en la garganta para cantar; la hembra pone los huevos en una espuma que flota en el charco.',
    size: 0.3,
    hab: 'land',
    spots: [],
    wander: 0.6,
    walk: 0.2,
    run: 1,
    shy: {d: 4.5, v: -1},
    hides: true,
    hideMsg: '¡Plaf! La rana saltó al charco.',
    hint: 'En la orilla de los charcos de {barrial|un terreno barroso}. Su canto parece un llanto.',
    note: 'Ranita parda con manchas oscuras que vive en charcos que se llenan con la lluvia. Su canto, un “uaaa” que sube y baja, parece el llanto de un bebé o un maullido.'
  },
  {
    id: 'hormiga',
    name: 'Hormiga cortadora',
    sci: 'Acromyrmex lundii',
    more: 'No comen las hojas: las mastican para cultivar un hongo bajo tierra, y de ese hongo se alimentan.',
    size: 1.4,
    hab: 'perch',
    spots: [],
    hint: 'Seguí el caminito de tierra que cruza el pastizal cerca del camino del norte: las que van al hormiguero llevan pedacitos de hoja.',
    note: 'Hormigas que cortan hojas y las llevan en fila hasta su hormiguero, abriendo caminitos que se ven en el pasto. Las que vuelven al hormiguero cargan su pedazo de hoja; las que salen van vacías.'
  },
  {
    id: 'tejedora',
    name: 'Araña tejedora',
    sci: 'Argiope argentata',
    more: 'En el centro de la tela teje unas franjas blancas en zigzag; todavía se discute para qué sirven.',
    size: 1.0,
    hab: 'perch',
    spots: [],
    hint: 'Mirá para arriba en el árbol grande de {tapera|una casa abandonada}: hay una telaraña con la araña en el centro.',
    note: 'Araña plateada con el abdomen amarillo y negro, que teje una tela redonda grande y espera quieta en el centro, cabeza abajo, a que caiga algún insecto.'
  },
  {
    id: 'abeja',
    name: 'Avispas camoatí',
    sci: 'Polybia scutellaris',
    more: 'El nido es de “papel”: lo fabrican masticando fibras de madera. Guardan miel adentro, pero pican si se las molesta.',
    size: 1.2,
    hab: 'perch',
    spots: [],
    hint: 'Un nido gris colgando de la rama de un árbol seco cerca del camino. Cada tanto sale una nube de avispas que se ve de lejos, y se escucha el zumbido.',
    note: 'Avispas negras y chiquitas que viven en un nido redondo de papel gris colgado de una rama. Entran y salen todo el tiempo, y si alguien se acerca demasiado salen todas juntas a defenderlo.'
  },
  {
    id: 'manopelada',
    name: 'Mano pelada',
    sci: 'Procyon cancrivorus',
    more: 'Le dicen así porque tiene las manos sin pelo y muy hábiles: tantea el agua con los dedos buscando cangrejos, caracoles y ranas.',
    size: 0.8,
    hab: 'land',
    spots: [],
    wander: 3,
    walk: 0.45,
    run: 2.4,
    shy: {d: 16, v: -1},
    hint: 'Junto al agua clara de {manantial|un manantial en lo alto de la sierra}, tanteando el fondo con las manos. Sale más de noche, pero a veces se lo ve de día.',
    note: 'Pariente americano del mapache, con antifaz negro, cola anillada y patas largas. Camina por la orilla y mete las manos en el agua para buscar cangrejos, su comida preferida.'
  },
  {
    id: 'ostrero',
    name: 'Ostrero',
    sci: 'Haematopus palliatus',
    flier: 'shore',
    more: 'Mide unos 42 cm. Abre almejas y berberechos metiendo el pico como un cuchillo entre las dos valvas. Hace el nido en la arena, así que en primavera hay que caminar con cuidado.',
    size: 0.44,
    hab: 'wade',
    spots: [],
    wander: 0,
    walk: 0.5,
    run: 0,
    shy: null,
    hint: 'Caminando por la arena mojada de {playa|la playa}, donde llegan las olas. Si te acercás, se va volando y gritando.',
    note: 'Ave grande de playa, con cabeza negra, espalda marrón, panza blanca y un pico largo rojo anaranjado. Anda en parejas por la orilla buscando almejas. Su grito agudo y repetido se oye desde lejos.'
  },
  {
    id: 'gaviotin',
    name: 'Gaviotín sudamericano',
    sci: 'Sterna hirundinacea',
    more: 'Mide unos 42 cm y tiene la cola larga en forma de tijera. Come sobre todo anchoítas, unos pececitos plateados.',
    size: 0.75,
    hab: 'perch',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'Volando sobre las olas, frente a {playa|la playa}. Se queda quieto en el aire y se tira de cabeza al agua.',
    note: 'Parecido a una gaviota chica, gris clarito, con gorro negro y pico rojo. Pesca alconeando: aletea quieto en el aire mirando el agua y de golpe se zambulle de cabeza para atrapar un pez.'
  },
  {
    id: 'tucu',
    name: 'Tucu-tucu',
    sci: 'Ctenomys pearsoni',
    more: 'Mide entre 20 y 30 cm. Su nombre viene del «tucu-tucu» que se oye salir de la tierra. Está casi amenazado porque cada vez le queda menos lugar donde vivir.',
    size: 0.3,
    hab: 'perch',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'En la arena firme detrás de las dunas, cerca de {medano|un médano grande}. Buscá montoncitos de arena y escuchá un «tuc-tuc» que sale del suelo.',
    note: 'Roedor que vive casi siempre bajo tierra, en túneles que cava con las uñas y con sus dientes anaranjados. Saca la arena afuera y deja montoncitos. A veces asoma la cabeza por la boca de la cueva, pero si te ve se esconde enseguida.'
  },
  {
    id: 'lobofino',
    name: 'Lobo fino',
    sci: 'Arctocephalus australis',
    more: 'Los machos miden casi 2 m y las hembras son mucho más chicas. En Uruguay está la colonia más grande de la especie, en Isla de Lobos, frente a Punta del Este.',
    size: 1.4,
    hab: 'perch',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'Echado en las rocas de {punta|la punta de piedra}, casi tocando el agua. Acercate despacio.',
    note: 'Mamífero marino con orejitas y aletas que le sirven para caminar en las rocas. Tiene un pelo muy tupido que lo protege del frío. Descansa al sol en las piedras y, si alguien se acerca, se tira al agua.'
  },
  {
    id: 'ballena',
    name: 'Ballena franca',
    sci: 'Eubalaena australis',
    far: 1,
    more: 'Puede medir 16 m. Se reconoce por las callosidades blancas de la cabeza y por el chorro en forma de V. Desde 2013, el mar de Uruguay es santuario de ballenas y delfines.',
    size: 10,
    hab: 'air',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'Mar adentro, frente a {playa|la playa}. Mirá lejos con zoom y esperá el chorro.',
    note: 'Llega a la costa de Maldonado y Rocha entre julio y octubre para tener y criar a sus ballenatos. Sale a respirar soplando un chorro de agua, a veces levanta la cola antes de hundirse y a veces salta fuera del agua.'
  },
  {
    id: 'tortugav',
    name: 'Tortuga verde',
    sci: 'Chelonia mydas',
    more: 'Las jóvenes vienen desde muy lejos a comer algas en la costa de Rocha, como en Cerro Verde. Está en peligro en todo el mundo.',
    size: 0.5,
    hab: 'air',
    spots: [],
    wander: 0,
    walk: 0,
    run: 0,
    shy: null,
    hint: 'En el agua cerca de las rocas de {punta|la punta de piedra}. Solo se ve la cabeza cuando sale a respirar.',
    note: 'Tortuga marina de caparazón verde oliva y aletas en vez de patas. Come algas pegadas a las piedras. Cada tanto saca la cabeza para respirar y se vuelve a hundir.'
  },
  {
    id: 'puma',
    name: 'Puma',
    sci: 'Puma concolor',
    secret: true,
    high: true,
    more: 'Puede medir más de 2 m con la cola. Caza de noche y al amanecer, y recorre territorios enormes: decenas de kilómetros.',
    size: 1.2,
    hab: 'land',
    minH: 22,
    rest: 8,
    spots: [[-160, -225]],
    wander: 75,
    walk: 1.3,
    run: 8,
    shy: {d: 85, v: -1},
    hint: 'Es tan tímido que casi nadie lo ve: buscalo en lo más alto y solitario de la sierra, y acercate muy despacio.',
    note: 'El gran felino de América. Anda por las partes más altas y solitarias de la sierra, donde puede vigilar sin ser visto. Es tan tímido que casi nadie lo ve: en Uruguay se lo creía desaparecido, y solo muy de vez en cuando aparecen rastros o avistamientos en sierras lejanas.'
  }
];
const GRPN = {
  aves: ['', 'Aves'],
  mamiferos: ['', 'Mamíferos'],
  reptiles: ['', 'Reptiles'],
  anfibios: ['', 'Anfibios'],
  invertebrados: ['', 'Invertebrados']
};
// íconos simples al estilo del arte rupestre de la región
const ICP = {
  portada:
    '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
  h_arbol: '<path d="M12 21v-7M8 21h8"/><circle cx="12" cy="8.5" r="5.5"/>',
  h_palmera:
    '<path d="M12 21c.5-4 .5-8 0-12M12 9C9 6 6 6 4 7.5M12 9c3-3 6-3 8-1.5M12 9c-2-2-2.5-4.5-1.5-6M12 9c2-1.5 4.5-2.5 6.5-1"/>',
  h_arbusto:
    '<path d="M12 21v-4"/><circle cx="8" cy="13" r="3.8"/><circle cx="16" cy="13" r="3.8"/><circle cx="12" cy="8.5" r="3.8"/>',
  h_helecho:
    '<path d="M6 21C9 14 13 9 19 4M9 15.5 5.5 15M11 12.5 7.5 11M13.3 9.8 11 7M11.5 16.5l3.5.7M13.8 13.5h3.5M16 10.5l2.5-1"/>',
  h_hierba:
    '<path d="M12 21v-9M12 16c-3 0-5-1.5-5.5-4M12 16c3 0 5-1.5 5.5-4"/><circle cx="12" cy="7" r="2"/><path d="M12 5V2.5M9.5 7H7M14.5 7H17M10.3 5.3 8.6 3.6M13.7 5.3l1.7-1.7"/>',
  h_epifita: '<path d="M3 7.5h18M8 7.5V13M8 13c-2 1-3 3-3 6M8 13c2 1 3 3 3 6M16 7.5c0 3 1.5 6 0 11"/>',
  h_acuatica: '<path d="M12 3c4 5 6 8.5 6 11.5a6 6 0 0 1-12 0C6 11.5 8 8 12 3z"/>',
  h_hongo: '<path d="M3.5 12.5a8.5 6.5 0 0 1 17 0z"/><path d="M10 12.5V20h4v-7.5"/>',
  mio: '<path d="M4 4.5h7a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4z"/><path d="M13 6.5a2 2 0 0 1 2-2h5V18h-5a2 2 0 0 0-2 2"/><path d="M6.5 9h4M6.5 12h4M15.5 9h2.5"/>',
  fauna:
    '<ellipse cx="12" cy="16" rx="4.2" ry="3.4"/><circle cx="6" cy="10.5" r="1.9"/><circle cx="9.6" cy="6.6" r="1.9"/><circle cx="14.4" cy="6.6" r="1.9"/><circle cx="18" cy="10.5" r="1.9"/>',
  bichos:
    '<ellipse cx="12" cy="16" rx="4.2" ry="3.4"/><circle cx="6" cy="10.5" r="1.9"/><circle cx="9.6" cy="6.6" r="1.9"/><circle cx="14.4" cy="6.6" r="1.9"/><circle cx="18" cy="10.5" r="1.9"/>',
  fosiles:
    '<path d="M7 4a2 2 0 0 0-2 3l9 9a2 2 0 1 0 3 3 2 2 0 0 0 3-3 2 2 0 0 0-3-3L8 4a2 2 0 0 0-1 0zM4 7a2 2 0 0 0 3-3"/>',
  herbario: '<path d="M12 21V9M12 9c-4-1-7-4-7-7 3 0 6 2 7 7zM12 13c3-2 6-2 8-1-1 3-5 4-8 3"/>',
  habitantes:
    '<path d="M8 21c-2-2-3-5-3-8V9c0-1 1.5-1 1.5 0v3V4c0-1 1.6-1 1.6 0v7V3c0-1 1.6-1 1.6 0v8V4c0-1 1.6-1 1.6 0v9l1.5-2c.6-.8 2-.3 1.6.7L13 17c-.8 2-2 3-3 4z"/>',
  aves: '<path d="M5.5 12.5c2.2 2.6 6.4 2.6 9 0M14.5 12.5c1-2.6-.6-4.2 0-6.6.4-1.7 2-2.3 3.1-1.7M17.6 4.2l4 1.2M10 14.6V21M12.5 14.4l1 6.6"/>',
  mamiferos:
    '<path d="M4.5 10.5H17l2.5-3.5M19.5 7l.5-2.5M5.5 10.5 4.5 17M9 10.5V17M14 10.5V17M17 10.5l1 6.5M4.5 10.5 2.5 13"/>',
  reptiles: '<path d="M2.5 16 6 10l3.5 6 3.5-6 3.5 6 3-5h2"/><circle cx="21.2" cy="11" r=".9"/>',
  invertebrados:
    '<ellipse cx="12" cy="13" rx="2.6" ry="3.4"/><path d="M9.6 11.5 5 8.5 3.5 4M9.4 13 4 12.5 2.5 9M9.6 14.5 4.5 16.5 3.5 21M10 15.8 7 19.5M14.4 11.5l4.6-3 1.5-4.5M14.6 13l5.4-.5L21.5 9M14.4 14.5l5.1 2 1 4.5M14 15.8l3 3.7"/>',
  anfibios:
    '<path d="M12 7c3.6 0 6 2.4 6 5.4S15.4 17.5 12 17.5 6 15.4 6 12.4 8.4 7 12 7ZM9 7.6 7.5 4.8M15 7.6l1.5-2.8M7 15.5l-3.5 3M17 15.5l3.5 3M7.2 11.5 3.8 10M16.8 11.5l3.4-1.5"/><circle cx="7.6" cy="4.6" r=".9"/><circle cx="16.4" cy="4.6" r=".9"/>',
  agua: '<path d="M3.5 12c4-5 9-5 13 0-4 5-9 5-13 0Zm13 0 4-3.5v7Z"/><circle cx="7.5" cy="11.3" r=".8"/>',
  lugares: '<path d="M2 19.5 8 9.5l4 6 3-4.5 7 8.5"/><circle cx="17" cy="5.5" r="2"/>',
  logros: '<path d="M12 2.5v19M2.5 12h19M5.5 5.5l13 13M18.5 5.5l-13 13"/><circle cx="12" cy="12" r="2.5"/>',
  hallazgos:
    '<g fill="currentColor" stroke="none"><circle cx="12" cy="12.5" r="11" opacity=".16"/><circle cx="12" cy="12.5" r="8.5" opacity=".14"/><path d="M8.6 22.4C6.4 21 5.2 18.6 4.9 16L4.4 12.1C4.3 11 5.6 10.6 6.2 11.5L7.8 14.2 7.6 5.2C7.6 4 9.4 3.9 9.5 5.1L9.9 11.2 10.2 3.4C10.3 2.1 12.2 2.1 12.2 3.4L12.3 11.1 13.2 4.3C13.4 3.1 15.2 3.3 15.1 4.6L14.5 11.6 16.1 6.8C16.5 5.7 18.1 6.1 17.9 7.3L16.8 13.8C16.6 17.6 15.7 20.6 14 22.4Z"/></g>',
  peces: '<path d="M3.5 12c4-5 9-5 13 0-4 5-9 5-13 0Zm13 0 4-3.5v7Z"/><circle cx="7.5" cy="11.3" r=".8"/>',
  micro: '<circle cx="10.5" cy="10.5" r="6.5"/><circle cx="10.5" cy="10.5" r="2.2"/><path d="M15.5 15.5 21 21"/>',
  fotos: '<path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z"/>'
};
const ICON = k => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICP[k] || '') + '</svg>';
function paintIcons(root) {
  (root || document).querySelectorAll('#bookTabs button').forEach(b => (b.innerHTML = ICON(b.dataset.t)));
  (root || document).querySelectorAll('.ich[data-ic]').forEach(b => (b.innerHTML = ICON(b.dataset.ic)));
  (root || document).querySelectorAll('.ich').forEach(e => (e.innerHTML = ICON(e.dataset.ic)));
}
{
  const G = {
    tamandua: 'mamiferos',
    carpincho: 'mamiferos',
    zorro: 'mamiferos',
    mulita: 'mamiferos',
    gato: 'mamiferos',
    lobito: 'mamiferos',
    venado: 'mamiferos',
    puma: 'mamiferos',
    yacare: 'reptiles',
    yarara: 'reptiles',
    arana: 'invertebrados',
    manopelada: 'mamiferos',
    hormiga: 'invertebrados',
    tejedora: 'invertebrados',
    abeja: 'invertebrados',
    lagarto: 'reptiles',
    tortuga: 'reptiles',
    aperea: 'mamiferos',
    zorrillo: 'mamiferos',
    comadreja: 'mamiferos',
    coipo: 'mamiferos',
    sapito: 'anfibios',
    rana: 'anfibios',
    cangrejo: 'invertebrados',
    vampiro: 'mamiferos',
    tucu: 'mamiferos',
    lobofino: 'mamiferos',
    ballena: 'mamiferos',
    tortugav: 'reptiles'
  };
  SPECIES.forEach(s => (s.grp = G[s.id] || 'aves'));
}
const GOAL = SPECIES.filter(s => !s.secret);
const START = {x: 90, z: 200, h: 0};
const ROADS = [
  [
    [90, 206],
    [80, 150],
    [60, 100],
    [32, 64],
    [riverX(55) + 12, 55],
    [riverX(55) - 12, 55],
    [-32, 62],
    [-72, 82],
    [-108, 104],
    [-146, 108]
  ]
];
function roadD(x, z) {
  let best = 1e9;
  for (const R of ROADS)
    for (let i = 0; i < R.length - 1; i++) {
      const [ax, az] = R[i],
        [bx, bz] = R[i + 1],
        dx = bx - ax,
        dz = bz - az,
        l = dx * dx + dz * dz;
      let t = ((x - ax) * dx + (z - az) * dz) / l;
      t = Math.max(0, Math.min(1, t));
      const ex = ax + dx * t - x,
        ez = az + dz * t - z,
        d = ex * ex + ez * ez;
      if (d < best) best = d;
    }
  return Math.sqrt(best);
}
const MUD = [
  [BARRO.x, BARRO.z, (BARRO.r * 1.3) / 1.45],
  [86, 168, 8],
  [26, 142, 15],
  [riverX(55) + 19, 60, 9],
  [riverX(55) - 19, 50, 8],
  [-42, -18, 12],
  [150, -58, 11],
  [-130, 190, 9]
].map(p => [p[0], p[1], p[2] * 1.45]);
const SAND = [
  [118, 232, 17],
  [riverX(250) + 21, 250, 20],
  [riverX(-60) + 19, -60, 13],
  [176, -94, 11],
  [203, -131, 9],
  [-176, 140, 10]
].map(p => [p[0], p[1], p[2] * 1.45]);
function zoneAt(L, x, z, sc) {
  let m = 0;
  for (const p of L) {
    const d = Math.hypot(x - p[0], z - p[1]);
    if (d < p[2]) m = Math.max(m, 1 - ss(p[2] * 0.45, p[2], d));
  }
  if (!m) return 0;
  return Math.min(1, m * (0.7 + 0.6 * fbm(x * sc, z * sc, 2)));
}
const mudAt = (x, z) => zoneAt(MUD, x, z, 0.18),
  sandAt = (x, z) => zoneAt(SAND, x, z, 0.08);
function clearing(x, z) {
  const d = Math.abs(x - riverX(z)),
    w = riverW(z);
  return (
    roadD(x, z) < 6 ||
    (Math.abs(z - 55) < 15 && d < w + 40) ||
    (Math.abs(z + 115) < 11 && d < w + 30) ||
    (z < -122 && z > -272 && d < w * 0.5 + 8.5)
  );
}
