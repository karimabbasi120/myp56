import { bank } from './make'

const { q, list } = bank('biology', 'bio2')

/* ---------- A: Cells and microscopy ---------- */
q('A', 'Cell structure', 'Which structure is found in a plant leaf cell but not in a human cheek cell?',
  ['Chloroplast', 'Mitochondrion', 'Ribosome', 'Cell membrane'],
  'Both cells respire and make proteins, so both have mitochondria, ribosomes and a membrane. Only the plant cell photosynthesises, so only it has chloroplasts (plus a cell wall and a permanent vacuole).')
q('A', 'Cell structure', 'A cell that secretes lots of digestive enzymes would be expected to contain large numbers of…',
  ['ribosomes', 'chloroplasts', 'vacuoles', 'cell walls'],
  'Enzymes are proteins, and proteins are made on ribosomes. Cells that secrete a lot of protein are packed with ribosomes (and mitochondria to supply the energy).')
q('A', 'Cell structure', 'Bacterial cells differ from animal cells because bacteria…',
  ['have no nucleus, so their DNA is loose in the cytoplasm', 'have no cell membrane, only a rigid outer cell wall', 'have no ribosomes, so they take proteins from their host', 'have a nucleus but no mitochondria or other organelles'],
  'Bacteria are prokaryotes: their DNA is a single loop in the cytoplasm, often with extra small loops called plasmids. They still have a membrane, ribosomes and usually a cell wall.')
q('A', 'Microscopy', 'An image of a cell is 30 mm wide. The real cell is 0.06 mm wide. What is the magnification?',
  ['×500', '×50', '×5000', '×1.8'],
  'Magnification = image size ÷ real size = 30 ÷ 0.06 = 500. Always check both sizes are in the same unit before dividing.')
q('A', 'Microscopy', 'A cell measures 25 µm. Using a magnification of ×400, how long is the image?',
  ['10 mm', '1 mm', '100 mm', '0.1 mm'],
  'Image = real size × magnification = 25 µm × 400 = 10 000 µm. There are 1000 µm in 1 mm, so the image is 10 mm.')
q('A', 'Specialised cells', 'Root hair cells are adapted for absorbing water and minerals mainly by having…',
  ['a long extension that increases surface area', 'many chloroplasts to make glucose for energy', 'a thick waxy cuticle that stops water escaping', 'a large vacuole that pulls water in by suction'],
  'The hair-like projection gives a much larger surface area for osmosis and active transport. Root hair cells are underground, so they have no chloroplasts.')
q('A', 'Specialised cells', 'Why do sperm cells contain many mitochondria in their midpiece?',
  ['To release energy for the tail to swim', 'To store the genetic material', 'To digest the egg membrane', 'To make the cell heavier'],
  'Swimming requires a lot of ATP from aerobic respiration, which happens in mitochondria. The enzymes for getting into the egg are in the acrosome at the head.')

/* ---------- A: Cell division and DNA ---------- */
q('A', 'Cell division', 'Which statement about mitosis is correct?',
  ['It produces two genetically identical diploid cells', 'It produces four genetically different cells', 'It only happens in sex organs', 'It halves the chromosome number'],
  'Mitosis is used for growth, repair and asexual reproduction. It gives two identical daughter cells with the full (diploid) chromosome number. Meiosis is the one that halves it.')
q('A', 'Cell division', 'Human body cells contain 46 chromosomes. How many chromosomes does a human egg cell contain?',
  ['23', '46', '92', '12'],
  'Gametes are made by meiosis, which halves the number so that fertilisation restores 46. An egg has 23 chromosomes (haploid).')
q('A', 'Cell division', 'Meiosis creates genetic variation because…',
  ['chromosomes are shuffled into new combinations in each gamete', 'it copies each chromosome exactly, so every gamete is identical', 'it happens in every body cell, so variation builds up with age', 'it doubles the chromosome number, adding extra genetic material'],
  'During meiosis, each pair of chromosomes separates independently, so every gamete gets a different mix of maternal and paternal chromosomes. Random fertilisation adds even more variation.')
q('A', 'DNA', 'What does a gene code for?',
  ['A sequence of amino acids that makes a specific protein', 'A whole chromosome made of many different proteins', 'One type of cell, such as a nerve or muscle cell', 'A sugar molecule used to store energy in the cell'],
  'A gene is a section of DNA. The order of its bases (in triplets) sets the order of amino acids, which folds into a specific protein such as an enzyme.')
q('A', 'DNA', 'In DNA, adenine always pairs with…',
  ['thymine', 'guanine', 'cytosine', 'uracil'],
  'Complementary base pairing: A pairs with T and C pairs with G. Uracil is only found in RNA.')
q('A', 'DNA', 'A mutation changes one base in a gene, but the protein produced is unchanged. The most likely reason is that…',
  ['the new triplet still codes for the same amino acid', 'mutations only affect proteins in the next generation', 'the cell repaired the protein after it was made', 'the mutation must have been in a different gene'],
  'Several triplets can code for the same amino acid, so some base changes are "silent". Others change one amino acid, which may or may not change the shape and function of the protein.')
q('A', 'Stem cells', 'Embryonic stem cells are useful in medicine because they…',
  ['can differentiate into almost any type of cell', 'divide more slowly, so they are less likely to form tumours', 'are already specialised, so they can replace one tissue exactly', 'contain no DNA, so the patient’s body never rejects them'],
  'Embryonic stem cells are unspecialised and can become many cell types, so they could replace damaged tissue. Adult stem cells are more limited in what they can become.')

/* ---------- A: Plants ---------- */
q('A', 'Plant transport', 'Which tissue carries sugars from the leaves to the rest of the plant?',
  ['Phloem', 'Xylem', 'Epidermis', 'Guard cells'],
  'Phloem moves dissolved sugars in both directions (translocation). Xylem carries water and minerals upward from the roots only.')
q('A', 'Plant transport', 'Transpiration rate increases on a hot, dry, windy day because…',
  ['water vapour diffuses away from the leaf faster', 'the stomata open wider to let in more carbon dioxide', 'the plant makes more glucose, which pulls water up', 'the roots absorb more water than the leaves can store'],
  'Heat increases evaporation, dry air keeps the concentration gradient steep, and wind removes humid air from around the leaf. All of these speed up loss of water vapour through stomata.')
q('A', 'Plant transport', 'Guard cells close the stomata at night mainly to…',
  ['reduce water loss when photosynthesis cannot happen', 'trap carbon dioxide inside the leaf until the morning', 'stop oxygen from respiration building up in the leaf', 'keep the leaf warm when the temperature drops at night'],
  'Without light there is no photosynthesis, so there is no need for carbon dioxide to enter. Closing the stomata cuts water loss by transpiration.')
q('A', 'Photosynthesis', 'The glucose made in photosynthesis is NOT used for…',
  ['making chlorophyll from light energy alone', 'respiration', 'making cellulose for cell walls', 'storing as starch'],
  'Glucose is respired, converted to starch for storage, to cellulose for walls, and combined with nitrates to make proteins. Chlorophyll needs magnesium and nitrogen, not just light.')
q('A', 'Plant responses', 'A shoot bends towards light because auxin…',
  ['collects on the shaded side and makes those cells grow longer', 'is destroyed on the shaded side, so those cells stop growing', 'collects on the lit side and makes those cells grow faster', 'moves down to the roots, so the shoot leans towards light'],
  'Light causes auxin to move to the shaded side. In shoots auxin stimulates cell elongation, so the shaded side grows longer and the shoot bends towards the light (positive phototropism).')
q('A', 'Mineral ions', 'A plant with yellow leaves and poor growth is most likely short of…',
  ['nitrate or magnesium ions', 'oxygen', 'glucose', 'carbon dioxide only'],
  'Magnesium is needed to make chlorophyll and nitrate to make proteins. Lacking either causes yellowing (chlorosis) and stunted growth.')

/* ---------- A: Human systems ---------- */
q('A', 'Digestion', 'Which enzyme breaks starch down into sugars?',
  ['Amylase', 'Protease', 'Lipase', 'Catalase'],
  'Amylase (made in the salivary glands and pancreas) digests starch. Protease digests proteins into amino acids and lipase digests fats into fatty acids and glycerol.')
q('A', 'Digestion', 'Bile helps the digestion of fats by…',
  ['emulsifying fats into small droplets with a larger surface area', 'breaking fats down into fatty acids, as an enzyme does', 'making the small intestine acidic so lipase works better', 'carrying fats across the gut wall and into the blood'],
  'Bile is made in the liver and stored in the gall bladder. It is not an enzyme. It emulsifies fat so lipase has a larger surface to work on, and it neutralises stomach acid.')
q('A', 'Heart', 'Why is the wall of the left ventricle thicker than that of the right ventricle?',
  ['It pumps blood all around the body at higher pressure', 'It receives blood at high pressure straight from the lungs', 'It has to hold a larger volume of blood than the right side', 'It pumps deoxygenated blood, which is thicker and heavier'],
  'The right ventricle only pumps blood to the nearby lungs. The left ventricle must push blood around the whole body, so it needs more muscle.')
q('A', 'Heart', 'Valves in the heart and veins are there to…',
  ['prevent blood flowing backwards', 'speed up the heart rate', 'add oxygen to blood', 'filter out bacteria'],
  'Valves close when blood tries to flow the wrong way, so blood keeps moving in one direction.')
q('A', 'Blood', 'Which component of blood carries oxygen?',
  ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma'],
  'Red blood cells contain haemoglobin, which binds oxygen. They have no nucleus and a biconcave shape, giving more room and more surface area for oxygen.')
q('A', 'Breathing', 'When you breathe in, the diaphragm…',
  ['contracts and flattens, increasing the volume of the chest', 'relaxes and domes upwards, increasing the pressure in the chest', 'contracts and moves upwards, pushing air into the lungs', 'relaxes and flattens, letting the ribs fall back into place'],
  'The diaphragm contracts and the intercostal muscles lift the ribs. Chest volume increases, pressure falls below atmospheric pressure, and air flows in.')
q('A', 'Kidneys', 'A healthy kidney filters the blood and then reabsorbs all of the…',
  ['glucose', 'urea', 'excess water', 'excess salt'],
  'Glucose is filtered out but then fully reabsorbed because the body needs it. Urea is excreted, and water and salt are reabsorbed only as needed. Glucose in urine is a sign of diabetes.')
q('A', 'Kidneys', 'If a person is dehydrated, ADH from the pituitary gland makes the kidneys…',
  ['reabsorb more water, making a small volume of concentrated urine', 'reabsorb less water, making a large volume of dilute urine', 'filter less blood, so less urea is removed from the body', 'reabsorb more salt, which makes the person feel thirsty'],
  'ADH increases the permeability of the kidney tubules, so more water returns to the blood. This is negative feedback restoring the water balance.')
q('A', 'Hormones', 'Compared with the nervous system, the hormonal system generally acts…',
  ['more slowly and for longer', 'faster and for a shorter time', 'only through electrical impulses', 'without the blood'],
  'Hormones travel in the blood to target organs, so the response is slower but lasts longer. Nerve impulses are electrical, fast and short-lived.')
q('A', 'Hormones', 'Adrenaline prepares the body for "fight or flight" by…',
  ['increasing heart rate and the supply of glucose and oxygen to muscles', 'slowing breathing so that oxygen is saved for the brain and heart', 'lowering blood sugar so that muscles have room to store more glucose', 'relaxing the muscles so they are ready to contract more strongly'],
  'Adrenaline from the adrenal glands raises heart rate and breathing rate and releases glucose from the liver, so muscles can respire faster.')
q('A', 'Reproduction', 'In the menstrual cycle, which hormone causes an egg to be released (ovulation)?',
  ['LH', 'FSH', 'Insulin', 'Testosterone'],
  'FSH causes an egg to mature, oestrogen builds the uterus lining, and a surge of LH around day 14 triggers ovulation. Progesterone keeps the lining in place.')
q('A', 'Nervous system', 'Why can a reflex happen before you are aware of it?',
  ['The impulse passes through the spinal cord, not the conscious brain', 'Reflexes use hormones, which reach the muscles before nerve signals', 'Reflexes skip the sensory neurone and start at the motor neurone', 'The receptor and the effector are the same cell, so no signal is needed'],
  'In a reflex arc the relay neurone is usually in the spinal cord, so the response does not wait for conscious processing in the brain.')

/* ---------- A: Health and disease ---------- */
q('A', 'Pathogens', 'Antibiotics can treat which of these diseases?',
  ['A bacterial infection such as tuberculosis', 'A viral infection such as the common cold', 'A viral infection such as influenza (flu)', 'A viral infection such as measles'],
  'Antibiotics kill bacteria or stop them growing. Colds, flu and measles are caused by viruses, which live inside our own cells, so antibiotics have no effect on them.')
q('A', 'Immunity', 'Vaccination protects a person because…',
  ['it makes memory cells, so antibodies are made quickly if the pathogen returns', 'it contains antibiotics that stay in the blood and kill the pathogen later', 'it gives you ready-made antibodies from another person that last for life', 'it kills all the bacteria in your body so that a new infection cannot start'],
  'A vaccine contains dead, weakened or parts of a pathogen. White blood cells make antibodies and memory cells, so a later infection triggers a much faster and larger response.')
q('A', 'Immunity', 'Phagocytes defend the body by…',
  ['engulfing and digesting pathogens', 'producing antibodies only', 'making the blood clot', 'carrying oxygen'],
  'Phagocytes surround and digest pathogens. Lymphocytes are the white blood cells that make antibodies and antitoxins.')
q('A', 'Non-communicable disease', 'Which is a risk factor that directly damages the alveoli, reducing gas exchange?',
  ['Smoking', 'Eating fruit', 'Regular exercise', 'Drinking water'],
  'Tar and smoke damage alveolar walls (emphysema), reducing surface area for gas exchange. Smoking also raises the risk of lung cancer and heart disease.')

/* ---------- A: Genetics and evolution ---------- */
q('A', 'Inheritance', 'Blood group shows codominance. A parent with group A (IᴬIᴬ) and a parent with group B (IᴮIᴮ) will have children with blood group…',
  ['AB', 'A only', 'B only', 'O'],
  'Every child gets Iᴬ from one parent and Iᴮ from the other. With codominance, both alleles are expressed, so every child is group AB.')
q('A', 'Inheritance', 'Why are boys more likely than girls to be colour-blind?',
  ['The allele is on the X chromosome, and boys have only one X', 'The allele is on the Y chromosome, which only boys inherit', 'Boys inherit more genes from their mother than girls do', 'Girls have a gene that repairs the faulty allele as they grow'],
  'Colour-blindness is sex-linked recessive. A boy (XY) shows it with a single recessive allele. A girl (XX) needs two copies, so she is often just a carrier.')
q('A', 'Inheritance', 'A tall pea plant crossed with a short pea plant gives only tall offspring. What does this tell you about the tall parent?',
  ['It was homozygous dominant (TT)', 'It was heterozygous (Tt)', 'It was homozygous recessive', 'Height is not inherited'],
  'If the tall parent were Tt, half the offspring would be expected to be short. All tall offspring suggests the parent was TT, making all offspring Tt.')
q('A', 'Evolution', 'Which provides the strongest evidence that species have changed over time?',
  ['The fossil record showing gradual change in rock layers', 'The way animals compete with each other for food today', 'Animals living together in groups to protect their young', 'The fact that some species are much larger than others'],
  'Fossils in older (deeper) rock layers differ from those in younger layers, showing gradual change. Antibiotic resistance and DNA comparisons are further evidence.')
q('A', 'Evolution', 'Selective breeding differs from natural selection because…',
  ['humans choose which organisms reproduce', 'it takes millions of years', 'it only happens in the wild', 'it does not involve genes'],
  'In selective breeding, people pick parents with useful traits. In natural selection, the environment decides which individuals survive to reproduce.')
q('A', 'Classification', 'In the binomial name Panthera leo, "Panthera" is the…',
  ['genus', 'species', 'family', 'kingdom'],
  'Binomial names give the genus first (capital letter) and then the species (lower case). Lions and tigers share the genus Panthera.')
q('A', 'Genetic engineering', 'To make bacteria produce human insulin, scientists…',
  ['insert the human insulin gene into a bacterial plasmid', 'feed the bacteria on human pancreas cells', 'remove the bacterial DNA and add human DNA', 'mutate the bacteria with radiation until one makes insulin'],
  'The insulin gene is cut out with enzymes and inserted into a plasmid, which is put into bacteria. The bacteria multiply and make human insulin.')

/* ---------- A: Ecology ---------- */
q('A', 'Energy transfer', 'Only about 10% of energy passes from one trophic level to the next. Most of the rest is…',
  ['lost through respiration, movement, heat and waste', 'stored permanently in the bodies of the animals', 'passed back to the producers through the soil', 'used by the next level to make new producers'],
  'Energy is used for respiration and lost as heat, in undigested waste and in parts not eaten. This is why food chains rarely have more than 4 or 5 levels.')
q('A', 'Food webs', 'In a food web, the number of foxes falls sharply. What is the most likely short-term effect on rabbits?',
  ['Rabbit numbers increase', 'Rabbit numbers decrease', 'Rabbits stop eating grass', 'Rabbits become predators'],
  'With fewer predators, more rabbits survive and reproduce. Over time this might lead to overgrazing and a later fall in rabbit numbers.')
q('A', 'Carbon cycle', 'Which process removes carbon dioxide from the atmosphere?',
  ['Photosynthesis', 'Respiration', 'Combustion', 'Decomposition'],
  'Plants take in CO2 and fix it into glucose. Respiration, burning fuels and decomposition all release CO2 back into the air.')
q('A', 'Nitrogen cycle', 'Plants get the nitrogen they need to make proteins mainly by…',
  ['absorbing nitrate ions from the soil', 'taking nitrogen gas in through their leaves', 'making it in photosynthesis', 'eating insects'],
  'Plants cannot use nitrogen gas directly. Nitrogen-fixing and nitrifying bacteria produce nitrates, which roots absorb by active transport.')
q('A', 'Decomposition', 'Decomposition is fastest when conditions are…',
  ['warm, moist and with plenty of oxygen', 'cold, dry and with plenty of oxygen', 'very hot, above 80 °C, and moist', 'warm and moist, with no oxygen at all'],
  'Decomposers (bacteria and fungi) use enzymes, which work best when warm. They need water and, for aerobic decay, oxygen. Very high temperatures denature their enzymes.')

/* ---------- B: Inquiring and designing ---------- */
q('B', 'Variables', 'A student tests how light intensity affects the rate of photosynthesis in pondweed by counting bubbles. The dependent variable is…',
  ['the number of bubbles produced per minute', 'the distance from the lamp to the pondweed', 'the length of the piece of pondweed used', 'the temperature of the water in the tube'],
  'The dependent variable is what you measure. The lamp distance (light intensity) is the independent variable. Pondweed type and temperature should be controlled.')
q('B', 'Controlled variables', 'In the pondweed experiment, why might the student place a beaker of water between the lamp and the plant?',
  ['To absorb heat so temperature stays constant', 'To make the light brighter', 'To add carbon dioxide', 'To count the bubbles more easily'],
  'Lamps give off heat. Temperature also affects the rate of photosynthesis, so a heat shield stops it from becoming a second changing variable.')
q('B', 'Hypothesis', 'Which is the best hypothesis for an investigation into enzyme activity and temperature?',
  ['As temperature rises to about 40 °C the rate will increase because particles collide more often, then fall as the enzyme denatures', 'As temperature rises the rate will keep increasing, because higher temperatures always give particles more energy to react', 'As temperature rises the rate will fall steadily, because enzymes are proteins and all proteins are damaged by any heating', 'Temperature will not change the rate, because enzymes are catalysts and catalysts are not affected by their surroundings'],
  'A strong hypothesis states the expected relationship between the variables and gives a scientific reason for it.')
q('B', 'Method', 'To find the effect of pH on amylase, the student should…',
  ['use buffers at a range of pH values and keep everything else the same', 'change the pH and the temperature together to see the biggest effect', 'test one pH value many times so the result is as reliable as possible', 'use a different enzyme at each pH so that each one works at its best'],
  'Buffers fix each pH value. Only the independent variable (pH) should change, with everything else controlled so the results are a fair test.')
q('B', 'Sampling', 'A student wants to estimate the number of daisies on a field. The best method is to…',
  ['place quadrats at random coordinates and scale up the mean count', 'place quadrats where the daisies are thickest to get large counts', 'count the daisies along one edge of the field and multiply up', 'place one large quadrat in the centre and count everything in it'],
  'Random placement avoids bias. Multiply the mean number per quadrat by the number of quadrats that would fit in the whole field.')
q('B', 'Sampling', 'To study how plant species change from a hedge into the middle of a field, a student should use…',
  ['a transect, with quadrats at regular intervals along a line', 'random quadrats spread across the whole field', 'one quadrat by the hedge and one in the middle', 'pitfall traps set at random points in the field'],
  'A transect is used when you expect change along a gradient, like distance from a hedge. Random sampling is for estimating an average over an area.')
q('B', 'Repeats', 'Why should an experiment be repeated several times?',
  ['To spot anomalies and calculate a more reliable mean', 'To make the results more accurate by removing systematic error', 'To test whether a different independent variable has an effect', 'To show the method is valid without needing a control'],
  'Repeating lets you find anomalous results and average out random errors, which makes the data more reliable.')
q('B', 'Control', 'In an experiment testing whether a new disinfectant kills bacteria, the control should be…',
  ['a plate treated the same way but with sterile water instead', 'a plate treated with twice as much disinfectant', 'a plate with no bacteria spread on it at all', 'a plate treated the same way but kept at 37 °C'],
  'A control shows what happens without the factor being tested, so any difference can be linked to the disinfectant.')
q('B', 'Range', 'A student tests osmosis in potato using sucrose concentrations of 0.0, 0.2, 0.4, 0.6, 0.8 and 1.0 M. Why use this many concentrations?',
  ['To give enough points to find where mass change is zero', 'To make sure every cylinder gains mass by the end', 'To repeat the same concentration several times over', 'To use up all of the sucrose solution prepared'],
  'A wide range with even intervals lets you plot a clear graph. The concentration where the line crosses zero mass change estimates the concentration inside the cells.')
q('B', 'Safety', 'Which precaution is most important when culturing microorganisms in a school lab?',
  ['Incubate at 25 °C or below and tape the lid without sealing it fully', 'Incubate at 37 °C so the bacteria grow quickly and are easy to see', 'Seal the lid completely airtight so that nothing can get in or out', 'Open the plate each day to check how the colonies are growing'],
  'At 25 °C, human pathogens are less likely to grow. Taping the lid stops contamination, but a full seal could encourage anaerobic bacteria that can be harmful.')
q('B', 'Measurement', 'Which is the most precise way to measure the rate of oxygen production by pondweed?',
  ['Collecting the gas in a gas syringe and measuring the volume', 'Counting the bubbles that rise from the cut end of the stem', 'Timing how long it takes for the first bubble to appear', 'Weighing the pondweed before and after to see the mass lost'],
  'Bubbles vary in size, so counting them is less precise. A gas syringe measures volume directly.')
q('B', 'Ethics', 'Why are investigations on human reaction times usually done with volunteers who can stop at any time?',
  ['To make the investigation ethical through informed consent', 'To make the results more accurate by using willing people', 'To make sure everyone has the same reaction time to start', 'To avoid needing to control any of the other variables'],
  'Experiments on people must have informed consent and allow withdrawal. This is an ethical requirement, not about accuracy.')

/* ---------- C: Processing and evaluating ---------- */
q('C', 'Data analysis', 'A potato cylinder goes from 2.50 g to 2.20 g. What is the percentage change in mass?',
  ['−12%', '−0.3%', '+12%', '−30%'],
  'Percentage change = (2.20 − 2.50) ÷ 2.50 × 100 = −12%. Using percentage change lets you compare cylinders that started with different masses.')
q('C', 'Data analysis', 'Why do students plot percentage change in mass rather than final mass in an osmosis experiment?',
  ['The cylinders may have started at different masses', 'Percentage change removes the need for repeat readings', 'Final mass is affected by the temperature of the room', 'Percentage change is always positive, so it is easier to plot'],
  'Percentage change allows a fair comparison even when starting masses differ.')
q('C', 'Graphs', 'A graph of enzyme activity rises to a peak at 37 °C and then falls steeply. Which conclusion is best supported?',
  ['The optimum is about 37 °C, and the enzyme denatures above it', 'The enzyme is used up after 37 °C, so the rate falls', 'The optimum is about 50 °C, but the readings are anomalous', 'The enzyme keeps working faster, but the substrate runs out'],
  'The peak shows the optimum. The steep fall afterwards fits denaturation, where the active site changes shape.')
q('C', 'Graphs', 'A student measured the rate at 30 °C and 40 °C only. Why can she not be confident that the optimum is 35 °C?',
  ['She has no readings between 30 and 40 °C, so the peak could be anywhere', 'Enzymes do not have an optimum, so the rate just keeps rising', 'She should have used a more precise thermometer for each reading', 'The optimum for all enzymes is 37 °C, so 35 °C cannot be right'],
  'To locate an optimum precisely, you need extra readings at small intervals around the suspected peak.')
q('C', 'Evaluation', 'In a quadrat survey, two students count the same quadrat and get very different numbers of plants. This suggests a problem with…',
  ['reproducibility, as "a plant" may not have been clearly defined', 'accuracy, as one student must have counted too slowly', 'the independent variable, which changed between counts', 'the hypothesis, which did not predict how many plants'],
  'If different people get different results, the method needs clearer rules, such as how to count plants that are partly inside the quadrat.')
q('C', 'Conclusions', 'Data show that people who drink more coffee have higher blood pressure. Which is the most valid conclusion?',
  ['There is a positive correlation, but this does not prove coffee causes it', 'Coffee causes high blood pressure, because the two increase together', 'High blood pressure causes people to drink more coffee to stay alert', 'There is a negative correlation, so coffee lowers blood pressure'],
  'Correlation is not causation. Another factor, such as stress or smoking, could affect both. A controlled trial would be needed to show cause.')
q('C', 'Anomalies', 'In a set of repeat readings (12, 13, 12, 25, 13), how should the student calculate the mean?',
  ['Leave out 25 as an anomaly and average the rest: 12.5', 'Include all five readings, giving a mean of 15', 'Use the middle value only, giving a result of 13', 'Replace 25 with 12 and include it, giving 12.4'],
  '25 is far from the others, so it is likely an error. Excluding it gives (12 + 13 + 12 + 13) ÷ 4 = 12.5. The student should say why it was excluded.')
q('C', 'Rates', 'Pondweed produces 18 cm³ of oxygen in 6 minutes. What is the rate of oxygen production?',
  ['3 cm³/min', '108 cm³/min', '0.33 cm³/min', '24 cm³/min'],
  'Rate = amount ÷ time = 18 ÷ 6 = 3 cm³ per minute. Always include units with a rate.')
q('C', 'Evaluation', 'The bubble-counting method gave very scattered results. Which improvement would most increase precision?',
  ['Collect the gas in a measuring cylinder or gas syringe', 'Count the bubbles for a shorter time at each distance', 'Use a smaller piece of pondweed to produce fewer bubbles', 'Do one careful reading at each distance instead of three'],
  'Measuring volume removes the problem of bubbles being different sizes, and makes the readings more consistent.')
q('C', 'Estimating populations', 'In capture-recapture, 40 snails are marked and released. Later, 50 are caught, 10 of them marked. What is the estimated population?',
  ['200', '100', '90', '2000'],
  'Population = (first catch × second catch) ÷ marked in second catch = (40 × 50) ÷ 10 = 200.')
q('C', 'Statistics', 'Two sets of reaction times have the same mean, but set A has a much larger range. This shows that set A…',
  ['is more spread out, so it is less consistent', 'is more accurate, since it covers more values', 'has a higher average, since the range is larger', 'contains fewer readings than set B does'],
  'A larger range means more variation. The mean alone can hide how consistent the data are.')
q('C', 'Graphs', 'Which type of graph is best for showing the number of people with each blood group?',
  ['Bar chart', 'Line graph', 'Scatter graph', 'Histogram with a line of best fit'],
  'Blood group is a categorical variable, so a bar chart with gaps between the bars is correct. Line graphs are for continuous data.')

/* ---------- D: Reflecting on the impacts of science ---------- */
q('D', 'Antibiotic resistance', 'Which action most directly helps slow the spread of antibiotic-resistant bacteria?',
  ['Finishing the course, and not using antibiotics for viral infections', 'Taking antibiotics for every cold so infections never get serious', 'Stopping the antibiotics as soon as the symptoms have gone away', 'Adding low doses of antibiotics to animal feed to keep herds healthy'],
  'Unnecessary or incomplete use lets resistant bacteria survive and spread. Careful prescribing reduces this selection pressure.')
q('D', 'Biodiversity', 'Why does clearing tropical rainforest for palm oil plantations reduce biodiversity?',
  ['It replaces many habitats with a single crop species', 'It increases the variety of habitats in the area', 'It brings in new species that replace the old ones', 'Palm trees release chemicals that kill other plants'],
  'A monoculture supports far fewer species than a rainforest. Many animals lose their food and shelter, and some may become extinct.')
q('D', 'Genetic engineering', 'Which is a valid ethical concern about genetically modified (GM) crops?',
  ['Genes could spread to wild plants, with unknown effects on ecosystems', 'GM crops always contain toxins that are harmful to anyone who eats them', 'GM crops cannot grow without being sprayed with fertiliser every day', 'GM crops contain no DNA, so they cannot be identified once harvested'],
  'Concerns include gene flow to wild relatives, effects on insects and the control of seed supply by a few companies. Benefits include higher yields and pest resistance.')
q('D', 'Stem cells', 'Some people object to embryonic stem cell research because…',
  ['embryos are destroyed, and some believe an embryo has a right to life', 'the treatments have never been shown to work in any human patient', 'it is too cheap, so it might be used without proper safety checks', 'it only uses adult cells, which cannot become other types of cell'],
  'This is an ethical (moral) argument, not a scientific one. In a criterion D answer, show both sides, such as possible cures for diseases versus the moral status of the embryo.')
q('D', 'Vaccination', 'Why is it important that a high percentage of a population is vaccinated?',
  ['It gives herd immunity, protecting people who cannot be vaccinated', 'It lowers the price of each vaccine because more doses are made', 'It removes the disease from the world permanently after one year', 'Vaccines only work when most people in the area have had them'],
  'If most people are immune, the pathogen cannot spread easily, which protects babies and people with weak immune systems.')
q('D', 'Food security', 'How could increasing global meat consumption threaten food security?',
  ['Feeding crops to animals loses most of the energy, so more land is needed', 'Animals produce more food than they eat, so prices fall for farmers', 'Meat contains less protein than crops, so people need to eat more', 'Livestock need very little land, so forests are not cleared for them'],
  'Only about 10% of energy is passed from crops to animals. Eating lower down the food chain feeds more people from the same land.')
q('D', 'Evaluating sources', 'A website selling vitamin pills claims they prevent colds. What is the main reason to be cautious?',
  ['The seller profits from the claim and may not cite peer-reviewed evidence', 'Any information found on a website is always wrong and should be ignored', 'Vitamins cannot be made into pills without losing all their effects', 'Colds are caused by bacteria, so vitamins would have no effect on them'],
  'Check who is making the claim and why. Look for peer-reviewed studies with large samples and controls before trusting it.')
q('D', 'Environment', 'Fertiliser runs off farmland into a lake and causes algae to grow rapidly. Why do fish then die?',
  ['Algae block light, plants die, and decomposing bacteria use up the oxygen', 'Fertiliser is poisonous to fish, so they die as soon as it reaches the lake', 'The algae release toxins at night that kill fish living near the surface', 'The fertiliser makes the water warmer, so it holds too little oxygen'],
  'This is eutrophication. Decomposing bacteria respire aerobically and use up dissolved oxygen, so fish suffocate.')
q('D', 'Health', 'A government wants to cut type 2 diabetes. Which policy tackles a major cause?',
  ['A tax on sugary drinks', 'Free sweets in schools', 'Banning insulin', 'Closing sports centres'],
  'Type 2 diabetes is strongly linked to obesity and diet. Sugar taxes aim to reduce intake, though people debate whether they are fair to low-income families.')
q('D', 'Conservation', 'Which is the best argument for captive breeding of endangered species in zoos?',
  ['It keeps a population and its genetic diversity alive for reintroduction', 'Animals in zoos always live longer and healthier lives than wild ones', 'It removes the need to protect the species’ habitat in the wild', 'It allows zoos to sell surplus animals to fund their conservation work'],
  'Captive breeding can save species, but it only works long-term if the natural habitat is also protected.')
q('D', 'Technology', 'Gene therapy for cystic fibrosis would replace the faulty allele in some lung cells. Why would the patient\'s children still be at risk?',
  ['The change is in body cells, not gametes, so it is not inherited', 'Gene therapy changes every cell, but the effect wears off over time', 'Cystic fibrosis is caused by an infection, so children can still catch it', 'Children inherit genes from grandparents as well, which skip a generation'],
  'Changing body (somatic) cells only helps the patient. Changing gametes would be inherited, which raises bigger ethical questions.')

export const BIOLOGY_BANK = list
