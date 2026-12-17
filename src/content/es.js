// Texto en español del libro-juego. *cursiva* se muestra con énfasis. El diálogo va con «–».
import lessons from './lessons/es.js'
import journal from './journal/es.js'
import bridges from './bridges/es.js'

export default {
  title: 'Blues y duende',
  subtitle: 'Un libro-juego sobre el amor',
  tagline: 'Dos ríos, una guitarra y doce latidos del corazón.',
  intro: 'Johnny tiene veintidós años y toca un blues tan lento como el Misisipi. Cruza el océano para aprender flamenco y lo que encuentra es a Esme: una cantaora de Triana que monta a caballo, fuma, se ríe a carcajadas y no perdona una mentira. Tú eliges, tiras los dados y aprendes el compás; el amor hace el resto.',
  mapIntro: 'Andalucía dibujada a tinta. Los lugares salen de la niebla uno a uno mientras avanza la historia. En una esquina del mapa, pequeño y lejano, corre el otro río.',

  chapters: {
    1: 'El delta',
    2: 'Málaga',
    3: 'Triana',
    4: 'Lecciones en el patio',
    5: 'Veintiún días',
    6: 'El estuche vacío',
    7: 'Corral de la Luna'
  },

  pov: { j: 'Johnny', e: 'Esme' },

  locations: {
    delta: { name: 'El delta del Misisipi', desc: 'Clarksdale. El porche de la abuela Lupe, los grillos y un río que corre despacio, como un blues en mi.' },
    malaga: { name: 'El puerto de Málaga', desc: 'Sal, jazmín, humo de sardinas y una luz que corta los ojos.' },
    theatre: { name: 'El teatrillo', desc: 'Un escenario del tamaño de una cocina, suelo de madera y tres bailaoras que cuentan en voz alta.' },
    road: { name: 'La carretera de Antequera', desc: 'Olivos hasta el horizonte y pueblos blancos tendidos en las lomas como ropa al sol.' },
    campo: { name: 'El cortijo del tío Antonio', desc: 'Lomas doradas, olor a miel y un atardecer que no tiene prisa.' },
    alameda: { name: 'Alameda de Hércules', desc: 'Columnas, bares, guitarras hasta tarde y sombras que no siempre son inofensivas.' },
    jueves: { name: 'El mercadillo de El Jueves', desc: 'El desván de toda Sevilla, sacado a la calle Feria cada jueves.' },
    triana: { name: 'El patio de los Montoya', desc: 'Azulejos, claveles en macetas, un limonero y una guitarra en cada silla.' },
    river: { name: 'El puente de Triana', desc: 'Círculos de hierro sobre el Guadalquivir. Aquí fuma Esme cuando piensa.' },
    corral: { name: 'Corral de la Luna', desc: 'Un viejo corral con tres pisos de galerías de madera y el cielo por techo.' }
  },

  items: {
    guitar: { name: 'La guitarra de Johnny', desc: 'De una casa de empeños de Memphis. Una grieta sobre la boca: la abuela Lupe dice que por ahí sale la voz.' },
    medal: { name: 'La medalla de la abuela Lupe', desc: 'Una Virgen de Guadalupe de plata, todavía tibia de otro cuello.' },
    letter: { name: 'La carta de Rafa', desc: 'Doblada en cuatro: «a don Joaquín Montoya, Triana».' },
    cejilla: { name: 'La cejilla de Rafa', desc: 'Una *cejilla* de madera. Con ella la guitarra se afina a la voz, y no al revés.' },
    fatherguitar: { name: 'La guitarra blanca', desc: 'De ciprés, de los años sesenta. Del padre de Esme. Suena a risa entre lágrimas.' },
    carnation: { name: 'Clavel rojo', desc: 'Esme te lo puso detrás de la oreja. Lo guardas prensado entre las páginas del diario.' },
    fan: { name: 'Abanico de golondrinas', desc: 'Comprado a la salida del Corral de la Luna. Espera su momento.' }
  },

  unlocks: {
    falseta: { name: 'La falseta de Rafa', desc: 'Una melodía malagueña que el pulgar recuerda solo. +1 a Pulgar.' },
    palmas: { name: 'Palmas', desc: 'Sordas y claras, las manos como un tambor. +1 a Compás.' },
    golpe: { name: 'Golpe', desc: 'Un toque en la tapa justo en el acento. +1 a Rasgueado.' },
    alzapua: { name: 'Alzapúa', desc: 'El pulgar como un péndulo: abajo, arriba, abajo. +1 a Pulgar.' },
    tremolo: { name: 'Trémolo', desc: 'Cuatro dedos que suenan como lluvia sobre las tejas. +1 a Picado.' },
    llamada: { name: 'Llamada', desc: 'Un acorde que le dice a la cantaora «ahora». +1 a Compás.' },
    pena: { name: 'Pena negra', desc: 'El sitio donde el blues y la siguiriya se reconocen. +1 a Duende.' },
    bluesbulerias: { name: 'Blues por bulerías', desc: 'Algo que nadie había tocado antes que tú. +1 a Duende.' },
    master: { name: 'Tocaor', desc: 'Todas las técnicas en nivel 3. Ya no tocas: acompañas. +1 a todo.' }
  },

  endings: {
    duende: { title: 'Blues y duende', short: 'Cuando llega el duende, nadie pregunta qué es.' },
    promise: { title: 'La promesa', short: 'El océano es ancho, pero no más que un «ven».' },
    friends: { title: 'Dos guitarras, un puente', short: 'La música lo dijo todo. Las palabras quedaron para el próximo compás.' },
    lesson: { title: 'El compás perdona', short: 'Un tiempo perdido no es el final. El círculo vuelve.' }
  },

  hub: {
    title: 'Veintiún días',
    text: [
      'En la nevera Esme pega una hoja con *21 días* escrito con pintalabios. Cada mañana tacha un día, fuma y no dice nada, que es más temible que si gritara.',
      'Veintiún días son muchos si los cuentas y nada si los vives. Sevilla se abre ante Johnny como un abanico: el puente, el patio, el campo, el escenario, la plaza. No llegará a todo. Elige al menos tres lugares. Cada uno es una lección, una conversación o un paso hacia ella.'
    ],
    // after the first place: only the call to choose (the fridge and the fan are told once)
    textAgain: ['Elige al menos tres lugares. Cada uno es una lección, una conversación o un paso adelante.'],
    options: {
      river: 'Picado en el puente al atardecer',
      triana: 'Domingo: bulerías en el patio de los Montoya',
      campo: 'Los dos sobre Canela, camino del campo',
      corral: 'Ver el escenario antes de que él te vea a ti',
      alameda: 'Viernes por la noche: rumba en la Alameda'
    },
    exit: 'La última hoja de la nevera…',
    need: '{n} más'
  },

  perform: {
    title: 'Corral de la Luna, diez de la noche',
    intro: 'Tres cantes, tres tiradas de dados. Antes de cada una puedes tocar el compás con tus propias manos. Si aciertas al menos el 70% de los acentos, ganas +2: el público nota cuándo se toca de verdad.',
    rounds: { solea: 'Primero: soleá', alegrias: 'Segundo: alegrías', bulerias: 'Tercero: bulerías' },
    ok: 'El «¡olé!» rueda por las galerías como una piedra escaleras abajo.',
    ko: 'Por un instante los dedos se quedan detrás del corazón…',
    live: 'Tócalo en directo (+2)',
    finish: 'El último acorde'
  },

  nodes: {
    start: {
      title: 'El porche',
      text: [
        'Clarksdale, Misisipi. En agosto el calor aquí no cae: cuelga, como una sábana mojada tendida entre el cielo y el maíz. Detrás de los campos el río corre tan despacio que uno pensaría que ha dejado de escuchar.',
        'Johnny Coleman tiene veintidós años y lleva doce tocando blues. Lo toca en el porche de su abuela Lupe, con una guitarra vieja de una casa de empeños de Memphis y una grieta sobre la boca que ningún luthier ha conseguido cerrar. La abuela Lupe dice que la grieta es por donde sale la voz.',
        'Una tarde pone en el tocadiscos un disco traído de Sonora hace medio siglo. Del chisporroteo sale una guitarra que llora y baila a la vez, como un hombre que se ríe en su propio entierro. Johnny deja de respirar.',
        '– *Eso es flamenco, mijo.* Tiene duende.',
        '– ¿Qué es el duende, abuela?',
        'Ella se encoge de hombros como se encoge el cielo antes de una tormenta.',
        '– Cuando lo oigas, no preguntarás.',
        'Tres meses después el billete a Málaga está sobre la mesa de la cocina, sujeto con el salero. Esta noche es la última.'
      ],
      choices: {
        a: 'Quedarte con la abuela Lupe: tiene algo que darte',
        b: 'Tocar tu último blues en el bar para tener dinero para el viaje'
      }
    },

    arrive: {
      title: 'Sal y jazmín',
      text: [
        'Málaga lo recibe con una luz blanca que corta los ojos. El mar aquí no es como el río de casa: no corre, respira. Las palmeras del paseo se mecen como hombres después de una boda, y el aire huele a sal, a gasoil y a algo dulce que Johnny no sabe nombrar hasta que ve a la mujer que vende *biznagas*: cientos de flores de jazmín clavadas en un cardo seco, como estrellas en una aguja.',
        'Su español es el de la abuela Lupe: de cocina, mexicano, con palabras para los frijoles y para los rezos. Aquí la gente habla rápido, se traga las últimas sílabas como pipas y se ríe con todo el cuerpo. Johnny entiende una palabra de cada cinco y les sonríe a las otras cuatro.',
        'Y entonces la oye. Por la puerta lateral de un teatrillo junto a la plaza de la Merced se derrama una guitarra: un pulgar rápido, acordes que bajan como una escalera hacia el mar. La menor, sol, fa, mi. El corazón le da un vuelco y luego vuelve, pero en otro compás.',
        'En la playa unos pescadores asan sardinas en espetos sobre brasas de olivo. El humo sube sin prisa.'
      ],
      choices: {
        a: 'Seguir el sonido, ahora mismo',
        b: 'Comer primero unos *espetos* con los pescadores y preguntarles por el teatro'
      }
    },

    theatre: {
      title: 'Rafa y las tres bailaoras',
      text: [
        'El escenario es del tamaño de una cocina. Las tablas están gastadas por mil tacones. En una silla en el centro hay un hombre flaco de barba canosa y dedos como raíces de olivo: Rafael Heredia, Rafa para todos. A su alrededor ensayan tres bailaoras entre un polvo que brilla en el foco: Lola, la de la falda roja; Carmen, que cuenta en voz alta; y Rocío, la más joven, que sonríe incluso cuando se equivoca.',
        'La música se para. Seis ojos y una guitarra se vuelven hacia la puerta, donde un muchacho americano muy alto espera con un estuche en la mano y cara de haber entrado en una iglesia ajena.',
        '– *¿Y tú qué? ¿Turista?*',
        'Johnny junta las palabras de la abuela Lupe como monedas sueltas del bolsillo.',
        '– *Soy guitarrista. Quiero aprender.*',
        'Rafa levanta una ceja, despacio, como un telón. Luego señala la silla vacía a su lado.',
        '– *Toca algo. Lo tuyo.*'
      ],
      choices: {
        a: 'Tocar tu blues más triste, con todo lo que llevas dentro',
        b: 'Reconocer que no sabes nada y pedirle que te enseñe'
      }
    },

    theatre_ok: {
      title: 'Eso tiene pena',
      text: [
        'Johnny cierra los ojos y toca el blues que la abuela Lupe tararea cuando friega los platos. Estira la cuerda hasta que gime como la puerta de una casa vieja. Cuando para, en el teatro hay tanto silencio que se oye caer el polvo.',
        'Rafa enciende un cigarro sin prisa y mira largo rato la grieta sobre la boca de la guitarra.',
        '– *Eso tiene pena* – dice al fin.',
        'Lola da dos golpes con el tacón. Más tarde Johnny sabrá que es el mayor elogio que puede recibir en esta ciudad un hombre que no ha nacido en ella.',
        '– Mañana a las diez – dice Rafa –. Te enseño malagueñas. El cante de este puerto. Todo lo que se va de aquí se lo lleva consigo.'
      ],
      choices: { a: 'A la primera clase' }
    },

    theatre_ko: {
      title: 'Manos de americano',
      text: [
        'Johnny se sienta y lo intenta. Sus dedos buscan algo que nunca han visto y vagan como un forastero sin mapa. Carmen se ríe tapándose la boca, Lola pone los ojos en el techo. Pero Rocío empieza a dar palmas bajito, a compás, y de pronto la cosa echa a andar: no bien, pero anda.',
        'Rafa escucha, luego le coge la mano y se la da la vuelta como a un pescado en el mercado, con la palma hacia arriba.',
        '– *Manos de americano.* – Luego le da con un dedo en el pecho, justo encima del corazón –. *Pero aquí hay algo.*',
        '– Mañana a las diez. Malagueñas. Y trae café. Dos azucarillos, ni uno más, o te vas.'
      ],
      choices: { a: 'A la primera clase' }
    },

    rafa: {
      title: 'El reloj llamado compás',
      text: [
        'Durante tres semanas Johnny lleva café con dos azucarillos, toca hasta que las yemas se le agrietan como el barro y aprende que el flamenco no es una melodía sino un reloj. *Compás.* Todo se cuenta. Todo vuelve al acento, como los pájaros vuelven al tejado donde nacieron.',
        'Rafa le enseña malagueñas: el tres por cuatro del *abandolao*, el pulgar que lleva la melodía por los bordones y la cadencia que cae a mi como el sol cae al mar: sin remedio, y con belleza. Por las tardes las bailaoras le hacen tocar sevillanas para sus ensayos. Lola dice que toca «como un vaquero a caballo». Rocío dice que va mejorando. Las dos tienen razón.',
        'La última semana Rafa apoya la guitarra en la rodilla y pregunta:',
        '– *¿Qué quieres? ¿Ritmo o dedos?* Las dos cosas a la vez no se aprenden. Las dos a la vez se viven, pero más tarde.'
      ],
      choices: {
        a: 'Ritmo: tocar para las bailaoras hasta que el compás se te meta en la sangre',
        b: 'Dedos: solo en la azotea, despacio, el pulgar y la melodía',
        c: 'Tocarle a Rafa su propia falseta, nota a nota, sin un error'
      }
    },

    rafa_letter: {
      title: 'Una carta para Triana',
      text: [
        'La última noche Rafa lo lleva al muelle. Los barcos brillan como grandes farolillos que alguien dejó encendidos y se olvidó de volver. Rafa saca del bolsillo una hoja doblada en cuatro y una pequeña *cejilla* de madera.',
        '– En Sevilla, en Triana, vive el viejo Joaquín Montoya. El mejor *tocaor* que he conocido. Ya le tiemblan las manos, pero los oídos no. Si alguien puede enseñarle soleá a un americano, es él.',
        'Johnny coge la carta como si estuviera viva.',
        'Rafa mira el mar un buen rato y luego, por primera vez desde que se conocen, sonríe con toda la cara.',
        '– Tiene una nieta. *Canta como una tormenta.* – Pausa. Humo –. Cuidado, *americano*. En Andalucía las tormentas llegan sin nubes.'
      ],
      choices: { a: 'El autobús a Sevilla sale a las ocho' }
    },

    bus: {
      title: 'Los olivos',
      text: [
        'El autobús resopla subiendo las curvas y luego baja a un mar de olivos. Las hileras llegan hasta el horizonte y más allá, las hojas plateadas por un lado y oscuras por el otro, de modo que cuando sopla el viento lomas enteras parecen darse la vuelta. Los pueblos blancos cuelgan de las laderas como ropa olvidada por gigantes.',
        'Junto a Johnny va una anciana con pañuelo negro y una cesta de huevos en el regazo. Mira su estuche, luego a él, luego otra vez el estuche.',
        '– *¿Flamenco?*',
        '– *Aprendiendo.*',
        'Ella se ríe con tres dientes y se pone a contar: de su hijo en Barcelona, de su marido, que cantaba fandangos mejor que nadie pero solo borracho, y de los ladrones de la Alameda, que «le robaron los zapatos al alcalde con el alcalde dentro».',
        'La guitarra descansa sobre sus rodillas como un animal dormido. Le pican los dedos.'
      ],
      choices: {
        a: 'Hablar con la señora todo el camino, con todas tus palabras',
        b: 'Tocar picado en silencio sobre el mástil, a través del estuche'
      }
    },

    esme_morning: {
      title: 'Esme',
      text: [
        'Me llamo Esmeralda Montoya, pero así solo me llaman la policía y mamá, cuando estaba. Para todos los demás soy Esme. Y esta mañana estoy enfadada con el mundo entero.',
        'Saco a Canela a la orilla del Guadalquivir antes de que salga el sol y la dejo galopar hasta que el viento me sople la locura de la cabeza. No me la sopla. Nunca me la sopla, pero por lo menos me la despeina.',
        'Mi primo Curro, que lleva diez años tocándome, se ha ido a Madrid con un contrato de disco. Sin despedirse. Con una nota pegada en la nevera que dice *Perdóname, prima*. La quemé en el fogón y luego me arrepentí, porque quería quemarla otra vez.',
        'Dentro de cuatro semanas canto en el Corral de la Luna, y doña Remedios lo dejó claro: *sin guitarrista, no hay concierto.* Al abuelo le tiemblan las manos. No se lo puedo pedir, y él diría que sí, y por eso precisamente no puedo.',
        'Me paro en el puente, enciendo un cigarro y suelto el humo sobre el río. *Un guitarrista.* De algún sitio tiene que caer. Y me río tan fuerte que un pescador se da la vuelta, porque nada cae de ninguna parte. Salvo la lluvia. Y los tontos.'
      ],
      choices: {
        a: 'Cocinar para el abuelo y por la noche bajar a la Alameda a por tabaco',
        b: 'Por la noche, recorrer los bares de la Alameda buscando un guitarrista'
      }
    },

    alley: {
      title: 'Alameda, medianoche',
      text: [
        'Johnny se pierde. La dirección de Rafa está «en Triana, al otro lado del río», pero en Sevilla las calles son torcidas como la letra de un enamorado y los naranjos se parecen como hermanos. La luz de los bares se queda atrás, luego la música. El callejón en el que entra es estrecho, sin farolas, y huele a gatos y a jazmín.',
        'Tres sombras se despegan de la pared, como si la pared las hubiera parido. El más alto sostiene una navaja en la mano izquierda, ligera, como una pluma con la que va a firmar algo.',
        '– *Eh, americano. Bonita guitarra.*',
        'Los otros dos, uno bajito y uno gordo, se colocan detrás de él sin prisa. La gente que no tiene prisa es la más peligrosa.',
        '– *La guitarra y la cartera, y aquí no ha pasado nada.*',
        'El corazón de Johnny late en un compás que nadie ha inventado: rápido, desigual, con acento en cada golpe.'
      ],
      choices: {
        a: 'Hablar, con el español de la abuela Lupe, tranquilo y sonriendo',
        b: 'Abrir el estuche y tocar algo que los detenga',
        c: 'Agarrar el estuche y no soltarlo por nada del mundo'
      }
    },

    alley_talk: {
      title: 'Las palabras ganan tiempo',
      text: [
        'Johnny habla. De su abuela de Sonora, del río que corre despacio, de la grieta sobre la boca de la guitarra, de Rafa y las tres bailaoras. La voz no le tiembla, aunque las rodillas tiemblan por ella.',
        'El zurdo, al que los otros llaman el Zurdo, se ríe, pero la navaja se queda en su mano como una pregunta que nadie tiene prisa por contestar.',
        '– *¿Soleá? ¿Tú?*',
        'El bajito suelta una risita. Por un momento solo son cuatro hombres en un callejón escuchando una historia. Luego el Zurdo suspira, como quien lamenta tener que trabajar.',
        '– Bonito cuento, *americano*. Pero la guitarra me la llevo.',
        'Y entonces, al fondo del callejón, suenan herraduras sobre el empedrado.'
      ],
      choices: { a: '¿Qué ha sido eso?' }
    },

    alley_grab: {
      title: 'Tira y afloja',
      text: [
        'El Zurdo agarra el estuche. Johnny no lo suelta. El bajito le mete la mano en el bolsillo con gracia de carterista y desaparece en la oscuridad con la cartera: cuarenta euros dentro y una foto de la abuela Lupe riéndose en el porche.',
        '– *¡Suelta, idiota!*',
        'La navaja brilla sin acercarse: solo avisa, como avisa el trueno. El estuche cruje entre los dos como una cuerda de la que tiran dos niños, y ninguno quiere ser el primero en soltar.',
        'Y entonces, al fondo del callejón, una risa. Fuerte, ronca, de mujer, de esas que no sabes si te dan miedo o ganas de reírte con ella. Y un repiqueteo de cascos.'
      ],
      choices: { a: '¿Quién se ríe?' }
    },

    rescue: {
      title: 'Esme sobre Canela',
      text: [
        'Estoy comprándole tabaco al viejo Paco cuando oigo la voz del Zurdo. Lo conozco desde chicos: roba a los turistas y luego llora a su madre, con el mismo talento para las dos cosas. Giro a Canela hacia el callejón.',
        'Dentro veo a un muchacho alto y rubio abrazado a un estuche de guitarra como a un bebé. Americano: se le nota en los zapatos, y en que está en un callejón oscuro a medianoche como si el mundo fuera un buen sitio. El Zurdo, el Tato y el Gordo lo rodean como perros alrededor de un hueso que todavía no saben cómo comerse.',
        'Me río a carcajadas, porque es lo más gracioso que he visto en toda la semana: tres ladrones y un tonto que antes se muere que soltar su guitarra.',
        'Luego dejo de reírme. La guitarra. Este tonto tiene una guitarra.'
      ],
      choices: {
        a: 'Lanzar a Canela al galope directamente contra ellos',
        b: 'Gritarle al Zurdo que mañana se lo cuentas todo a su madre'
      }
    },

    rescue_ok: {
      title: 'Tres sombras huyen',
      text: [
        'Canela entra en el callejón como una ola negra. Las herraduras sacan chispas del empedrado, se levanta de manos contra la luna y relincha de tal manera que las ventanas se van encendiendo una tras otra. El Gordo cae de espaldas en una maceta de geranios, el Tato sale corriendo sin mirar atrás y el Zurdo me mira como si yo fuera el mismísimo diablo montado en una yegua.',
        '– *¡Esmeralda! ¡Que no es pa’ tanto!*',
        '– Vete con tu madre, Zurdo. Y devuelve la cartera.',
        'La cartera cae al empedrado como un ala cortada. El Zurdo desaparece. El americano se queda con la boca abierta y el estuche apretado contra el pecho. Si no fuera tan alto, diría que parece un perrito perdido. Es alto. Lo sigue pareciendo.'
      ],
      choices: { a: 'Bajarte del caballo' }
    },

    rescue_hard: {
      title: 'Caída, pero no vencida',
      text: [
        'Canela entra en el callejón, pero la oscuridad la asusta y se levanta de golpe. Salgo volando de la silla. El empedrado me recibe como un viejo enemigo. El tobillo me cruje como una ramita seca bajo un pie.',
        'El Zurdo se ríe y viene hacia mí. Y entonces el americano, el tonto, levanta el estuche como un garrote y se lo descarga en el hombro. El Tato y el Gordo se miran. Nadie les ha pagado por esto. Los tres se derriten en la oscuridad.',
        'El americano se arrodilla a mi lado. La grieta de su guitarra es más grande que antes; la veo a la luz de la luna.',
        '– *¿Estás… bien?*',
        'Su español es gracioso: mexicano, blando, con acento de vaquero de película. Maldigo en caló, me río y lloro de dolor, las tres cosas a la vez. Él espera a que termine. Luego me tiende la mano.'
      ],
      choices: { a: 'Levantarte' }
    },

    meet: {
      title: 'Esmeralda Montoya',
      text: [
        'Tiene el pelo negro hasta la cintura, un clavel rojo detrás de la oreja y unos aros tan grandes como pulseras. Huele a tabaco, a caballo y a azahar. Cuando se ríe de su acento, alguien abre una ventana de un tercero y les grita que se callen, y ella le contesta algo de lo que Johnny solo entiende la palabra «madre».',
        '– *Me llamo Esmeralda.* – Luego, más bajo, como un secreto que no lo es –: Esme. *Y tú eres tonto.*',
        'En inglés, con acento de película antigua: – *Brave… but stupid. Why you no give guitar?*',
        'Johnny no sabe qué contestar, así que saca la carta arrugada de Rafa.',
        '– Busco a don Joaquín Montoya. Triana.',
        'Ella lee la dirección. Lo mira a él. Otra vez la dirección. Y se ríe tan fuerte que Canela resopla de vergüenza.',
        '– *¡Es mi abuelo!* – Se da una palmada en la frente –. Rafa. El viejo zorro. Claro que lo sabía.'
      ],
      choices: {
        a: 'Cruzar el puente a su lado escuchándola cantar bajito para sí misma',
        b: 'Darle la carta para que se la lea ella a su abuelo'
      }
    },

    first_night: {
      title: 'Brandy, humo y blues',
      text: [
        'Nuestro patio huele a losa mojada y a flor de limonero. El abuelo Joaquín lee la carta de Rafa bajo la lámpara, refunfuña y bebe de su copa. Le sirvo al americano un brandy, que se bebe como si fuera agua y luego tose diez minutos. Enciendo un cigarro. Le debo de parecer graciosa. Él a mí también. Eso es algo en común.',
        '– *Toca* – dice el abuelo.',
        'Y Johnny toca. No flamenco. Esa cosa suya del río, lenta y pesada, con notas que se doblan como un sauce sobre el agua. El abuelo escucha con los ojos abiertos, lo cual es mucho, porque a los guitarristas los escucha con los ojos cerrados para no llevarse un disgusto. Luego dice algo que no le oía decir desde el entierro de papá:',
        '– *Este niño tiene pena negra.*',
        'Algo se me aprieta en el pecho como una cuerda que alguien afina demasiado alto. No me gusta. O me gusta demasiado. En mí esas dos cosas siempre han sido vecinas.'
      ],
      choices: {
        a: 'Cantar bajito sobre su blues, en español',
        b: 'Levantarte y enseñarle lo que es una soleá de verdad: con la voz, con los tacones, con la espalda'
      }
    },

    abuelo: {
      title: 'Las mañanas bajo el limonero',
      text: [
        'Cada mañana a las nueve el abuelo Joaquín se sienta frente a Johnny bajo el limonero. Tiene los dedos torcidos por la artritis como raíces que buscaron agua en la piedra, pero cuando coge la guitarra se acuerdan de todo y por un rato se olvidan del dolor.',
        '– *La soleá es la madre* – dice –. Doce tiempos. Los acentos caen en el tres, el seis, el ocho, el diez y el doce. *Cuenta, americano. Cuenta hasta que sueñes contando.*',
        'El pulgar de Johnny, acostumbrado a golpear un bajo de blues, aprende a tocar *apoyando*: a pulsar la cuerda y descansar en la siguiente, como un hombre cansado se apoya en una pared. El sonido se vuelve lleno y cálido, como una voz que sale del pecho y no de la garganta.',
        'El abuelo asiente. Luego mira hacia la cocina, donde Esme canta tangos y hace sonar las cacerolas como si le debieran algo.'
      ],
      choices: {
        a: 'Trabajar solo el pulgar, hasta que salgan ampollas',
        b: 'Preguntarle al abuelo Joaquín por los padres de Esme',
        c: 'Pedirle que te enseñe la alzapúa hoy mismo'
      }
    },

    abuelo_ok: {
      title: 'Alzapúa',
      text: [
        'El abuelo lo enseña despacio, como a un niño: el pulgar baja por las cuerdas, vuelve a subir y baja otra vez. Como el péndulo de un reloj de pared. Como un pájaro que bebe de una fuente y levanta la cabeza para tragar.',
        'Johnny lo intenta cincuenta veces. A la cincuenta y una el sonido sale redondo y lleno, y el abuelo se ríe sin dientes y sin voz, solo con los hombros, como se ríen los viejos cuando algo les sorprende para bien.',
        '– *¡Eso! Alzapúa.*',
        'Desde la cocina Esme grita sin asomarse:',
        '– *¿Ya sabe, abuelo? ¡Milagro!*',
        'Pero Johnny oye una sonrisa en su voz.'
      ],
      choices: { a: 'A la cocina, que huele a comino' }
    },

    kitchen: {
      title: 'Tangos con cuchara',
      text: [
        'Estoy haciendo *espinacas con garbanzos*, como me enseñó mamá antes de irse: comino, vinagre de Jerez, pan frito en aceite y majado en el mortero con ajo. Y canto, porque no sé cocinar sin cantar. Mamá decía que la comida hecha en silencio se atraganta.',
        'Canto tangos, rápidos y juguetones, con la cuchara de palo de micrófono. El tango va a cuatro, pero calla en el primer tiempo y da palmas en el segundo, el tercero y el cuarto, como una mujer que hace esperar a un hombre antes de abrirle la puerta.',
        'El americano está en la puerta mirándome. Luego se sienta a la mesa y empieza a dar golpecitos con el tenedor en el borde del plato. Mal. Luego mejor. Luego casi bien. No se lo digo. Canto más fuerte.',
        'Le pongo el plato delante. Lo prueba y cierra los ojos, como los cierra el abuelo cuando oye una buena voz. Quiere decirme algo bonito en español. Veo cómo las palabras se le atropellan en la boca como gente en la puerta de un autobús.'
      ],
      choices: {
        a: 'Enseñarle a dar palmas: sordas y claras, como se tocan de verdad',
        b: 'Dejar que intente decirte algo bonito en español'
      }
    },

    proposal: {
      title: 'La propuesta',
      text: [
        'La noche está tibia como el pan. Estamos sentados en los escalones del patio, yo con una copa de brandy y un cigarro, él con la guitarra en la rodilla. La luna está blanca y sin vergüenza y nos mira de frente.',
        'Se lo cuento todo. Lo de Curro y Madrid, la nota en la nevera, doña Remedios y el Corral de la Luna dentro de cuatro semanas. Se lo digo en español, despacio, y donde no me entiende dibujo en el aire con las manos.',
        '– *Necesito un guitarrista.*',
        'Luego en inglés, porque quiero estar segura de que me entiende:',
        '– *You play, I sing. If you fail me… I kill you.*',
        'Y me río para que no vea que lo digo en serio. Él no se ríe. Me mira largo rato, como se mira un río antes de meterse en él. No sé si darle la mano ya o averiguar primero si es capaz de aguantar el compás cuando yo canto. El corazón me dice una cosa. El orgullo, otra. Rara vez se ponen de acuerdo.'
      ],
      choices: {
        a: 'Darle la mano: socios, sin prueba',
        b: 'Primero una prueba: arrancarte por soleá sin avisar y ver si te sigue'
      }
    },

    audition_ok: {
      title: 'Paso con paso',
      text: [
        'Me arranco sin avisar, *a palo seco*, solo con la voz, como se canta cuando no hay nada más. Él encuentra el tono en un compás, como quien encuentra una mano en la oscuridad. En el doce cae conmigo, exacto, paso con paso.',
        'Me callo. No digo nada. Bebo brandy, porque tengo que hacer algo con la boca o diré una tontería.',
        '– *Vale* – digo.',
        'No puedo decir más. Tengo la garganta llena de algo que no es brandy.',
        'Desde la ventana del segundo piso el abuelo grita «¡Ole!». Cuando el abuelo le grita olé a alguien por primera vez en tres años, el mundo debería pararse a apuntar la fecha.'
      ],
      choices: { a: 'Socios' }
    },

    audition_ko: {
      title: 'Se queda atrás, pero no se rinde',
      text: [
        'Canto una soleá. Él se pierde, se le escapa el doce, luego el diez, luego se ríe de sí mismo, bajito, sin ofenderse, y vuelve a empezar. No se enfada. No pide perdón. Solo lo intenta otra vez, como una ola que no sabe que la orilla es más fuerte.',
        'A la tercera toca más lento pero a compás, y me mete por debajo de la voz una nota de blues que no debería estar ahí. Solo que es bonita. Odio cuando algo que no debería estar ahí es bonito. Mi vida entera está llena de esas cosas.',
        '– *Mal. Muy mal* – digo.',
        'Luego, después de un sorbo de brandy:',
        '– *Pero vale.* Aprenderás. – Y para mí, bajito: yo le enseñaré.'
      ],
      choices: { a: 'Socios' }
    },

    partners: {
      title: 'Socios',
      text: [
        'Esme le estrecha la mano como un hombre que cierra un trato por un caballo y luego le da dos besos como una mujer de Triana, que no cierra tratos sino promesas. Corta un clavel rojo de la maceta y se lo pone detrás de la oreja. El abuelo Joaquín se ríe tanto que le da la tos y hay que traerle agua.',
        '– *Mañana empezamos. Alegrías.*',
        'Baila unos pasos sobre los azulejos para enseñárselo: los brazos arriba como ramas, la espalda tensa como una cuerda, los tacones repicando. – Las alegrías son de Cádiz, del mar. Tienen que sonar a sal. Si no suenan a sal, te tiro al río para que te acuerdes.',
        'Esa noche Johnny escribe en su cuaderno: «Veintiún días. Soleá, alegrías, bulerías. Y no enamorarme».',
        'Tacha lo último. Luego lo vuelve a escribir, más pequeño. Luego cierra el cuaderno, como si pudiera delatarlo.'
      ],
      choices: { a: 'Desplegar el mapa de Sevilla' }
    },

    h_river: {
      title: 'Picado en el puente',
      text: [
        'Al atardecer el puente de Triana se vuelve de oro y el río de abajo se hace pasar por vino. Johnny se sienta en la baranda y toca picado: índice, medio, índice, medio, *apoyando*, cada nota una gota que cae en un vaso. Despacio. Luego más rápido. Luego otra vez despacio, porque Rafa decía: *«Rápido es fácil. Limpio es difícil»*.',
        'Dos niños se paran y se ponen a bailar, serios como mayores. Un anciano con bastón echa una moneda en el estuche y dice algo sobre la juventud que Johnny no entiende pero cuya melodía recuerda. Una turista hace una foto. El Guadalquivir corre bajo sus pies, pesado y paciente, y por primera vez Johnny piensa que los dos ríos de su vida probablemente se caerían bien.'
      ],
      choices: {
        a: 'Tocar para la gente y para las monedas del estuche',
        b: 'Volverte hacia el río y tocar solo para él: escalas, limpias y lentas'
      }
    },

    h_bulerias: {
      title: 'Domingo en el patio',
      text: [
        'El domingo el patio de los Montoya se llena como una iglesia en Semana Santa: primos, tías, vecinos, niños corriendo entre las piernas de los mayores. Alguien trae *jamón*, otro una botella, otro solo a sí mismo y su voz, que es lo más valioso. El abuelo Joaquín se sienta con la guitarra y todos tocan palmas en corro.',
        'La bulería es lo más rápido y lo más pícaro de todo. La cuenta no empieza en el uno sino en el doce: *doce*, luego tres, seis, ocho, diez. Los bailaores entran en el corro de uno en uno, para un solo compás, y salen riéndose como si hubieran robado algo. Los primos miran a Johnny con la curiosidad con que se mira a un perro que dicen que habla.',
        '– *¿El americano sabe?*',
        'El abuelo le pasa la guitarra sin decir nada. El corro se cierra.'
      ],
      choices: {
        a: 'Coger la guitarra y sostener el compás para todo el corro',
        b: 'Decir que no con educación y tocar palmas con los demás'
      }
    },

    h_bulerias_ok: {
      title: '«¡Ese americano!»',
      text: [
        'Johnny sostiene el compás. No es bonito, no es rápido como el del abuelo, pero es firme como un tren sobre vías bien puestas. Los primos entran a bailar uno detrás de otro, las tías gritan *¡Agua!*, que aquí quiere decir que la cosa se calienta, y los niños dan palmas tan fuerte que les duelen las manos.',
        'Esme entra la última. Baila frente a él, lo mira a los ojos sin pestañear y en el diez se para en seco, justo en el acento, como una puerta que cierra el viento. Él se para con ella. En el mismo segundo.',
        'El patio estalla.',
        'El abuelo Joaquín le da a Johnny dos palmadas en el hombro, como se palmea a un caballo que ha ganado:',
        '– *Ya eres de Triana. Un poquito.*'
      ],
      choices: { a: 'Volver al mapa' }
    },

    h_campo: {
      title: 'Atardecer sobre Canela',
      text: [
        'Cabalgamos hasta el cortijo del tío Antonio, los dos sobre Canela, porque el americano no sabe montar. Me agarra de la cintura como si fuera a caerse a un barranco, y el barranco está medio metro por debajo de él. Me río todo el camino. Canela también, a su manera.',
        'Las lomas están doradas, la hierba seca huele a miel y a polvo. En lo alto nos paramos. El sol baja despacio, como baja el abuelo las escaleras: escalón a escalón, sin quejarse. Él me habla de su abuela Lupe, del río, de un viejo que tocaba blues con el cuello de una botella en el dedo. Yo le hablo de papá, que tocaba la guitarra blanca, y de mamá, que una mañana simplemente no estaba en la cocina.',
        'Nunca se lo había contado así a nadie. Con frases enteras.',
        'Luego nos callamos. Él me mira. Yo lo miro. Canela pasta. El mundo está en silencio, pero dentro de mí suena una bulería: rápida, pícara, y empieza en el doce.'
      ],
      choices: {
        a: 'Besarlo antes de pensártelo dos veces',
        b: 'Enseñarle a decir «atardecer», «caballo» y «miedo» en español',
        c: 'Reírte a carcajadas, subirte a Canela y dejar que te persiga'
      }
    },

    h_corral: {
      title: 'Corral de la Luna',
      text: [
        'El Corral de la Luna es un viejo corral del siglo XVII: tres pisos de galerías de madera labradas por gente que murió hace mucho y el cielo por techo. Doña Remedios, una mujer bajita con unas gafas enormes, le enseña el sitio a Johnny y cuenta las sillas en voz alta, como algunos cuentan dinero:',
        '– *Doscientas personas. Y críticos de Madrid.*',
        'El cartel cuelga de la pared. *ESMERALDA MONTOYA, al cante. CURRO MONTOYA, a la guitarra.* El nombre de Curro sigue ahí, en letras bonitas. Doña Remedios se encoge de hombros sin apartar la vista de las sillas:',
        '– *Ya lo cambiaremos.*',
        'Johnny se queda solo en el escenario. Las sillas vacías lo miran, pacientes, como un jurado. A la salida hay un puesto de abanicos pintados a mano: rosas, palomas, golondrinas.'
      ],
      choices: {
        a: 'Sentarte en el escenario e imaginar el concierto, tiempo a tiempo',
        b: 'Comprarle a Esme un abanico de golondrinas (50 €)'
      }
    },

    h_rumba: {
      title: 'Viernes en la Alameda',
      text: [
        'El viernes por la noche la Alameda está llena como un vaso servido con demasiada generosidad. Mis primos tocan rumba en la puerta de un bar con dos guitarras y un cajón. La rumba no es sagrada como la soleá. Es para reír, para bailar, para la cerveza que se derrama. Es el flamenco que se ha quitado los zapatos.',
        'Meto al americano en el corro. Le digo: *¡El ventilador!* Un rasgueado en el que la mano gira como una hélice: pulgar abajo, índice abajo, pulgar arriba. Lo intenta, se ríe, lo vuelve a intentar y de pronto pilla el ritmo: uno, dos-y, tres.',
        'Canto a pleno pulmón. Bailo sin pensar, porque pensar estorba a los pies. Me río a carcajadas cuando él intenta bailar: baila como una cigüeña sobre hielo, con toda su dignidad. Pero me mira como nadie me ha mirado nunca. Sin querer nada. Solo mirando. Como un hombre que ha encontrado en el mapa un sitio que no está en el mapa.'
      ],
      choices: {
        a: 'Hacerle tocar toda la noche hasta que la mano se lo aprenda',
        b: 'Sacarlo a bailar contigo, por muy gracioso que sea'
      }
    },

    stolen: {
      title: 'Una silla vacía',
      text: [
        'La mañana empieza con un grito. Esme está en el patio en camisón, con el pelo suelto, señalando la silla bajo el limonero. El estuche está ahí, abierto como una boca que quería decir algo y se ha callado. La guitarra no está.',
        'En el empedrado de la cancela hay barro y la huella de un zapato. La vecina de enfrente vio a tres hombres al amanecer: uno alto, uno bajito y uno gordo. Esme maldice en caló durante tanto rato y con tanta inventiva que el abuelo Joaquín se tapa los oídos y luego, cuando ella para a respirar, se los destapa para no perderse lo que sigue.',
        'Johnny está delante del estuche vacío como delante de una tumba. Esa guitarra cruzó el océano con él. Tiene una grieta que conoce como una cicatriz de su propia mano. Sin ella sus manos solo son manos.',
        '– Mañana es jueves – dice Esme en voz baja. En ella, la voz baja da más miedo que los gritos –. *El Jueves.* El mercadillo. Todo lo que se roba en Sevilla acaba allí tarde o temprano, como todos los ríos acaban en el mar.'
      ],
      choices: {
        a: 'Contárselo todo a Esme y dejar que ella lleve la voz cantante',
        b: 'Recorrer tú solo los bares de la Alameda preguntando con tu español'
      }
    },

    market: {
      title: 'Jueves en la calle Feria',
      text: [
        'El Jueves es el desván de toda Sevilla sacado a la calle: abanicos viejos, llaves sin puerta, discos, vírgenes con la nariz desconchada, navajas, muñecas sin cabeza, cartas de gente de la que ya nadie se acuerda. Camino despacio, llevando a Canela de las riendas, mirando cada mesa como mamá miraba el pescado en el mercado: con desconfianza y con esperanza.',
        'Y ahí está. El Zurdo, con sombrero nuevo, vendiéndole la guitarra del americano a un alemán en sandalias. La grieta sobre la boca. La correa con *Memphis* escrito a bolígrafo. Cien euros, dice el Zurdo, con cara de estar vendiendo una reliquia. El alemán cuenta billetes.',
        'Me hierve la sangre como la leche olvidada en el fuego. Tiro el cigarro y lo piso despacio, como si fuera el Zurdo. El americano está detrás de mí, resoplando como un toro antes de salir al ruedo.'
      ],
      choices: {
        a: 'Agarrar la guitarra y saltar sobre Canela',
        b: 'Pagarle al Zurdo cien euros antes que el alemán',
        c: 'Decir bien alto, delante de todo el mercadillo, que su madre se va a enterar de todo'
      }
    },

    guitar_back: {
      title: 'La guitarra vuelve a casa',
      text: [
        'La guitarra está en las manos de Johnny. La abraza como a un niño perdido entre la gente y encontrado de nuevo, comprueba la grieta con el pulgar y la afina allí mismo, en la acera, entre un puesto de discos y otro de santos.',
        'Esme está a su lado, sin aliento, despeinada, riéndose. El Zurdo se ha evaporado. El alemán pide perdón en tres idiomas, ninguno de ellos español.',
        'Johnny la mira y le dice despacio, sin un error, con palabras que lleva toda la vida ensayando por dentro sin saber para quién:',
        '– *Gracias. Eres… increíble.*',
        'Ella deja de reír. Un segundo. Luego le tira de la oreja, como se le tira a un niño que ha dicho algo demasiado cierto.',
        '– *Ya lo sé.*'
      ],
      choices: { a: 'A casa, a Triana' }
    },

    guitar_lost: {
      title: 'La guitarra blanca',
      text: [
        'El Zurdo se escurrió. Saltó una mesa, tiró vírgenes y discos y desapareció entre la gente con la guitarra bajo el brazo como un niño robado. Canela no podía pasar entre los puestos. Yo gritaba. El americano corrió hasta que el mercadillo se lo tragó, y luego volvió, despacio, con las manos vacías.',
        'Por la noche el abuelo baja de su cuarto con un estuche que no veía desde hace doce años, desde que enterramos a papá. Dentro está la guitarra blanca de ciprés. El abuelo se la tiende a Johnny con sus dos manos torcidas y dice:',
        '– *Mi hijo la tocaba. Ahora tú.*',
        'Lloro sin querer. Odio llorar delante de la gente, y ahora lloro delante de dos. Johnny sostiene la guitarra como si pudiera romperse con una mirada. Cuando toca, el sonido es fino y brillante, y oigo a papá, y al americano, y a mí misma, todos en un mismo acorde.',
        'Quizá nada se pierde en vano. Quizá las cosas solo cambian de manos.'
      ],
      choices: { a: 'Abrazar al abuelo' }
    },

    seguiriya: {
      title: 'Siguiriya',
      text: [
        'La noche antes de la última semana el abuelo Joaquín le enseña a Johnny la siguiriya. Lo más hondo. Cinco tiempos que cojean: corto, corto, largo, largo, corto. Como un hombre que camina y se para porque no puede respirar.',
        '– *Es un llanto* – dice el abuelo.',
        'Johnny toca y de pronto lo entiende. Esto es el delta. Esto es la abuela Lupe cantando sobre la tumba de su abuelo con una voz que no tiembla. Esto es el blues, nacido de una pena que no se puede decir con palabras y por eso se toca. Dos ríos, dos orillas, la misma agua. Sus dedos encuentran una nota que el abuelo Joaquín nunca le enseñó, y el abuelo asiente despacio, con los ojos llenos de la luz de la lámpara.',
        'Entonces suena el teléfono. La abuela Lupe, desde Clarksdale. Videollamada. Está bien; solo quería oír a su nieto. Ve a Esme detrás de su hombro y levanta las cejas, despacio, como solo saben hacerlo las abuelas y Rafa:',
        '– *¿Y esta muchacha tan guapa?*'
      ],
      choices: {
        a: 'Tocarle la siguiriya a la abuela Lupe por teléfono',
        b: 'Pasarle el teléfono a Esme y dejar que hablen en español'
      }
    },

    curro: {
      title: 'Curro vuelve',
      text: [
        'Tres días antes del concierto Curro está en nuestro patio como si nunca se hubiera ido. Lo de Madrid se ha caído, dice, sin decir por qué. Trae una botella y la sonrisa con la que lleva toda la vida escapándose de todo.',
        '– *Prima, ya estoy aquí. El concierto es nuestro.*',
        'Las tías asienten. La familia es la familia, el americano es un invitado y los invitados no se quedan para siempre. Curro toca bien. Muy bien. Toca desde niño, con unos dedos que lo saben todo menos quedarse.',
        'Todos me miran a mí. El americano está junto al limonero con su guitarra y no dice nada, y su silencio es más educado que todas las palabras del patio.',
        'El corazón me late como tacones sobre un tablao. Curro me dejó una nota en la nevera. Johnny vino y se quedó. Uno es sangre. El otro es una elección. Nadie me enseñó nunca cuál de los dos pesa más.'
      ],
      choices: {
        a: 'Decir delante de toda la familia: «Toco con Johnny. Y punto».',
        b: 'Proponer un duelo: bulerías en el patio, el que sostenga el compás, toca',
        c: 'Proponer las dos guitarras juntas: Curro y Johnny en el mismo escenario'
      }
    },

    duel_win: {
      title: 'El duelo',
      text: [
        'Un corro en el patio. Curro toca primero: rápido, deslumbrante, como unos fuegos artificiales que se acaban antes de que te hayas hartado de mirarlos. Johnny toca segundo: más lento, pero cada acento cae como una piedra en un pozo, con eco, y al final mete su nota de blues justo en el diez, donde nadie la espera y donde siempre ha estado.',
        'Esme entra en el corro y baila sobre su compás. El abuelo Joaquín golpea los azulejos con el bastón:',
        '– *¡Ese es el compás!*',
        'Curro se queda mirando un buen rato. Luego se ríe, le echa el brazo al cuello a Johnny y le dice al oído algo que suena a insulto:',
        '– *Americano cabrón.*',
        'En Triana es un piropo. De los más altos.'
      ],
      choices: { a: 'La noche antes del concierto' }
    },

    duel_lose: {
      title: 'Curro es mejor. Por ahora.',
      text: [
        'Curro toca como una tormenta que conoce el camino. Johnny se lía en el quinto compás, pierde el doce y se para. El patio se queda en silencio. Algo se le encoge en el pecho como un papel en el fuego.',
        'Pero entonces Curro hace algo que nadie espera, y él menos que nadie. Le tiende la mano.',
        '– *Tú tienes algo que yo no tengo. Tocamos juntos.*',
        'Esme suspira, enciende un cigarro y se ríe a carcajadas con un alivio que se oye hasta el puente. Dos guitarras. Quizá siempre tuvieron que ser dos, como los ríos, para que haya mar.'
      ],
      choices: { a: 'La noche antes del concierto' }
    },

    night_before: {
      title: 'El puente, la última noche',
      text: [
        'La última noche el puente de Triana está vacío: solo un pescador que no pesca nada y un gato que espera pescar algo. El río está negro y lleno de luces, como si la ciudad hubiera tirado en él todas sus ventanas. Esme fuma y no dice nada, lo cual no es propio de ella.',
        'Johnny sostiene la guitarra y piensa en todo. En la abuela Lupe y el porche. En Rafa y los dos azucarillos. En las tres bailaoras, el callejón, los cascos, las espinacas con garbanzos y la palabra *embarazada*. Piensa que después del concierto tiene que volver. O que no tiene. Los dos pensamientos pesan lo mismo y él sostiene uno en cada mano.',
        'Esme tira la colilla al río. Dibuja un pequeño arco rojo y se apaga.',
        '– *¿Y tú? ¿Qué vas a hacer después?*'
      ],
      choices: {
        a: 'Decirle la verdad: que la quieres',
        b: 'Darle la medalla de la abuela Lupe',
        c: 'No decir nada y tocar algo nuevo: blues por bulerías'
      }
    },

    concert_eve: {
      title: 'Cinco minutos antes',
      text: [
        'El camerino es pequeño; las bombillas alrededor del espejo queman como julio. Me pinto los labios dos veces, porque me tiembla la mano, y luego me los limpio y me los pinto una tercera, porque la segunda era mejor que la primera pero no bastante.',
        'El tobillo no me duele. Nada me duele. Solo el corazón me retumba como un cajón bajo manos ajenas.',
        'Un sorbo de brandy, solo uno. Un cigarro, en el escalón del patio trasero, donde huelen juntos los cubos de basura y el jazmín, como huele la vida. Me río en voz alta sin motivo, y Johnny, que afina la guitarra en un rincón, se ríe conmigo sin preguntar por qué. Es lo más bonito que un hombre ha hecho por mí.',
        'Doña Remedios asoma la cabeza por la puerta:',
        '– *Lleno total. Y los de Madrid en primera fila.*',
        'Le cojo la mano a Johnny. Está fría. La mía también. Dos manos frías hacen una caliente, decía mamá. *Vamos.*'
      ],
      choices: { a: 'Al escenario' }
    },

    concert: {
      title: 'Corral de la Luna',
      text: [
        'La luz cae sobre el escenario de madera como agua de un cubo. Doscientas caras en la oscuridad, tres pisos de galerías y el cielo encima, lleno de estrellas que también han comprado entrada. Johnny se sienta en la silla, pone la *cejilla* en el segundo traste y toma aire como se toma antes de zambullirse.',
        'Esme se coloca en el centro con un abanico en la mano. Lo mira por encima del hombro. Asiente una vez.',
        'El primer acorde.'
      ],
      choices: {}
    },

    end_duende: {
      title: 'Blues y duende',
      text: [
        'En la última bulería pasa algo. No sé explicarlo, ni quiero. Johnny mete esa nota suya de blues en el diez, a mí se me escapa un *¡Ay!* que no tenía pensado, que no es mío sino más viejo que yo, y el aire del corral cambia como cambia el aire antes de un rayo. La gente se pone de pie sin saber por qué. Una mujer llora en el segundo piso. El crítico de Madrid se quita las gafas, como si le impidieran oír.',
        'Eso es el duende. El abuelo dice que viene pocas veces, como un cometa, y nunca cuando lo esperas. La abuela Lupe dice que cuando lo oyes no preguntas. Los dos tienen razón. No pregunto.',
        'Después del concierto, en el puente, Johnny me besa. O yo a él. No me acuerdo. Me acuerdo de que la luna estaba blanca y sin vergüenza y nos miraba de frente, y el río estaba lleno de luces que no eran de ninguna ciudad.',
        'Un año después tocamos en Nueva Orleans, en Madrid y en un bar de Clarksdale donde la abuela Lupe se sienta en primera fila y da palmas mejor que mis tías. Al espectáculo lo llamamos *Blues y duende*. Canela se queda en Triana. Yo siempre vuelvo a ella. Y Johnny siempre vuelve conmigo. Los dos ríos por fin saben el uno del otro.'
      ]
    },

    end_promise: {
      title: 'La promesa',
      text: [
        'El concierto salió bien. No perfecto: bien, que es más. Esme cantó como una tormenta, Johnny sostuvo el compás como un ancla y el público gritó olé justo donde tocaba. Doña Remedios los invitó para el otoño.',
        'Solo que el visado de Johnny caducaba y la abuela Lupe lo necesitaba para la cosecha. En el aeropuerto de Sevilla Esme no lloró. Fumó, se rió, maldijo en caló lo bastante alto como para que se volviera la seguridad. Luego lo agarró del cuello de la camisa como se agarra una rienda:',
        '– *En diciembre voy a tu río. Y me enseñas el blues. Promételo.*',
        'Diciembre. Clarksdale. Frío, por primera vez en años. Johnny espera en la estación de autobuses con dos tés que se enfrían. Del autobús baja una mujer de pelo negro, con un clavel rojo detrás de la oreja y un estuche con la guitarra blanca de su padre. Se ríe tan fuerte que el perro del sheriff se pone a ladrar y no para hasta que ella le dice algo en español.',
        'La abuela Lupe los espera en el porche. Hay garbanzos. Hay espinacas. Hay comino. Y un disco que chisporrotea.'
      ]
    },

    end_friends: {
      title: 'Dos guitarras, un puente',
      text: [
        'El concierto salió bien. Los críticos escribieron que «el americano trae algo de su propio río», y de mí, que «canto como una tormenta que ha leído libros». Eso lo pondré en mi lápida. Doña Remedios nos volvió a invitar.',
        'Pero las palabras que había que decir no se dijeron. En el puente, después del concierto, Johnny tocaba y yo fumaba. Fue bonito y triste, como una siguiriya: cinco tiempos que cojean y ninguno cae donde lo esperas.',
        'Se fue el lunes. Me escribe cada semana, en español, cada vez mejor, con cada vez menos faltas, y he empezado a buscarlas porque las echo de menos. Me enseña blues por videollamada. Yo le enseño siguiriya. A veces tocamos a la vez, cada uno en su orilla, y no sé quién espera a quién.',
        'Quizá algún día nos lo digamos todo. El compás es un círculo: lo que no cae en este tiempo caerá en el siguiente. *Ojalá.*'
      ]
    },

    end_lesson: {
      title: 'El compás perdona',
      text: [
        'En la bulería perdí el doce. Luego el diez. Luego a mí mismo. Esme se volvió, me miró y, en vez de enfadarse, levantó la mano y paró la música con un solo gesto, como se para un caballo. Y cantó sola, *a palo seco*, sin guitarra, solo con una voz más grande que el corral. El público se quedó helado. Luego se puso en pie.',
        'Después del concierto nos sentamos en la cocina. Ella cocinaba y cantaba, como siempre, y no dijo ni una palabra de la bulería. Yo tampoco. Entonces me puso un plato delante y dijo:',
        '– *El compás perdona. Pero hay que volver.*',
        'Me quedé seis meses más. Toqué cada mañana con el abuelo Joaquín bajo el limonero y cada tarde en el puente, para el río. La primavera siguiente el Corral de la Luna nos volvió a invitar, y esta vez…',
        'Pero esa es otra historia. El círculo vuelve al principio. Puedes volver a jugarla.'
      ]
    }
  },

  journal,
  bridges,
  lessons
}
