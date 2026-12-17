import { section, p, list, terms, table, watch, tip, example } from './blocks'

export const ENGLISH_NOTES = [
  section('The exam', [
    p('The Language and Literature on-screen exam has three tasks and is worth 80 marks, 20 for each criterion. Knowing the structure helps you plan your time.'),
    table(
      ['Task', 'What you do', 'Criteria', 'Marks'],
      [
        ['1. Analysis', 'Short questions on two texts, one often a film clip, then a comparison of both', 'A, B', '30'],
        ['2. Creative writing', 'A story or scene based on one of two images', 'C, D', '20'],
        ['3. Writing for an audience', 'A text type such as a speech, letter or article', 'B, C, D', '30'],
      ],
    ),
    p('The two writing tasks are worth 50 marks together, so do not run out of time on them. Typical creative prompts: write the opening of a story, write an internal monologue of someone in the image, narrate what happens next, or describe what the person in the image sees.'),
    list('Themes that come up', [
      'Identity, heritage, culture, migration and belonging.',
      'Childhood, adolescence, innocence and experience.',
      'Families, friendships and relationships.',
      'Power, protest, justice, freedom and conflict.',
      'Utopias, dystopias and survival.',
      'Media, technology and the environment.',
    ]),
    tip('For the comparison task, plan for five minutes before writing. Find two or three points where the texts are similar or different, and build each paragraph around one of them.'),
  ]),

  section('Language techniques', [
    p('Naming a technique gets very few marks on its own. What matters is the effect: what it makes the reader think, feel or imagine, and why the writer wanted that.'),
    table(
      ['Technique', 'What it is', 'Example'],
      [
        ['Simile', 'Comparison using "like" or "as"', 'Her voice was like broken glass.'],
        ['Metaphor', 'Says something IS something else', 'The classroom was a zoo.'],
        ['Personification', 'Gives human qualities to non-human things', 'The wind howled at the windows.'],
        ['Pathetic fallacy', 'Weather reflecting mood', 'Grey clouds sat heavily over the funeral.'],
        ['Alliteration', 'Repeated first consonant sounds', 'The silent, sleeping city.'],
        ['Sibilance', 'Repeated "s" sounds', 'Soft, slithering snakes.'],
        ['Onomatopoeia', 'Words that sound like their meaning', 'Crash, buzz, sizzle.'],
        ['Oxymoron', 'Two opposite ideas together', 'Deafening silence.'],
        ['Juxtaposition', 'Contrasting things placed side by side', 'Mansions next to slums.'],
        ['Hyperbole', 'Deliberate exaggeration', 'I\'ve told you a million times.'],
        ['Irony', 'The opposite of what is expected or said', 'A fire station burns down.'],
        ['Dramatic irony', 'The audience knows something a character does not', 'We know Juliet is alive; Romeo does not.'],
        ['Symbolism', 'An object representing a bigger idea', 'A dove for peace.'],
        ['Imagery', 'Language appealing to the senses', 'The sour smell of old milk.'],
      ],
    ),
    list('Write about word choice like this', [
      'Pick out a single word, not a whole sentence.',
      'Say what it suggests (its connotations).',
      'Explain the effect on the reader and link it to the writer\'s purpose.',
    ]),
    example('Analyse: "The old man shuffled into the room."', ['Pick out "shuffled".', 'It suggests slow, dragging, effortful movement.', 'It makes the reader see him as frail and tired, creating sympathy.'], '"The verb \'shuffled\' suggests a slow, dragging walk, which presents the man as frail and makes the reader pity him."'),
    terms([
      ['Tone', 'The writer\'s attitude: bitter, nostalgic, sarcastic, hopeful, urgent, detached.'],
      ['Mood / atmosphere', 'The feeling created for the reader: tense, eerie, peaceful.'],
      ['Connotation', 'The ideas or feelings a word suggests beyond its literal meaning.'],
      ['Semantic field', 'A group of words linked to one topic, e.g. war words in a text about school.'],
    ]),
    watch('"It makes the reader want to read on" and "it creates a picture in the reader\'s mind" are too vague to earn marks. Say exactly what picture and why.'),
  ]),

  section('Narrative and structure', [
    p('Structure is about how a text is put together and the order in which information is revealed. It is often the least-answered part of analysis, so it is an easy way to stand out.'),
    terms([
      ['First person', '"I". Intimate, but limited to one view and possibly unreliable.'],
      ['Third person limited', '"He/she", following one character\'s thoughts.'],
      ['Third person omniscient', 'A narrator who knows everything about everyone.'],
      ['Unreliable narrator', 'A narrator we cannot fully trust: they may lie, misunderstand or be biased.'],
      ['Foreshadowing', 'Hints about what will happen later.'],
      ['Flashback', 'A jump back to an earlier time.'],
      ['Cyclical structure', 'Ending where it began, often to show nothing has changed.'],
      ['In medias res', 'Starting in the middle of the action.'],
      ['Climax', 'The point of greatest tension.'],
      ['Characterisation', 'How a writer builds a character: speech, actions, appearance, and others\' reactions.'],
    ]),
    list('Structural features to comment on', [
      'How the text opens and why (setting, character, action, a question).',
      'Shifts in focus: from a wide view to a close detail, from outside to inside.',
      'Changes in time, place or perspective.',
      'Sentence and paragraph length: a one-line paragraph gives a moment emphasis.',
      'How the ending connects to the beginning.',
    ]),
    list('Poetry terms', [
      'Stanza: a "paragraph" of a poem.',
      'Enjambment: a sentence running on to the next line, creating flow or urgency.',
      'Caesura: a pause in the middle of a line, often with punctuation.',
      'Rhyme scheme (ABAB etc.), rhythm and metre.',
      'Free verse: no regular rhyme or rhythm.',
      'Volta: a turn or shift in the poem\'s argument or mood.',
    ]),
    tip('Talk about structure using the reader\'s journey: "At the start, the reader is... By the end, the focus narrows to... which leaves the reader feeling..."'),
  ]),

  section('Purpose, persuasion and context', [
    p('Every text has a purpose (to inform, persuade, entertain, argue, advise, describe) and an audience. Analysis should always come back to these.'),
    table(
      ['Device', 'Effect', 'Example'],
      [
        ['Rhetorical question', 'Makes the audience think; implies an obvious answer', 'Can we really ignore this any longer?'],
        ['Rule of three', 'Memorable, sounds complete', 'Clean, safe and affordable.'],
        ['Direct address', 'Involves the reader personally', 'You can make a difference.'],
        ['Inclusive pronouns', 'Creates unity', 'We must act together.'],
        ['Statistics', 'Sounds factual and authoritative', '70% of young people...'],
        ['Emotive language', 'Provokes strong feelings', 'Innocent, defenceless children.'],
        ['Anecdote', 'A personal story that makes the issue real', 'Last year, my neighbour...'],
        ['Expert opinion', 'Adds credibility', 'Doctors agree that...'],
        ['Repetition', 'Emphasises a key idea', 'We will not stop. We will not give up.'],
        ['Counterargument', 'Shows fairness, then dismisses the other side', 'Some argue... however...'],
      ],
    ),
    list('Ethos, pathos, logos', [
      'Ethos: appeal to credibility and trust.',
      'Pathos: appeal to emotion.',
      'Logos: appeal to logic and evidence.',
    ]),
    list('Visual and multimodal texts', [
      'Layout: what is placed where, and what your eye goes to first.',
      'Colour: connotations (red for danger or passion, green for nature).',
      'Images: who is shown, their expressions, camera angle (low angle = powerful).',
      'Font and size: what is emphasised.',
      'How text and image work together.',
    ]),
    p('Context means the time, place and culture a text comes from, and the situation of its audience. Mention it only when it helps explain the writer\'s choices.'),
  ]),

  section('Organising writing', [
    p('Criterion B is about structure: logical organisation, clear paragraphs, smooth links between ideas, and following the conventions of the form. It also covers referencing.'),
    list('Analytical paragraph (PEEL or PETAL)', [
      'Point: a clear statement answering the question.',
      'Evidence: a short, embedded quotation.',
      'Technique: name it if relevant.',
      'Analysis: explain the effect in detail. This should be the longest part.',
      'Link: back to the question or to the other text.',
    ]),
    list('Embedding quotations', [
      'Weak: The writer says "the sky was bruised". This shows...',
      'Better: The "bruised" sky suggests the setting itself has been hurt, mirroring...',
      'Keep quotations short: often one to five words is ideal.',
    ]),
    table(
      ['Job', 'Connectives'],
      [
        ['Adding', 'Furthermore, in addition, moreover'],
        ['Contrasting', 'However, whereas, on the other hand, in contrast'],
        ['Comparing', 'Similarly, likewise, in the same way, both writers'],
        ['Cause and effect', 'Therefore, as a result, consequently'],
        ['Concluding', 'Overall, ultimately, this suggests'],
      ],
    ),
    list('Comparing two texts', [
      'Integrated comparison (both texts in each paragraph) scores higher than writing about one text then the other.',
      'Compare purpose, audience, tone, techniques, structure and perspective.',
      'Use connectives like "whereas" and "similarly" to make the comparison explicit.',
    ]),
    list('Introductions and conclusions', [
      'Introduction: mention both texts, their purposes, and your main argument (thesis).',
      'Conclusion: sum up the key similarity and difference, and give an overall judgement. Do not just repeat.',
    ]),
  ]),

  section('Grammar and style', [
    p('Criterion D is "using language": accuracy, variety and the right register. It is assessed in both exam tasks, so it affects a big share of your marks.'),
    list('Accuracy checklist', [
      'Its (belonging to it) vs it\'s (it is).',
      'There (place) / their (belonging to them) / they\'re (they are).',
      'Affect (verb) vs effect (noun, usually).',
      'Who\'s (who is) vs whose (belonging to whom).',
      'Could have, not "could of".',
      'Comma splices: do not join two full sentences with just a comma. Use a full stop, semicolon or connective.',
      'Keep the same tense unless there is a reason to change.',
    ]),
    list('Sentence variety', [
      'Simple: one clause. Good for impact. "He ran."',
      'Compound: two clauses joined by and, but, or, so.',
      'Complex: a main clause plus a subordinate clause. "Although it was late, she kept walking."',
      'Start sentences in different ways: with an adverb ("Slowly,"), a verb ("Gasping,"), a prepositional phrase ("Beneath the bridge,").',
    ]),
    table(
      ['Punctuation', 'Use'],
      [
        ['Semicolon ;', 'Joins two closely related sentences.'],
        ['Colon :', 'Introduces a list, explanation or example.'],
        ['Dash', 'Adds a dramatic aside or interruption (use sparingly).'],
        ['Ellipsis …', 'Trailing off, suspense or a pause.'],
        ['Brackets ( )', 'Extra information.'],
      ],
    ),
    terms([
      ['Register', 'How formal or informal the language is. Match it to audience and purpose.'],
      ['Active voice', '"The dog bit the man." Clear and direct.'],
      ['Passive voice', '"The man was bitten." Useful to hide or downplay who did something.'],
      ['Concision', 'Saying it in fewer words. "Due to the fact that" → "because".'],
      ['Precise vocabulary', 'The exact word: not "said" but "muttered", "insisted", "snapped".'],
    ]),
  ]),

  section('Creative writing', [
    p('Worth 50 marks: the biggest single chunk of the exam. Examiners want writing that engages the reader, is well organised and uses language with control.'),
    list('Before you write (5 minutes)', [
      'Choose the prompt you have the clearest idea for.',
      'Decide your narrator, the key moment, and how it ends.',
      'Plan a simple structure: hook, build-up, turning point, ending.',
    ]),
    list('Techniques that lift a piece', [
      'Start in the middle of the action or with a striking detail, not "One day...".',
      'Show, don\'t tell: "Her hands wouldn\'t stop shaking" instead of "She was nervous".',
      'Use all five senses, not just sight.',
      'Zoom in on small, specific details.',
      'Vary sentence length. A very short sentence after long ones creates impact.',
      'Use dialogue sparingly, and only when it reveals character or moves things on.',
      'End with something memorable: a twist, a return to the opening image, or an unresolved question.',
    ]),
    list('Internal monologue tips', [
      'First person, present tense works well.',
      'Show the character\'s thoughts jumping around: questions, fragments, memories.',
      'Reveal feelings through what they notice.',
    ]),
    watch(['Too much plot and not enough description. A single moment described well beats a whole adventure rushed.', 'Forgetting to check spelling and punctuation at the end. Leave five minutes.']),
  ]),
]
