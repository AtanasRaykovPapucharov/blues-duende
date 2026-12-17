// English text of the gamebook. *italic* is rendered as emphasis. Dialogue uses "–".
import lessons from './lessons/en.js'
import journal from './journal/en.js'
import bridges from './bridges/en.js'

export default {
  title: 'Blues & Duende',
  subtitle: 'A gamebook about love',
  tagline: 'Two rivers, one guitar and twelve beats of the heart.',
  intro: 'Johnny is twenty-two and plays a blues as slow as the Mississippi. He crosses the ocean to learn flamenco and finds Esme instead: a singer from Triana who rides, smokes, laughs out loud and never forgives a lie. You choose, roll the dice and learn the compás, and love does the rest.',
  mapIntro: 'Andalusia, drawn in ink. Places rise out of the mist one by one as the story goes on. In the corner of the map, small and far away, the other river flows.',

  chapters: {
    1: 'The Delta',
    2: 'Málaga',
    3: 'Triana',
    4: 'Lessons in the patio',
    5: 'Twenty-one days',
    6: 'The empty case',
    7: 'Corral de la Luna'
  },

  pov: { j: 'Johnny', e: 'Esme' },

  locations: {
    delta: { name: 'The Mississippi Delta', desc: 'Clarksdale. Grandma Lupe’s porch, the crickets and a river that flows as slowly as a blues in E.' },
    malaga: { name: 'The port of Málaga', desc: 'Salt, jasmine, sardine smoke and a light that cuts the eyes.' },
    theatre: { name: 'The little theatre', desc: 'A stage the size of a kitchen, a wooden floor and three dancers who count out loud.' },
    road: { name: 'The road through Antequera', desc: 'Olives to the horizon and white villages hung out on the hills like laundry.' },
    campo: { name: 'Uncle Antonio’s cortijo', desc: 'Golden hills, the smell of honey and a sunset in no hurry.' },
    alameda: { name: 'Alameda de Hércules', desc: 'Columns, bars, guitars till late and shadows that are not always harmless.' },
    jueves: { name: 'El Jueves market', desc: 'The attic of all Seville, carried out onto Calle Feria every Thursday.' },
    triana: { name: 'The Montoya patio', desc: 'Azulejos, carnations in pots, a lemon tree and a guitar on every chair.' },
    river: { name: 'The Triana bridge', desc: 'Iron circles over the Guadalquivir. Esme smokes here when she is thinking.' },
    corral: { name: 'Corral de la Luna', desc: 'An old courtyard with three storeys of wooden galleries and the sky for a ceiling.' }
  },

  items: {
    guitar: { name: 'Johnny’s guitar', desc: 'From a Memphis pawnshop. A crack above the rosette: Grandma Lupe says that is where the voice comes out.' },
    medal: { name: 'Grandma Lupe’s medal', desc: 'A silver Virgin of Guadalupe, still warm from another neck.' },
    letter: { name: 'Rafa’s letter', desc: 'Folded in four: “to Don Joaquín Montoya, Triana”.' },
    cejilla: { name: 'Rafa’s capo', desc: 'A wooden *cejilla*. With it the guitar is tuned to the voice, not the other way round.' },
    fatherguitar: { name: 'The white guitar', desc: 'Cypress, from the sixties. Esme’s father’s. It sounds like laughter through tears.' },
    carnation: { name: 'Red carnation', desc: 'Esme tucked it behind your ear. You keep it pressed between the pages of your journal.' },
    fan: { name: 'Fan with swallows', desc: 'Bought at the exit of Corral de la Luna. Waiting for its moment.' }
  },

  unlocks: {
    falseta: { name: 'Rafa’s falseta', desc: 'A Málaga melody the thumb remembers by itself. +1 to Thumb.' },
    palmas: { name: 'Palmas', desc: 'Muffled and bright clapping, hands like a drum. +1 to Compás.' },
    golpe: { name: 'Golpe', desc: 'A tap on the guitar’s top, right on the accent. +1 to Rasgueado.' },
    alzapua: { name: 'Alzapúa', desc: 'The thumb as a pendulum: down, up, down. +1 to Thumb.' },
    tremolo: { name: 'Tremolo', desc: 'Four fingers that sound like rain on roof tiles. +1 to Picado.' },
    llamada: { name: 'Llamada', desc: 'The call: a chord that tells the singer “now”. +1 to Compás.' },
    pena: { name: 'Pena negra', desc: 'The place where the blues and the siguiriya recognise each other. +1 to Duende.' },
    bluesbulerias: { name: 'Blues por bulerías', desc: 'Something nobody played before you. +1 to Duende.' },
    master: { name: 'Tocaor', desc: 'Every guitar skill at level 3. You no longer play: you accompany. +1 to everything.' }
  },

  endings: {
    duende: { title: 'Blues & Duende', short: 'When duende comes, nobody asks what it is.' },
    promise: { title: 'The Promise', short: 'The ocean is wide, but not wider than one “come”.' },
    friends: { title: 'Two guitars, one bridge', short: 'The music said everything. The words were left for the next compás.' },
    lesson: { title: 'The compás forgives', short: 'A missed beat is not the end. The circle comes back.' }
  },

  hub: {
    title: 'Twenty-one days',
    text: [
      'On the fridge Esme pins a sheet with *21 días* written on it in lipstick. Every morning she crosses out a day, smokes and says nothing, which is more frightening than if she shouted.',
      'Twenty-one days are a lot if you count them and nothing if you live them. Seville opens before Johnny like a fan: the bridge, the patio, the fields, the stage, the square. He will not get everywhere. Choose at least three places. Each is a lesson, a conversation or a step towards her.'
    ],
    // after the first place: only the call to choose (the fridge and the fan are told once)
    textAgain: ['Choose at least three places. Each is a lesson, a conversation or a step forward.'],
    options: {
      river: 'Picado on the bridge at sunset',
      triana: 'Sunday: bulerías in the Montoya patio',
      campo: 'On Canela, the two of you, out to the fields',
      corral: 'See the stage before it sees you',
      alameda: 'Friday night: rumba on the Alameda'
    },
    exit: 'The last sheet on the fridge…',
    need: '{n} more'
  },

  perform: {
    title: 'Corral de la Luna, ten o’clock at night',
    intro: 'Three songs, three rolls of the dice. Before each one you may play the compás with your own hands. Hit at least 70% of the accents and you get +2: an audience can tell when you play for real.',
    rounds: { solea: 'First: soleá', alegrias: 'Second: alegrías', bulerias: 'Third: bulerías' },
    ok: '“¡Olé!” rolls down the galleries like a stone down the stairs.',
    ko: 'For a moment the fingers fall behind the heart…',
    live: 'Play it live (+2)',
    finish: 'The last chord'
  },

  nodes: {
    start: {
      title: 'The porch',
      text: [
        'Clarksdale, Mississippi. In August the heat here does not fall; it hangs, like a wet sheet pegged out between the sky and the corn. Behind the fields the river flows so slowly you would think it had stopped listening.',
        'Johnny Coleman is twenty-two and has played the blues for twelve years. He plays it on his Grandma Lupe’s porch, on an old guitar from a Memphis pawnshop, with a crack above the rosette that no luthier has ever managed to close. Grandma Lupe says the crack is where the voice comes out.',
        'One evening she puts a record on the turntable, brought from Sonora half a century ago. Out of the crackle comes a guitar that weeps and dances at once, like a man laughing at his own funeral. Johnny stops breathing.',
        '– *Eso es flamenco, mijo.* It has duende.',
        '– What is duende, Grandma?',
        'She shrugs the way the sky shrugs before a storm.',
        '– When you hear it, you won’t ask.',
        'Three months later the ticket to Málaga lies on the kitchen table, held down by the salt cellar. Tonight is the last night.'
      ],
      choices: {
        a: 'Stay with Grandma Lupe: she has something to give you',
        b: 'Play your last blues at the bar for travel money'
      }
    },

    arrive: {
      title: 'Salt and jasmine',
      text: [
        'Málaga greets him with a white light that cuts the eyes. The sea here is not like the river at home: it does not flow, it breathes. The palms along the front sway like men after a wedding, and the air smells of salt, of diesel and of something sweet Johnny cannot name until he sees the woman selling *biznagas*: hundreds of jasmine flowers pinned onto a dry thistle, like stars on a needle.',
        'His Spanish is Grandma Lupe’s: kitchen Spanish, Mexican, with words for beans and for prayers. Here people talk fast, swallow their last syllables like sunflower seeds and laugh with their whole bodies. Johnny understands one word in five and smiles at the other four.',
        'And then he hears it. Through the side door of a little theatre near Plaza de la Merced a guitar spills out: a quick thumb, chords that go down like steps to the sea. A minor, G, F, E. His heart skips a beat and then comes back, but in a different time.',
        'On the beach fishermen are grilling sardines on skewers over olive-wood embers. The smoke rises without hurrying.'
      ],
      choices: {
        a: 'Follow the sound, right now',
        b: 'First eat *espetos* with the fishermen and ask them about the theatre'
      }
    },

    theatre: {
      title: 'Rafa and the three dancers',
      text: [
        'The stage is the size of a kitchen. The boards are worn by a thousand heels. On a chair in the middle sits a thin man with a greying beard and fingers like olive roots: Rafael Heredia, Rafa to everyone. Around him three dancers rehearse in dust that shines in the spotlight: Lola in the red skirt, Carmen who counts out loud, and Rocío, the youngest, who smiles even when she gets it wrong.',
        'The music stops. Six eyes and one guitar turn to the door, where a tall American boy stands with a case in his hand and the look of a man who has walked into someone else’s church.',
        '– *¿Y tú qué? ¿Turista?*',
        'Johnny gathers Grandma Lupe’s words like small change from his pocket.',
        '– *Soy guitarrista. Quiero aprender.*',
        'Rafa raises an eyebrow, slowly, like a curtain. Then he points at the empty chair beside him.',
        '– *Toca algo. Lo tuyo.* Play something of yours.'
      ],
      choices: {
        a: 'Play your saddest blues, with everything you carry',
        b: 'Admit you know nothing and ask him to teach you'
      }
    },

    theatre_ok: {
      title: 'Eso tiene pena',
      text: [
        'Johnny closes his eyes and plays the blues Grandma Lupe hums when she washes the dishes. He bends the string until it moans like a door in an old house. When he stops, the theatre is so quiet you can hear the dust falling.',
        'Rafa lights a cigarette without hurrying and looks for a long time at the crack above the rosette.',
        '– *Eso tiene pena*, he says at last. That has sorrow in it.',
        'Lola taps her heel twice. Later Johnny will learn it is the highest praise a man can get in this city without being born in it.',
        '– Tomorrow at ten, says Rafa. I’ll teach you malagueñas. The song of this harbour. Everything that leaves from here takes it along.'
      ],
      choices: { a: 'To the first lesson' }
    },

    theatre_ko: {
      title: 'American hands',
      text: [
        'Johnny sits and tries. His fingers search for something they have never seen and wander like a stranger without a map. Carmen giggles into her hand, Lola rolls her eyes at the ceiling. But Rocío starts clapping softly in time, and suddenly things begin to move: not well, but they move.',
        'Rafa listens, then takes his hand and turns it over like a fish at the market, palm up.',
        '– *Manos de americano.* Then he taps a finger on Johnny’s chest, right above the heart. – *Pero aquí hay algo.*',
        'American hands. But there is something in here.',
        '– Tomorrow at ten. Malagueñas. And bring coffee. Two sugars, no more, or you’re out.'
      ],
      choices: { a: 'To the first lesson' }
    },

    rafa: {
      title: 'The clock called compás',
      text: [
        'For three weeks Johnny brings coffee with two sugars, plays until his fingertips crack like clay, and learns that flamenco is not a melody but a clock. *Compás.* Everything is counted. Everything returns to the accent, the way birds return to the roof they were born on.',
        'Rafa teaches him malagueñas: the three-four of the *abandolao*, the thumb carrying the melody on the bass strings, and the cadence that falls to E the way the sun falls into the sea: inevitably, and beautifully. In the evenings the dancers make him play sevillanas for their rehearsals. Lola says he plays “like a cowboy on a horse”. Rocío says he is getting better. They are both right.',
        'In the last week Rafa rests his guitar on his knee and asks:',
        '– *¿Qué quieres? ¿Ritmo o dedos?* Rhythm or fingers? You can’t learn both at once. Both at once you live, but later.'
      ],
      choices: {
        a: 'Rhythm: play for the dancers until the compás gets into your blood',
        b: 'Fingers: alone on the roof, slowly, the thumb and the melody',
        c: 'Play Rafa his own falseta, note by note, without a mistake'
      }
    },

    rafa_letter: {
      title: 'A letter to Triana',
      text: [
        'On the last evening Rafa takes him down to the quay. The ships glow like big lanterns left by someone who forgot to come back. Rafa takes from his pocket a sheet folded in four and a small wooden *cejilla*.',
        '– In Seville, in Triana, lives old Joaquín Montoya. The best *tocaor* I ever knew. His hands shake now, but his ears don’t. If anyone can teach an American soleá, it’s him.',
        'Johnny takes the letter as if it were alive.',
        'Rafa looks at the sea for a long time and then, for the first time since they met, smiles with his whole face.',
        '– He has a granddaughter. *Canta como una tormenta.* She sings like a storm. A pause. Smoke. – Careful, *americano*. Storms in Andalusia come without clouds.'
      ],
      choices: { a: 'The bus to Seville leaves at eight' }
    },

    bus: {
      title: 'The olives',
      text: [
        'The bus groans up the hairpins and then rolls down into a sea of olives. The rows run to the horizon and beyond it, the leaves silver on one side and dark on the other, so that when the wind blows whole hills seem to roll over onto their backs. White villages hang on the slopes like laundry forgotten by giants.',
        'Beside Johnny sits an old woman in a black headscarf with a basket of eggs in her lap. She looks at his case, then at him, then at the case again.',
        '– *¿Flamenco?*',
        '– *Aprendiendo.* Learning.',
        'She laughs with three teeth and begins to talk: about her son in Barcelona, about her husband, who sang fandangos better than anyone but only when drunk, and about the thieves on the Alameda who “stole the mayor’s shoes while he was wearing them”.',
        'The guitar lies across his knees like a sleeping animal. His fingers itch.'
      ],
      choices: {
        a: 'Talk with the woman all the way, with every word you have',
        b: 'Play picado silently along the neck, through the case'
      }
    },

    esme_morning: {
      title: 'Esme',
      text: [
        'My name is Esmeralda Montoya, but only the police call me that, and Mamá, when she was here. To everyone else I am Esme. And this morning I am angry at the whole world.',
        'I take Canela out to the bank of the Guadalquivir before the sun is up and let her gallop until the wind blows the madness out of my head. It doesn’t. It never does, but at least it ruffles it.',
        'My cousin Curro, who has played for me for ten years, has gone to Madrid with a record deal. No goodbye. Just a note stuck to the fridge that says *Perdóname, prima*. Forgive me. I burnt it on the stove and then regretted it, because I wanted to burn it a second time.',
        'In four weeks I sing at Corral de la Luna, and Doña Remedios was clear: *sin guitarrista, no hay concierto.* Grandpa’s hands shake. I can’t ask him, and he would say yes, which is exactly why I can’t.',
        'I stop on the bridge, light a cigarette and blow the smoke over the river. *Un guitarrista.* One has to fall from somewhere. And I laugh out loud, so loud a fisherman turns round, because nothing falls from nowhere. Except rain. And fools.'
      ],
      choices: {
        a: 'Cook for Grandpa, and in the evening go down to the Alameda for tobacco',
        b: 'In the evening, tour the bars of the Alameda looking for a guitarist'
      }
    },

    alley: {
      title: 'Alameda, midnight',
      text: [
        'Johnny gets lost. Rafa’s address is “in Triana, across the river”, but in Seville the streets are crooked as a lover’s handwriting and the orange trees look alike as brothers. The light of the bars falls behind him, then the music. The alley he turns into is narrow, unlit, and smells of cats and jasmine.',
        'Three shadows peel off the wall, as if the wall had given birth to them. The tallest holds a folding knife in his left hand, lightly, like a pen he is about to sign something with.',
        '– *Eh, americano. Bonita guitarra.*',
        'The other two, a short one and a fat one, take their places behind him without hurrying. People who don’t hurry are the most dangerous.',
        '– *La guitarra y la cartera, y aquí no ha pasado nada.* The guitar and the wallet, and nothing happened here.',
        'Johnny’s heart beats in a compás nobody ever invented: fast, uneven, with an accent on every beat.'
      ],
      choices: {
        a: 'Talk, in Grandma Lupe’s Spanish, calmly and with a smile',
        b: 'Open the case and play something that will stop them',
        c: 'Grip the case and refuse to let go for anything in the world'
      }
    },

    alley_talk: {
      title: 'Words buy time',
      text: [
        'Johnny talks. About his grandmother from Sonora, about the river that flows slowly, about the crack above the rosette, about Rafa and the three dancers. His voice doesn’t shake, though his knees do the shaking for it.',
        'The lefty, whom the others call Zurdo, laughs, but the knife stays in his hand like a question nobody is in a hurry to answer.',
        '– *¿Soleá? ¿Tú?* You, soleá?',
        'The short one giggles. For a moment they are just four men in an alley listening to a story. Then Zurdo sighs, like a man sorry he has to work.',
        '– Nice story, *americano*. But I’m taking the guitar.',
        'And then, somewhere at the end of the alley, horseshoes ring on the cobbles.'
      ],
      choices: { a: 'What was that?' }
    },

    alley_grab: {
      title: 'Tug of war',
      text: [
        'Zurdo grabs the case. Johnny doesn’t let go. The short one dips into his pocket with a pickpocket’s grace and vanishes into the dark with the wallet: forty euros inside, and a photo of Grandma Lupe laughing on the porch.',
        '– *¡Suelta, idiota!* Let go, idiot!',
        'The knife flashes without coming closer: only a warning, the way thunder warns. The case creaks between them like a rope two children are pulling, and neither wants to be the first to let go.',
        'And then, at the end of the alley, a laugh. Loud, husky, a woman’s, the kind that leaves you unsure whether to be afraid or to laugh along. And the clatter of hooves.'
      ],
      choices: { a: 'Who is laughing?' }
    },

    rescue: {
      title: 'Esme on Canela',
      text: [
        'I’m buying tobacco from old Paco when I hear Zurdo’s voice. I’ve known him since we were children: he robs tourists and then cries to his mother, with equal talent for both. I turn Canela towards the alley.',
        'Inside I see a tall fair boy hugging a guitar case like a baby. American: you can tell by the shoes, and by the way he stands in a dark alley at midnight as if the world were a good place. Zurdo, Tato and the Fat One are round him like dogs round a bone they haven’t yet decided how to eat.',
        'I laugh out loud, because it is the funniest thing I’ve seen all week: three thieves and one fool who would rather die than let go of his guitar.',
        'Then I stop laughing. The guitar. This fool has a guitar.'
      ],
      choices: {
        a: 'Send Canela galloping straight at them',
        b: 'Shout to Zurdo that tomorrow you’ll tell his mother everything'
      }
    },

    rescue_ok: {
      title: 'Three shadows run',
      text: [
        'Canela enters the alley like a black wave. Her shoes strike sparks off the cobbles, she rears against the moon and neighs so that the windows around light up one after another. The Fat One falls backwards into a pot of geraniums, Tato runs without looking back, and Zurdo stares at me as if I were the devil himself riding a mare.',
        '– *¡Esmeralda! ¡Que no es pa’ tanto!* It’s not such a big deal!',
        '– Go home to your mother, Zurdo. And give back the wallet.',
        'The wallet drops on the cobbles like a clipped wing. Zurdo vanishes. The American stands there with his mouth open and the case pressed to his chest. If he weren’t so tall, I’d say he looks like a lost puppy. He is tall. He still does.'
      ],
      choices: { a: 'Get down from the horse' }
    },

    rescue_hard: {
      title: 'Fallen, not beaten',
      text: [
        'Canela enters the alley, but the dark frightens her and she rears too sharply. I fly out of the saddle. The cobbles greet me like an old enemy. My ankle cracks like a dry twig underfoot.',
        'Zurdo laughs and comes towards me. And then the American, the fool, lifts his guitar case like a club and brings it down on his shoulder. Tato and the Fat One look at each other. Nobody paid them for this sort of thing. All three melt into the dark.',
        'The American kneels beside me. The crack in his guitar is bigger than before; I can see it in the moonlight.',
        '– *¿Estás… bien?*',
        'His Spanish is funny: Mexican, soft, with a movie cowboy’s accent. I curse in Caló, laugh and cry with pain, all three at once. He waits for me to finish. Then he offers me his hand.'
      ],
      choices: { a: 'Stand up' }
    },

    meet: {
      title: 'Esmeralda Montoya',
      text: [
        'She has black hair down to her waist, a red carnation behind her ear and hoops in her ears as big as bracelets. She smells of tobacco, of horse and of orange blossom. When she laughs at his accent, someone opens a third-floor window and shouts at them to shut up, and she shouts back something of which Johnny understands only the word “mother”.',
        '– *Me llamo Esmeralda.* Then, more quietly, like a secret that isn’t one: – Esme. *Y tú eres tonto.* And you are a fool.',
        'In English, with an accent from an old film: – *Brave… but stupid. Why you no give guitar?*',
        'Johnny doesn’t know what to answer, so he takes out Rafa’s crumpled letter.',
        '– I’m looking for Don Joaquín Montoya. Triana.',
        'She reads the address. Looks at him. At the address again. And laughs so hard that Canela snorts with embarrassment.',
        '– *¡Es mi abuelo!* That’s my grandfather. She slaps her forehead. – Rafa. The old fox. Of course he knew.'
      ],
      choices: {
        a: 'Walk beside her across the bridge and listen to her sing softly to herself',
        b: 'Give her the letter so she can read it to her grandfather herself'
      }
    },

    first_night: {
      title: 'Brandy, smoke and blues',
      text: [
        'Our patio smells of wet tiles and lemon blossom. Grandpa Joaquín reads Rafa’s letter under the lamp, mutters and sips from his glass. I pour the American a brandy, which he drinks like water and then coughs for ten minutes. I light a cigarette. I must look funny to him. He looks funny to me. That is something in common.',
        '– *Toca*, says Grandpa. Play.',
        'And Johnny plays. Not flamenco. That river thing of his, slow and heavy, with notes that bend like a willow over water. Grandpa listens with his eyes open, which means a lot, because he listens to guitarists with his eyes closed so as not to be disappointed. Then he says something I haven’t heard him say since Papá’s funeral:',
        '– *Este niño tiene pena negra.* This boy has black sorrow.',
        'Something in my chest tightens like a string someone is tuning too high. I don’t like it. Or I like it too much. In me those two things have always been neighbours.'
      ],
      choices: {
        a: 'Sing softly over his blues, in Spanish',
        b: 'Get up and show him what a real soleá is: with voice, with heels, with your back'
      }
    },

    abuelo: {
      title: 'Mornings under the lemon tree',
      text: [
        'Every morning at nine Grandpa Joaquín sits facing Johnny under the lemon tree. His fingers are twisted by arthritis like roots that went looking for water in stone, but when he holds the guitar they remember everything and forget the pain for a while.',
        '– *La soleá es la madre*, he says. Soleá is the mother. – Twelve beats. The accents fall on three, six, eight, ten and twelve. *Cuenta, americano. Cuenta hasta que sueñes contando.* Count until you count in your sleep.',
        'Johnny’s thumb, used to thumping a blues bass, learns to play *apoyando*: to strike the string and rest on the next one, the way a tired man leans against a wall. The sound grows full and warm, like a voice that comes from the chest and not the throat.',
        'Grandpa nods. Then he glances at the kitchen, where Esme sings tangos and bangs the pots as if they owed her something.'
      ],
      choices: {
        a: 'Work only on the thumb, until it blisters',
        b: 'Ask Grandpa Joaquín about Esme’s parents',
        c: 'Ask him to teach you alzapúa today'
      }
    },

    abuelo_ok: {
      title: 'Alzapúa',
      text: [
        'Grandpa shows it slowly, as to a child: the thumb strikes down through the strings, comes back up, then down again. Like the pendulum of a wall clock. Like a bird drinking from a fountain and lifting its head to swallow.',
        'Johnny tries fifty times. On the fifty-first the sound comes out round and full, and Grandpa laughs with no teeth and no voice, only with his shoulders, the way old people laugh when something surprises them pleasantly.',
        '– *¡Eso! Alzapúa.*',
        'From the kitchen Esme calls out without showing herself:',
        '– *¿Ya sabe, abuelo? ¡Milagro!* He can do it? A miracle!',
        'But Johnny can hear a smile in her voice.'
      ],
      choices: { a: 'To the kitchen, which smells of cumin' }
    },

    kitchen: {
      title: 'Tangos with a spoon',
      text: [
        'I’m making *espinacas con garbanzos*, spinach with chickpeas, the way Mamá taught me before she left: cumin, sherry vinegar, bread fried in olive oil and pounded in the mortar with garlic. And I sing, because I can’t cook without singing. Mamá used to say that food cooked in silence sticks in the throat.',
        'I sing tangos, quick and playful, with the wooden spoon for a microphone. Tangos is in four, but it rests on the first beat and claps on the second, third and fourth, like a woman who makes a man wait before she opens the door.',
        'The American stands in the doorway watching me. Then he sits at the table and starts tapping a fork on the edge of the plate. Wrong. Then better. Then almost right. I don’t tell him. I sing louder.',
        'I put the plate in front of him. He tastes it and closes his eyes, the way Grandpa closes his when he hears a good voice. He wants to say something nice to me in Spanish. I can see the words jostling in his mouth like people at a bus door.'
      ],
      choices: {
        a: 'Teach him palmas: sordas and claras, the way you really clap',
        b: 'Let him try to say something nice in Spanish'
      }
    },

    proposal: {
      title: 'The proposal',
      text: [
        'The night is warm as bread. We sit on the patio steps, me with a glass of brandy and a cigarette, him with the guitar on his knee. The moon is white and shameless and stares straight at us.',
        'I tell him everything. About Curro and Madrid, the note on the fridge, Doña Remedios and Corral de la Luna in four weeks. I say it in Spanish, slowly, and where he doesn’t understand me I draw in the air with my hands.',
        '– *Necesito un guitarrista.* I need a guitarist.',
        'Then in English, because I want to be sure he understands:',
        '– *You play, I sing. If you fail me… I kill you.*',
        'And I laugh, so he won’t see I mean it. He doesn’t laugh. He looks at me for a long time, the way you look at a river before you step into it. I don’t know whether to give him my hand at once or first find out whether he can even hold the compás when I sing. My heart says one thing. My pride says the other. They rarely agree.'
      ],
      choices: {
        a: 'Give him your hand: partners, no audition',
        b: 'An audition first: sing a soleá without warning and see if he follows'
      }
    },

    audition_ok: {
      title: 'Step in step',
      text: [
        'I start singing without warning, *a palo seco*, voice alone, the way you sing when there is nothing else. He finds the key after one bar, like a man who has found a hand in the dark. On the twelfth beat he lands with me, exactly, step in step.',
        'I stop. I say nothing. I drink brandy, because I have to do something with my mouth or I’ll say something stupid.',
        '– *Vale*, I say. All right.',
        'I can’t say more. My throat is full of something that isn’t brandy.',
        'From the second-floor window Grandpa shouts “¡Ole!”. When Grandpa shouts olé at someone for the first time in three years, the world should stop and write down the date.'
      ],
      choices: { a: 'Partners' }
    },

    audition_ko: {
      title: 'He falls behind but doesn’t give up',
      text: [
        'I sing a soleá. He wanders, misses the twelfth beat, then the tenth, then laughs at himself, quietly, without taking offence, and starts again. He doesn’t get angry. He doesn’t apologise. He just tries again, like a wave that doesn’t know the shore is stronger.',
        'On the third try he plays slower but in time, and slips under my voice a blue note that shouldn’t be there. Only it is beautiful. I hate it when something that shouldn’t be there is beautiful. My whole life is full of such things.',
        '– *Mal. Muy mal*, I say. Bad. Very bad.',
        'Then, after a sip of brandy:',
        '– *Pero vale.* But it’ll do. You’ll learn. And, quietly, to myself: I’ll teach him.'
      ],
      choices: { a: 'Partners' }
    },

    partners: {
      title: 'Partners',
      text: [
        'Esme shakes his hand like a man closing a deal on a horse, then kisses him on both cheeks like a woman from Triana, who doesn’t close deals but makes promises. She picks a red carnation from the pot and tucks it behind his ear. Grandpa Joaquín laughs so hard he starts coughing and someone has to bring him water.',
        '– *Mañana empezamos. Alegrías.* Tomorrow we start. Alegrías.',
        'She dances a few steps on the tiles to show him: arms high like branches, back taut as a string, heels rattling. – Alegrías is from Cádiz, from the sea. It has to sound of salt. If it doesn’t sound of salt, I’ll throw you in the river to remind you.',
        'That evening Johnny writes in his notebook: “Twenty-one days. Soleá, alegrías, bulerías. And don’t fall in love.”',
        'He crosses out the last part. Then he writes it again, smaller. Then he closes the notebook, as if it might give something away.'
      ],
      choices: { a: 'Unfold the map of Seville' }
    },

    h_river: {
      title: 'Picado on the bridge',
      text: [
        'At sunset the Triana bridge turns gold and the river beneath pretends to be wine. Johnny sits on the railing and plays picado: index, middle, index, middle, *apoyando*, every note a drop falling into a glass. Slowly. Then faster. Then slowly again, because Rafa used to say: *“Rápido es fácil. Limpio es difícil.”* Fast is easy. Clean is hard.',
        'Two children stop and begin to dance, solemn as grown-ups. An old man with a cane drops a coin in the case and says something about youth that Johnny doesn’t understand but remembers the tune of. A tourist takes a photo. The Guadalquivir flows beneath his feet, heavy and patient, and for the first time Johnny thinks that the two rivers in his life would probably like each other.'
      ],
      choices: {
        a: 'Play for the people and the coins in the case',
        b: 'Turn to the river and play only for it: scales, clean and slow'
      }
    },

    h_bulerias: {
      title: 'Sunday in the patio',
      text: [
        'On Sunday the Montoya patio fills like a church at Easter: cousins, aunts, neighbours, children running between the grown-ups’ legs. Someone brings *jamón*, someone a bottle, someone only himself and his voice, which is the most precious of all. Grandpa Joaquín sits down with the guitar and everyone claps palmas in a circle.',
        'Bulerías is the fastest and craftiest of all. The count starts not at one but at twelve: *doce*, then three, six, eight, ten. The dancers step into the circle one by one for a single compás and step out laughing, as if they had stolen something. The cousins look at Johnny with the curiosity you’d give a dog that supposedly talks.',
        '– *¿El americano sabe?* Can the American do it?',
        'Grandpa hands him the guitar without a word. The circle closes.'
      ],
      choices: {
        a: 'Take the guitar and hold the compás for the whole circle',
        b: 'Politely decline and clap palmas with the others'
      }
    },

    h_bulerias_ok: {
      title: '“¡Ese americano!”',
      text: [
        'Johnny holds the compás. It isn’t pretty, it isn’t fast like Grandpa’s, but it’s steady as a train on well-laid rails. The cousins step in to dance one after another, the aunts shout *¡Agua!*, which here means it’s getting hot, and the children clap so hard their palms hurt.',
        'Esme goes in last. She dances facing him, looks him in the eye without blinking, and on the tenth beat stops dead, right on the accent, like a door slammed by the wind. He stops with her. In the same second.',
        'The patio roars.',
        'Grandpa Joaquín pats Johnny on the shoulder, twice, the way you pat a horse that has won:',
        '– *Ya eres de Triana. Un poquito.* You’re from Triana now. A tiny bit.'
      ],
      choices: { a: 'Back to the map' }
    },

    h_campo: {
      title: 'Sunset on Canela',
      text: [
        'We ride to Uncle Antonio’s cortijo, both of us on Canela, because the American can’t ride. He holds me round the waist as if he were about to fall into a canyon, and the canyon is half a metre below him. I laugh the whole way. So does Canela, in her own way.',
        'The hills are golden, the grass is dry and smells of honey and dust. At the top we stop. The sun comes down slowly, the way Grandpa comes down the stairs: step by step, without complaining. He tells me about his Grandma Lupe, about the river, about an old man who played the blues with the neck of a bottle on his finger. I tell him about Papá, who played the white guitar, and about Mamá, who one morning simply wasn’t in the kitchen.',
        'I have never told anyone like that. In whole sentences.',
        'Then we are silent. He looks at me. I look at him. Canela grazes. The world is quiet, but inside me it is bulerías: fast, crafty, and it starts at twelve.'
      ],
      choices: {
        a: 'Kiss him before you change your mind',
        b: 'Teach him how to say “sunset”, “horse” and “fear” in Spanish',
        c: 'Laugh out loud, jump on Canela and let him chase you'
      }
    },

    h_corral: {
      title: 'Corral de la Luna',
      text: [
        'Corral de la Luna is an old seventeenth-century courtyard: three storeys of wooden galleries carved by people long dead, and the sky for a ceiling. Doña Remedios, a short woman with enormous glasses, shows Johnny round and counts the chairs out loud, the way some people count money:',
        '– *Doscientas personas. Y críticos de Madrid.* Two hundred people. And critics from Madrid.',
        'The poster hangs on the wall. *ESMERALDA MONTOYA, al cante. CURRO MONTOYA, a la guitarra.* Curro’s name is still there, printed in handsome letters. Doña Remedios shrugs without taking her eyes off the chairs:',
        '– *Ya lo cambiaremos.* We’ll change it.',
        'Johnny stands alone on the stage. The empty chairs look at him, patiently, like a jury. At the exit there is a stall of hand-painted fans: roses, doves, swallows.'
      ],
      choices: {
        a: 'Sit on the stage and imagine the concert, beat by beat',
        b: 'Buy a fan with swallows for Esme (€50)'
      }
    },

    h_rumba: {
      title: 'Friday on the Alameda',
      text: [
        'On Friday night the Alameda is full as a glass someone has poured too generously. My cousins play rumba outside a bar on two guitars and a cajón. Rumba isn’t sacred like soleá. It’s for laughing, for dancing, for beer that spills. It’s flamenco that has taken its shoes off.',
        'I pull the American into the circle. I tell him: *¡El ventilador!* The fan. A rasgueado where the hand spins like a propeller: thumb down, index down, thumb up. He tries, laughs, tries again, and suddenly catches the rhythm: one, two-and, three.',
        'I sing at the top of my lungs. I dance without thinking, because thinking gets in the way of feet. I laugh out loud when he tries to dance: he dances like a stork on ice, with all his dignity. But he looks at me the way nobody ever has. Without wanting anything. Just looking. Like a man who has found a place on the map that isn’t on the map.'
      ],
      choices: {
        a: 'Make him play all night until his hand learns it',
        b: 'Pull him in to dance with you, however funny he is'
      }
    },

    stolen: {
      title: 'An empty chair',
      text: [
        'The morning begins with a cry. Esme stands in the patio in her nightdress, hair loose, pointing at the chair under the lemon tree. The case is there, open like a mouth that wanted to say something and fell silent. The guitar is gone.',
        'On the cobbles by the gate there is mud and a shoe print. The neighbour across the street saw three men at dawn: a tall one, a short one and a fat one. Esme curses in Caló for so long and so inventively that Grandpa Joaquín covers his ears, and then, when she stops for breath, uncovers them so as not to miss the rest.',
        'Johnny stands before the empty case as before a grave. That guitar crossed the ocean with him. It has a crack he knows like a scar on his own hand. Without it his hands are just hands.',
        '– Tomorrow is Thursday, Esme says quietly. With her, quiet is more frightening than shouting. – *El Jueves.* The market. Everything stolen in Seville ends up there sooner or later, the way all rivers end up in the sea.'
      ],
      choices: {
        a: 'Tell Esme everything and let her lead',
        b: 'Go alone round the bars of the Alameda and ask with your Spanish'
      }
    },

    market: {
      title: 'Thursday on Calle Feria',
      text: [
        'El Jueves is the attic of all Seville carried out into the street: old fans, keys without doors, records, Virgins with chipped noses, knives, headless dolls, letters from people nobody remembers anymore. I walk slowly, leading Canela by the reins, looking at every table the way Mamá looked at fish at the market: with suspicion and hope.',
        'And there he is. Zurdo, in a new hat, selling the American’s guitar to a German in sandals. The crack above the rosette. The strap with *Memphis* written on it in biro. A hundred euros, says Zurdo, with the face of a man selling a holy relic. The German is counting notes.',
        'My blood boils like milk forgotten on the stove. I drop my cigarette and grind it out slowly, as if it were Zurdo. The American is behind me, breathing like a bull before the ring.'
      ],
      choices: {
        a: 'Grab the guitar and leap onto Canela',
        b: 'Pay Zurdo a hundred euros before the German does',
        c: 'Say loudly, in front of the whole market, that his mother will hear about everything'
      }
    },

    guitar_back: {
      title: 'The guitar comes home',
      text: [
        'The guitar is in Johnny’s hands. He hugs it like a child lost in a crowd and found again, checks the crack with his thumb, then tunes it right there on the pavement, between a record stall and a stall of saints.',
        'Esme stands beside him, out of breath, hair tousled, laughing. Zurdo has evaporated. The German apologises in three languages, none of them Spanish.',
        'Johnny looks at her and says slowly, without a mistake, in words he has been rehearsing in his head all his life without knowing for whom:',
        '– *Gracias. Eres… increíble.*',
        'She stops laughing. For one second. Then she tugs his ear, the way you tug the ear of a child who has said something too true.',
        '– *Ya lo sé.* I know.'
      ],
      choices: { a: 'Home, to Triana' }
    },

    guitar_lost: {
      title: 'The white guitar',
      text: [
        'Zurdo slipped away. He vaulted a table, knocked down Virgins and records and vanished into the crowd with the guitar under his arm like a stolen child. Canela couldn’t get between the stalls. I screamed. The American ran until the market swallowed him, and then came back, slowly, empty-handed.',
        'In the evening Grandpa comes down from his room with a case I haven’t seen in twelve years, since we buried Papá. Inside is the white cypress guitar. Grandpa hands it to Johnny with both his crooked hands and says:',
        '– *Mi hijo la tocaba. Ahora tú.* My son played it. Now you.',
        'I cry without wanting to. I hate crying in front of people, and now I’m crying in front of two. Johnny holds the guitar as if it could break from a look. When he plays, the sound is thin and bright, and I hear Papá, and the American, and myself, all in one chord.',
        'Maybe nothing is lost for nothing. Maybe things only change hands.'
      ],
      choices: { a: 'Hug Grandpa' }
    },

    seguiriya: {
      title: 'Siguiriya',
      text: [
        'On the night before the last week Grandpa Joaquín teaches Johnny the siguiriya. The deepest of all. Five beats that limp: short, short, long, long, short. Like a man who walks and stops because he can’t breathe.',
        '– *Es un llanto*, says Grandpa. It is a lament.',
        'Johnny plays and suddenly understands. This is the Delta. This is Grandma Lupe singing over his grandfather’s grave in a voice that doesn’t tremble. This is the blues, born of a sorrow that can’t be said in words, and so is played. Two rivers, two banks, the same water. His fingers find a note Grandpa Joaquín never taught him, and Grandpa nods slowly, his eyes full of lamplight.',
        'Then the phone rings. Grandma Lupe, from Clarksdale. A video call. She’s fine; she just wanted to hear her grandson. She sees Esme behind his shoulder and raises her eyebrows, slowly, the way only grandmothers and Rafa can:',
        '– *¿Y esta muchacha tan guapa?* And who is this pretty girl?'
      ],
      choices: {
        a: 'Play the siguiriya for Grandma Lupe, over the phone',
        b: 'Hand the phone to Esme and let them talk in Spanish'
      }
    },

    curro: {
      title: 'Curro comes back',
      text: [
        'Three days before the concert Curro is standing in our patio as if he had never left. The Madrid deal fell through, he says, without saying why. He brings a bottle and the smile he has used all his life to get out of everything.',
        '– *Prima, ya estoy aquí. El concierto es nuestro.* Cousin, I’m here. The concert is ours.',
        'The aunts nod. Family is family, the American is a guest, and guests don’t stay forever. Curro plays well. Very well. He has played since he was a child, with fingers that know everything except how to stay.',
        'Everyone is looking at me. The American stands by the lemon tree with his guitar and says nothing, and his silence is more polite than all the words in the patio.',
        'My heart beats like heels on a wooden stage. Curro left me with a note on the fridge. Johnny came and stayed. One is blood. The other is a choice. Nobody ever taught me which weighs more.'
      ],
      choices: {
        a: 'Say in front of the whole family: “I play with Johnny. Full stop.”',
        b: 'Propose a duel: bulerías in the patio, whoever holds the compás plays',
        c: 'Propose both guitars together: Curro and Johnny on one stage'
      }
    },

    duel_win: {
      title: 'The duel',
      text: [
        'A circle in the patio. Curro plays first: fast, dazzling, like fireworks that end before you’ve had your fill. Johnny plays second: slower, but every accent drops like a stone into a well, with an echo, and at the end he slips his blue note onto the tenth beat, where no one expects it and where it has always been.',
        'Esme steps into the circle and dances to his compás. Grandpa Joaquín strikes the tiles with his cane:',
        '– *¡Ese es el compás!* That is the compás!',
        'Curro looks for a long time. Then he laughs, throws an arm round Johnny’s neck and says in his ear something that sounds like an insult:',
        '– *Americano cabrón.*',
        'In Triana it is a compliment. One of the highest.'
      ],
      choices: { a: 'The night before the concert' }
    },

    duel_lose: {
      title: 'Curro is better. For now.',
      text: [
        'Curro plays like a storm that knows the way. Johnny gets lost on the fifth compás, loses the twelfth beat and stops. The patio falls silent. Something in his chest curls up like paper in a fire.',
        'But then Curro does something nobody expects, least of all himself. He holds out his hand.',
        '– *Tú tienes algo que yo no tengo. Tocamos juntos.* You have something I don’t. We’ll play together.',
        'Esme sighs, lights a cigarette and laughs out loud with a relief you can hear all the way to the bridge. Two guitars. Maybe there always had to be two, like rivers, for there to be a sea.'
      ],
      choices: { a: 'The night before the concert' }
    },

    night_before: {
      title: 'The bridge, the last night',
      text: [
        'On the last night the Triana bridge is empty: only a fisherman catching nothing and a cat waiting to catch something. The river is black and full of lights, as if the city had thrown all its windows into it. Esme smokes and says nothing, which is not like her.',
        'Johnny holds the guitar and thinks of everything. Grandma Lupe and the porch. Rafa and the two sugars. The three dancers, the alley, the hooves, the spinach with chickpeas and the word *embarazada*. He thinks that after the concert he has to go back. Or that he doesn’t. The two thoughts weigh the same and he holds one in each hand.',
        'Esme flicks her cigarette into the river. It draws a small red arc and goes out.',
        '– *¿Y tú? ¿Qué vas a hacer después?* And you? What are you going to do afterwards?'
      ],
      choices: {
        a: 'Tell her the truth: that you love her',
        b: 'Give her Grandma Lupe’s medal',
        c: 'Say nothing, and play something new: blues por bulerías'
      }
    },

    concert_eve: {
      title: 'Five minutes before',
      text: [
        'The dressing room is small; the bulbs round the mirror are hot as July. I put on my lipstick twice, because my hand is shaking, and then wipe it off and put it on a third time, because the second was better than the first but not good enough.',
        'My ankle doesn’t hurt. Nothing hurts. Only my heart thumps like a cajón under someone else’s hands.',
        'One sip of brandy, just one. One cigarette, on the step to the back yard, where the bins and the jasmine smell together, the way life smells. I laugh out loud for no reason, and Johnny, tuning his guitar in the corner, laughs with me without asking why. It is the nicest thing a man has ever done for me.',
        'Doña Remedios pokes her head round the door:',
        '– *Lleno total. Y los de Madrid en primera fila.* Full house. The Madrid people are in the front row.',
        'I take Johnny’s hand. It is cold. So is mine. Two cold hands make one warm one, Mamá used to say. *Vamos.*'
      ],
      choices: { a: 'On stage' }
    },

    concert: {
      title: 'Corral de la Luna',
      text: [
        'Light falls on the wooden stage like water from a bucket. Two hundred faces in the dark, three storeys of galleries and the sky above, full of stars that have also bought tickets. Johnny sits on the chair, sets the *cejilla* on the second fret and takes a breath the way you take a breath before diving.',
        'Esme stands in the centre with a fan in her hand. She looks at him over her shoulder. Nods once.',
        'The first chord.'
      ],
      choices: {}
    },

    end_duende: {
      title: 'Blues & Duende',
      text: [
        'In the last bulerías something happens. I can’t explain it, and I don’t want to. Johnny slips that blue note of his onto the tenth beat, I let out an *¡Ay!* I never planned, one that isn’t mine but older than me, and the air in the courtyard changes the way air changes before lightning. People stand up without knowing why. A woman on the second floor is crying. The critic from Madrid takes off his glasses, as if they were keeping him from hearing.',
        'That is duende. Grandpa says it comes rarely, like a comet, and never when you are waiting for it. Grandma Lupe says that when you hear it, you won’t ask. They are both right. I don’t ask.',
        'After the concert, on the bridge, Johnny kisses me. Or I kiss him. I don’t remember. I remember the moon was white and shameless and stared straight at us, and the river was full of lights that belonged to no city.',
        'A year later we play in New Orleans, in Madrid and in a bar in Clarksdale where Grandma Lupe sits in the front row and claps palmas better than my aunts. We call the show *Blues y duende*. Canela stays in Triana. I always go back to her. And Johnny always goes back with me. The two rivers finally know about each other.'
      ]
    },

    end_promise: {
      title: 'The Promise',
      text: [
        'The concert was good. Not perfect: good, which is more. Esme sang like a storm, Johnny held the compás like an anchor, and the audience shouted olé exactly where it should. Doña Remedios invited them back for the autumn.',
        'Only Johnny’s visa was running out, and Grandma Lupe needed him for the harvest. At Seville airport Esme didn’t cry. She smoked, laughed, cursed in Caló loudly enough to make security turn round. Then she grabbed him by the collar, the way you grab a rein:',
        '– *En diciembre voy a tu río. Y me enseñas el blues. Promételo.* In December I’m coming to your river. And you’ll teach me the blues. Promise.',
        'December. Clarksdale. Cold, for the first time in years. Johnny stands at the bus station with two cups of tea going cold. Off the bus steps a woman with black hair, a red carnation behind her ear and a case holding her father’s white guitar. She laughs so loudly that the sheriff’s dog starts barking and doesn’t stop until she says something to it in Spanish.',
        'Grandma Lupe is waiting for them on the porch. There are chickpeas. There is spinach. There is cumin. And a record that crackles.'
      ]
    },

    end_friends: {
      title: 'Two guitars, one bridge',
      text: [
        'The concert went well. The critics wrote that “the American carries something from his own river”, and of me that I “sing like a storm that has read books”. I’ll have that put on my grave. Doña Remedios invited us back.',
        'But the words that needed saying were not said. On the bridge, after the concert, Johnny played and I smoked. It was beautiful and sad, like a siguiriya: five beats that limp, and not one lands where you expect it.',
        'He left on Monday. He writes to me every week, in Spanish, better and better, with fewer and fewer mistakes, and I’ve started looking for them, because I miss them. He teaches me the blues by video. I teach him siguiriya. Sometimes we play at the same time, each on our own bank, and I don’t know who is waiting for whom.',
        'Maybe one day we’ll tell each other everything. The compás is a circle: whatever doesn’t land on this beat will land on the next. *Ojalá.* Let’s hope.'
      ]
    },

    end_lesson: {
      title: 'The compás forgives',
      text: [
        'In the bulerías I lost the twelfth beat. Then the tenth. Then myself. Esme turned, looked at me, and instead of getting angry raised her hand and stopped the music with one movement, the way you stop a horse. And she sang alone, *a palo seco*, no guitar, only a voice bigger than the courtyard. The audience froze. Then it rose to its feet.',
        'After the concert we sat in the kitchen. She cooked and sang, as always, and said not a word about the bulerías. Neither did I. Then she put a plate in front of me and said:',
        '– *El compás perdona. Pero hay que volver.* The compás forgives. But you have to come back.',
        'I stayed six more months. I played every morning with Grandpa Joaquín under the lemon tree and every evening on the bridge, for the river. The next spring Corral de la Luna invited us again, and this time…',
        'But that is another story. The circle comes back to the beginning. You can play it again.'
      ]
    }
  },

  journal,
  bridges,
  lessons
}
