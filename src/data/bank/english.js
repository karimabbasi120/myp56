import { bank } from './make'

// All extracts quoted here are written for this app, not taken from published texts.
const { q, list } = bank('english', 'eng2')

/* ---------- A: Analysing ---------- */
q('A', 'Imagery', '"The city was a beast that never slept, its streets the veins through which its restless blood pulsed." What is the main effect of this extended metaphor?',
  ['It presents the city as alive, restless and slightly threatening', 'It presents the city as calm and peaceful, like a sleeping animal', 'It explains how traffic moves through the city like blood in a body', 'It suggests the city is unhealthy and close to collapsing'],
  'An extended metaphor builds one comparison over several phrases. "Beast" suggests danger, and "veins" and "blood" make the city feel like a living body.')
q('A', 'Imagery', 'In "The silence pressed down on the room like a heavy blanket", the simile suggests that the silence is…',
  ['oppressive and suffocating', 'comforting and warm', 'loud and chaotic', 'brief and unimportant'],
  'A blanket can be comforting, but "pressed down" and "heavy" change the connotations to something smothering. Always analyse the words around the image too.')
q('A', 'Personification', '"The old house groaned in the wind, its shutters clutching at the walls." What does the personification suggest?',
  ['The house seems old and weak, almost like a frightened person', 'The house seems strong, standing firm against the wind', 'The house seems welcoming, as if it wants visitors inside', 'The house seems angry, as if it is fighting back at the storm'],
  '"Groaned" suggests pain or age, and "clutching" suggests fear. Together they create an unsettling, Gothic atmosphere.')
q('A', 'Word choice', 'A news article describes protesters as "a mob" rather than "a crowd". What effect does this word choice have?',
  ['It presents the protesters negatively, as violent or out of control', 'It is completely neutral, since both words mean a large group', 'It makes the protesters seem united and peaceful in their aims', 'It shows the writer supports the protesters and their cause'],
  'Connotations matter. "Mob" suggests disorder and danger, so the reader is positioned against the protesters.')
q('A', 'Word choice', '"She drifted into the room." How does the verb "drifted" shape our impression of the character?',
  ['She seems dreamy, distracted or graceful', 'She seems angry and in a hurry', 'She seems tired from running', 'She seems confident and loud'],
  'Compare it with "stormed" or "crept". A precise verb reveals mood and personality without stating it directly.')
q('A', 'Sound devices', '"The sullen sea sighed against the shore." Which techniques are used here?',
  ['Sibilance and personification', 'Rhyme and simile', 'Onomatopoeia and hyperbole', 'Oxymoron and metaphor'],
  'The repeated "s" sounds (sibilance) imitate the soft sound of waves, and "sullen" and "sighed" give the sea human feelings.')
q('A', 'Sound devices', 'What is the effect of the harsh plosive sounds in "the bombs burst, battering the broken buildings"?',
  ['They imitate the violent, explosive noise of the attack', 'They create a calm, gentle mood before the attack begins', 'They slow the pace so the reader notices each building', 'They show the speaker’s confusion after the explosion'],
  'Plosives (b, p, t, d, k) are made with a sudden burst of air. Here they echo the explosions being described.')
q('A', 'Tone', '"Oh, wonderful. Another meeting that could have been an email." What is the tone?',
  ['Sarcastic', 'Joyful', 'Fearful', 'Nostalgic'],
  'The literal words are positive but the meaning is the opposite. Context shows the speaker is frustrated.')
q('A', 'Tone', 'A writer describes their childhood home: "the kitchen always smelled of cinnamon, and the evenings stretched gold and endless". What tone does this create?',
  ['Nostalgic and warm', 'Angry and bitter', 'Formal and detached', 'Tense and frightening'],
  'Sensory detail (smell, colour) and "endless" suggest a fond, idealised memory of the past.')
q('A', 'Irony', 'A fire station burns down. This is an example of…',
  ['situational irony', 'dramatic irony', 'a simile', 'alliteration'],
  'Situational irony is when the outcome is the opposite of what we expect. Dramatic irony is when the audience knows something a character does not.')
q('A', 'Dramatic irony', 'In a play, the audience knows a character\'s drink is poisoned, but the character does not. This creates…',
  ['tension through dramatic irony', 'tension through situational irony', 'comic relief through verbal irony', 'suspense through a flashback'],
  'Knowing more than the character makes the audience anxious as they watch the character move towards danger.')
q('A', 'Characterisation', 'An author never describes a character as "kind" but shows her giving her lunch to a hungry classmate. This is an example of…',
  ['indirect characterisation (showing, not telling)', 'direct characterisation (telling, not showing)', 'foreshadowing of a later act of kindness', 'an unreliable narrator hiding the truth'],
  'Indirect characterisation lets readers infer traits from actions, speech and thoughts, which usually feels more convincing.')
q('A', 'Foreshadowing', 'Early in a story, a character notices storm clouds gathering as she sets off on her journey. This most likely…',
  ['foreshadows trouble ahead', 'shows it is summer', 'is a flashback', 'has no purpose'],
  'Pathetic fallacy and foreshadowing often work together: the weather hints at events to come.')
q('A', 'Pathetic fallacy', 'Which sentence uses pathetic fallacy?',
  ['The sky wept as the funeral procession passed.', 'It rained heavily as the funeral procession passed.', 'Rain was forecast for the day of the funeral.', 'She opened her umbrella as the procession passed.'],
  'Pathetic fallacy gives human emotions to nature to reflect the mood of a scene. Here the "weeping" sky mirrors the grief.')
q('A', 'Narrative voice', 'What is an advantage of a first-person narrator?',
  ['Readers get direct access to the narrator’s thoughts and feelings', 'Readers learn what every character is thinking at all times', 'The narrator is always reliable because they were there', 'The story is always told in the past tense, which feels clearer'],
  'First person creates intimacy but can be limited or unreliable, because we only see what the narrator chooses to share.')
q('A', 'Unreliable narrator', 'A narrator insists "I am perfectly calm" while describing his hands shaking and his heart racing. This suggests the narrator is…',
  ['unreliable', 'omniscient', 'objective', 'a minor character'],
  'The contrast between what the narrator says and what he shows makes the reader question his account.')
q('A', 'Symbolism', 'In a story, a caged bird appears whenever the main character feels trapped by her family. The bird is a…',
  ['symbol of her lack of freedom', 'flashback to her childhood', 'metaphor for her family’s wealth', 'sign that she is about to escape'],
  'A symbol is an object that represents a bigger idea. Repetition linked to the character\'s feelings shows its meaning.')
q('A', 'Purpose and audience', 'A leaflet says: "Every year, 8 million tonnes of plastic enter our oceans. You can help stop it today." What is its main purpose?',
  ['To persuade the reader to take action', 'To entertain with a story', 'To describe the ocean', 'To give instructions for cooking'],
  'A shocking statistic combined with direct address ("You can help") is typical of persuasive writing.')
q('A', 'Rhetorical devices', '"Do we really want our children to inherit a dying planet?" This rhetorical question is designed to…',
  ['make the audience feel there is only one acceptable answer', 'ask the audience to share their own ideas about the issue', 'show the speaker is unsure how to solve the problem', 'give the audience a moment to relax before the next point'],
  'A rhetorical question does not expect an answer. It pushes listeners to agree, often by appealing to emotion.')
q('A', 'Rhetorical devices', '"We will not give up. We will not back down. We will not be silenced." What technique is used?',
  ['Anaphora (repetition at the start of clauses)', 'Epistrophe (repetition at the end of clauses)', 'Tricolon (a list of three adjectives)', 'Antithesis (two opposite ideas side by side)'],
  'Anaphora creates rhythm, emphasis and a sense of determination, which is common in political speeches.')
q('A', 'Rhetorical devices', 'A speaker says "We must act now, act together and act boldly." This is an example of…',
  ['a tricolon (rule of three)', 'a rhetorical question', 'a euphemism', 'a pun'],
  'Groups of three sound complete and memorable. Combined here with repetition of "act", it builds momentum.')
q('A', 'Persuasion', 'Which appeal does "As a doctor with 20 years of experience, I can tell you this diet is dangerous" use?',
  ['Ethos (credibility)', 'Pathos (emotion)', 'Logos (logic)', 'Kairos (timing)'],
  'Ethos persuades by establishing the speaker\'s authority and trustworthiness.')
q('A', 'Persuasion', 'Which sentence relies most on pathos?',
  ['Imagine a child going to bed hungry every single night.', 'Studies show a 12% rise in food costs over two years.', 'Experts agree that the figures are accurate and reliable.', 'The report was published by a respected charity in 2024.'],
  'Pathos appeals to emotion. Asking the reader to "imagine" a suffering child creates sympathy.')
q('A', 'Oxymoron', 'Which phrase is an oxymoron?',
  ['deafening silence', 'quiet whisper', 'loud bang', 'bright sun'],
  'An oxymoron combines contradictory words. "Deafening silence" suggests a silence so tense it feels overwhelming.')
q('A', 'Juxtaposition', 'A film cuts from a lavish banquet to a starving family outside. What technique is being used, and why?',
  ['Juxtaposition, to highlight the inequality between the two groups', 'Flashback, to show what the family’s life was like before', 'Foreshadowing, to hint that the family will be invited in', 'Montage, to show how much time has passed between scenes'],
  'Placing contrasting images side by side makes the difference between them more striking.')
q('A', 'Visual texts', 'In an advertisement, a low-angle shot of an athlete makes the athlete appear…',
  ['powerful and heroic', 'small and weak', 'distant and unimportant', 'confused'],
  'Shooting from below makes a subject look bigger and more dominant. A high angle can make a subject look vulnerable.')
q('A', 'Visual texts', 'Why might a charity poster use a black-and-white photo with one red detail?',
  ['To draw the viewer\'s eye to the most important element', 'Because colour printing is too expensive', 'To make the poster look old-fashioned for no reason', 'To hide the message'],
  'Selective colour creates a focal point and can carry symbolic meaning, such as red for danger or blood.')
q('A', 'Poetry', 'A poem has no regular rhyme or rhythm. This is called…',
  ['free verse', 'a sonnet', 'iambic pentameter', 'a ballad'],
  'Free verse lets poets follow natural speech. A good answer explains how this form connects to the poem\'s meaning.')
q('A', 'Poetry', 'A poem about a breakup suddenly changes from long flowing lines to short, broken ones. What does this structural change suggest?',
  ['The speaker’s emotional control is breaking down', 'The speaker is becoming calmer as time passes', 'The poem is moving from the present to the past', 'The speaker is now addressing a different person'],
  'Form can mirror content. Short fragmented lines often suggest shock, hesitation or emotional collapse.')
q('A', 'Poetry', 'What is enjambment?',
  ['When a sentence runs over from one line of poetry into the next', 'When two lines in a row end with words that rhyme', 'When a line has a strong pause or break in the middle', 'When the same line is repeated at the end of each stanza'],
  'Enjambment can create pace, surprise or a sense of something overflowing. A caesura is a pause within a line.')
q('A', 'Context', 'Why is it useful to know that a novel was written during a time of strict censorship?',
  ['It may explain why the writer uses allegory instead of direct criticism', 'It tells you what happens in the plot without needing to read it', 'It shows the novel must be about real events from that time', 'It proves the writer agreed with the government of the time'],
  'Writers under censorship, such as Orwell writing about Stalinism in Animal Farm, often use indirect forms to criticise those in power.')
q('A', 'Structure', 'A short story opens with the line "By the time the police arrived, it was already too late." What is the effect of this opening?',
  ['It creates suspense and makes readers want to know what happened', 'It gives away the ending, so the reader feels no tension', 'It sets the scene by describing the location in detail', 'It introduces the main character and their personality'],
  'An in medias res or flash-forward opening hooks the reader with a question that the story will answer.')
q('A', 'Structure', 'Why might a writer use a one-line paragraph in the middle of a tense scene?',
  ['To isolate a key moment and give it dramatic impact', 'To slow the reader down with extra descriptive detail', 'To show a change of narrator in the middle of the scene', 'To introduce a new character into the tense situation'],
  'White space around a short paragraph makes the reader pause and focus on that sentence.')

/* ---------- B: Organizing ---------- */
q('B', 'Paragraphing', 'In an analytical essay, what should the first sentence of each body paragraph do?',
  ['State the paragraph’s main point, linked to the essay question', 'Give a long quotation that the rest of the paragraph explains', 'Summarise what happens in the whole text in one sentence', 'Repeat the thesis statement from the introduction word for word'],
  'A clear topic sentence tells the reader what the paragraph will argue and links it to your thesis.')
q('B', 'Paragraphing', 'Which paragraph structure is most effective for literary analysis?',
  ['Point, evidence, analysis of the effect, link back to the question', 'Point, evidence, summary of the plot, then a new point', 'Evidence, evidence, evidence, then a one-line conclusion', 'Opinion, reasons for the opinion, then a personal example'],
  'Models like PEEL or PETAL remind you to analyse the effect, not just identify techniques or retell the story.')
q('B', 'Thesis', 'Which is the strongest thesis statement for an essay on how a writer presents power?',
  ['The writer presents power as corrupting, as each character who gains it loses their humanity', 'This essay will explore how the writer presents power and why it matters in the novel', 'Power is an important theme in the novel, and many of the characters are powerful', 'The novel has many powerful characters, and this essay will look at each one in turn'],
  'A strong thesis makes a specific, arguable claim that the rest of the essay can prove.')
q('B', 'Introductions', 'What should a strong introduction to a comparative essay include?',
  ['Both texts, the focus of the comparison and a clear thesis about how they relate', 'A dictionary definition of the theme and a summary of its history', 'A full summary of the plot of each text before any comparison begins', 'A list of every technique you will discuss, in the order they appear'],
  'Introduce what you are comparing and your overall argument so the reader knows where the essay is going.')
q('B', 'Conclusions', 'What is the best way to conclude an analytical essay?',
  ['Draw the main points together and show how they answer the question', 'Introduce a new argument to leave the reader thinking', 'Repeat the introduction word for word to show consistency', 'Summarise the plot so the examiner remembers the text'],
  'A conclusion should synthesise, not just repeat. A final insight about the wider significance strengthens it.')
q('B', 'Cohesion', 'Which connective is best for introducing a contrasting point?',
  ['However', 'Furthermore', 'As a result', 'For example'],
  '"However", "on the other hand" and "conversely" signal contrast. "Furthermore" adds a point and "as a result" shows consequence.')
q('B', 'Cohesion', 'Which connective best shows cause and effect?',
  ['Consequently', 'Similarly', 'Meanwhile', 'Although'],
  '"Consequently" and "therefore" show that one thing leads to another. "Similarly" compares and "meanwhile" refers to time.')
q('B', 'Comparison', 'Which sentence compares two texts most effectively?',
  ['While both poets explore loss, Poet A shows it as gradual, whereas Poet B shows it as sudden', 'Poet A writes about loss in a sad way. Poet B also writes about loss, but differently', 'Both poems are about loss, and both poets use a lot of interesting language techniques', 'Poet A is better at writing about loss than Poet B, because the imagery is stronger'],
  'Effective comparison identifies a similarity and then pinpoints a specific difference, using comparative connectives.')
q('B', 'Integrating quotations', 'Which sentence integrates a quotation most smoothly?',
  ['The narrator calls the town "a graveyard for dreams", suggesting it crushes ambition', 'Quote: "a graveyard for dreams". This is a metaphor about the town and dreams', '"A graveyard for dreams." The narrator says this about the town in chapter one', 'The narrator says something about the town being bad for people’s dreams'],
  'Embedding a short quotation inside your own sentence keeps the analysis fluent and focused.')
q('B', 'Referencing', 'Why do you need to cite sources in an essay?',
  ['To credit other writers’ ideas and avoid plagiarism', 'To make the essay longer and more detailed', 'To show the examiner how many books you read', 'To prove that your own ideas are original'],
  'Academic honesty is a key IB value. Citing also lets readers check your evidence.')
q('B', 'Conventions', 'Which feature is a convention of a formal letter?',
  ['A formal greeting and sign-off, such as "Dear Ms Ahmed" and "Yours sincerely"', 'A headline and byline at the top, followed by a short opening paragraph', 'A catchy title and subheadings, with direct address to the reader throughout', 'Stage directions in brackets, showing how each line should be delivered'],
  'Every text type has conventions. A news article uses a headline and byline, and a script uses stage directions.')
q('B', 'Conventions', 'Which feature would you expect in a newspaper report?',
  ['An opening paragraph that answers who, what, where, when and why', 'An opening that begins with "Dear Editor" and states your opinion', 'A closing paragraph with a moral for the reader to remember', 'A personal reflection on how the writer felt about the event'],
  'News reports put the key facts first (the "inverted pyramid") so readers get the main story quickly.')
q('B', 'Conventions', 'Which feature belongs in a speech rather than in an essay?',
  ['Direct address to the audience, such as "Friends, I ask you today…"', 'Footnotes giving the source of each statistic used', 'A bibliography listing every source consulted', 'Subheadings that divide the text into clear sections'],
  'Speeches are written to be heard, so they use direct address, repetition and rhetorical questions.')
q('B', 'Structure', 'An argument essay places its strongest point last. Why?',
  ['To leave the reader with the most persuasive idea', 'Because it was written last', 'Because strong points are less important', 'To confuse the reader'],
  'Ordering points deliberately, often building to a climax, makes an argument more persuasive.')
q('B', 'Counterargument', 'Why include a counterargument in a persuasive essay?',
  ['Rebutting the other side makes your argument more convincing', 'It shows you are unsure, which makes the reader trust you', 'It makes the essay longer and so earns more marks', 'It lets the reader decide for themselves which side is right'],
  'Showing you have considered other views and can answer them builds credibility.')
q('B', 'Planning', 'What is the main benefit of planning an essay before writing in an exam?',
  ['It helps organise ideas into a logical structure that answers the question', 'It means you can write faster, since you will not need any quotations', 'It lets you write a longer essay, since you will have more to say', 'It shows the examiner your rough ideas, which can earn extra marks'],
  'A few minutes planning usually produces a clearer, more focused answer, which helps criteria B and A.')

/* ---------- D: Using language ---------- */
q('D', 'Register', 'Which sentence is most suitable for a formal essay?',
  ['The author effectively conveys the protagonist\'s growing isolation', 'The author totally nails how lonely the main guy is', 'The writer makes it super obvious he\'s lonely', 'So basically he\'s lonely'],
  'Formal register avoids slang, contractions and vague words like "basically" or "super".')
q('D', 'Register', 'You are writing a blog post for teenagers about exam stress. Which register is most appropriate?',
  ['Semi-formal and friendly, with some direct address', 'Highly formal, with complex academic vocabulary', 'Very informal, with text-speak and abbreviations', 'Neutral and impersonal, avoiding the word "you"'],
  'Register should match purpose and audience. A blog for teenagers can be conversational while still clear and accurate.')
q('D', 'Precision', 'Which sentence uses the most precise analytical vocabulary?',
  ['The verb "snatched" conveys the character’s desperation.', 'The word shows how the character feels at this point.', 'This bit is really good because it is very descriptive.', 'The writer uses a word that tells us about the character.'],
  'Naming the word class and choosing a precise verb like "conveys" makes your analysis sharper.')
q('D', 'Precision', 'Which is the best replacement for "shows" in "The metaphor shows the character\'s fear"?',
  ['emphasises', 'says', 'does', 'is'],
  'Verbs such as "emphasises", "suggests", "highlights" or "reveals" are more precise than "shows".')
q('D', 'Accuracy', 'Which sentence is punctuated correctly?',
  ['The poem\'s final stanza changes the tone completely.', 'The poems final stanza changes the tone completely.', 'The poems\' final stanza changes the tone completely.', 'The poem\'s final stanza, changes the tone completely.'],
  'One poem owns the stanza, so the apostrophe goes before the "s". There is no reason for a comma between subject and verb.')
q('D', 'Accuracy', 'Which sentence uses "its" and "it\'s" correctly?',
  ['It\'s clear that the company has lost its way.', 'Its clear that the company has lost it\'s way.', 'It\'s clear that the company has lost it\'s way.', 'Its clear that the company has lost its way.'],
  '"It\'s" means "it is". "Its" (no apostrophe) shows possession.')
q('D', 'Accuracy', 'Which sentence is a comma splice?',
  ['The rain fell heavily, we stayed inside.', 'The rain fell heavily, so we stayed inside.', 'The rain fell heavily; we stayed inside.', 'Because the rain fell heavily, we stayed inside.'],
  'A comma splice joins two complete sentences with only a comma. Fix it with a full stop, a semicolon or a conjunction.')
q('D', 'Accuracy', 'Which sentence uses a semicolon correctly?',
  ['Some readers find the ending hopeful; others find it bleak.', 'Some readers; find the ending hopeful.', 'The ending is; hopeful and bleak.', 'Some readers find; the ending hopeful, others bleak.'],
  'A semicolon joins two closely related complete clauses.')
q('D', 'Accuracy', 'Which sentence uses a colon correctly?',
  ['The writer uses three techniques: imagery, repetition and irony.', 'The writer uses: imagery, repetition and irony as techniques.', 'The writer: uses three techniques, imagery, repetition and irony.', 'The writer uses three techniques, imagery: repetition and irony.'],
  'A colon introduces a list or explanation after a complete clause.')
q('D', 'Accuracy', 'Which word correctly completes the sentence: "The weather had a big ___ on the event"?',
  ['effect', 'affect', 'affects', 'effects on'],
  '"Effect" is usually a noun (a result). "Affect" is usually a verb (to influence).')
q('D', 'Accuracy', 'Which sentence has correct subject-verb agreement?',
  ['Each of the characters has a secret.', 'Each of the characters have a secret.', 'Each of the characters are hiding something.', 'Each of the characters were secret.'],
  'The subject is "each", which is singular, so the verb must be "has", not "have".')
q('D', 'Syntax', 'What is the effect of a short sentence after several long ones, as in "…and then the lights went out. Silence."?',
  ['It creates sudden impact and emphasis', 'It makes the text more confusing', 'It slows down the pace', 'It has no effect'],
  'Varying sentence length controls pace. A short sentence after long ones lands with force.')
q('D', 'Syntax', 'Which sentence starts with a subordinate clause?',
  ['Although she was exhausted, she kept running.', 'She kept running although she was exhausted.', 'She was exhausted.', 'She kept running.'],
  'Starting with a subordinate clause adds variety and can build suspense before the main point.')
q('D', 'Sentence variety', 'A student\'s writing uses only simple sentences starting with "The". What is the best advice?',
  ['Vary sentence types and openings, using adverbs, clauses or phrases', 'Write longer paragraphs so that the sentences flow together better', 'Use more exclamation marks to make each sentence more exciting', 'Add two or three adjectives to every noun in each sentence'],
  'Varied sentence structures make writing more engaging and are rewarded under criterion D.')
q('D', 'Voice', 'Which sentence uses the passive voice?',
  ['The window was broken by the storm.', 'The storm broke the window.', 'The storm is breaking windows.', 'Storms break windows.'],
  'In the passive, the object comes first and the doer is pushed to the end or left out. Writers use it to shift focus or hide responsibility.')
q('D', 'Voice', 'Why might a government report say "Mistakes were made" rather than "We made mistakes"?',
  ['The passive voice avoids saying who is responsible', 'The passive voice is shorter and easier to read', 'The passive voice is more grammatically correct', 'The passive voice makes the mistakes sound worse'],
  'This is a good example of how grammar choices can be used to shape meaning and avoid blame.')
q('D', 'Concision', 'Which version is the most concise?',
  ['The poem explores grief.', 'The poem is a poem that explores the topic of grief.', 'In this poem, the poem explores grief and sadness and loss.', 'Basically, the poem kind of explores grief.'],
  'Remove repetition and filler words. Concise writing is clearer and leaves more time for analysis.')
q('D', 'Vocabulary', 'Which word best describes a character who refuses to change their mind?',
  ['obstinate', 'ambivalent', 'benevolent', 'naive'],
  'Obstinate means stubborn. Ambivalent means having mixed feelings, benevolent means kind and naive means lacking experience.')
q('D', 'Vocabulary', 'Which word means "showing a lack of respect"?',
  ['contemptuous', 'compassionate', 'complacent', 'conscientious'],
  'Contemptuous means scornful or disrespectful. A wide, precise vocabulary helps you describe tone and character accurately.')
q('D', 'Tense', 'In literary analysis, which tense is usually used to discuss events in a text?',
  ['The present tense ("The narrator reveals…")', 'The past tense ("The narrator revealed…")', 'The future tense', 'Any tense, changing often'],
  'The literary present treats the text as always happening. Whatever tense you choose, keep it consistent.')

export const ENGLISH_BANK = list
