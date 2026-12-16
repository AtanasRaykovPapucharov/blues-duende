// Short bridges: what happened right after a choice. Shown at the top of the next page,
// in the voice of the scene where the choice was made. Key: node → choice (+ _ok / _ko for dice).
export default {
  start: {
    a: 'Johnny stays. Grandma Lupe makes cinnamon coffee though it is midnight and says nothing until he sits down. Then she unclasps the silver Virgin of Guadalupe from her neck and lets it fall into his palm, still warm. – *Para que alguien te cuide allá.* So someone looks after you over there. They talk until dawn: about Sonora, about the grandfather Johnny doesn’t remember, about the river. At the airport she doesn’t cry. She cries later, in the car, but he will never know that. Over the ocean Johnny holds the medal and falls asleep with a hand on his chest, like a man taking an oath.',
    b: 'Hambone’s smells of beer, of fried catfish and of a hundred years of blues. Johnny plays his last set on a stage the size of a door, a bottleneck on his little finger, and the night bends around him like a string. Somebody cries. Somebody dances alone. The hat comes back full: a hundred and fifty dollars, crumpled like letters. Hambone hugs him at the door and says the blues started in Africa, passed through Spain and is only going back to visit its relatives. At the airport Johnny sleeps with the case between his knees. In his dream the river flows east.'
  },
  arrive: {
    a: 'Johnny follows the sound before he has decided to. He loses it at one corner, finds it at the next, loses it again, like a cat that leads you somewhere and pretends not to know you. The guitar stops and starts, and he follows it like a trail of breadcrumbs until he reaches a narrow side door, left open just wide enough for one song.',
    b: 'The fishermen wave him onto the sand without asking. The sardines on their skewers are hot, salty and smell of olive smoke. Johnny eats with his fingers like they do and asks, in Grandma Lupe’s kitchen Spanish, about the guitar from the theatre. The oldest one laughs: – *Es Rafa. El que enseña a las niñas a bailar.* That’s Rafa, who teaches the girls to dance. He points at the door with his skewer and tells him not to be shy. Shyness, he says, is like a sardine: best while it’s fresh, after that it only smells.'
  },
  theatre: {
    a_ko: 'Johnny starts his saddest blues. But on the third bar Rafa raises a hand without opening his eyes. – *Bonito. Ahora, por soleá.* Pretty. Now, por soleá. Johnny doesn’t know what that is. He doesn’t even know where to start. He only knows that everyone is watching.',
    b: 'Johnny sets the case on the floor and tells the truth, in Grandma Lupe’s words: that he plays the blues, that he knows nothing about flamenco, that he crossed an ocean to learn. Lola raises an eyebrow. Carmen stops counting. Rafa looks at him for a long time, then smiles for the first time. – *Por lo menos no mientes.* At least you don’t lie. He hands him the guitar. – Show me what you don’t know.'
  },
  rafa: {
    a: 'Johnny chooses rhythm. He plays for the dancers every night until the floor under their heels starts to sound like a second guitar. Carmen counts out loud, then in a whisper, then not at all, because she can see he is counting for her. On the last night Lola doesn’t roll her eyes. That is praise.',
    b: 'Johnny chooses fingers. He climbs alone to the roof of the guesthouse, among the hanging sheets, and plays slowly: the thumb, the melody, the thumb again. The gulls listen with their heads tilted. His fingers hurt, then stop hurting, then start to listen to him. A woman on the next roof takes in her washing more slowly than she needs to.',
    c: 'Johnny sits down across from Rafa and plays his falseta back to him, note for note, no mistakes, with the phrasing he has been stealing every night from behind the curtain. Rafa listens without blinking. Then he lights a cigarette and says: – *Ladrón.* Thief. And laughs so hard that the three dancers peek in to see what is going on. In his world it is the highest praise: to steal something without breaking it.'
  },
  bus: {
    a: 'Johnny talks to the woman the whole way, with every word he has, and where the words run out, with his hands. She tells him about her son, her husband, the olives. When the bus pulls into Seville she takes his wrist in a palm as hard as bark. – *Por la Alameda, de noche, no vayas con eso.* Don’t walk the Alameda at night with that. She taps the case. – *Que los de allí no roban zapatos. Roban guitarras.* Those over there don’t steal shoes. They steal guitars.',
    b: 'Johnny runs his fingers along the neck through the open case and plays picado without a sound, only fingers, like a man praying silently. Index, middle, index, middle. The olives pass the window like an endless scale. The woman beside him stops talking and watches his hands, then falls asleep with her head on his shoulder, as if he really were playing a lullaby.'
  },
  esme_morning: {
    a: 'I cook *papas aliñás* for Grandpa, the way he likes them: onion, parsley, a little vinegar. I sing while I stir and he taps his cane on the floor in time without being asked. In the evening I run out of tobacco. Of course I do. I put on my jacket, saddle Canela and ride down to the Alameda. If fate wants something from me, it will have to catch me on my way to buy tobacco.',
    b: 'I go through the bars of the Alameda one by one. The first guitarist is drunk. The second is married and his wife looks at me like a wasp. The third plays well but wants half the fee and a little of me. By midnight I’ve had three brandies and insulted four men. I get on Canela and head home through the back streets, because I’m angry, and when I’m angry I always take the shortest way.'
  },
  alley: {
    a_ko: 'Johnny talks, but Grandma Lupe’s Spanish is kitchen Spanish, not dark-alley Spanish. He wants to say “I’m a musician” and says something that makes Tato double over laughing. Zurdo doesn’t laugh. He isn’t in the mood for stories.',
    b_ok: 'Johnny kneels, opens the case slowly and starts to play. Nothing flamenco. Blues, slow and heavy, like the river back home. The little knife droops. The three of them stand in the dark and listen without meaning to, the way a man listens to rain before deciding whether to run. When the last note dies, Johnny doesn’t stop. He starts to talk.',
    b_ko: 'Johnny kneels and opens the case. It’s a mistake. The guitar gleams in the dark, pale as a fish, and Zurdo can’t think of anything else. He doesn’t wait for a song. He reaches out.',
    c: 'Johnny hugs the case and digs his heels into the cobbles. He doesn’t think. He doesn’t weigh it up. This guitar crossed the ocean with him, and the crack above the rosette is older than any of his friendships. Whoever wants it will have to take him too.'
  },
  rescue: {
    b: 'I don’t send Canela into a gallop. I stand in the stirrups and shout from the corner, loud enough for the whole Alameda: – Zurdo! Tomorrow after Mass I’m telling Doña Pura everything! Everything! And about the motorbike! Zurdo freezes like a cat caught in the kitchen. His mother is the only thing in Seville he is afraid of. But Canela doesn’t wait for me to finish my sentence. She never does.'
  },
  meet: {
    a: 'They walk across the bridge. She leads Canela by the bridle and sings softly to herself, something slow and wordless, as if no one were listening. Johnny is listening. Below them the Guadalquivir is black and full of lights. Halfway across she stops, lights a cigarette and holds it out to him. He doesn’t smoke. He takes it. He coughs. She laughs and sings louder.',
    b: 'Johnny hands her Rafa’s letter. She reads it under a streetlamp, moving her lips, then laughs at some line and won’t say which. She folds it in four and tucks it into her blouse. – I’ll give it to Grandpa myself – she says. – Otherwise he’ll read it all night and cry, and then say it was the tobacco.'
  },
  first_night: {
    a: 'I start to sing softly, in Spanish, over his blues. Without asking. The words come on their own, old words of Mamá’s, about a river and a woman who waits. He doesn’t stop. He bends the note to let me in, the way you open a door. Grandpa closes his eyes. So do I. When we finish nobody in the courtyard speaks, and I get up and go wash glasses that are already clean.',
    b: 'I get up, leave my cigarette on the rim of a flowerpot and show him what a soleá is. With voice, with heels, with my back, with everything. He tries to follow and loses the compás on the third beat, but he never stops watching me. I finish with a heel strike, right on ten. He lets his guitar drop into his lap. He says *wow*. Americans always say *wow*. This time I like it.'
  },
  abuelo: {
    a: 'Johnny works only on his thumb. Morning, noon and night. *Apoyando*, over and over, until a blister rises on his thumb, then bursts, then grows back as skin as hard as Grandpa’s. Esme walks past without stopping and leaves a glass of water and a slice of lemon by his chair. She says nothing. The lemon says it all.',
    c_ko: 'Johnny tries the alzapúa: thumb down, up, down. It comes out like a sneeze. He tries again. Two sneezes. Grandpa Joaquín laughs without a sound, only with his shoulders, and takes the guitar out of his hands, gently, like a glass from a drunk. – *Mañana. Hoy, a comer.* Tomorrow. Today we eat. The kitchen smells of cumin.'
  },
  kitchen: {
    a: 'I take his hands and put one inside the other. *Sordas*: muffled, cupped palms, like footsteps on sand. *Claras*: bright, three fingers in the palm, like a slap meant for nobody. He claps it wrong, then less wrong, then suddenly right, and looks up at me like a child seeing his first snow. Grandpa taps his cane. The chickpeas are burning. I don’t care.'
  },
  proposal: {
    a: 'I don’t want an exam. Exams are for people who don’t trust their own eyes, and I’ve already seen how he plays when he thinks no one is listening. I put my glass down on the step and hold out my hand. It shakes a little. The brandy, I’ll say, if he asks. He doesn’t ask.'
  },
  h_river: {
    a: 'The case jingles with coins. A little girl leaves a sweet wrapped in foil next to them, a present for the music, and runs off before Johnny can thank her. Twenty-five euros, one sweet and a tourist who asks if he has any records. He says “not yet”. And for the first time “yet” sounds like a promise.',
    b: 'Johnny turns his back on the bridge and plays only for the river. Scales, slow and clean, like pebbles dropped into the water one by one. Nobody throws coins. Nobody takes pictures. The sun goes down into the Guadalquivir, and for the first time his fingers are in no hurry to get anywhere. When he looks up, Esme is standing at the far end of the bridge, smoking. He doesn’t know for how long.'
  },
  h_bulerias: {
    a_ko: 'Johnny holds the compás for two rounds. On the third, cousin Pepe jumps in to dance faster than he should, and Johnny gets lost like a stranger in a city without a map. The circle falls apart in laughter. Not cruel: family. Grandpa Joaquín takes the guitar and says everybody has got lost here at least once, even he did, in sixty-eight. Esme doesn’t laugh. She throws him a look that says “again”.',
    b: 'Johnny politely turns down the guitar and claps palmas with the others. Muffled, bright, on twelve, on three. The aunts nod. One of the children sits next to him and claps like a mirror, as if learning from him, while he learns from the child. When the circle ends, Grandpa says whoever can’t clap can’t play. That day Johnny learns more than in any lesson.'
  },
  h_campo: {
    a: 'I kiss him before I can think better of it. Short. Tasting of tobacco and honey. Then I jump on Canela as if nothing happened and gallop towards the sunset. But something did happen. My lips still remember it. His do too: I saw it in his eyes before I turned away.',
    b: 'I teach him words. *Atardecer*: sunset. *Yegua*: mare, not horse, you idiot, look at her. *Miedo*: fear. He repeats them quietly, slowly, like a prayer in a foreign language. Then he asks what you call the feeling when someone teaches you words at sunset. I tell him I don’t know. I’m lying. I know.',
    c: 'I laugh out loud, jump on Canela and let him chase me over the hill. He runs until he falls in the grass, out of breath and laughing like a child. I ride back, get down and lie next to him. We watch the sky until the first star comes out. Nobody says anything. There is no need.'
  },
  h_corral: {
    a: 'Johnny sits on the edge of the stage and imagines the concert, beat by beat. The first song. Her voice. The place where his llamada comes in. The place where he might get lost. The place where he has no right to. Two hundred chairs watch him. He counts them, then stops counting them and counts the compás. When he leaves he isn’t afraid. Almost.',
    b: 'Johnny buys the fan with the swallows. Fifty euros, more than he has any right to spend. The stallholder wraps it in tissue paper and asks if it’s for his fiancée. He says “no”, then “not yet”, then blushes. He tucks it into the case, between the strings and the notebook. He’ll know when the moment comes.'
  },
  h_rumba: {
    a: 'I make him play all night, until his hand learns the rumba by itself. One, two-and, three. Again. Faster. Slower. Around three in the morning his fingers are bleeding and the rhythm runs out of him like water from a fountain. The waiter brings us beer we didn’t order. Says it’s on the house. He’s lying. I paid for it.',
    b: 'I drag him up to dance. He dances like a stork, with all his dignity, and I laugh so hard half the Alameda turns round. He doesn’t stop. He isn’t embarrassed. He spins me under his arm twice, drops me on the third and catches me at the last moment. Then I rest my head on his shoulder. Just for a moment. As long as one compás.'
  },
  stolen: {
    a: 'Johnny tells Esme everything: when he went out, where he left the case, who was in the courtyard. She listens without interrupting, which with her is scarier than shouting. Then she says “fine”, only “fine”, and goes to saddle Canela for the morning. Johnny doesn’t sleep that night. At half past five she knocks on his door with two coffees.',
    b_ko: 'Johnny goes round the bars of the Alameda alone, with Grandma Lupe’s Spanish. He asks about a guitar with a crack above the rosette. People shrug. An old man offers to sell him a different one. Another says he hasn’t seen anything, in a way that means he has seen everything. At dawn he walks back to Triana empty-handed. Esme is sitting on the steps, smoking. She doesn’t ask anything. She just hands him a coffee.'
  },
  market: {
    a_ok: 'I don’t think. I snatch the guitar out of the German’s hands, swing up onto Canela without letting go of the neck and send her between the stalls. Records fly. Virgins bounce. Someone curses me in three languages. Zurdo runs after us, then gives up, because Canela is faster than every left-hander in Seville. I don’t stop until the corner, where Johnny catches up, out of breath, and I hold the guitar out to him with one hand.',
    b: 'I count the notes onto the table before the German has finished counting his: a hundred euros that aren’t mine but Johnny’s. Zurdo pockets them without looking at me, like a man who knows he has sold something worth more than its price. The German protests. I look at him. He stops protesting.',
    c: 'I say it loud, so the whole market can hear: – Zurdo, Doña Pura is going to hear everything. About the guitar, the motorbike and that girl from Camas. Today. People stop. A woman selling saints crosses herself. Zurdo goes pale, then red, then hands over the guitar without a word and vanishes into the crowd faster than a pickpocket.'
  },
  seguiriya: {
    a: 'Johnny turns the phone towards himself and plays the siguiriya for Grandma Lupe. Slowly, with the mistakes, with the crack above the rosette. When he finishes she is silent so long he thinks the call has dropped. Then she says only: – *Ya lo encontraste, mijo.* You found it. And hangs up, because she doesn’t want him to see her cry. She never does.',
    b: 'Johnny hands the phone to Esme. The two of them talk in Spanish for half an hour and he understands nothing except his own name, three times, and the word *flaco*, which means “skinny”. Esme laughs, then turns serious, then laughs again. When she gives the phone back her eyes are wet. She doesn’t say what they talked about. Only: – Your grandmother invited me to visit. And warned me about you.'
  },
  curro: {
    a: 'I stand up. I say it in front of everyone, without raising my voice: – I play with Johnny. Full stop. The aunts fall silent. Curro looks at me as if I’d hit him. Maybe I have. Grandpa taps his cane twice on the tiles, which with him means “end of discussion”. Johnny says nothing. But when I walk past him, his hand touches mine. Only for a moment. Enough.',
    c: 'I say the two of them will play. Curro and Johnny. One stage, two guitars, one voice. Curro laughs, then stops when he sees I’m not joking. Johnny nods slowly. That evening the two of them sit facing each other under the lemon tree and play, warily at first, like dogs sniffing each other, then bolder. By midnight they are laughing. I smoke on the steps and keep quiet, because if I say anything I’ll cry.'
  },
  night_before: {
    c: 'Johnny says nothing. He lifts the guitar and starts something no one has played before him: blues por bulerías. Twelve beats, but with the slow sigh of the river back home. Esme stops smoking. Then she starts to clap. Then she sings, softly, in Spanish, words she makes up on the spot. The fisherman on the bridge lowers his rod. The cat sits down to listen.'
  }
}
