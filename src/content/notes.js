// Paragraphs that appear only when a flag is set.
//  ifFlag: shown whenever the flag is set (memories, consequences)
//  echo:   shown only right after the choice that set the flag (map results)
//  a note may be { at: k, text } to stand after paragraph k (0-based) instead of at the end of the page
export default {
  bg: {
    end_lesson: { ifFlag: { two_guitars: { at: 0, text: 'Курро спря заедно с мен, на същия удар, сякаш и той беше сбъркал. Не беше. После, в гримьорната, само ме тупна по рамото: *Otra vez. Desde el uno.* Пак. От едно.' } } },
    end_friends: { ifFlag: { two_guitars: { at: 2, text: 'Курро остана в Триана. Свири с мен всеки петък, втора китара, и понякога на десетия удар пъха една блус нота, която не е негова. Не му казвам откъде е. Той знае.' } } },
    end_promise: { ifFlag: { two_guitars: { at: 0, text: 'Курро свири втора китара, и то така, че Джони звучеше по-добре, отколкото е. На плаката за есента до двете им имена има и трето: Курро. Сам го поиска.' } } },
    end_duende: { ifFlag: { two_guitars: { at: 1, text: 'Курро свири втора китара и нито веднъж не се опита да мине отпред. След концерта ми каза, че за пръв път е свирил за някой друг, а не за себе си. После добави, че никога повече няма да го прави. Лъжеше.' } } },
    concert: { ifFlag: { two_guitars: { at: 0, text: 'На втория стол, на половин крачка зад него, сяда Курро. Слага своята *cejilla* на същия праг, поглежда Джони и вдига вежди: ти започваш.' } } },
    market: { ifFlag: { found_trail: 'Джони дойде на пазара преди мен, с испанския си на баба Лупе и с очите на човек, който не е спал. Научил е от едно момче при моста, че китарата е у Ел Сурдо, на сергията до тенекиджията. Не знам дали да го целуна, или да го набия, че е ходил сам.' } },
    meet: { ifFlag: { esme_ankle: 'Тя накуцва, опира се на рамото му и ругае на всяка крачка, с изобретателност, която Джони не е срещал дори при баба Лупе. Но не пуска ръката му чак до моста.' } },
    kitchen: { ifFlag: { heard_parents: 'Дядо му е разказал за татко и за мама. Виждам го по начина, по който ме гледа: без жал, но внимателно, като човек, който носи чаша, пълна до ръба, и се страхува да не разлее и капка.' } },
    proposal: { ifFlag: { embarazada: 'На обяд той искаше да ми каже, че се срамува от испанския си, и каза: *„Estoy embarazada.“* Бременна съм. Смях се, докато не ми потекоха сълзи, а дядо се задави с нахута. От този ден го наричам *la embarazada*, а той се изчервява до ушите и не спори.' } },
    curro: { ifFlag: { saw_poster: 'Джони вече знае. Видял е плаката с името на Курро в Корал де ла Луна и не ми е казал нищо. Само свиреше онази вечер по-дълго от обикновено, сякаш искаше да изтрие нещо с пръсти.' } },
    night_before: { ifFlag: { kissed: 'Помниш вкуса на онази целувка на хълма. Тя също я помни: личи си по това как не те поглежда.' } },
    concert_eve: {
      ifFlag: {
        two_guitars: { at: 2, text: 'В другия ъгъл Курро настройва своята китара по тази на Джони, струна по струна, без да го поглежда. После казва, на никого: *La segunda es mía.* Втората китара е моя. Курро никога през живота си не е свирил втора китара. Тази вечер ще свири.' },
        gave_medal: 'На шията ми виси сребърната Богородица на баба Лупе. Студена е, после става топла, като ръка, която е решила да остане.',
        confessed: 'Снощи на моста той ми каза, че ме обича. Не му отговорих. Ще му отговоря с песента. Песните не лъжат, дори когато аз лъжа.',
        fan: 'В ръката ми е ветрилото с лястовиците. Той го пъхна в нея преди малко, без дума, и излезе, преди да видя лицето му.'
      }
    }
  },
  en: {
    end_lesson: { ifFlag: { two_guitars: { at: 0, text: 'Curro stopped with me, on the same beat, as if he had slipped too. He hadn’t. Later, in the dressing room, he just clapped me on the shoulder: *Otra vez. Desde el uno.* Again. From one.' } } },
    end_friends: { ifFlag: { two_guitars: { at: 2, text: 'Curro stayed in Triana. He plays with me every Friday, second guitar, and sometimes on the tenth beat he slips in a blue note that isn’t his. I don’t tell him where it comes from. He knows.' } } },
    end_promise: { ifFlag: { two_guitars: { at: 0, text: 'Curro played second guitar, and played it so that Johnny sounded better than he is. On the poster for the autumn, next to their two names, there is a third: Curro. He asked for it himself.' } } },
    end_duende: { ifFlag: { two_guitars: { at: 1, text: 'Curro played second guitar and not once tried to step in front. After the concert he told me it was the first time he had played for someone else and not for himself. Then he added that he would never do it again. He was lying.' } } },
    concert: { ifFlag: { two_guitars: { at: 0, text: 'On the second chair, half a step behind him, Curro sits down. He puts his own *cejilla* on the same fret, looks at Johnny and raises his eyebrows: you start.' } } },
    market: { ifFlag: { found_trail: 'Johnny got to the market before me, with his Grandma Lupe Spanish and the eyes of a man who hasn’t slept. A boy by the bridge told him the guitar is with El Zurdo, at the stall next to the tinsmith. I don’t know whether to kiss him or hit him for going alone.' } },
    meet: { ifFlag: { esme_ankle: 'She limps, leans on his shoulder and curses at every step with an inventiveness Johnny has never met, not even in Grandma Lupe. But she doesn’t let go of his hand all the way to the bridge.' } },
    kitchen: { ifFlag: { heard_parents: 'Grandpa has told him about Papá and Mamá. I can tell by the way he looks at me: without pity, but carefully, like a man carrying a glass full to the brim and afraid to spill a drop.' } },
    proposal: { ifFlag: { embarazada: 'At lunch he wanted to tell me he was embarrassed about his Spanish, and he said: *“Estoy embarazada.”* I’m pregnant. I laughed until I cried, and Grandpa choked on his chickpeas. Since that day I call him *la embarazada*, and he blushes to his ears and doesn’t argue.' } },
    curro: { ifFlag: { saw_poster: 'Johnny already knows. He saw the poster with Curro’s name at Corral de la Luna and said nothing to me. He just played longer than usual that evening, as if he wanted to rub something out with his fingers.' } },
    night_before: { ifFlag: { kissed: 'You remember the taste of that kiss on the hill. She remembers it too: you can tell by the way she doesn’t look at you.' } },
    concert_eve: {
      ifFlag: {
        two_guitars: { at: 2, text: 'In the other corner Curro tunes his guitar to Johnny’s, string by string, without looking at him. Then he says, to no one: *La segunda es mía.* The second guitar is mine. Curro has never played second guitar in his life. Tonight he will.' },
        gave_medal: 'Grandma Lupe’s silver Virgin hangs round my neck. It is cold, then warm, like a hand that has decided to stay.',
        confessed: 'Last night on the bridge he told me he loves me. I didn’t answer. I’ll answer with the song. Songs don’t lie, even when I do.',
        fan: 'In my hand is the fan with the swallows. He slipped it there a moment ago, without a word, and went out before I could see his face.'
      }
    }
  },
  es: {
    end_lesson: { ifFlag: { two_guitars: { at: 0, text: 'Curro paró conmigo, en el mismo tiempo, como si también él se hubiera equivocado. No era así. Luego, en el camerino, solo me dio una palmada en el hombro: *Otra vez. Desde el uno.*' } } },
    end_friends: { ifFlag: { two_guitars: { at: 2, text: 'Curro se quedó en Triana. Toca conmigo todos los viernes, de segunda, y a veces en el tiempo diez cuela una nota de blues que no es suya. No le digo de dónde viene. Él lo sabe.' } } },
    end_promise: { ifFlag: { two_guitars: { at: 0, text: 'Curro tocó de segunda, y tocó de manera que Johnny sonaba mejor de lo que es. En el cartel del otoño, junto a sus dos nombres, hay un tercero: Curro. Lo pidió él mismo.' } } },
    end_duende: { ifFlag: { two_guitars: { at: 1, text: 'Curro tocó de segunda y ni una vez intentó ponerse delante. Después del concierto me dijo que era la primera vez que tocaba para otro y no para sí mismo. Luego añadió que no lo haría nunca más. Mentía.' } } },
    concert: { ifFlag: { two_guitars: { at: 0, text: 'En la segunda silla, medio paso detrás de él, se sienta Curro. Pone su *cejilla* en el mismo traste, mira a Johnny y levanta las cejas: empiezas tú.' } } },
    market: { ifFlag: { found_trail: 'Johnny llegó al mercadillo antes que yo, con su español de abuela Lupe y los ojos de quien no ha dormido. Un chaval del puente le dijo que la guitarra la tiene El Zurdo, en el puesto junto al hojalatero. No sé si besarlo o darle un guantazo por ir solo.' } },
    meet: { ifFlag: { esme_ankle: 'Cojea, se apoya en su hombro y maldice a cada paso con una inventiva que Johnny no ha conocido ni en la abuela Lupe. Pero no le suelta la mano hasta el puente.' } },
    kitchen: { ifFlag: { heard_parents: 'El abuelo le ha contado lo de papá y mamá. Lo noto en cómo me mira: sin lástima, pero con cuidado, como quien lleva un vaso lleno hasta el borde y teme derramar una gota.' } },
    proposal: { ifFlag: { embarazada: 'A mediodía quiso decirme que le daba vergüenza su español y dijo: *«Estoy embarazada»*. Me reí hasta llorar, y el abuelo se atragantó con los garbanzos. Desde ese día lo llamo *la embarazada*, y él se pone rojo hasta las orejas y no discute.' } },
    curro: { ifFlag: { saw_poster: 'Johnny ya lo sabe. Vio el cartel con el nombre de Curro en el Corral de la Luna y no me dijo nada. Solo tocó más rato que de costumbre aquella noche, como si quisiera borrar algo con los dedos.' } },
    night_before: { ifFlag: { kissed: 'Recuerdas el sabor de aquel beso en la loma. Ella también lo recuerda: se nota en cómo evita mirarte.' } },
    concert_eve: {
      ifFlag: {
        two_guitars: { at: 2, text: 'En el otro rincón Curro afina su guitarra por la de Johnny, cuerda a cuerda, sin mirarlo. Luego dice, a nadie: *La segunda es mía.* Curro no ha tocado de segunda guitarra en su vida. Esta noche lo hará.' },
        gave_medal: 'Llevo al cuello la Virgen de plata de la abuela Lupe. Está fría, luego se calienta, como una mano que ha decidido quedarse.',
        confessed: 'Anoche, en el puente, me dijo que me quiere. No le contesté. Le contestaré con el cante. Los cantes no mienten, aunque yo mienta.',
        fan: 'En la mano tengo el abanico de golondrinas. Me lo puso ahí hace un momento, sin decir nada, y salió antes de que pudiera verle la cara.'
      }
    }
  }
}
