import { bank } from './make'

// Second biology set, built around a full G10 topic list: ecology, cells,
// immunity, metabolism, nutrition, transport, genetics, coordination,
// interactions, human impact and biotechnology.
const { q, list } = bank('biology', 'bio3')

/* ---------- Organisms and ecosystems ---------- */
q('A', 'Ecology', 'All the different populations living and interacting in one area make up a…',
  ['community', 'habitat', 'species', 'biome'],
  'Population = one species in an area. Community = all the populations together. Ecosystem = the community plus the non-living environment. Habitat = the place an organism lives.')
q('A', 'Ecology', 'Which is an abiotic factor?',
  ['Soil pH', 'Number of predators', 'A new disease', 'Competition for mates'],
  'Abiotic means non-living: temperature, light, water, pH, CO₂, wind. Biotic factors come from living things: predators, pathogens, competition and food availability.')
q('A', 'Symbiosis', 'Clownfish shelter in sea anemones and in return keep them clean. Both benefit. This is…',
  ['mutualism', 'parasitism', 'commensalism', 'predation'],
  'Mutualism: both benefit. Commensalism: one benefits and the other is unaffected. Parasitism: one benefits and the host is harmed.')
q('A', 'Symbiosis', 'A tapeworm living in a human gut is an example of…',
  ['parasitism', 'mutualism', 'commensalism', 'competition'],
  'The tapeworm absorbs digested food and the human host loses nutrients. One gains, one is harmed.')
q('A', 'Living things', 'What does the "E" in MRS GREN stand for?',
  ['Excretion', 'Energy', 'Evolution', 'Enzymes'],
  'MRS GREN: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition. Excretion is removing waste made by the body, such as CO₂ and urea.')
q('A', 'Classification', 'Mushrooms are not classed as plants mainly because they…',
  ['have chitin cell walls and cannot photosynthesise', 'are always made of only a single cell', 'have no nucleus inside any of their cells', 'reproduce only by splitting into two halves'],
  'Fungi feed by absorbing nutrients from what they grow on, with chitin cell walls. Plants make their own food and have cellulose walls.')
q('A', 'Food chains', 'In the chain grass → rabbit → fox → eagle, the fox is the…',
  ['secondary consumer', 'primary consumer', 'producer', 'tertiary consumer'],
  'Producer (grass), primary consumer (rabbit eats the producer), secondary consumer (fox eats the rabbit), tertiary consumer (eagle).')
q('A', 'Energy transfer', 'Why are food chains rarely longer than five links?',
  ['Energy is lost at each level, so too little is left to support more', 'Top predators would run out of space to live', 'Decomposers break down the higher levels too fast', 'Producers cannot make enough oxygen for long chains'],
  'Only about 10% of energy passes to the next level. The rest is lost as heat from respiration, in waste and in uneaten parts.')
q('A', 'Predator and prey', 'In a predator-prey cycle, a rise in prey numbers is usually followed by…',
  ['a rise in predator numbers a little later', 'a fall in predator numbers straight away', 'no change in predator numbers', 'a rise in predators before the prey increase'],
  'More food lets more predators survive and breed. The predator peak lags behind the prey peak. More predators then eat more prey, so prey fall, then predators fall.')

/* ---------- Cells ---------- */
q('A', 'Prokaryotes', 'Which feature is found in prokaryotic cells but not eukaryotic cells?',
  ['DNA as a free loop', 'A cell membrane', 'Ribosomes for proteins', 'Cytoplasm with enzymes'],
  'Bacteria have no nucleus. Their DNA is a single loop, often with extra small rings called plasmids. All cells have a membrane, ribosomes and cytoplasm.')
q('A', 'Cell structure', 'Which organelle is the site of protein synthesis?',
  ['Ribosome', 'Mitochondrion', 'Nucleus', 'Vacuole'],
  'Ribosomes join amino acids into proteins. The nucleus holds the instructions, but proteins are actually built at the ribosomes.')
q('A', 'Organisation', 'Which list goes from smallest to largest?',
  ['Cell, tissue, organ, organ system', 'Tissue, cell, organ, organ system', 'Cell, organ, tissue, organ system', 'Organ, tissue, cell, organ system'],
  'Similar cells form a tissue, tissues form an organ, organs work together in an organ system, and systems make up the organism.')
q('A', 'Diffusion', 'Diffusion is the net movement of particles…',
  ['from high to low concentration, without energy from the cell', 'from low to high concentration, using energy', 'of water only, across a partially permeable membrane', 'only through protein pumps in the membrane'],
  'Diffusion is passive and goes down the concentration gradient, like oxygen moving from the alveoli into the blood.')
q('A', 'Active transport', 'Root hair cells take in mineral ions from soil where the ions are less concentrated. This must happen by…',
  ['active transport', 'diffusion', 'osmosis', 'transpiration'],
  'Moving against the concentration gradient needs energy from respiration and carrier proteins. That is active transport.')
q('A', 'Osmosis', 'A plant cell is placed in pure water. What happens?',
  ['It takes in water and becomes turgid', 'It loses water and becomes plasmolysed', 'It bursts because it has no cell wall', 'Nothing, because water cannot cross the wall'],
  'Water enters by osmosis. The cell wall stops it bursting, so it becomes firm (turgid). Animal cells in pure water can burst because they lack a wall.')
q('A', 'Surface area', 'Why do large animals need specialised exchange surfaces like lungs?',
  ['Their surface area to volume ratio is too small', 'Their cells need less oxygen than small animals', 'Their skin is too thick for any gas to cross', 'They respire anaerobically most of the time'],
  'As size increases, volume grows faster than surface area. Diffusion through the body surface becomes too slow, so they need lungs, gills and a transport system.')

/* ---------- Immunity ---------- */
q('A', 'Pathogens', 'Which is a disease caused by a virus?',
  ['Measles', 'Salmonella food poisoning', 'Malaria', 'Athlete\'s foot'],
  'Measles is viral. Salmonella is bacterial, malaria is caused by a protist carried by mosquitoes, and athlete\'s foot is a fungus.')
q('A', 'Pathogens', 'Malaria is spread by mosquitoes. In this case the mosquito is a…',
  ['vector', 'pathogen', 'host cell', 'antigen'],
  'A vector carries a pathogen between hosts without causing the disease itself. Controlling vectors, for example with nets, reduces spread.')
q('A', 'Defences', 'Which is a chemical barrier against pathogens?',
  ['Hydrochloric acid in the stomach', 'Unbroken skin', 'Cilia in the trachea', 'Scabs over cuts'],
  'Stomach acid and lysozyme in tears kill microbes chemically. Skin, scabs, mucus and cilia are physical barriers.')
q('A', 'Defences', 'What do phagocytes do?',
  ['Engulf and digest pathogens', 'Produce specific antibodies', 'Carry oxygen around the body', 'Release antitoxins only'],
  'Phagocytes are part of the non-specific response. They attack any pathogen. Lymphocytes give the specific response with antibodies.')
q('A', 'Antibodies', 'Why does an antibody against measles not protect you from chickenpox?',
  ['Antibodies fit only one specific antigen shape', 'Antibodies only last a few minutes', 'Chickenpox is caused by bacteria, not a virus', 'Measles antibodies are destroyed by chickenpox'],
  'Each antibody is complementary to one antigen, like a key to a lock. A different pathogen has different antigens.')
q('A', 'Antibodies', 'Which cells produce antibodies?',
  ['B lymphocytes', 'Red blood cells', 'Platelets', 'Phagocytes'],
  'B cells make antibodies. T cells help coordinate the response and kill infected cells. Some lymphocytes become memory cells.')
q('A', 'Vaccination', 'Why are you less likely to get ill the second time you meet a pathogen?',
  ['Memory cells make antibodies faster and in larger amounts', 'The pathogen becomes weaker each time', 'Your skin has become thicker since the first time', 'Antibodies from the first time stay forever'],
  'The secondary response is quicker and bigger because memory cells already recognise the antigen. Vaccines use this by creating memory cells safely.')
q('A', 'Vaccination', 'A baby gets antibodies from breast milk. What type of immunity is this?',
  ['Natural passive', 'Natural active', 'Artificial active', 'Artificial passive'],
  'Passive means antibodies are received ready-made, so the protection is short-lived. Natural, because it was not given as a medical treatment.')
q('A', 'Vaccination', 'Herd immunity protects unvaccinated people because…',
  ['few people can catch and pass on the pathogen', 'the vaccine spreads from person to person', 'antibodies are passed on through the air', 'the pathogen mutates into a harmless form'],
  'When most of a population is immune, chains of infection break. This protects babies and people who cannot be vaccinated.')
q('A', 'Drug trials', 'In a double-blind drug trial…',
  ['neither patients nor doctors know who gets the drug', 'every patient is given the drug on two occasions', 'patients know which group they are in but doctors do not', 'the drug is tested on two different types of animal'],
  'Double-blind trials stop expectations from biasing results. A placebo group lets researchers compare the drug against no active treatment.')
q('A', 'Drug trials', 'Why are new drugs tested on cells and animals before humans?',
  ['To check for toxicity and side effects safely', 'Because they work better on animals', 'To work out the price of the drug', 'Because humans are only used for placebos'],
  'Pre-clinical testing checks if a drug is toxic and roughly what dose works. Then trials move to small groups of healthy volunteers and finally patients.')
q('A', 'Antibiotics', 'Why are antibiotics no use against a cold?',
  ['Colds are caused by viruses, which antibiotics do not kill', 'Colds are too mild for antibiotics', 'Antibiotics only work on the stomach', 'Cold viruses are resistant to all antibiotics'],
  'Antibiotics target bacteria, for example their cell walls. Viruses live inside our own cells, so they are not affected.')

/* ---------- Metabolism ---------- */
q('A', 'Photosynthesis', 'Which is the balanced symbol equation for photosynthesis?',
  ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', '6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O', 'CO₂ + H₂O → C₆H₁₂O₆ + O₂'],
  'Carbon dioxide and water, using light energy absorbed by chlorophyll, make glucose and oxygen. Respiration is the reverse.')
q('A', 'Respiration', 'Where does aerobic respiration mainly take place?',
  ['Mitochondria', 'Chloroplasts', 'Ribosomes', 'Nucleus'],
  'Aerobic respiration happens in mitochondria. Anaerobic respiration happens in the cytoplasm.')
q('A', 'Respiration', 'What is the product of anaerobic respiration in human muscle?',
  ['Lactic acid', 'Ethanol and carbon dioxide', 'Carbon dioxide and water', 'Glucose and oxygen'],
  'Muscles make lactic acid when oxygen is short. Yeast and plants make ethanol and carbon dioxide instead.')
q('A', 'Respiration', 'Why does anaerobic respiration release less energy than aerobic respiration?',
  ['Glucose is only partly broken down', 'It happens at a lower body temperature', 'It uses more oxygen per glucose', 'It produces water, which absorbs energy'],
  'Lactic acid and ethanol still contain a lot of chemical energy. Aerobic respiration breaks glucose all the way down to CO₂ and water.')
q('A', 'Respiration', 'Bread dough rises because yeast…',
  ['produces carbon dioxide by fermentation', 'produces oxygen by photosynthesis', 'makes lactic acid that expands', 'absorbs water and swells up'],
  'Yeast respires anaerobically, making ethanol and CO₂. The gas bubbles make dough rise, and the ethanol evaporates during baking.')
q('A', 'Oxygen debt', 'Why do you keep breathing hard after a sprint?',
  ['To supply oxygen to break down the lactic acid', 'Because your lungs have shrunk during exercise', 'To get rid of excess glucose', 'Because your heart has stopped pumping fast'],
  'The extra oxygen needed after exercise (the oxygen debt) is used to break down lactic acid, mostly in the liver.')

/* ---------- Nutrition and digestion ---------- */
q('A', 'Nutrients', 'What is the main function of protein in the diet?',
  ['Growth and repair of tissues', 'A quick source of energy', 'Insulation and energy storage', 'Helping food move through the gut'],
  'Proteins are used to build and repair cells, and to make enzymes and antibodies. Carbohydrates give quick energy, lipids store energy, and fibre helps the gut.')
q('A', 'Food tests', 'Which reagent turns blue-black when starch is present?',
  ['Iodine solution', 'Benedict\'s solution', 'Biuret reagent', 'Ethanol'],
  'Iodine: orange to blue-black for starch. Benedict\'s (heated): blue to brick-red for sugars. Biuret: blue to purple for protein. Ethanol: cloudy white for fats.')
q('A', 'Food tests', 'A food sample turns purple with Biuret reagent. It contains…',
  ['protein', 'starch', 'glucose', 'fat'],
  'Biuret reacts with peptide bonds in proteins, turning from blue to lilac or purple.')
q('A', 'Enzymes', 'Which enzyme breaks down fats into fatty acids and glycerol?',
  ['Lipase', 'Amylase', 'Protease', 'Catalase'],
  'Lipase: lipids to fatty acids and glycerol. Amylase: starch to sugars. Protease: proteins to amino acids.')
q('A', 'Enzymes', 'In the lock-and-key model, why can one enzyme only break down one substrate?',
  ['Only that substrate fits its active site', 'Each enzyme can only be used once', 'Enzymes only work on carbohydrates', 'The substrate chooses which enzyme it uses'],
  'The active site has a specific shape that is complementary to one substrate. If that shape changes, the substrate no longer fits.')
q('A', 'Enzymes', 'Why does an enzyme stop working at 70 °C?',
  ['Its active site changes shape, so it is denatured', 'The enzyme has been completely used up', 'The particles move too slowly to collide', 'It turns into a different enzyme'],
  'High temperature breaks the bonds holding the enzyme\'s shape. Once the active site is denatured, the substrate cannot fit. This cannot be reversed.')
q('A', 'Digestion', 'What does bile do?',
  ['Neutralises stomach acid and emulsifies fats', 'Digests proteins into amino acids', 'Absorbs water from undigested food', 'Breaks down starch in the mouth'],
  'Bile is made in the liver and stored in the gall bladder. It makes conditions alkaline for enzymes in the small intestine and breaks fat into droplets for lipase.')
q('A', 'Digestion', 'How are villi in the small intestine adapted for absorption?',
  ['They give a large surface area and good blood supply', 'They produce bile and acid to break down food', 'They have thick walls to protect the blood vessels', 'They squeeze food along the gut by peristalsis'],
  'Villi and microvilli give a huge surface area. They have thin walls one cell thick and many capillaries, keeping a steep concentration gradient.')
q('A', 'Digestion', 'What is the main role of the large intestine?',
  ['Absorbing water from undigested food', 'Digesting proteins with acid', 'Absorbing most digested food', 'Producing bile for fat digestion'],
  'Most digested food is absorbed in the small intestine. The large intestine absorbs water, leaving faeces.')

/* ---------- Transport ---------- */
q('A', 'Gas exchange', 'Air passes through the airways in which order?',
  ['Trachea, bronchi, bronchioles, alveoli', 'Bronchi, trachea, alveoli, bronchioles', 'Trachea, bronchioles, bronchi, alveoli', 'Alveoli, bronchioles, bronchi, trachea'],
  'The trachea splits into two bronchi, which branch into many bronchioles, ending in tiny air sacs called alveoli where gas exchange happens.')
q('A', 'Breathing', 'What happens when you breathe in?',
  ['The diaphragm contracts and flattens, so pressure in the chest falls', 'The diaphragm relaxes and domes upwards, so pressure rises', 'The ribs move down and in, so air is pushed out', 'The lungs pull themselves open using muscle'],
  'Intercostal muscles lift the ribs up and out and the diaphragm flattens. The chest volume increases, pressure drops below air pressure and air flows in.')
q('A', 'Smoking', 'How does smoking reduce the efficiency of gas exchange?',
  ['It damages alveoli walls, reducing surface area', 'It makes the alveoli walls thinner', 'It increases the number of capillaries', 'It speeds up the movement of cilia'],
  'Tar damages cilia and alveoli, causing emphysema. Carbon monoxide binds to haemoglobin, so the blood carries less oxygen.')
q('A', 'Blood vessels', 'Why do veins have valves?',
  ['To stop blood flowing backwards at low pressure', 'To push blood forwards using muscle', 'To allow exchange of substances with cells', 'To increase blood pressure near the heart'],
  'Blood in veins is under low pressure, so valves prevent backflow. Arteries have thick elastic, muscular walls to cope with high pressure.')
q('A', 'Blood vessels', 'Why are capillary walls only one cell thick?',
  ['To give a short distance for diffusion', 'To withstand high blood pressure', 'To stop blood from flowing backwards', 'To carry blood away from the heart quickly'],
  'Thin walls let oxygen, glucose and waste diffuse quickly between blood and tissues.')
q('A', 'Heart', 'Why is the wall of the left ventricle thicker than the right?',
  ['It pumps blood around the whole body', 'It receives blood back from the whole body', 'It contains deoxygenated blood from the veins', 'It has to pump a bigger volume of blood per beat'],
  'The left ventricle generates higher pressure to send blood around the body. The right only pumps to the lungs nearby. Both pump the same volume.')
q('A', 'Double circulation', 'What is meant by double circulation?',
  ['Blood passes through the heart twice in each full circuit', 'There are two hearts pumping in turn', 'Blood flows in both directions in each vessel', 'Oxygen and CO₂ travel in separate blood'],
  'One circuit goes heart to lungs and back, the other goes heart to body and back. This keeps pressure high for the body.')
q('A', 'Blood', 'Which part of blood helps it to clot?',
  ['Platelets', 'Plasma', 'Red blood cells', 'Phagocytes'],
  'Platelets are cell fragments that trigger clotting at wounds. Red cells carry oxygen, white cells fight infection and plasma carries dissolved substances.')
q('A', 'Plant transport', 'Translocation is the movement of…',
  ['sugars through the phloem', 'water through the xylem', 'water vapour out of stomata', 'mineral ions into root hairs'],
  'Phloem carries dissolved sugars from leaves to where they are used or stored. Xylem carries water and minerals up from the roots.')
q('A', 'Transpiration', 'Which condition increases the rate of transpiration?',
  ['Hot, windy, dry weather', 'Cold, still, humid weather', 'Darkness with high humidity', 'Low temperature and no wind'],
  'Heat speeds up evaporation, wind removes water vapour near the leaf, and dry air keeps a steep gradient. Stomata also open in light.')

/* ---------- Genetics and evolution ---------- */
q('A', 'Genetic terms', 'An organism with two different alleles for a gene, such as Bb, is…',
  ['heterozygous', 'homozygous', 'recessive', 'a phenotype'],
  'Heterozygous: two different alleles. Homozygous: two the same (BB or bb). Genotype is the alleles, phenotype is the visible characteristic.')
q('A', 'Punnett squares', 'Two heterozygous parents (Bb × Bb) have a child. What is the chance it shows the recessive trait?',
  ['25%', '50%', '75%', '0%'],
  'The offspring are BB, Bb, Bb, bb. Only bb shows the recessive trait: 1 in 4, or 25%.')
q('A', 'DNA', 'In DNA, adenine always pairs with…',
  ['thymine', 'cytosine', 'guanine', 'uracil'],
  'A pairs with T, and C pairs with G. Uracil replaces thymine in RNA, not DNA.')
q('A', 'DNA', 'What is a gene?',
  ['A section of DNA that codes for a protein', 'A whole chromosome in the nucleus', 'One of the four bases in DNA', 'A type of cell in the reproductive organs'],
  'The order of bases in a gene sets the order of amino acids in a protein. Chromosomes are long DNA molecules carrying many genes.')
q('A', 'Mitosis', 'What does mitosis produce?',
  ['Two genetically identical diploid cells', 'Four genetically different haploid cells', 'Two different cells with half the chromosomes', 'One cell with double the chromosomes'],
  'Mitosis is for growth, repair and asexual reproduction. Meiosis makes four different gametes with half the chromosome number.')
q('A', 'Reproduction', 'What is one advantage of sexual reproduction over asexual?',
  ['It produces variation, so a species can survive changes', 'Only one parent is needed', 'It is faster and uses less energy', 'All offspring are identical to the parent'],
  'Variation means some individuals may survive a new disease or a change in climate. Asexual reproduction is quick but produces clones.')
q('A', 'Natural selection', 'Which is the correct order in natural selection?',
  ['Variation, competition, survival, inheritance', 'Inheritance, variation, mutation, extinction', 'Competition, mutation, variation, extinction', 'Survival, variation, competition, inheritance'],
  'Individuals vary. They compete. Those best suited survive and breed. They pass on their alleles, so those alleles become more common over generations.')
q('A', 'Speciation', 'A new species forms when two populations…',
  ['can no longer interbreed to make fertile offspring', 'live in the same habitat for a very long time', 'eat the same food and compete with each other', 'are separated by a short distance for one year'],
  'Isolation (for example by a mountain or sea) stops gene flow. Different selection pressures act on each group until they cannot breed together.')
q('A', 'Biodiversity', 'Why is high biodiversity important for an ecosystem?',
  ['The ecosystem copes better if one species is lost', 'It means there are always fewer predators around', 'It reduces competition between species to zero', 'It stops any species in the area going extinct'],
  'With many species, food webs have more connections, so losing one species is less likely to collapse the whole ecosystem.')
q('A', 'Competition', 'Two lions fighting over territory is an example of…',
  ['intraspecific competition', 'interspecific competition', 'mutualism', 'predation'],
  'Intra means within one species. Inter means between different species, such as lions and hyenas competing for prey.')

/* ---------- Coordination ---------- */
q('A', 'Reflex arc', 'What is the correct path of a reflex arc?',
  ['Receptor, sensory neurone, relay neurone, motor neurone, effector', 'Effector, motor neurone, relay neurone, sensory neurone, receptor', 'Receptor, motor neurone, brain, sensory neurone, effector', 'Brain, relay neurone, receptor, effector, motor neurone'],
  'Reflexes skip conscious thought. The relay neurone is in the spinal cord, which makes the response faster.')
q('A', 'Nervous system', 'What is the gap between two neurones called?',
  ['A synapse', 'An axon', 'A receptor', 'A dendrite'],
  'At a synapse, the electrical impulse triggers the release of chemicals that diffuse across the gap and start an impulse in the next neurone.')
q('A', 'Eye', 'Which part of the eye contains light-sensitive receptor cells?',
  ['Retina', 'Cornea', 'Iris', 'Lens'],
  'The retina has rods and cones. The cornea and lens focus light, and the iris controls how much enters through the pupil.')
q('A', 'Hormones', 'How does hormonal control differ from nervous control?',
  ['It is slower and its effects last longer', 'It is faster and acts for a short time', 'It uses electrical impulses along neurones', 'It only affects muscles'],
  'Hormones travel in the blood to target organs, so they act more slowly but for longer. Nerve impulses are fast, short-lived and precise.')
q('A', 'Hormones', 'After a meal, blood glucose rises. Which hormone does the pancreas release?',
  ['Insulin', 'Glucagon', 'Adrenaline', 'Testosterone'],
  'Insulin makes cells take in glucose and the liver store it as glycogen. Glucagon does the opposite when glucose is low.')
q('A', 'Hormones', 'Adrenaline prepares the body for "fight or flight". Which is one of its effects?',
  ['Heart rate increases', 'Breathing slows down', 'Blood glucose falls', 'Pupils get smaller'],
  'Adrenaline raises heart and breathing rate and releases glucose, getting more oxygen and glucose to muscles.')
q('A', 'Tropisms', 'A shoot bends towards light because auxin…',
  ['collects on the shaded side and makes those cells grow longer', 'collects on the lit side and makes those cells grow longer', 'is destroyed by light on both sides', 'makes the cells on the shaded side shrink'],
  'Light moves auxin to the shaded side. Those cells elongate more, so the shoot curves towards the light. This is positive phototropism.')
q('A', 'Homeostasis', 'Why is it important to keep body temperature near 37 °C?',
  ['Enzymes work best near this temperature', 'Blood would freeze below it', 'Cells cannot divide above it', 'Muscles can only contract at exactly 37 °C'],
  'Too hot and enzymes denature, too cold and reactions slow down. Homeostasis keeps internal conditions stable.')

/* ---------- Human impact and biotechnology ---------- */
q('A', 'Human impact', 'Why does deforestation increase the amount of CO₂ in the atmosphere?',
  ['Fewer trees absorb CO₂, and burning releases it', 'Trees release CO₂ when they are healthy', 'Soil absorbs more CO₂ without trees', 'The land becomes cooler without trees'],
  'Trees remove CO₂ by photosynthesis. Clearing them, especially by burning, releases stored carbon and removes a carbon sink.')
q('A', 'Human impact', 'Which is an example of overexploitation?',
  ['Catching fish faster than they can reproduce', 'Planting new trees to replace felled ones', 'Setting up a nature reserve', 'Using fishing nets with large holes'],
  'Overexploitation means harvesting a resource faster than it can recover. Quotas and larger net mesh help fish stocks recover.')
q('A', 'Genetic engineering', 'How is human insulin made using bacteria?',
  ['The human insulin gene is inserted into bacterial plasmids', 'Bacteria are fed on human pancreas cells', 'Insulin is extracted from bacterial cell walls', 'Bacteria are mixed with pig insulin'],
  'The gene is cut out with enzymes and put into a plasmid, which goes back into bacteria. They multiply in fermenters and make insulin.')
q('A', 'Cloning', 'What is the aim of therapeutic cloning?',
  ['To produce embryonic stem cells that match a patient', 'To produce a whole new identical animal', 'To create crops that resist pests', 'To mix genes from two different species'],
  'Therapeutic cloning makes an embryo with the patient\'s DNA to harvest stem cells, which would not be rejected. Reproductive cloning aims to produce a whole organism, like Dolly the sheep.')
q('A', 'Biotechnology', 'Which is a possible future use of 3D bioprinting?',
  ['Printing tissue for transplants or drug testing', 'Printing new genes into adult humans', 'Replacing vaccines with printed antibodies', 'Printing food that contains no nutrients'],
  'Bioprinting layers living cells to build tissue. It could reduce transplant waiting lists and animal testing, but it is still mostly experimental.')

/* ---------- B: Inquiring and designing ---------- */
q('B', 'Variables', 'A student tests how light intensity affects photosynthesis in pondweed by moving a lamp. Which is the dependent variable?',
  ['Number of bubbles produced per minute', 'Distance of the lamp from the pondweed', 'Temperature of the water', 'Type of pondweed used'],
  'The dependent variable is what you measure. Lamp distance is the independent variable. Temperature and plant type must be controlled.')
q('B', 'Controlled variables', 'In the pondweed investigation, why might a beaker of water be placed between the lamp and the plant?',
  ['To stop heat from the lamp changing the temperature', 'To make the light brighter', 'To give the plant extra carbon dioxide', 'To count the bubbles more easily'],
  'Lamps give off heat. Without a heat shield, temperature would change along with light intensity, so you could not tell which caused the effect.')
q('B', 'Method', 'To find the sugar content of five soft drinks with Benedict\'s solution, what must stay the same?',
  ['Volume of drink and of Benedict\'s, and heating time', 'The colour of each drink before testing', 'The brand of each drink', 'The price of the drinks'],
  'A fair comparison keeps volumes, temperature of the water bath and heating time constant, so only the drink changes.')
q('B', 'Method', 'How can a Benedict\'s test be made quantitative rather than just a colour?',
  ['Compare with known glucose solutions', 'Add more Benedict\'s solution each time', 'Test each drink without heating it at all', 'Describe each colour change in more detail'],
  'A colorimeter gives a number, or you can match colours to a set of standards of known concentration. Both turn a judgement into a measurement.')
q('B', 'Hypothesis', 'Which is the best hypothesis for an investigation into exercise and heart rate?',
  ['More exercise time raises heart rate, as muscles need more oxygen', 'Exercise will affect heart rate in some way or another', 'Heart rate will be measured before and after the exercise', 'My heart rate will reach exactly 120 bpm after running'],
  'A strong hypothesis predicts a direction and gives a scientific reason. Vague statements and single numbers cannot be properly tested.')
q('B', 'Models', 'To model how body size affects heat loss in penguins, a student could use…',
  ['flasks of hot water of different sizes cooling', 'one flask of water left at room temperature', 'ice cubes of the same size melting in the sun', 'a live penguin borrowed from the local zoo'],
  'Flasks of different volumes model bodies of different sizes. Starting temperature, time and room conditions must be controlled.')
q('B', 'Range', 'A student investigates enzyme activity at 20, 25 and 30 °C. How could the range be improved?',
  ['Test from 10 °C to 70 °C', 'Repeat 25 °C many more times', 'Add 26, 27 and 28 °C only', 'Measure at room temperature'],
  'A wide range shows the full pattern: rate rising, the optimum, and then falling as the enzyme denatures.')
q('B', 'Ethics', 'Which is an ethical consideration when investigating reaction time with volunteers?',
  ['Getting informed consent', 'Using the same ruler each time', 'Repeating the test eight times', 'Recording results in a table'],
  'Human investigations need consent, no harm, privacy and the right to stop. The other options are about reliability.')

/* ---------- C: Processing and evaluating ---------- */
q('C', 'Data analysis', 'Bubble counts at lamp distances of 10, 20 and 30 cm were 82, 43 and 20. What does this show?',
  ['Rate of photosynthesis falls as the lamp moves away', 'Rate increases with distance from the lamp', 'Light has no effect on photosynthesis', 'The plant ran out of carbon dioxide'],
  'Further away means lower light intensity, so less photosynthesis. Light intensity falls with the square of distance, which is why the drop is steep.')
q('C', 'Errors', 'Why is counting bubbles a fairly inaccurate way to measure photosynthesis?',
  ['Bubbles can differ in size', 'Bubbles always contain carbon dioxide', 'The pondweed makes no oxygen', 'It needs a very expensive machine'],
  'Bubbles vary in size and some may be missed. Collecting the gas in a syringe or measuring cylinder gives a volume, which is more accurate.')
q('C', 'Percentages', '420 out of 710 patients needing treatment had taken aspirin. What percentage is this, to 1 d.p.?',
  ['59.2%', '42.0%', '169.0%', '71.0%'],
  '420 ÷ 710 × 100 = 59.15..., which rounds to 59.2%.')
q('C', 'Percentage change', 'A value falls from 110 to 30. What is the percentage decrease, to the nearest whole number?',
  ['73%', '80%', '27%', '267%'],
  'Change = 80. Percentage decrease = 80 ÷ 110 × 100 = 72.7%, so about 73%. Always divide by the original value.')
q('C', 'Data analysis', 'Antibiotic A gives a larger clear zone on a bacterial plate than antibiotic B. This suggests…',
  ['A works better on these bacteria', 'B works better because it spread less', 'Both antibiotics are equally effective', 'The bacteria are resistant to antibiotic A'],
  'The clear zone (zone of inhibition) is where bacteria could not grow. A bigger zone means a stronger effect, if discs and concentrations were the same.')
q('C', 'Validity', 'A cloning study used different labs and different surrogate mothers for each species. How does this affect the conclusion?',
  ['It reduces validity of the comparison', 'It makes the results more valid overall', 'It has no effect if the sample is large', 'It proves that the hypothesis was correct'],
  'If conditions differ between groups, differences in results may be due to those conditions rather than the species. The comparison is not fair.')
q('C', 'Graphs', 'A table shows the number of patients needing treatment for four different drugs. Which graph should you draw?',
  ['A bar chart', 'A line graph', 'A scatter graph', 'A histogram'],
  'The independent variable (type of drug) is categoric, so a bar chart is correct. Line and scatter graphs need continuous data on both axes.')
q('C', 'Conclusions', 'Reaction times before and after coffee overlap a lot, and only one student was tested. Why might a scientist doubt the conclusion?',
  ['One person is too small a sample', 'Coffee does not actually contain caffeine', 'The ruler used was too long for the test', 'Reaction time cannot be measured with a ruler'],
  'One person cannot represent everyone, and overlapping data means the difference may not be significant. More people and repeats are needed.')
q('C', 'Evaluation', 'In a ruler-drop test, catching gets faster with each go. What is the likely cause?',
  ['The person is improving with practice', 'The ruler is getting lighter each time', 'Caffeine always speeds up all reactions', 'The results are now perfectly reliable'],
  'Practice is an uncontrolled variable. Having a few practice goes first, or giving warning-free drops at random times, reduces this.')

/* ---------- D: Impacts of science ---------- */
q('D', 'Enzymes in industry', 'What is one environmental benefit of biological washing powders?',
  ['They work at low temperatures, saving energy', 'They contain no chemicals of any kind at all', 'They work best in water that is boiling hot', 'They can never cause any allergies in users'],
  'Enzymes like protease and lipase break down stains at 30 to 40 °C. Lower wash temperatures use less electricity, but some people react to enzyme residues.')
q('D', 'Health', 'Which is a societal cost of rising obesity in a country?',
  ['More spending on diabetes and heart disease', 'Fewer people need any kind of medical care', 'Less demand for healthy food in supermarkets', 'Lower rates of type 2 diabetes in young adults'],
  'Obesity raises the risk of type 2 diabetes, heart disease and some cancers. This adds pressure on health services and lowers productivity.')
q('D', 'Fermentation', 'Which is an economic benefit of using yeast fermentation in industry?',
  ['It makes products like bread and biofuel cheaply from sugar', 'It produces energy without any raw materials', 'It removes all carbon dioxide from the air', 'It has no social impacts'],
  'Fermentation is used for bread, ethanol fuel and drinks. Alcohol production also has social costs, which you should weigh in a Criterion D answer.')
q('D', 'Genetic engineering', 'Which is a common concern about GM crops?',
  ['Genes could spread to wild plants', 'They always produce smaller yields', 'They cannot be grown in any climate', 'They contain no DNA'],
  'People worry about effects on wild plants and insects, and about big companies controlling seed supply. Benefits include higher yields and pest resistance.')
q('D', 'Water', 'A filter removes particles larger than 0.2 µm. Bacteria are about 1 µm and viruses about 0.05 µm. What can you conclude?',
  ['It removes bacteria but not viruses', 'It removes both bacteria and viruses', 'It removes viruses but not bacteria', 'It removes neither'],
  'Bacteria are larger than 0.2 µm so they are trapped. Viruses are smaller and pass through, so another treatment such as chlorine or UV is needed.')


/* ---------- Top-up: biotechnology ---------- */
q('A', 'Genetic engineering', 'What is genetic modification?',
  ['Moving a gene from one organism into another', 'Choosing parents with useful features to breed', 'Making an exact copy of a whole adult animal', 'Growing new plants from small cuttings'],
  'GM transfers a gene directly, often between species. Selective breeding (choosing parents) is much slower and only uses genes already in the species.')
q('A', 'Genetic engineering', 'Which enzymes are used to cut a gene out of DNA?',
  ['Restriction enzymes', 'Ligase enzymes', 'Amylase enzymes', 'Digestive proteases'],
  'Restriction enzymes cut DNA at specific sequences, leaving "sticky ends". Ligase then joins the gene into the plasmid.')
q('A', 'Genetic engineering', 'In genetic engineering, a plasmid acts as a…',
  ['vector that carries the gene into a cell', 'enzyme that cuts the DNA', 'pathogen that causes disease', 'hormone that controls growth'],
  'A vector carries the new gene into the host cell. Plasmids (small rings of bacterial DNA) and viruses are both used as vectors.')
q('A', 'Genetic engineering', 'Which is an example of GM in agriculture?',
  ['Crops given a gene to resist insect pests', 'Cows bred for many years to give more milk', 'Plants grown in greenhouses all year round', 'Fields rotated between crops each year'],
  'Bt crops make a protein that is toxic to certain insects, so farmers spray less pesticide. Selective breeding of cows is not GM.')
q('A', 'Genetic engineering', 'Golden rice was modified to produce extra…',
  ['vitamin A (from beta-carotene)', 'protein for muscle growth', 'sugar for a sweeter taste', 'fibre to aid digestion'],
  'Vitamin A deficiency causes blindness in many children. Golden rice aims to reduce this, though it is debated as a solution compared with a more varied diet.')
q('A', 'Cloning', 'Dolly the sheep (1996) was produced by…',
  ['adult cell cloning', 'embryo splitting', 'selective breeding', 'IVF with two parents'],
  'The nucleus from an adult body cell was put into an egg cell with its nucleus removed. An electric shock started division, and the embryo was implanted into a surrogate.')
q('A', 'Cloning', 'Which is a simple way of cloning plants?',
  ['Taking cuttings', 'Cross-pollination', 'Sowing seeds', 'Grafting two species'],
  'A cutting grows into a plant genetically identical to the parent. Gardeners use this to keep useful varieties. Seeds come from sexual reproduction.')
q('A', 'Cloning', 'Why are many people concerned about cloning animals?',
  ['Clones may have health problems and low genetic variety', 'Clones are always much larger than normal', 'Cloned animals cannot eat normal food', 'Cloning only works on extinct species'],
  'Cloning has a high failure rate and clones may age early. A herd of clones could all be wiped out by one disease.')
q('A', 'Genome', 'What is a genome?',
  ['All the genetic material of an organism', 'One gene that controls one feature', 'The protein made by a single gene', 'A chromosome found only in sex cells'],
  'The Human Genome Project (finished in 2003) mapped all about 20 000 human genes.')
q('A', 'Genome', 'How could genome sequencing help with personalised medicine?',
  ['Doctors can choose drugs that suit a patient\'s genes', 'It removes the need for any medicines', 'It lets doctors change a patient\'s blood type', 'It makes every patient react the same way'],
  'People respond differently to drugs because of their genes. Knowing someone\'s genome can predict disease risk and guide treatment.')
q('A', 'Biotechnology', 'What is gene therapy?',
  ['Inserting working genes to treat a genetic disorder', 'Giving antibiotics to kill faulty genes', 'Removing all genes from a patient\'s cells', 'Using vaccines to change a person\'s DNA'],
  'Gene therapy has been trialled for cystic fibrosis and some blood disorders. Concerns include safety and changes that might be passed to children.')

/* ---------- Top-up: respiration and photosynthesis ---------- */
q('A', 'Photosynthesis', 'Which is a limiting factor for photosynthesis?',
  ['Carbon dioxide concentration', 'Oxygen concentration', 'Amount of glucose', 'Number of mitochondria'],
  'Light intensity, CO₂ concentration and temperature can all limit the rate. Whichever is in shortest supply holds the rate back.')
q('A', 'Photosynthesis', 'On a graph, the rate of photosynthesis rises with light intensity and then levels off. Why does it level off?',
  ['Another factor is now limiting', 'The plant has run out of chlorophyll', 'The light has become far too dim', 'The plant has started to respire'],
  'Once light is no longer the factor in shortest supply, adding more has no effect. Increasing CO₂ or temperature would raise the plateau.')
q('A', 'Photosynthesis', 'What does a plant use the glucose from photosynthesis for?',
  ['Respiration, starch and cellulose', 'Only for releasing oxygen into the air', 'Absorbing light energy in the leaves', 'Making carbon dioxide to store in roots'],
  'Glucose is respired for energy, stored as starch, built into cellulose cell walls, or combined with nitrates to make amino acids.')
q('A', 'Photosynthesis', 'Why do farmers in greenhouses sometimes burn paraffin heaters?',
  ['They raise both temperature and CO₂ levels', 'They add oxygen for the plants to use', 'They kill insects with the smoke', 'They make the light brighter at night'],
  'Burning releases CO₂ and heat, removing two limiting factors. The extra yield has to be worth the cost of the fuel.')
q('A', 'Respiration', 'What is the word equation for aerobic respiration?',
  ['Glucose + oxygen → carbon dioxide + water', 'Carbon dioxide + water → glucose + oxygen', 'Glucose → lactic acid', 'Glucose → ethanol + carbon dioxide'],
  'Energy is released and used to make ATP. The symbol equation is C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O.')
q('A', 'Respiration', 'What is the energy released by respiration used for?',
  ['Muscle contraction and keeping warm', 'Only for making carbon dioxide', 'Absorbing oxygen into the lungs', 'Turning glucose back into sunlight'],
  'Cells use the energy for movement, active transport, making proteins and, in mammals and birds, keeping body temperature steady.')
q('A', 'Respiration', 'Is respiration the same as breathing?',
  ['No: respiration is a chemical reaction in every cell', 'Yes: they both mean taking in air', 'No: respiration only happens in the lungs', 'Yes: respiration is breathing out CO₂'],
  'Breathing is the movement of air in and out of the lungs. Respiration is the reaction that releases energy from glucose, in every living cell.')

/* ---------- Top-up: nutrition and digestion ---------- */
q('A', 'Nutrients', 'What disease is caused by a lack of vitamin C?',
  ['Scurvy', 'Rickets', 'Anaemia', 'Goitre'],
  'Vitamin C deficiency causes scurvy (bleeding gums). Lack of vitamin D or calcium causes rickets, and lack of iron causes anaemia.')
q('A', 'Nutrients', 'Why is fibre important in the diet even though it is not digested?',
  ['It helps food move through the gut', 'It is the main source of energy for muscles', 'It is used to build and repair tissues', 'It carries oxygen around in the blood'],
  'Fibre (mostly cellulose) adds bulk, so gut muscles can push food along by peristalsis.')
q('A', 'Digestion', 'Where is protein digestion started?',
  ['The stomach', 'The mouth', 'The large intestine', 'The gall bladder'],
  'Pepsin, a protease, works in the acidic stomach. Starch digestion starts in the mouth with salivary amylase.')
q('A', 'Enzymes', 'The enzyme pepsin works best at pH 2. Where in the body does it work?',
  ['The stomach', 'The mouth', 'The small intestine', 'The blood'],
  'The stomach makes hydrochloric acid, so its enzymes have an acidic optimum. Enzymes in the small intestine work best in slightly alkaline conditions.')

export const BIOLOGY_BANK_2 = list
