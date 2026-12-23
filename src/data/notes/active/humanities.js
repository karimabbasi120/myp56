import { ask, sort } from '../blocks'

export const HISTORY_ACTIVE = {
  'Historical concepts': [
    ['Sorting causes', sort('Long-term, short-term or trigger?', ['Long-term', 'Short-term', 'Trigger'], [
      ['Decades of rivalry between European empires (WWI)', 0, 'It built up from the 1800s.'],
      ['The assassination in Sarajevo (WWI)', 2, 'The spark, five weeks before the fighting.'],
      ['Wars in the Balkans in 1912 and 1913 (WWI)', 1, 'They raised tension in the last two years.'],
      ['Rosa Parks is arrested (Montgomery boycott)', 2, 'The boycott began four days later.'],
      ['Segregation laws passed after the 1870s (US civil rights)', 0, 'Generations lived under them.'],
    ])],
    [null, ask('If the trigger had not happened, would the event still have happened?', 'Historians use this question, called a counterfactual, to weigh up causes. If the long-term causes were strong, another spark might have done it. If not, the trigger mattered more. Use it to justify a judgement, not to invent a story.')],
  ],
  'Empires and organisations': [
    ['Why empires grew', ask('Steamships and quinine did not make anyone want an empire. So are they causes?', 'They were enabling factors. Money and rivalry gave the motive. Technology gave the means, because before quinine malaria killed many Europeans in the African interior. Separating motive from means is a high-level point.')],
    ['Decolonisation and independence', ask('Why did so many colonies become independent in the 20 years after 1945, and not before?', 'Several things came together. War left Britain and France in debt, colonial soldiers had fought for freedom abroad, both superpowers disliked the old empires, and independence movements were better organised. No single cause is enough.')],
    ['Decolonisation and independence', sort('League of Nations or United Nations?', ['League', 'United Nations'], [
      ['The USA never joined', 0, 'The Senate refused.'],
      ['Five permanent members have a veto', 1, 'It keeps the great powers in, but can block action.'],
      ['Failed to stop Italy invading Abyssinia', 0, 'Its sanctions left out oil.'],
      ['Can send peacekeeping troops', 1, 'Member states supply the soldiers.'],
      ['Set up in 1920', 0, 'After the First World War.'],
    ])],
  ],
  'Industry, trade and labour': [
    ['Why Britain first', ask('China and India also had skilled workers and trade. Why is "Britain was cleverer" a bad answer?', 'It explains nothing and ignores evidence. Historians point to conditions: cheap coal close to where it was needed, high wages that made machines worth buying, and profits and raw materials from colonies and slavery.')],
    ['Effects on daily life', ask('Did the Industrial Revolution make life better?', 'It depends on when and for whom. Many factory families in the 1830s had long hours, crowded homes and short lives. By 1900 real wages had risen and laws had improved. Say whose life and which years, then judge.')],
  ],
  'First World War': [
    ['Causes', sort('M, A, I or N?', ['Militarism', 'Alliances', 'Imperialism', 'Nationalism'], [
      ['Britain and Germany race to build Dreadnought battleships', 0, 'The naval arms race.'],
      ['Germany promises to back Austria-Hungary', 1, 'The "blank cheque" of July 1914.'],
      ['France and Germany clash over Morocco', 2, 'Rivalry over colonies.'],
      ['Serbs in Austria-Hungary want to join Serbia', 3, 'A people wanting their own state.'],
      ['Germany\'s war plan depends on moving fast', 0, 'Military timetables left little time for talks.'],
    ])],
    ['The Treaty of Versailles (1919)', ask('Was the Treaty of Versailles too harsh?', 'Compare it. Germany had forced a far harsher treaty on Russia in 1918, and Versailles left Germany united and still strong. But most Germans felt humiliated. Some historians say it was too harsh to be accepted and too weak to be enforced.')],
  ],
  'Between the wars': [
    ['Germany', ask('In 1928 the Nazis won under 3% of the vote. In July 1932 they won 37%. What does that tell you?', 'Hatred of Versailles existed in both years, so on its own it cannot explain the rise. What changed was the Depression. Even so, 37% is not a majority: Hitler became Chancellor because conservative politicians thought they could control him.')],
    ['The road to war', sort('For or against appeasement?', ['Defends it', 'Criticises it'], [
      ['Britain needed time to build planes', 0, 'Fighter Command was much stronger by 1940.'],
      ['Hitler learned that nobody would stop him', 1, 'Each success made the next demand bolder.'],
      ['Memories of 1914 to 1918 made war unthinkable', 0, 'Most people welcomed the Munich Agreement.'],
      ['Czechoslovakia lost its border defences', 1, 'A capable ally was given away.'],
      ['Germany used the extra year to rearm too', 1, 'Time helped both sides.'],
    ])],
  ],
  'Second World War': [
    ['Turning points', ask('What makes something a turning point and not just a big battle?', 'The direction has to change afterwards. After Stalingrad, Germany was mostly retreating in the east. Compare before and after, then test it: would the war have gone the same way without it?')],
    ['Turning points', ask('Why do historians study how the Holocaust happened step by step?', 'It shows that genocide did not begin with killing. Laws took away rights, propaganda made people seem less than human, and ordinary officials, businesses and neighbours took part or looked away. Each step made the next one easier.')],
    ['After the war', sort('Why was the atomic bomb dropped?', ['To end the war', 'To influence the USSR'], [
      ['An invasion of Japan might have cost huge numbers of lives', 0, 'The reason President Truman gave.'],
      ['The Soviets were about to join the war against Japan', 1, 'Ending it quickly would limit their gains in Asia.'],
      ['Japan\'s leaders had not accepted the Allied terms', 0, 'The Potsdam Declaration was ignored.'],
      ['Truman mentioned a powerful new weapon to Stalin at Potsdam', 1, 'Some historians see it as a message.'],
    ])],
  ],
  'Cold War and peacekeeping': [
    ['Two superpowers', ask('Who started the Cold War?', 'Historians have disagreed. Early Western accounts blamed Stalin for taking over Eastern Europe. In the 1960s others blamed American economic power. Later many saw fear and misunderstanding on both sides. Naming these views is what "interpretations" questions want.')],
    ['The Cuban Missile Crisis, October 1962', ask('Did Kennedy win the Cuban Missile Crisis?', 'It looked that way, because the missiles left. But he also promised not to invade Cuba and secretly agreed to remove missiles from Turkey. Khrushchev got something too, but could not say so in public. Perspective depends on what people knew.')],
    ['Peacekeeping and peacemaking', sort('Direct or proxy?', ['Proxy war', 'Crisis without war'], [
      ['Vietnam, 1955 to 1975', 0, 'The USSR and China armed the North. The USA fought for the South.'],
      ['Berlin Blockade, 1948 to 1949', 1, 'Planes carried supplies instead of bombs.'],
      ['Cuba, October 1962', 1, 'Both sides stepped back.'],
      ['Afghanistan, 1979 to 1989', 0, 'The USA armed fighters against Soviet troops.'],
    ])],
  ],
  'Rights and protest': [
    ['US civil rights movement', ask('The Montgomery boycott lasted 381 days. Why did it work when polite requests had not?', 'It cost money. Most passengers were Black, so the bus company lost much of its income. Car pools and churches kept it going, and a court case ran at the same time. Pressure, organisation and law worked together.')],
    ['Ways to protest', sort('Which method?', ['Legal', 'Peaceful direct action', 'Militant'], [
      ['Brown v. Board of Education', 0, 'A case in the Supreme Court.'],
      ['Gandhi walks to the sea to make salt', 1, 'He broke an unjust law openly and without violence.'],
      ['Suffragettes smash shop windows', 2, 'Damage to property to force attention.'],
      ['Students sit at a "whites only" lunch counter', 1, 'They refused to move or to fight back.'],
      ['Suffragists collect signatures', 0, 'A petition works inside the system.'],
    ])],
  ],
  'Ideas, people and medicine': [
    ['Medicine through time', sort('Which factor drove the change?', ['Individual', 'Technology', 'War', 'Government'], [
      ['Better microscopes make bacteria visible', 1, 'Germ theory needed them.'],
      ['Penicillin is mass-produced for soldiers', 2, 'War brought money and urgency.'],
      ['Jenner tests an idea he heard from farm workers', 0, 'Curiosity and careful testing.'],
      ['London\'s sewers are built after the Great Stink of 1858', 3, 'Parliament paid for them.'],
      ['Britain sets up the National Health Service', 3, 'It was funded by taxes.'],
    ])],
    ['Medicine through time', ask('Vesalius and Harvey made great discoveries, but people did not live much longer. Why?', 'Knowing how the body works is not the same as knowing what causes disease. Doctors still had no germ theory, antibiotics or clean water. It is a good example of change and continuity happening together.')],
  ],
  Investigating: [
    ['A strong research question is', sort('Would it work as a research question?', ['Strong', 'Weak'], [
      ['"When did the Berlin Wall fall?"', 1, 'One fact answers it.'],
      ['"How far did the Marshall Plan cause Western Europe\'s recovery by 1952?"', 0, 'It has a place, a date and something to argue about.'],
      ['"What was the Cold War like?"', 1, 'Too wide, and it only asks for description.'],
      ['"To what extent did oil shape the UAE\'s formation in 1971?"', 0, 'It can be argued, with other factors to compare.'],
    ])],
  ],
  Communicating: [
    [null, ask('How do you show historical knowledge in a diary entry without it sounding like a textbook?', 'Put the facts into what the person sees. Not "Rationing was introduced in January 1940" but "January 1940. Mother counted the bacon coupons twice tonight." Same date, same fact, and it sounds like a diary.')],
  ],
  'Working with sources': [
    ['Evaluating a source', sort('Value or limitation?', ['Value', 'Limitation'], [
      ['A soldier\'s letter home shows how one man felt in the trenches', 0, 'First-hand feelings from the time.'],
      ['The same letter was read by an army censor', 1, 'He may have left things out.'],
      ['A Nazi poster shows what the party wanted people to believe', 0, 'Biased sources are useful for studying the bias.'],
      ['A politician wrote his memoirs 30 years later', 1, 'Memory fades, and he may defend himself.'],
      ['A historian could use archives opened in 1991', 0, 'Evidence that earlier writers never saw.'],
    ])],
    [null, ask('Two witnesses of the same protest disagree. Is one of them lying?', 'Not necessarily. They stood in different places, wanted different things and noticed different details. Ask why they differ, then look for a third source, such as a photograph or an arrest record, that supports either one.')],
  ],
}

export const ENGLISH_ACTIVE = {
  'The exam': [
    [null, ask('You have 10 minutes left and one paragraph to go. Write more or check?', 'Finish the point in a few clear sentences, then keep about four minutes to check. A finished ending affects organisation marks, and correcting sentence breaks and spelling affects language marks.')],
  ],
  'Language techniques': [
    ['Families of technique', sort('Which technique?', ['Simile', 'Metaphor', 'Personification', 'Oxymoron'], [
      ['The city never closed its eyes.', 2, 'Cities do not have eyes. It suggests restless energy.'],
      ['His apology was a wet match.', 1, 'It says the apology IS a match, so it has no spark.'],
      ['She folded the news away like a bill she could not pay.', 0, '"Like" makes the comparison open.'],
      ['a bitter kindness', 3, 'Two opposites side by side suggest mixed feelings.'],
      ['The stairs complained under every step.', 2, 'A human action given to stairs.'],
    ])],
    ['From quotation to analysis', sort('Would this earn marks?', ['Precise', 'Too vague'], [
      ['"This makes the reader want to read on."', 1, 'It could be said about any text.'],
      ['"\'Clawed\' makes the branches seem like an animal, so the path feels hostile."', 0, 'One word, a suggestion and an effect.'],
      ['"The writer uses lots of adjectives to describe it."', 1, 'Which ones, and what do they do?'],
      ['"The list of short nouns speeds up, copying his panic."', 0, 'It links the form of the sentence to a feeling.'],
    ])],
    [null, ask('"The curtains were blue." When is it worth analysing?', 'When the choice does some work: if colour is repeated, contrasts with something, or matches a mood. If nothing else in the text supports your idea, leave it out. Three supported points beat eight guesses.')],
  ],
  'Narrative and structure': [
    ['The shape of a story', ask('A story tells you on line one that the main character dies. Why give away the ending?', 'It swaps "what happens?" for "how and why?". The reader now looks for signs, and ordinary moments feel sad or tense because we know more than the character. That is dramatic irony made by structure.')],
    ['Structural features to comment on', sort('Language or structure?', ['Language', 'Structure'], [
      ['The last line repeats the first', 1, 'It is cyclical.'],
      ['The sea is called "hungry"', 0, 'Personification is about word choice.'],
      ['The focus moves from the whole street to one shoe', 1, 'A shift from wide to close.'],
      ['A one-sentence paragraph interrupts a long description', 1, 'The layout creates emphasis.'],
      ['The writer uses words from war to describe an exam', 0, 'A semantic field.'],
    ])],
  ],
  'Purpose, persuasion and context': [
    ['Three ways to persuade', sort('Ethos, pathos or logos?', ['Ethos', 'Pathos', 'Logos'], [
      ['"In my 20 years as a nurse, I have never seen this."', 0, 'Experience builds trust.'],
      ['"Imagine waking up and your home is gone."', 1, 'It asks you to feel it.'],
      ['"Cutting the limit to 30 halved the number of crashes."', 2, 'Evidence, then a conclusion.'],
      ['"She is six. She has never seen a tree."', 1, 'One child is more moving than a number.'],
      ['"If we do nothing, costs will double. So acting now is cheaper."', 2, 'Cause and effect.'],
    ])],
    ['Visual and multimodal texts', ask('A charity poster shows one child looking straight at the camera, not a crowd. Why?', 'Eye contact works like direct address, so it is harder to look away. One person also feels like someone you could help, while a crowd can make the problem seem too large.')],
  ],
  'Organising writing': [
    ['Embedding quotations', ask('Improve this: The writer uses a metaphor. "The office was a cage." This shows he is trapped.', 'One version: "By calling the office a \'cage\', the writer suggests that the narrator is not just bored but locked in, as if someone else holds the key." The quotation is part of the sentence, and the last idea goes further than "trapped".')],
    ['Comparing two texts', sort('Which part of PEEL?', ['Point', 'Evidence', 'Explain', 'Link'], [
      ['Both writers present childhood as something fragile.', 0, 'A clear claim that answers the question.'],
      ['the glass "sang" before it broke', 1, 'A short quotation.'],
      ['"Sang" makes the danger seem beautiful, so the reader shares her fascination.', 2, 'It says what the word does, and why.'],
      ['The second text offers no such comfort.', 3, 'It leads into the comparison.'],
    ])],
  ],
  'Grammar and style': [
    ['Accuracy checklist', sort('Right or wrong?', ['Correct', 'Has a mistake'], [
      ['The team lost its captain.', 0, '"Its" shows belonging, with no apostrophe.'],
      ['It was late, we went home.', 1, 'A comma splice. Use a full stop, a semicolon or "so".'],
      ['She should of called.', 1, 'It should be "should have".'],
      ['The noise affected everyone.', 0, '"Affect" is the verb.'],
      ['Who\'s bag is this?', 1, 'It should be "whose". "Who\'s" means "who is".'],
      ['The rain stopped; the crowd did not.', 0, 'A semicolon joins two closely linked sentences.'],
    ])],
    [null, ask('"Mistakes were made." Why might a politician prefer this to "I made mistakes"?', 'The passive voice hides who did it. Nobody is named, so nobody is blamed. Spotting who has been left out of a sentence is a strong point in an analysis of a speech or news report.')],
  ],
  'Creative writing': [
    ['Telling into showing', sort('Telling or showing?', ['Telling', 'Showing'], [
      ['He was furious.', 0, 'It names the feeling for us.'],
      ['He put the cup down so carefully that it made no sound.', 1, 'We work out that he is controlling himself.'],
      ['The house was old and scary.', 0, 'Two labels and nothing to see.'],
      ['Someone had nailed the letterbox shut from the inside.', 1, 'One odd detail does more than "scary".'],
    ])],
    ['Techniques that lift a piece', ask('Rewrite "It was a hot day" without the words hot, sun or sweat.', 'One version: "The dog had given up on the shade and lay flat on the kitchen tiles." The reader works out the heat from what it does to something. Yours should be different. Choose a detail that also tells us about the place.')],
  ],
}
