// ===== BUCEO =====
// ===== MICROSCOPIO: microorganismos y restos microscópicos =====
const MICRO = [
  {
    id: 'paramecio',
    macro:
      'Come bacterias y a su vez lo comen larvas y pececitos: es uno de los primeros eslabones de la cadena que termina en las espátulas y los patos de la laguna.',
    name: 'Paramecio',
    sci: 'Paramecium',
    r: 34,
    note: 'Parece una pantufla cubierta de pelitos (cilios) que mueve como remos para nadar y para arrastrar comida a su boca.'
  },
  {
    id: 'ameba',
    macro:
      'Limpia el agua comiendo bacterias y restos. En el barro quieto del fondo, donde vive la anguila criolla, hay muchísimas.',
    name: 'Ameba',
    sci: 'Amoeba',
    r: 34,
    note: 'No tiene forma fija: estira partes de su cuerpo como brazos para moverse y para envolver lo que come.'
  },
  {
    id: 'euglena',
    macro:
      'Cuando hay muchas, el agua se pone verde. Con la luz del sol fabrica oxígeno, el mismo que respiran los peces.',
    name: 'Euglena',
    sci: 'Euglena',
    r: 30,
    note: 'Es verde porque hace fotosíntesis como una planta, pero nada con una cola (flagelo) como un animal. El puntito rojo es un ojo que siente la luz.'
  },
  {
    id: 'volvox',
    macro: 'Fabrica oxígeno con la luz del sol, y lo comen las pulgas de agua y los pececitos.',
    name: 'Volvox',
    sci: 'Volvox',
    r: 44,
    note: 'Una esfera hecha de cientos de algas verdes que viven juntas y ruedan por el agua. Adentro se ven las esferas hijas.'
  },
  {
    id: 'vorticela',
    macro: 'Filtra las bacterias del agua del pozón y ayuda a que se mantenga clara para las mojarras.',
    name: 'Vorticela',
    sci: 'Vorticella',
    r: 30,
    note: 'Una campanita con un tallo que se enrosca como un resorte cuando algo la asusta. Vive pegada a plantas y piedras.'
  },
  {
    id: 'diatomea',
    macro:
      'Forma la capa resbalosa de las piedras del arroyo, la misma que la vieja del agua raspa con su boca de ventosa.',
    name: 'Diatomea',
    sci: 'Bacillariophyta',
    r: 34,
    note: 'Alga encerrada en una cajita de vidrio (sílice) con dibujos geométricos. Hay miles de formas, y producen buena parte del oxígeno del planeta.'
  },
  {
    id: 'rotifero',
    macro: 'Come algas y bacterias, y es comida de larvas de insectos y de pececitos recién nacidos.',
    name: 'Rotífero',
    sci: 'Rotifera',
    r: 30,
    note: 'Tiene en la cabeza una corona de cilios que parece dos ruedas girando: con ella nada y atrae comida. Son de los animales más chicos que existen.'
  },
  {
    id: 'dafnia',
    macro:
      'Las mojarras se la comen, y a las mojarras se las come el biguá: sin pulgas de agua, la laguna tendría menos pájaros.',
    name: 'Pulga de agua',
    sci: 'Daphnia',
    r: 34,
    note: 'Un crustáceo diminuto y transparente que nada a saltitos con sus antenas. Se le ve el corazón latiendo y el intestino lleno de algas.'
  },
  {
    id: 'hidra',
    macro: 'Caza pulgas de agua con sus tentáculos que pican, igual que sus parientes las medusas del mar.',
    name: 'Hidra',
    sci: 'Hydra',
    r: 38,
    note: 'Pariente de las medusas. Vive pegada a una planta y caza con sus tentáculos. Si se corta, cada pedazo vuelve a crecer entero.'
  },
  {
    id: 'tardigrado',
    macro:
      'Vive en el musgo húmedo junto al agua; si el musgo se seca, se seca con él y revive cuando vuelve a llover.',
    name: 'Osito de agua',
    sci: 'Tardigrada',
    r: 34,
    note: 'El tardígrado camina despacio con sus ocho patitas por el musgo. Puede sobrevivir secándose por completo, al hielo, al calor y hasta al espacio.'
  },
  {
    id: 'copepodo',
    macro: 'Es la comida favorita de los peces más chicos: muchas larvas de peces comen casi solo copépodos.',
    name: 'Copépodo',
    sci: 'Cyclops',
    r: 30,
    note: 'Un crustáceo con un solo ojo en el medio y antenas largas. Nada dando saltos y es comida para pececitos.'
  },
  {
    id: 'espirogira',
    macro: 'Los renacuajos de ranas y sapitos la comen en los charcos.',
    name: 'Espirogira',
    sci: 'Spirogyra',
    r: 50,
    note: 'Alga en filamentos con una cinta verde en espiral adentro. Forma esas nubes verdes y resbalosas de los charcos.'
  },
  {
    id: 'nematodo',
    macro:
      'Muchos comen bacterias y hongos, y así liberan nutrientes que después absorben las raíces de los árboles del monte.',
    name: 'Nematodo',
    sci: 'Nematoda',
    r: 36,
    note: 'Gusanito redondo y transparente que se retuerce en forma de S. En un puñado de tierra del monte viven miles.'
  },
  {
    id: 'colembolo',
    macro: 'Despedaza las hojas caídas y ayuda a convertirlas en tierra nueva para el monte.',
    name: 'Colémbolo',
    sci: 'Collembola',
    r: 30,
    note: 'Un bichito del suelo con un resorte debajo de la cola: cuando se asusta, salta muchas veces su tamaño. Come hojas en descomposición.'
  },
  {
    id: 'fitolito',
    macro:
      'El maíz se domesticó en México y llegó hasta acá hace miles de años: estos restos muestran que lo cultivaban o lo cocinaban en la cueva.',
    name: 'Fitolitos de maíz',
    sci: 'Zea mays (restos microscópicos)',
    r: 30,
    note: 'Cristales de sílice con forma de cruz que quedan de las plantas de maíz cuando se pudren. Encontrarlos en la cueva significa que la gente de hace miles de años ya cultivaba maíz.'
  },
  {
    id: 'almidon',
    macro:
      'Junto con el maíz, el zapallo y el poroto eran alimento de los primeros habitantes, como se descubrió en los cerritos de indios de Rocha.',
    name: 'Almidón de zapallo',
    sci: 'Cucurbita (restos microscópicos)',
    r: 26,
    note: 'Granos de almidón con una cruz de luz en el medio, de zapallo y poroto. Con el maíz, eran los cultivos de los primeros habitantes del este, como se vio en los cerritos de indios.'
  }
];
const MSITES = [
  {
    id: 'laguna',
    info: 'El plancton de la laguna alimenta toda su vida: de las pulgas de agua a las mojarras, y de ahí a las garzas, las espátulas y los biguáes.',
    link: [
      'https://www.youtube.com/results?search_query=plancton+de+agua+dulce+microscopio',
      'Videos: plancton de agua dulce'
    ],
    name: 'La laguna de las espátulas',
    sp: ['paramecio', 'dafnia', 'volvox']
  },
  {
    id: 'escondida',
    info: 'En el fondo barroso y quieto de esta laguna viven seres que se arreglan con muy poco oxígeno.',
    link: ['https://www.youtube.com/results?search_query=hidra+ameba+microscopio', 'Videos: hidras y amebas'],
    name: 'La laguna escondida',
    sp: ['ameba', 'hidra', 'euglena']
  },
  {
    id: 'arroyo',
    info: 'En el agua que corre, las algas se pegan a las piedras y forman una película que alimenta a peces e insectos.',
    link: ['https://www.youtube.com/results?search_query=diatomeas+microscopio', 'Videos: diatomeas'],
    name: 'El remanso del arroyo',
    sp: ['diatomea', 'rotifero', 'copepodo']
  },
  {
    id: 'pozon',
    info: 'La caída del agua lo llena de oxígeno: por eso hay tanta vida pegada a las piedras.',
    link: ['https://www.youtube.com/results?search_query=vorticella+microscopio', 'Videos: vorticelas'],
    name: 'El pozón de la cascada',
    sp: ['vorticela', 'diatomea']
  },
  {
    id: 'manantial',
    info: 'El agua que nace en la sierra es fría y limpia, y en el musgo de las piedras viven los ositos de agua.',
    link: [
      'https://www.youtube.com/results?search_query=tardígrado+osito+de+agua+documental',
      'Videos: el osito de agua'
    ],
    name: 'El manantial, arriba de la cascada',
    sp: ['tardigrado', 'rotifero']
  },
  {
    id: 'charco',
    info: 'Los charcos se secan y se vuelven a llenar: sus habitantes tienen trucos para esperar la próxima lluvia.',
    link: [
      'https://www.youtube.com/results?search_query=vida+en+un+charco+microscopio',
      'Videos: la vida en un charco'
    ],
    name: 'Los charcos del barrial',
    sp: ['espirogira', 'copepodo', 'euglena']
  },
  {
    id: 'monte',
    info: 'En una cucharada de suelo sano viven millones de seres diminutos. Descomponen las hojas, reciclan nutrientes, airean la tierra y ayudan a las raíces: sin esa riqueza de vida el monte no podría funcionar.',
    link: [
      'https://www.youtube.com/results?search_query=vida+en+el+suelo+microorganismos+documental',
      'Videos: la vida en el suelo'
    ],
    name: 'El suelo del monte',
    sp: ['nematodo', 'colembolo', 'tardigrado']
  },
  {
    id: 'cueva',
    info: 'Los restos microscópicos de plantas que quedan en el suelo y en las vasijas cuentan qué comía la gente que vivió acá.',
    link: [
      'https://www.youtube.com/results?search_query=cerritos+de+indios+Uruguay+arqueología',
      'Videos: cerritos de indios'
    ],
    name: 'El piso de la cueva',
    cave: true,
    sp: ['fitolito', 'almidon']
  }
];

const FISH = [
  {
    id: 'mojarrita',
    name: 'Mojarra de cola roja',
    sci: 'Hyphessobrycon luetkenii',
    hint: 'En la orilla de la laguna, entre las plantas. Cada tanto salen a mirar.',
    note: 'Mojarrita chica con las aletas rojas y una mancha oscura detrás de la cabeza. Vive escondida entre las plantas de la orilla y sale de a ratos en grupito.'
  },
  {
    id: 'madrecita',
    name: 'Madrecita',
    sci: 'Cnesterodon decemmaculatus',
    hint: 'En el agua baja de la orilla, cerca de donde te zambullís. Son muy chiquitas: acercate despacio.',
    note: 'Uno de los peces más chicos del país. Las hembras no ponen huevos: tienen a los pececitos ya formados, por eso les dicen madrecitas. Comen larvas de mosquito.'
  },
  {
    id: 'tachuela',
    name: 'Tachuela',
    sci: 'Corydoras paleatus',
    hint: 'En el fondo de arena de la quebrada, en grupito, revolviendo.',
    note: 'Pez chico de fondo, moteado, con bigotitos. Anda en grupo hozando la arena en busca de comida, y cada tanto sube rápido a tomar aire a la superficie.'
  },
  {
    id: 'bagrecito',
    name: 'Bagre cantor',
    sci: 'Pimelodella australis',
    hint: 'Entre las rocas de la cascada. Se asoma y se vuelve a esconder.',
    note: 'Bagrecito de barbillas larguísimas, más largas que su cuerpo, con las que tantea entre las piedras. Si lo sacás del agua hace un ruidito: por eso le dicen cantor.'
  },
  {
    id: 'cabeza',
    name: 'Cabeza amarga',
    sci: 'Crenicichla lepidota',
    hint: 'Quieta entre las piedras del arroyo, al acecho.',
    note: 'Cazador alargado que espera quieto entre las piedras y sale de golpe. Tiene una mancha en la cola que parece un ojo y confunde a sus enemigos.'
  },
  {
    id: 'dientudo',
    name: 'Dientudo',
    sci: 'Oligosarcus jenynsii',
    hint: 'Patrullando a media agua en el arroyo, plateado.',
    note: 'Pez plateado y ágil con la boca llena de dientes chiquitos y filosos. Caza mojarras y otros pececitos persiguiéndolos a media agua.'
  },
  {
    id: 'anual',
    name: 'Pez anual',
    sci: 'Austrolebias charrua',
    hint: 'En el agua quieta y baja, cerca del fondo.',
    note: 'Vive en charcos que se secan en verano: los adultos mueren, pero los huevos esperan enterrados en el barro hasta que vuelve el agua. El macho es azulado con rayas celestes.'
  },
  {
    id: 'mojarra',
    name: 'Mojarra',
    sci: 'Astyanax lacustris',
    hint: 'En el agua abierta, en grupo, brillando.',
    note: 'Pez chico y plateado que anda en cardúmenes. Moverse todos juntos los protege: a un depredador le cuesta elegir a uno. Comen insectos, semillas y algas.'
  },
  {
    id: 'vieja',
    name: 'Vieja del agua',
    sci: 'Hypostomus commersoni',
    hint: 'Pegada a las piedras.',
    note: 'Tiene el cuerpo cubierto de placas como una armadura y la boca como una ventosa: se pega a piedras y troncos y raspa las algas. Por eso la vas a ver quieta sobre las rocas.'
  },
  {
    id: 'bagre',
    name: 'Bagre negro',
    sci: 'Rhamdia quelen',
    hint: 'En el fondo, bajo una piedra grande.',
    note: 'Pez de fondo con bigotes (barbillas) que le sirven para sentir y "oler" la comida en la oscuridad. De día se esconde bajo las piedras y sale de noche.'
  },
  {
    id: 'castaneta',
    name: 'Castañeta',
    sci: 'Gymnogeophagus sp.',
    hint: 'De a dos, entre plantas y piedras. Se esconden si te acercás.',
    note: 'Pez de colores con líneas celestes brillantes en el cuerpo y la cara. Anda en pareja: los dos cuidan los huevos y los pichones, y algunas especies hasta los protegen dentro de la boca. Ante el peligro se meten entre las plantas y las piedras.'
  },
  {
    id: 'anguila',
    name: 'Anguila criolla',
    sci: 'Synbranchus marmoratus',
    hint: 'Solo en una laguna oscura y escondida. Vive en el barro del fondo.',
    note: 'Parece una anguila pero no lo es. Vive en el barro de lagunas y bañados y puede respirar aire: cuando el agua se seca, se entierra en el barro húmedo y espera la lluvia. Sale de su cueva para cazar y se esconde enseguida.'
  },
  {
    id: 'pejerrey',
    name: 'Pejerrey',
    sci: 'Odontesthes argentinensis',
    hint: 'En el agua clara del remanso, al este de la punta, cerca de la superficie.',
    note: 'Pez alargado y plateado con una franja brillante a lo largo del costado. Anda en cardúmenes cerca de la superficie. Es la comida preferida del lenguado.'
  },
  {
    id: 'lenguado',
    name: 'Lenguado',
    sci: 'Paralichthys orbignyanus',
    hint: 'Enterrado en la arena del fondo bajito, cerca de la playa. Buscá dos ojitos.',
    note: 'Pez chato que vive acostado sobre el fondo. De chico nada como cualquier pez, pero al crecer un ojo se le muda al otro lado de la cabeza y queda con los dos ojos arriba. Se tapa con arena y espera quieto a que pase un pejerrey.'
  },
  {
    id: 'sargo',
    name: 'Sargo',
    sci: 'Diplodus argenteus',
    hint: 'En las cuevas de las rocas más hondas de la punta, donde hay mejillones.',
    note: 'Pez plateado y alto con una mancha negra antes de la cola. Con sus dientes fuertes arranca mejillones y otros bichitos pegados a las rocas. Si te acercás, se mete en la cueva.'
  },
  {
    id: 'sarda',
    name: 'Sarda',
    sci: 'Carcharias taurus',
    hint: 'Hacia lo hondo de la punta, donde el agua es más turbia, nadando despacio a media agua cerca de las rocas.',
    note: 'Tiburón grande de la costa, también llamado tigre de arena. Nada despacio con la boca entreabierta, mostrando muchos dientes finos, y no ataca a los buzos. Para flotar sin esfuerzo traga aire en la superficie y lo guarda en el estómago. Está en peligro crítico de extinción.'
  },
  {
    id: 'tararira',
    name: 'Tararira',
    sci: 'Hoplias malabaricus',
    hint: 'Quieta entre las plantas de una laguna.',
    note: 'Cazadora de emboscada: se queda quieta entre las plantas, camuflada, y ataca de golpe a otros peces y ranas. Tiene dientes filosos y aguanta aguas con poco oxígeno.'
  }
];
const DIVES = [
  {
    id: 'cascada',
    vis: 7,
    mapOff: [-58, 10],
    name: 'La cascada y la quebrada',
    river: true,
    cx: riverX(-250),
    cz: -250,
    note: 'Pozo hondo al pie de la caída y agua clara entre piedras. Vi un lobito nadando.',
    fog: 0x2f6a6e,
    kinds: ['mojarra', 'vieja', 'bagre', 'foam', 'lobito', 'cangrejo', 'cuevas', 'tachuela', 'bagrecito']
  },
  {
    id: 'medio',
    vis: 5,
    mapOff: [0, -48],
    name: 'El remanso del arroyo',
    river: true,
    cx: riverX(18),
    cz: 18,
    note: 'Un remanso: el arroyo se ensancha y el agua se calma, con plantas y piedras. Hay peces de colores escondidos.',
    fog: 0x3a6e62,
    kinds: ['mojarra', 'castaneta', 'bagre', 'plants', 'cangrejo', 'cabeza', 'dientudo']
  },
  {
    id: 'laguna2',
    vis: 3.5,
    name: 'La laguna de las espátulas',
    cx: LAG2.x,
    cz: LAG2.z,
    note: 'Laguna con muchas plantas. Hay que mirar bien entre ellas.',
    fog: 0x4b6a3c,
    kinds: [
      'tararira',
      'mojarra',
      'castaneta',
      'patos',
      'carpincho',
      'plants',
      'bigua',
      'mojarrita',
      'madrecita',
      'turbio'
    ]
  },
  {
    id: 'escondida',
    vis: 3,
    name: 'La laguna escondida',
    cx: 190,
    cz: -110,
    note: 'Laguna oscura entre cerros. Algo grande se mueve en el fondo, y algo largo vive en el barro.',
    fog: 0x24463e,
    kinds: ['bagre', 'mojarra', 'yacare', 'anguila', 'bigua', 'espesura', 'mojarrita', 'madrecita', 'turbio']
  },
  {
    id: 'punta',
    vis: 12,
    sea: true,
    name: 'La punta de piedra',
    cx: PUNTA.x + 24,
    cz: COASTZ(PUNTA.x + 24) + 14,
    note: 'Agua clara en el remanso, al este de la punta; más turbia hacia lo hondo. Rocas con algas, mejillones y cuevas.',
    fog: 0x3f9aa2,
    kinds: ['arrecife'],
    visAt: (x, z) => {
      const e = ss(PUNTA.x - 4, PUNTA.x + 30, x),
        tip = ss(COASTZ(x) + 16, COASTZ(x) + 42, z),
        w = ss(PUNTA.x - 6, PUNTA.x - 34, x);
      return mix(mix(9, 15, e) * (1 - 0.3 * tip), 3, w);
    },
    fogAt: (x, z) => {
      const e = ss(PUNTA.x - 4, PUNTA.x + 30, x),
        tip = ss(COASTZ(x) + 16, COASTZ(x) + 42, z),
        w = ss(PUNTA.x - 6, PUNTA.x - 34, x);
      return new THREE.Color(0x3d6e6a)
        .lerp(new THREE.Color(0x45a5ac), e * (1 - 0.6 * tip))
        .lerp(new THREE.Color(0x6b6a4a), w);
    }
  },
  {
    id: 'manantial',
    vis: 9,
    name: 'El manantial, arriba de la cascada',
    wl: 25.6,
    pool: 7.6,
    calm: true,
    cx: MPOOL.x,
    cz: MPOOL.z,
    note: 'Agua fría y transparente que nace de la sierra. En el fondo quieto nadan unos pececitos de colores.',
    fog: 0x5fa6a8,
    kinds: ['anual']
  }
];
const DIVE = {on: false, scene: null, d: null, cache: {}, pos: new THREE.Vector3(), air: 40, ents: [], near: null};
SAVE.fish = SAVE.fish || {};
SAVE.dives = SAVE.dives || {};
// anclas en las dos orillas, cada una con su piedra parada pintada
window.SIGNST = [];
const okBank = (x, z, b = 0) => {
  const h = H(x, z);
  return h > b + 0.2 && h < b + 6 && slopeAt(x, z) < 0.45 && !hitObs(x, z, 2.5);
};
for (const d of DIVES) {
  d.anchors = [];
  d.ribbons = [];
  for (const side of [-1, 1]) {
    let best = null;
    if (d.river) {
      for (let r = 0; r < 34 && !best; r += 1.5)
        for (const dz of [0, -4, 4, -8, 8, -12, 12]) {
          const z = d.cz + dz,
            x = riverX(z) + side * (riverW(z) * 0.5 + 3 + r);
          if (okBank(x, z)) {
            best = [x, z];
            break;
          }
        }
    } else {
      const a0 = side > 0 ? 0 : Math.PI,
        b = d.wl || 0;
      for (let r = d.pool ? d.pool + 1 : 5; r < 46 && !best; r += d.pool ? 1 : 2)
        for (let k = 0; k < 10; k++) {
          const a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.3,
            x = d.cx + Math.cos(a) * r,
            z = d.cz + Math.sin(a) * r;
          if (okBank(x, z, b)) {
            best = [x, z];
            break;
          }
        }
    }
    if (!best) continue;
    d.anchors.push(best);
    const ax = best[0],
      az = best[1],
      tx = d.river ? riverX(az) : d.cx,
      tz = d.river ? az : d.cz,
      ux = tx - ax,
      uz = tz - az,
      ul = Math.hypot(ux, uz) || 1,
      mx = ax - (ux / ul) * 0.6,
      mz = az - (uz / ul) * 0.6,
      mh = Math.max(H(mx, mz), (d.wl || 0) - 0.05),
      g = new THREE.Group();
    g.position.set(mx, mh, mz);
    scene.add(g);
    g.add(standStone('buceo', 1));
    stoneBase(g, 1);
    SIGNST.push(g);
    g.rotation.y = Math.atan2(-ux, -uz);
  }
  if (!d.anchors.length) d.anchors.push([d.cx + 10, d.cz]);
  d.ax = d.anchors[0][0];
  d.az = d.anchors[0][1];
}

{
  // piedras sumergidas que separan el pozo del borde de la cascada
  const rk = M(0x5f6a5c, 0.95, {flatShading: true}),
    rg = jitter(new THREE.DodecahedronGeometry(1, 1), 0.35),
    z0 = -277.5;
  for (let x = riverX(z0) - riverW(z0) * 0.6; x <= riverX(z0) + riverW(z0) * 0.6; x += 0.9) {
    const z = z0 + (Math.random() - 0.5) * 1.6,
      hb = H(x, z);
    if (hb > 25.3) continue;
    const s = 0.55 + Math.random() * 0.35,
      m = new THREE.Mesh(rg, rk);
    m.position.set(x, Math.min(hb + s * 0.5, 25.6 - 0.25 - s * 0.45), z);
    m.scale.set(s, s * 0.8, s);
    m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    scene.add(m);
  }
}
{
  // pastos delicados alrededor del manantial
  const g1 = bladeGeo(16, 0.45, 0.008, 0.55, 0.35, rnd),
    pts = [];
  for (let t = 0; t < 4000 && pts.length < 420; t++) {
    const a = rnd() * 6.28,
      r = MPOOL.r + rnd() * 7,
      x = MPOOL.x + Math.cos(a) * r,
      z = MPOOL.z + Math.sin(a) * r,
      h = H(x, z);
    if (h < MPOOL.wl + 0.02 || h > MPOOL.wl + 2.2 || slopeAt(x, z) > 0.8) continue;
    pts.push([x, z, h]);
  }
  const pm = new THREE.InstancedMesh(g1, M(0xffffff, 0.8), pts.length);
  pts.forEach((p, i) => {
    const sc = 0.7 + rnd() * 0.7;
    dummy.position.set(p[0], p[2] - 0.02, p[1]);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    pm.setMatrixAt(i, dummy.matrix);
    tmpC.setRGB(0.42 + rnd() * 0.12, 0.62 + rnd() * 0.1, 0.3);
    pm.setColorAt(i, tmpC);
  });
  pm.instanceMatrix.needsUpdate = true;
  pm.instanceColor.needsUpdate = true;
  scene.add(pm);
}