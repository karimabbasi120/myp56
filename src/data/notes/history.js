import { section, p, list, terms, table, watch, tip } from './blocks'

export const HISTORY_NOTES = [
  section('Historical concepts', [
    p('The eAssessment is built around concepts, not just dates. You get marks for explaining why things happened, how much they mattered and how things changed, using the right vocabulary.'),
    terms([
      ['Causation', 'Why something happened. Separate long-term causes, short-term causes and triggers.'],
      ['Consequence', 'What happened as a result. Short and long term, intended and unintended.'],
      ['Change and continuity', 'What changed, what stayed the same, and how fast.'],
      ['Significance', 'How important an event or person was: how many people, how deeply, for how long, and is it still relevant today?'],
      ['Perspective', 'How different groups saw the same event.'],
      ['Interpretation', 'How historians explain the past. These can disagree and change over time.'],
      ['Primary source', 'Created at the time (letters, photos, speeches, laws).'],
      ['Secondary source', 'Created later, usually interpreting primary sources (textbooks, documentaries).'],
    ]),
    p('The MYP Individuals and Societies key concepts are change, global interactions, time, place and space, and systems. Every eAssessment question links to at least one of them.'),
    list('The 12 history topic areas', [
      'Superpowers, empires and supranational organisations',
      'Peace and conflict',
      'Significant individuals',
      'Independence and national identity',
      'Rights and social protest',
      'Industrialisation, industry and labour',
      'Globalisation: trade, aid and exchange',
      'Intellectual and ideological movements',
      'Pioneers, innovators and developers',
      'Health and medicine',
      'Individual, household and daily life',
      'Social, cultural and artistic developments',
    ]),
    tip('Four to six of these usually appear in the exam. Pick case studies you know really well for each, ideally the ones your school taught.'),
    list('Causation language that impresses examiners', [
      '"The most important cause was... because without it..."',
      '"This was a long-term cause, as it had been building since..."',
      '"This acted as a trigger rather than a fundamental cause."',
      '"These factors were linked: X made Y more likely because..."',
    ]),
  ]),

  section('Empires and organisations', [
    p('From the 1800s, European powers built huge empires. In the 20th century, those empires collapsed and new international organisations tried to keep the peace.'),
    list('Why empires grew', [
      'Economic: raw materials (cotton, rubber, oil) and new markets for factory goods.',
      'Political: power and prestige; rivalry between European nations.',
      'Ideological: a claimed "civilising mission", now seen as a justification for exploitation.',
      'Technology: steamships, railways, the telegraph, quinine (malaria) and machine guns.',
    ]),
    p('The Scramble for Africa (1880s to 1914): at the Berlin Conference (1884 to 1885), European leaders divided Africa with no African representatives. By 1914 only Ethiopia and Liberia were independent.'),
    table(
      ['Organisation', 'Founded', 'Purpose'],
      [
        ['League of Nations', '1920', 'Keep peace after WWI. Failed: the USA never joined, and it had no army.'],
        ['United Nations', '1945', 'Keep peace, protect human rights. Security Council has 5 permanent members with a veto.'],
        ['NATO', '1949', 'Western military alliance against the USSR.'],
        ['Warsaw Pact', '1955', 'Soviet bloc\'s answer to NATO.'],
        ['European Union', '1993 (origins 1951)', 'Economic and political union in Europe.'],
        ['Arab League', '1945', 'Cooperation between Arab states.'],
      ],
    ),
    list('Decolonisation and independence', [
      'After 1945, Europe was weakened and in debt, the USA and USSR opposed old empires, and nationalist movements grew.',
      'India: independence in 1947 after decades of campaigning led by Gandhi and the Indian National Congress. Partition into India and Pakistan caused mass migration and violence.',
      'Africa: Ghana was first (1957). Algeria won independence from France after a brutal war (1954 to 1962). Kenya after the Mau Mau uprising (1963).',
      'UAE: formed on 2 December 1971 when British protection ended. Six emirates united under Sheikh Zayed, with Ras Al Khaimah joining in 1972.',
    ]),
    terms([
      ['Nationalism', 'Strong loyalty to one\'s nation and belief in its right to govern itself.'],
      ['Imperialism', 'Building an empire by taking control of other territories.'],
      ['Supranational', 'Above the level of single nations, e.g. the UN.'],
    ]),
  ]),

  section('Industry, trade and labour', [
    p('The Industrial Revolution began in Britain around 1750 and changed how people worked, lived and traded more than anything since farming began.'),
    list('Why Britain first', [
      'Plenty of coal and iron.',
      'Colonies supplied raw materials and bought goods.',
      'Banks and investors had money to fund new businesses.',
      'Inventions: the spinning jenny (1764), Watt\'s improved steam engine (1769), railways (1820s onwards).',
      'Farming improvements freed up workers who moved to towns.',
    ]),
    list('Effects on daily life', [
      'Rapid urbanisation: overcrowded, dirty housing and diseases like cholera.',
      'Work moved from homes and farms into factories with long, fixed hours.',
      'Child labour was common in mills and mines.',
      'Over time: cheaper goods, higher living standards, and eventually public health reforms (sewers, clean water after John Snow linked cholera to water in 1854).',
    ]),
    list('Workers fight back', [
      'Luddites (1811 to 1816): skilled textile workers smashed machines they feared would replace them.',
      'Trade unions formed to bargain for better pay and conditions. Strikes were their main weapon.',
      'Factory Acts: the 1833 Act banned children under 9 from textile mills and set up inspectors.',
    ]),
    list('Trade, aid and globalisation', [
      'The Silk Roads connected Asia and Europe for centuries, spreading goods, ideas, religions and diseases like the Black Death.',
      'The Marshall Plan (1948): about $13 billion of US aid to rebuild Western Europe, partly to stop communism spreading.',
      'Globalisation: the world becoming more connected through trade, technology and migration.',
      'Supporters point to cheaper goods and economic growth. Critics point to inequality and exploitation of low-paid workers.',
    ]),
    p('The abolition of slavery is linked to this topic: Britain abolished the slave trade in 1807 and slavery in its empire in 1833. The USA abolished slavery in 1865 after the Civil War.'),
  ]),

  section('First World War', [
    p('Remember MAIN for the long-term causes: Militarism, Alliances, Imperialism, Nationalism. The trigger was the assassination of Archduke Franz Ferdinand in Sarajevo on 28 June 1914.'),
    list('Causes', [
      'Militarism: a naval arms race between Britain and Germany, and huge armies.',
      'Alliances: Triple Alliance (Germany, Austria-Hungary, Italy) vs Triple Entente (Britain, France, Russia). A local conflict could drag everyone in.',
      'Imperialism: rivalry over colonies, for example in Morocco.',
      'Nationalism: Serbian nationalism threatened Austria-Hungary; pride made backing down hard.',
    ]),
    table(
      ['Date', 'Event'],
      [
        ['Aug 1914', 'Germany invades Belgium (Schlieffen Plan). Britain declares war.'],
        ['1914', 'Schlieffen Plan fails. Trenches dug along the Western Front.'],
        ['1915', 'Gallipoli campaign against the Ottoman Empire fails.'],
        ['1916', 'Verdun and the Somme: huge casualties for little ground.'],
        ['1917', 'USA joins the war. Russian Revolution.'],
        ['1918', 'Russia leaves the war. German spring offensive fails. Armistice on 11 November.'],
      ],
    ),
    p('Why stalemate? Machine guns, barbed wire and artillery made defending far easier than attacking. Generals kept trying large offensives that failed.'),
    list('The Treaty of Versailles (1919)', [
      'War Guilt Clause (Article 231): Germany accepted blame for the war.',
      'Reparations: £6.6 billion.',
      'Army limited to 100 000 men, no air force, no submarines.',
      'Lost land, including all its colonies. The Rhineland was demilitarised.',
      'Germans called it a "diktat" (a dictated peace). The resentment helped Hitler later.',
    ]),
    p('Consequences: four empires collapsed (German, Austro-Hungarian, Russian, Ottoman), new countries appeared, and Britain and France divided Ottoman lands in the Middle East. About 9 million soldiers died. Women\'s war work helped win them the vote in Britain (1918).'),
  ]),

  section('Between the wars', [
    p('The 1920s and 1930s saw democracy fail in many countries as dictators took power.'),
    list('Russia', [
      'February 1917: the Tsar abdicates. A Provisional Government takes over.',
      'October 1917: Lenin\'s Bolsheviks seize power, promising "peace, land and bread".',
      'Civil war until 1921. The USSR is created in 1922.',
      'Stalin takes over after Lenin dies (1924). Five-Year Plans industrialise the USSR fast; collectivised farming causes famine; the purges kill or imprison millions.',
    ]),
    list('Germany', [
      'Weimar Republic (1919): democratic but weak, blamed for Versailles.',
      '1923: hyperinflation after France occupies the Ruhr. Savings become worthless.',
      '1924 to 1929: recovery with US loans (the Dawes Plan).',
      '1929: the Wall Street Crash. US loans recalled, unemployment reaches about 6 million.',
      'Nazis promise jobs and strength, blame Jews and communists. Hitler becomes Chancellor in January 1933.',
      'Reichstag Fire (1933) and the Enabling Act let Hitler rule as a dictator.',
    ]),
    list('The road to war', [
      'The League of Nations failed to stop Japan in Manchuria (1931) and Italy in Abyssinia (1935).',
      'Hitler rearmed, remilitarised the Rhineland (1936), took over Austria (1938) and the Sudetenland (Munich Agreement, 1938).',
      'Appeasement: Britain and France gave in to his demands to avoid war. They were unprepared and many felt Versailles had been too harsh.',
      'The Nazi-Soviet Pact (August 1939) cleared the way to invade Poland.',
    ]),
    terms([
      ['Fascism', 'Extreme nationalism, one all-powerful leader, no opposition allowed (Mussolini, Hitler).'],
      ['Communism', 'The state owns industry and land on behalf of everyone; aims for a classless society.'],
      ['Totalitarian', 'The state controls every part of life, using propaganda and terror.'],
      ['Appeasement', 'Giving in to an aggressor\'s demands to avoid conflict.'],
    ]),
  ]),

  section('Second World War', [
    table(
      ['Date', 'Event'],
      [
        ['Sept 1939', 'Germany invades Poland. Britain and France declare war.'],
        ['1940', 'Blitzkrieg: France falls. Dunkirk evacuation. Battle of Britain.'],
        ['June 1941', 'Germany invades the USSR (Operation Barbarossa).'],
        ['Dec 1941', 'Japan attacks Pearl Harbor. The USA enters the war.'],
        ['1942 to 1943', 'Stalingrad: huge German defeat. El Alamein in North Africa.'],
        ['June 1944', 'D-Day: Allied invasion of Normandy.'],
        ['May 1945', 'Germany surrenders.'],
        ['Aug 1945', 'Atomic bombs on Hiroshima and Nagasaki. Japan surrenders.'],
      ],
    ),
    list('Turning points', [
      'Battle of Britain (1940): stopped a German invasion of Britain.',
      'Stalingrad (1942 to 1943): an entire German army destroyed; the Red Army began pushing west.',
      'US entry (1941): American industry and soldiers changed the balance.',
      'D-Day (1944): opened a second front, forcing Germany to fight on two sides.',
    ]),
    p('The Holocaust: the Nazi persecution and murder of about six million Jews, as well as Roma, disabled people and others. It began with discrimination (the Nuremberg Laws, 1935), then ghettos, then the "Final Solution" agreed at the Wannsee Conference (1942), with death camps such as Auschwitz.'),
    list('The home front', [
      'Rationing, evacuation of children, and the Blitz on British cities.',
      'Women worked in factories, on farms and in the forces.',
      'Propaganda was used by all sides.',
    ]),
    list('After the war', [
      'Yalta and Potsdam (1945): Germany and Berlin divided into four zones.',
      'Nuremberg Trials: Nazi leaders tried for war crimes. "Following orders" was not accepted as a defence.',
      'The United Nations was set up (1945) and the Universal Declaration of Human Rights followed (1948).',
      'Europe was devastated, and the USA and USSR emerged as superpowers.',
    ]),
    tip('The atomic bombs are a good debate question. The official reason was to end the war quickly and save lives; some historians argue the USA also wanted to warn the USSR.'),
  ]),

  section('Cold War and peacekeeping', [
    p('A Cold War is a conflict without direct fighting between the main powers. The USA (capitalist democracy) and USSR (communist) competed for influence from 1945 to 1991.'),
    table(
      ['Date', 'Event', 'Why it matters'],
      [
        ['1947', 'Truman Doctrine and Marshall Plan', 'US policy of containment: stop communism spreading'],
        ['1948 to 1949', 'Berlin Blockade and Airlift', 'First major crisis; Germany split into two states'],
        ['1949', 'NATO formed; USSR tests an atomic bomb', 'Arms race begins'],
        ['1950 to 1953', 'Korean War', 'First "hot" proxy war'],
        ['1961', 'Berlin Wall built', 'Symbol of a divided Europe'],
        ['1962', 'Cuban Missile Crisis', 'Closest to nuclear war; led to a hotline'],
        ['1955 to 1975', 'Vietnam War', 'US failure to stop communism'],
        ['1989', 'Fall of the Berlin Wall', 'Revolutions across Eastern Europe'],
        ['1991', 'USSR collapses', 'End of the Cold War'],
      ],
    ),
    terms([
      ['Containment', 'US policy of stopping communism spreading to new countries.'],
      ['Iron Curtain', 'Churchill\'s phrase (1946) for the divide between East and West Europe.'],
      ['Proxy war', 'Superpowers support opposite sides in someone else\'s war.'],
      ['Arms race', 'Competition to build more and better weapons.'],
      ['MAD', 'Mutually assured destruction: both sides could destroy each other, so neither attacked.'],
      ['Détente', 'Easing of tensions in the 1970s.'],
    ]),
    list('Peacekeeping and peacemaking', [
      'Peacekeeping: UN forces ("blue helmets") monitor a ceasefire both sides have agreed to.',
      'Peacemaking: diplomacy and negotiation to end a conflict.',
      'The UN\'s successes include Cyprus and the end of many conflicts; failures include Rwanda (1994) and Srebrenica (1995).',
    ]),
  ]),

  section('Rights and protest', [
    p('Protest movements are a favourite eAssessment topic. Be ready to compare methods and explain why some movements succeeded.'),
    list('US civil rights movement', [
      'Background: segregation laws ("Jim Crow") in the South, barriers to voting, and racist violence.',
      'Brown v. Board of Education (1954): segregated schools ruled unconstitutional.',
      'Montgomery Bus Boycott (1955 to 1956): after Rosa Parks\' arrest. Bus segregation ruled illegal.',
      'Birmingham (1963): TV showed police dogs and fire hoses used on children, shocking the nation.',
      'March on Washington (1963): Martin Luther King\'s "I Have a Dream" speech.',
      'Civil Rights Act (1964) banned discrimination. Voting Rights Act (1965) removed voting barriers.',
      'Malcolm X and Black Power offered a more radical alternative to King\'s non-violence.',
    ]),
    list('Other movements', [
      'Suffragettes (direct action, led by Emmeline Pankhurst) and suffragists (peaceful campaigning) fought for women\'s votes in Britain. Some women got the vote in 1918, all in 1928.',
      'Gandhi\'s Salt March (1930): non-violent civil disobedience against British rule in India.',
      'Apartheid in South Africa (1948 to 1994): legal racial segregation. Ended through internal resistance, international sanctions and negotiation. Mandela became president in 1994.',
    ]),
    table(
      ['Why protests succeed', 'Why they struggle'],
      [
        ['Strong, clear leadership', 'Divisions within the movement'],
        ['Support from many groups in society', 'Violent government repression'],
        ['Media attention', 'Lack of public sympathy'],
        ['Clear, achievable aims', 'Unclear goals'],
        ['Legal victories', 'Political opposition'],
      ],
    ),
    tip('For "to what extent" questions, take a clear position: "Media was the most important factor because... however, it only worked because of the leadership that organised protests the media would cover."'),
  ]),

  section('Ideas, people and medicine', [
    list('Ideologies', [
      'Enlightenment (1700s): reason, science and individual rights. Thinkers like Locke, Voltaire and Rousseau inspired the American (1776) and French (1789) Revolutions.',
      'Liberal democracy: free elections, rule of law, protected rights.',
      'Communism: Marx\'s idea of a classless society with shared ownership. Put into practice by Lenin and Stalin.',
      'Fascism: extreme nationalism under one leader, with no opposition.',
      'Nationalism: drove both independence movements and wars.',
    ]),
    table(
      ['Pioneer', 'When', 'Significance'],
      [
        ['Gutenberg', 'c. 1450', 'Printing press: cheap books spread ideas, the Renaissance and the Reformation'],
        ['Edward Jenner', '1796', 'First vaccine (smallpox). Smallpox eradicated in 1980.'],
        ['Louis Pasteur', '1861', 'Germ theory: microbes cause disease'],
        ['Joseph Lister', '1867', 'Antiseptic surgery using carbolic acid'],
        ['Marie Curie', '1898 onwards', 'Radioactivity; first woman to win a Nobel Prize'],
        ['Alexander Fleming', '1928', 'Discovered penicillin. Florey and Chain mass-produced it in the 1940s.'],
      ],
    ),
    list('Medicine through time', [
      'Medieval: the four humours, religion and miasma (bad air) explained disease. The Black Death (1340s) killed about a third of Europe.',
      'Renaissance: Vesalius corrected anatomy; Harvey explained blood circulation.',
      '1800s: germ theory, vaccines, anaesthetics, antiseptics and public health reform.',
      '1900s: antibiotics, the NHS in Britain (1948), DNA (1953) and transplants.',
    ]),
    p('Change in medicine usually comes from several factors working together: individuals, science and technology, war, government, and communication. Penicillin is the classic example: Fleming discovered it, but it took scientists, government funding and WWII to mass-produce it.'),
    list('Culture and daily life', [
      'The Renaissance (from the 1300s in Italy): renewed interest in classical learning, art and science.',
      'The 1960s: youth culture, music and fashion challenged older values, alongside civil rights and anti-war protests.',
    ]),
  ]),

  section('Investigating', [
    p('Criterion B asks you to plan an investigation and evaluate someone else\'s. Specific is everything.'),
    list('A strong research question is', [
      'Focused on one specific issue, place and time.',
      'Open to argument ("To what extent...", "How significant...", "Why did...").',
      'Possible to research with the sources available.',
      'Linked to a key concept.',
    ]),
    table(
      ['Weak question', 'Strong question'],
      [
        ['"Civil rights in America"', '"To what extent was TV coverage the main reason the Birmingham campaign of 1963 succeeded?"'],
        ['"Was WWII bad?"', '"How far was Stalingrad the turning point of WWII in Europe?"'],
        ['"Gandhi"', '"How effective was non-violent protest in gaining Indian independence by 1947?"'],
      ],
    ),
    list('Action plan', [
      'Sub-questions that each answer part of the main question.',
      'Specific sources for each: who, what, when, where it is held.',
      'A mix of primary and secondary sources, and different perspectives.',
      'A realistic timeline.',
      'Possible challenges (bias, missing records, language, access) and how you will deal with them.',
    ]),
    tip('Don\'t write "an interview with an activist". Write "a 1963 interview with a Birmingham marcher, held in the Library of Congress oral history archive". Precision is where Criterion B marks come from.'),
    watch(['A question with one factual answer ("When did WWII end?") cannot be investigated.', 'Only using the first page of a web search is a weakness you should spot when evaluating a plan.']),
  ]),

  section('Communicating', [
    p('The communicating task (18 marks) asks you to write in a specific format: a speech, article, diary, letter, podcast script, exhibition panel or school website page. You are marked on knowledge AND on using the format properly.'),
    table(
      ['Text type', 'Features to include'],
      [
        ['Speech', 'Address the audience, rhetorical questions, repetition, a powerful ending'],
        ['Newspaper article', 'Headline, key facts first (who, what, when, where), quotes, then detail'],
        ['Diary entry', 'Date, first person, feelings and reactions, informal tone'],
        ['Formal letter', '"Dear...", clear purpose early, polite sign-off'],
        ['Exhibition panel', 'Title, short sections with subheadings, image captions'],
        ['Podcast script', 'Speaker names, conversational tone, signposting'],
      ],
    ),
    list('Writing a good history essay', [
      'Introduction: define key terms, outline the factors, give your argument.',
      'Body: one factor per paragraph using PEEL (Point, Evidence, Explanation, Link).',
      'Include different perspectives and interpretations.',
      'Conclusion: a clear final judgement that answers the question.',
    ]),
    list('Referencing', [
      'Put direct quotations in quotation marks and say who said them.',
      'Use one consistent referencing style and include a bibliography.',
      'Copying without credit is plagiarism.',
    ]),
    watch('Writing an essay when the question asks for a speech or a diary entry. Use the format you are given.'),
  ]),

  section('Working with sources', [
    p('Criterion D questions test whether you can judge sources, not just read them. Always ask: who made this, when, why, and for whom?'),
    table(
      ['OPVL', 'Ask yourself'],
      [
        ['Origin', 'Who created it? When? Where? What type of source?'],
        ['Purpose', 'Why was it made? Who was the audience?'],
        ['Value', 'What does it tell us, BECAUSE of its origin and purpose?'],
        ['Limitations', 'What can\'t it tell us? Is it one-sided, censored or incomplete?'],
      ],
    ),
    list('Useful lines', [
      '"As a primary source written by an eyewitness, it gives a valuable first-hand account of..."',
      '"However, as government propaganda, it was designed to persuade, so it is likely to exaggerate..."',
      '"Its usefulness depends on the question: it is useful for understanding attitudes, but less useful for facts about..."',
    ]),
    list('Comparing sources', [
      'Compare content: where do they agree and disagree?',
      'Explain WHY they differ using their origins and purposes.',
      'Decide which is more useful for a specific purpose, and say why.',
    ]),
    list('Types of source', [
      'Cartoons: identify symbols and exaggeration; know the artist\'s viewpoint and the context.',
      'Photographs: can be staged or cropped; ask who took it and why.',
      'Statistics: check who collected them, how, and what they leave out.',
      'Speeches and propaganda: written to persuade, but very useful for showing what leaders wanted people to think.',
    ]),
    p('Historians disagree because they use different evidence, ask different questions, and are influenced by their own time and perspective. Interpretations change as new evidence appears.'),
    tip('In the final essay (36 marks with the structured questions before it), use the sources AND your own knowledge, show both sides, and reach a supported judgement.'),
  ]),
]
