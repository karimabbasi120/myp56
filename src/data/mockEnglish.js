// English Language and Literature papers. 80 marks, 20 per criterion:
//   Task 1  film clip and prose extract: short questions (10 A), then a
//           comparison of the two (10 A, 10 B)
//   Task 2  creative writing from a choice of two images (10 C, 10 D)
//   Task 3  a text type for a set audience (10 B, 10 C, 10 D)
// Extracts are from novels in the public domain, paintings are in the public
// domain, and the clips are public domain or Creative Commons. Every question
// is original.

const media = (name) => `${import.meta.env?.BASE_URL ?? './'}mock/${name}`

const two = (command, prompt, points) => ({
  marks: 2, command, prompt,
  markscheme: ['1 mark for each valid point with a detail to support it, up to 2', ...points],
})

const three = (command, prompt, points) => ({
  marks: 3, command, prompt,
  markscheme: ['1 mark: identifies a choice the writer or director makes', '1 mark: supports it with a precise example', '1 mark: explains its effect on the audience', ...points],
  reject: ['naming a technique without saying what it does'],
})

export const PAIRS = [
  {
    id: 'e-castle', theme: 'fear of the unknown',
    film: {
      src: media('castle.mp4'), title: 'Clip from Nosferatu, directed by F. W. Murnau (1922)',
      info: 'Hutter, a young clerk, has travelled to a remote castle to meet a customer, Count Orlok. A silent carriage driver has just brought him to the gates. This is a silent film, so there is no sound.',
      cite: 'Nosferatu (1922). Public domain.',
      questions: [
        two('Comment', 'on what the clip suggests about how Hutter feels as he arrives.', ['He looks around and hesitates, which suggests he is nervous', 'He still walks in through the gate, which suggests curiosity or a sense of duty', 'He looks very small in the courtyard, as if he is vulnerable']),
        two('Describe', 'two details that make the castle seem unwelcoming.', ['The walls are cracked and bare', 'The gate opens with nobody there to open it', 'The dark archway hides whatever is inside', 'There is nobody else in the courtyard']),
        three('Explain', 'how the director uses light and dark in this clip.', ['The Count first appears as a thin figure against the black archway, so he seems to belong to the darkness', 'The contrast makes the audience unsure what else is hidden']),
        three('Analyse', 'how the director uses camera shots to present Count Orlok.', ['Long shots keep him distant and still, so the audience cannot read him', 'The closer shot of the two men side by side shows his stare and stiff posture next to Hutter', 'The delay in showing his face builds suspense']),
      ],
    },
    text: {
      title: 'Extract from Chapter 2 of Dracula, by Bram Stoker (1897)',
      info: 'Jonathan Harker, a young solicitor, has travelled to a remote castle to meet a customer, Count Dracula. He has been left alone outside the door at night.',
      body: "Just as I had come to this conclusion I heard a heavy step approaching behind the great door, and saw through the chinks the gleam of a coming light. Then there was the sound of rattling chains and the clanking of massive bolts drawn back. A key was turned with the loud grating noise of long disuse, and the great door swung back.\n\nWithin, stood a tall old man, clean shaven save for a long white moustache, and clad in black from head to foot, without a single speck of colour about him anywhere. He held in his hand an antique silver lamp, in which the flame burned without chimney or globe of any kind, throwing long quivering shadows as it flickered in the draught of the open door. The old man motioned me in with his right hand with a courtly gesture, saying in excellent English, but with a strange intonation:—\n\n“Welcome to my house! Enter freely and of your own will!” He made no motion of stepping to meet me, but stood like a statue, as though his gesture of welcome had fixed him into stone. The instant, however, that I had stepped over the threshold, he moved impulsively forward, and holding out his hand grasped mine with a strength which made me wince, an effect which was not lessened by the fact that it seemed as cold as ice—more like the hand of a dead than a living man. Again he said:—\n\n“Welcome to my house. Come freely. Go safely; and leave something of the happiness you bring!” The strength of the handshake was so much akin to that which I had noticed in the driver, whose face I had not seen, that for a moment I doubted if it were not the same person to whom I was speaking; so to make sure, I said interrogatively:—\n\n“Count Dracula?” He bowed in a courtly way as he replied:—\n\n“I am Dracula; and I bid you welcome, Mr. Harker, to my house. Come in; the night air is chill, and you must need to eat and rest.”",
      questions: [
        two('Describe', 'two details that make the Count seem strange.', ['He does not step forward, but "stood like a statue"', 'His hand "seemed as cold as ice"', 'He is dressed in black "without a single speck of colour"']),
        two('Comment', 'on what the sounds behind the door suggest about the castle.', ['The "rattling chains" and "massive bolts" make it sound like a prison', 'The "loud grating noise of long disuse" suggests visitors are rare']),
        three('Explain', 'how Stoker uses imagery to describe the Count.', ['The simile "stood like a statue" makes him seem lifeless', 'The comparison "more like the hand of a dead than a living man" hints at what he really is and unsettles the reader']),
        three('Analyse', 'how Stoker creates a contrast between the Count\'s words and his actions.', ['His words are polite and generous: "Welcome to my house!"', 'His grip has "a strength which made me wince"', 'The contrast makes the reader distrust him before the narrator does']),
      ],
    },
    compare: 'how the writer and director create a fear of the unknown in their texts.',
    points: ['Similar: both delay showing the Count, so the audience imagines the worst first', 'Similar: both use light and dark, such as the lamp "throwing long quivering shadows" and the black archway', 'Different: Stoker uses sound and touch; the film is silent, so it relies on stillness, framing and shadow', 'Different: Harker tells his own story, so the reader shares his thoughts; in the film the audience watches from outside and sees the Count before Hutter does'],
  },
  {
    id: 'e-bully', theme: 'power',
    film: {
      src: media('bully.mp4'), title: 'Clip from Big Buck Bunny, directed by Sacha Goedegebure (2008)',
      info: 'A gentle rabbit has been enjoying a spring morning when three smaller animals begin to throw things at him.',
      cite: 'Big Buck Bunny. Copyright 2008 Blender Foundation, www.bigbuckbunny.org, CC BY 3.0. Shortened.',
      questions: [
        two('Comment', 'on what the clip reveals about the rabbit\'s personality.', ['He does not fight back at first, which suggests he is gentle or patient', 'He reaches out when the butterfly is attacked, which shows he cares more about others than himself']),
        two('Describe', 'two ways the three animals are shown to be cruel.', ['They throw things at the rabbit when he has done nothing to them', 'They laugh at him', 'They attack the butterfly and play with its wings']),
        three('Explain', 'how facial expressions are used in this clip.', ['Close-ups show the squirrel\'s narrowed eyes and grin, so the audience sees that it enjoys being cruel', 'The rabbit\'s wide eyes and lowered ears create sympathy', 'His expression hardens at the end, which suggests he will act']),
        three('Analyse', 'how the director uses setting and colour in this clip.', ['The bright sky and green grass look peaceful, which makes the cruelty more shocking', 'The colourful butterfly stands for innocence, so losing it feels like a turning point']),
      ],
    },
    text: {
      title: 'Extract from Chapter 1 of Jane Eyre, by Charlotte Brontë (1847)',
      info: 'Jane is a ten-year-old orphan who lives with her aunt, Mrs Reed. Her cousin John, who is fourteen, has found her reading behind a curtain. Jane is telling the story.',
      body: "John had not much affection for his mother and sisters, and an antipathy to me. He bullied and punished me; not two or three times in the week, nor once or twice in the day, but continually: every nerve I had feared him, and every morsel of flesh in my bones shrank when he came near. There were moments when I was bewildered by the terror he inspired, because I had no appeal whatever against either his menaces or his inflictions; the servants did not like to offend their young master by taking my part against him, and Mrs. Reed was blind and deaf on the subject: she never saw him strike or heard him abuse me, though he did both now and then in her very presence, more frequently, however, behind her back.\n\nHabitually obedient to John, I came up to his chair: he spent some three minutes in thrusting out his tongue at me as far as he could without damaging the roots: I knew he would soon strike, and while dreading the blow, I mused on the disgusting and ugly appearance of him who would presently deal it. I wonder if he read that notion in my face; for, all at once, without speaking, he struck suddenly and strongly. I tottered, and on regaining my equilibrium retired back a step or two from his chair.\n\n“That is for your impudence in answering mama awhile since,” said he, “and for your sneaking way of getting behind curtains, and for the look you had in your eyes two minutes since, you rat!”\n\nAccustomed to John Reed’s abuse, I never had an idea of replying to it; my care was how to endure the blow which would certainly follow the insult.\n\n“What were you doing behind the curtain?” he asked.\n\n“I was reading.”\n\n“Show the book.”\n\nI returned to the window and fetched it thence.\n\n“You have no business to take our books; you are a dependent, mama says; you have no money; your father left you none; you ought to beg, and not to live here with gentlemen’s children like us, and eat the same meals we do, and wear clothes at our mama’s expense. Now, I’ll teach you to rummage my bookshelves: for they are mine; all the house belongs to me, or will do in a few years. Go and stand by the door, out of the way of the mirror and the windows.”\n\nI did so, not at first aware what was his intention; but when I saw him lift and poise the book and stand in act to hurl it, I instinctively started aside with a cry of alarm: not soon enough, however; the volume was flung, it hit me, and I fell, striking my head against the door and cutting it. The cut bled, the pain was sharp: my terror had passed its climax; other feelings succeeded.\n\n“Wicked and cruel boy!” I said. “You are like a murderer—you are like a slave-driver—you are like the Roman emperors!”",
      questions: [
        two('Describe', 'two reasons why Jane cannot get help.', ['The servants "did not like to offend their young master"', 'Mrs Reed is "blind and deaf on the subject", so she ignores what he does']),
        two('Comment', 'on what John\'s words reveal about his view of Jane.', ['He calls her "a dependent", so he sees her as below him because she has no money', 'He says the books "are mine", so he believes owning things gives him power']),
        three('Explain', 'how Brontë uses language to show Jane\'s fear of John.', ['The phrase "every nerve I had feared him" makes her fear sound physical', '"Not two or three times in the week, nor once or twice in the day, but continually" builds up to show there is no escape']),
        three('Analyse', 'how Brontë shows a change in Jane by the end of the extract.', ['At first she is "habitually obedient" and only thinks her insults', 'At the end she speaks them aloud: "Wicked and cruel boy!"', 'The repeated "you are like" builds her anger, and the reader wants her to fight back']),
      ],
    },
    compare: 'how the writer and director present the abuse of power in their texts.',
    points: ['Similar: both victims have done nothing wrong, which creates sympathy', 'Similar: both reach a point where they stop putting up with it', 'Different: John has power because of money and family; the three animals have it because there are more of them', 'Different: Jane explains her feelings as narrator; the rabbit never speaks, so the director uses expression and movement'],
  },
  {
    id: 'e-bond', theme: 'companionship',
    film: {
      src: media('bond.mp4'), title: 'Clip from Sintel, directed by Colin Levy (2010)',
      info: 'Sintel, a young woman who lives alone in a run-down city, finds an injured baby dragon.',
      cite: 'Sintel. Copyright Blender Foundation, www.sintel.org, CC BY 3.0. Shortened.',
      questions: [
        two('Comment', 'on what the clip reveals about Sintel\'s character.', ['She moves slowly and holds out her hand, which shows she is gentle', 'She takes the dragon home and cares for its wing, which shows she is kind or responsible']),
        two('Describe', 'two details that show the dragon begins to trust her.', ['It reaches towards her hand instead of moving away', 'It lets her hold it and treat its wing', 'It sleeps beside her']),
        three('Explain', 'how the director uses light in this clip.', ['The warm light in Sintel\'s home surrounds the two of them while the rest of the room is dark', 'This makes the audience feel that they are safe together in a harsh place']),
        three('Analyse', 'how the director uses close-up shots to show the bond between them.', ['The close-up of Sintel\'s worried face, then her smile, lets the audience follow her feelings without words', 'Putting both faces in one shot shows them as equals, or as a family']),
      ],
    },
    text: {
      title: 'Extract from Chapter 6 of The Call of the Wild, by Jack London (1903)',
      info: 'Buck, a large dog, was beaten and overworked by his past owners in the frozen north. John Thornton has rescued him.',
      body: "This man had saved his life, which was something; but, further, he was the ideal master. Other men saw to the welfare of their dogs from a sense of duty and business expediency; he saw to the welfare of his as if they were his own children, because he could not help it. And he saw further. He never forgot a kindly greeting or a cheering word, and to sit down for a long talk with them (“gas” he called it) was as much his delight as theirs. He had a way of taking Buck’s head roughly between his hands, and resting his own head upon Buck’s, of shaking him back and forth, the while calling him ill names that to Buck were love names. Buck knew no greater joy than that rough embrace and the sound of murmured oaths, and at each jerk back and forth it seemed that his heart would be shaken out of his body so great was its ecstasy. And when, released, he sprang to his feet, his mouth laughing, his eyes eloquent, his throat vibrant with unuttered sound, and in that fashion remained without movement, John Thornton would reverently exclaim, “God! you can all but speak!”\n\nBuck had a trick of love expression that was akin to hurt. He would often seize Thornton’s hand in his mouth and close so fiercely that the flesh bore the impress of his teeth for some time afterward. And as Buck understood the oaths to be love words, so the man understood this feigned bite for a caress.",
      questions: [
        two('Describe', 'two ways Thornton shows his love for his dogs.', ['He never forgets "a kindly greeting or a cheering word"', 'He sits down "for a long talk with them"', 'He takes Buck\'s head "roughly between his hands"']),
        two('Comment', 'on what makes Thornton different from other owners.', ['Others care for their dogs from "a sense of duty and business expediency"', 'He cares for them "as if they were his own children"']),
        three('Explain', 'how London uses exaggeration to show Buck\'s happiness.', ['It "seemed that his heart would be shaken out of his body"', 'The idea that he could burst with joy helps the reader feel how strong his love is']),
        three('Analyse', 'how London makes Buck seem almost human.', ['He gives him human features and feelings: "his mouth laughing, his eyes eloquent"', 'Thornton says "you can all but speak!"', 'This helps the reader see the friendship as one between equals']),
      ],
    },
    compare: 'how the writer and director explore the bond between humans and animals in their texts.',
    points: ['Similar: in both, the bond begins with a rescue, so trust grows from kindness', 'Similar: both show love through touch and looks rather than speech', 'Different: London focuses on what the animal feels; the clip mostly follows the human\'s point of view', 'Different: London describes habits over a long time; the director shows time passing with a few short scenes'],
  },
  {
    id: 'e-journey', theme: 'survival',
    film: {
      src: media('journey.mp4'), title: 'Clip from Sintel, directed by Colin Levy (2010)',
      info: 'Sintel\'s closest companion, a young dragon, has been carried away. She sets out alone to find it.',
      cite: 'Sintel. Copyright Blender Foundation, www.sintel.org, CC BY 3.0. Shortened.',
      questions: [
        two('Comment', 'on what the clip suggests about Sintel\'s state of mind as she sets out.', ['She stares after the dragon with a fixed expression, which suggests determination', 'She runs, then keeps travelling by day and night, which suggests desperation or loyalty']),
        two('Describe', 'two different challenges that Sintel faces on her journey.', ['The heat and emptiness of the desert', 'Wind and bad weather in the hills', 'Deep snow and ice in the mountains', 'Being completely alone']),
        three('Explain', 'how the director uses long shots in this clip.', ['Sintel is a tiny figure in the sand and snow', 'This makes nature seem huge and powerful, and makes the audience fear for her']),
        three('Analyse', 'how the director shows that a long time is passing.', ['A series of short scenes moves from desert to forest to mountains', 'Images fade into each other, with her face over the landscape', 'The audience feels how long and tiring the search is']),
      ],
    },
    text: {
      title: 'Extract from To Build a Fire, by Jack London (1908)',
      info: 'A man is travelling alone on foot through the Yukon, in northern Canada, at more than fifty degrees below zero. He has fallen through ice and soaked his feet. He must light a fire to dry them or he will freeze.',
      body: "All of which counted for little.  There was the fire, snapping and crackling and promising life with every dancing flame.  He started to untie his moccasins.  They were coated with ice; the thick German socks were like sheaths of iron half-way to the knees; and the mocassin strings were like rods of steel all twisted and knotted as by some conflagration. For a moment he tugged with his numbed fingers, then, realizing the folly of it, he drew his sheath-knife.\n\nBut before he could cut the strings, it happened.  It was his own fault or, rather, his mistake.  He should not have built the fire under the spruce tree.  He should have built it in the open.  But it had been easier to pull the twigs from the brush and drop them directly on the fire.  Now the tree under which he had done this carried a weight of snow on its boughs.  No wind had blown for weeks, and each bough was fully freighted.  Each time he had pulled a twig he had communicated a slight agitation to the tree—an imperceptible agitation, so far as he was concerned, but an agitation sufficient to bring about the disaster.  High up in the tree one bough capsized its load of snow.  This fell on the boughs beneath, capsizing them.  This process continued, spreading out and involving the whole tree.  It grew like an avalanche, and it descended without warning upon the man and the fire, and the fire was blotted out!  Where it had burned was a mantle of fresh and disordered snow.\n\nThe man was shocked.  It was as though he had just heard his own sentence of death.  For a moment he sat and stared at the spot where the fire had been.  Then he grew very calm.  Perhaps the old-timer on Sulphur Creek was right.  If he had only had a trail-mate he would have been in no danger now.  The trail-mate could have built the fire.  Well, it was up to him to build the fire over again, and this second time there must be no failure.  Even if he succeeded, he would most likely lose some toes. His feet must be badly frozen by now, and there would be some time before the second fire was ready.",
      questions: [
        two('Describe', 'two details that show how cold the man is.', ['His socks are "like sheaths of iron"', 'His shoe strings are "like rods of steel"', 'He tugs with "numbed fingers"']),
        two('Comment', 'on what the extract suggests about the man\'s mistake.', ['He built the fire under a tree because it was "easier", which suggests he was careless', 'He remembers advice from "the old-timer", which suggests he should have listened']),
        three('Explain', 'how London uses a simile or metaphor in this extract.', ['The snow "grew like an avalanche", so a small accident becomes a disaster', 'It was as though he had "heard his own sentence of death", which shows he understands the danger']),
        three('Analyse', 'how London creates a shift from hope to danger.', ['At first the fire is "promising life with every dancing flame"', 'The short sentence "But before he could cut the strings, it happened" breaks the hopeful mood', 'The reader feels the same shock as the man']),
      ],
    },
    compare: 'how the writer and director present the struggle between people and nature in their texts.',
    points: ['Similar: both show one person alone in a huge, cold landscape', 'Similar: both characters keep going when things go wrong', 'Different: Sintel is driven by love for another creature; the man is trying to save himself', 'Different: London slows down one moment to build tension; the director speeds through a long journey', 'Different: London gives the man\'s thoughts directly; the audience must read Sintel\'s from her face'],
  },
]

const IMAGES = {
  lake: ['A path beside a lake in moonlight', 'John Atkinson Grimshaw, Moonlight on the Lake, Roundhay Park, Leeds'],
  isle: ['A small boat carrying a standing white figure towards a rocky island with tall dark trees', 'Arnold Böcklin, Isle of the Dead'],
  storm: ['A man lying on a broken boat in rough seas, with sharks around him', 'Winslow Homer, The Gulf Stream'],
  ice: ['Huge broken slabs of ice piled up in a frozen sea', 'Caspar David Friedrich, The Sea of Ice'],
  door: ['Open white doors leading into empty, shadowy rooms', 'Vilhelm Hammershøi, White Doors'],
  eldena: ['A small house inside the overgrown ruins of an abbey', 'Caspar David Friedrich, Eldena Ruin'],
  station: ['Steam filling a busy railway station as a train waits', 'Claude Monet, The Saint-Lazare Station'],
  rain: ['People with umbrellas crossing a wide city street in the rain', 'Gustave Caillebotte, Paris Street; Rainy Day'],
}

const CONSIDER = 'You may consider any of the following: character, setting, mood and point of view.\n\nAt the beginning of your answer, state which image you are using.'

export const CREATIVE = [
  {
    id: 'c-mystery', images: ['lake', 'isle'], prompt: 'the opening of a mystery story in which something is not as it seems.',
    hints: ['Hook the reader early and hold back one important fact', 'Use the light, weather or silence in the image to build mood', 'End on a question or a small discovery, not a full explanation'],
  },
  {
    id: 'c-survival', images: ['storm', 'ice'], prompt: 'a moment from an adventure story in which a character must make a difficult choice.',
    hints: ['Cover minutes, not days, so there is room for detail', 'Show fear through actions and senses instead of naming it', 'Vary sentence length: short for danger, longer for thought'],
  },
  {
    id: 'c-secret', images: ['door', 'eldena'], prompt: 'a scene in which a character returns to a place from their past.',
    hints: ['Move between now and then, and make each change of time clear', 'Choose one object or detail that carries a memory', 'Let the reader work out why the character left'],
  },
  {
    id: 'c-meeting', images: ['station', 'rain'], prompt: 'a scene in which two strangers meet and one of them has something to hide.',
    hints: ['Use short, natural dialogue that hints at more than it says', 'Use the crowd, steam or rain to hide or reveal something', 'Keep to one point of view, so the reader knows only what that person knows'],
  },
]

export const TEXT_TYPES = [
  {
    id: 't-speech-courage', setup: 'You have been asked to give the closing speech at an international student conference. Its theme is "Small Acts of Courage".',
    task: 'a speech in which you explore how ordinary people can bring about change.', hints: ['Speak to the audience directly and return to one main idea', 'Use rhetorical devices, such as repetition, questions and groups of three, for a reason'],
  },
  {
    id: 't-letter-younger', setup: 'Your school is making a book for students who are about to start secondary school. Older students have been invited to contribute.',
    task: 'an open letter to a new student in which you explore what it means to belong.', hints: ['Open and close as a letter', 'Keep the tone warm and honest, without lecturing', 'Use a real or imagined experience'],
  },
  {
    id: 't-article-screens', setup: 'A magazine for teenagers is publishing an issue called "Switched On".',
    task: 'an article in which you explore how technology changes the way we see ourselves.', hints: ['Give it a headline and an opening that catches attention', 'Develop two or three ideas, with examples', 'Include a different point of view and respond to it'],
  },
  {
    id: 't-review-story', setup: 'A website is publishing a series called "The Story That Changed My Mind".',
    task: 'a review of a book, film or play in which you explore how stories can change the way we see other people.', hints: ['Judge the work as well as describing it, and do not retell the whole plot', 'Refer to specific scenes, characters or choices', 'End with a clear recommendation'],
  },
  {
    id: 't-blog-home', setup: 'A travel website is asking young writers for posts on the theme "Where Is Home?".',
    task: 'a blog post in which you explore how places shape who we become.', hints: ['Use a personal voice that still suits a public website', 'Use sensory detail to bring one or two places to life', 'Move from your own story to a wider idea'],
  },
  {
    id: 't-editorial-rules', setup: 'Your school newspaper is running a debate on whether rules protect people or hold them back.',
    task: 'an editorial in which you explore when it is right to question authority.', hints: ['Make your position clear in the first paragraph', 'Answer the strongest argument against you', 'Use a formal, confident tone'],
  },
]

const BANDS = {
  A: [
    ['9-10', 'Perceptive comparison of both texts. Explains in detail how choices create effects, with well-chosen references'],
    ['7-8', 'Clear comparison with relevant references. Explains the effect of several techniques'],
    ['5-6', 'Some comparison. Identifies techniques, but the effects are not always explained'],
    ['3-4', 'Mostly describes each text separately, with few references'],
    ['1-2', 'Limited comments, or only one text is covered'],
  ],
  B: [
    ['9-10', 'Skilfully organised, so each idea builds on the last. Opening and ending are effective'],
    ['7-8', 'Clear structure with linked paragraphs, and an introduction and conclusion'],
    ['5-6', 'Paragraphs are used, but links between ideas are sometimes missing'],
    ['3-4', 'Some organisation, but the order is hard to follow'],
    ['1-2', 'Little organisation'],
  ],
  C: [
    ['9-10', 'Original and fully developed. Every choice has a purpose and engages the reader'],
    ['7-8', 'Developed ideas, with deliberate choices that suit the audience and purpose'],
    ['5-6', 'Relevant ideas, with some choices made for effect'],
    ['3-4', 'Simple or predictable ideas, with little awareness of the audience'],
    ['1-2', 'Very limited ideas, or does not respond to the task'],
  ],
  D: [
    ['9-10', 'Precise, varied vocabulary and sentences. The style suits the task, with almost no errors'],
    ['7-8', 'Varied vocabulary and sentences in a suitable style, with few errors'],
    ['5-6', 'Adequate vocabulary. Some errors, but the meaning is clear'],
    ['3-4', 'Basic vocabulary, with errors that sometimes get in the way'],
    ['1-2', 'Very limited vocabulary, with frequent errors'],
  ],
}

const bands = (criteria) => Object.fromEntries([...criteria].map((c) => [c, BANDS[c]]))

export function buildEnglishPaper({ recent, shuffle }) {
  // Something unseen if there is any, otherwise anything.
  const pick = (list) => {
    const all = shuffle(list)
    return all.find((x) => !recent.has(x.id)) ?? all[0]
  }
  const pair = pick(PAIRS)
  const creative = pick(CREATIVE)
  const type = pick(TEXT_TYPES)

  // 10 marks of short questions. There are always two worth 2 marks and two
  // worth 3, with one to three of the four on the film clip.
  const [f2, f3, t2, t3] = [pair.film, pair.text].flatMap((t) =>
    [2, 3].map((m) => shuffle(t.questions.filter((q) => q.marks === m))),
  )
  const [film, text] = shuffle([
    [[f2[0], f3[0]], [t2[0], t3[0]]],
    [[f2[0], f3[0]], [t2[0], t3[0]]],
    [[f3[0]], [...t2, t3[0]]],
    [[...f2, f3[0]], [t3[0]]],
  ])[0]
  const short = (q) => ({ type: 'short', criterion: 'A', ...q })

  const questions = [
    {
      title: 'Task 1: film clip', minutes: 7, intro: 'Watch the clip as many times as you need, then answer the questions.',
      video: pair.film, parts: film.map(short),
    },
    {
      title: 'Task 1: extract', minutes: 8, intro: 'Read the extract, then answer the questions.',
      passage: pair.text, parts: text.map(short),
    },
    {
      title: 'Task 1: comparison', minutes: 35, intro: 'This question is about both the film clip and the extract.',
      parts: [{
        type: 'extended', marks: 20, split: { A: 10, B: 10 }, wordGuide: 500, command: 'Compare and contrast', prompt: pair.compare,
        markscheme: ['Points you could make:', ...pair.points], bands: bands('AB'),
      }],
    },
    {
      title: 'Task 2: creative writing', minutes: 30, intro: 'Choose one of these images.',
      images: creative.images.map((k, i) => ({ src: media(`${k}.jpg`), label: `Image ${i + 1}`, alt: IMAGES[k][0], cite: `${IMAGES[k][1]}. Public domain.` })),
      parts: [{
        type: 'extended', marks: 20, split: { C: 10, D: 10 }, wordGuide: 350, command: 'Create', prompt: `${creative.prompt}\n\n${CONSIDER}`,
        markscheme: ['Strong answers often:', ...creative.hints], bands: bands('CD'),
      }],
    },
    {
      title: 'Task 3: writing for an audience', minutes: 40, intro: type.setup,
      parts: [{
        type: 'extended', marks: 30, split: { B: 10, C: 10, D: 10 }, wordGuide: 500, command: 'Write', prompt: type.task,
        markscheme: ['Strong answers often:', ...type.hints], bands: bands('BCD'),
      }],
    },
  ]

  return {
    blockIds: [pair.id, creative.id, type.id],
    questions: questions.map((q, i) => ({
      ...q,
      id: `q${i + 1}`,
      parts: q.parts.map((p, j) => ({ ...p, id: `${i + 1}.${j + 1}` })),
    })),
  }
}
