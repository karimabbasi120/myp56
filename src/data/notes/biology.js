import { section, p, list, terms, formulas, example, table, watch, tip } from './blocks'
import { scienceSkills } from './scienceSkills'

export const BIOLOGY_NOTES = [
  section('Cells and transport', [
    p('Everything alive is made of cells, and most of biology comes back to what goes in and out of them. Learn the organelles, then the three ways substances cross the membrane.'),
    table(
      ['Structure', 'Job', 'Found in'],
      [
        ['Nucleus', 'Holds DNA, controls the cell', 'Animal and plant cells'],
        ['Cytoplasm', 'Where most reactions happen', 'All cells'],
        ['Cell membrane', 'Controls what enters and leaves', 'All cells'],
        ['Mitochondria', 'Aerobic respiration', 'Animal and plant cells'],
        ['Ribosomes', 'Make proteins', 'All cells'],
        ['Cell wall (cellulose)', 'Support, stops the cell bursting', 'Plants (fungi have chitin walls)'],
        ['Chloroplasts', 'Photosynthesis', 'Plant cells in green parts'],
        ['Permanent vacuole', 'Holds cell sap, keeps the cell firm', 'Plant cells'],
      ],
    ),
    list('Prokaryotic (bacteria) vs eukaryotic (plants, animals, fungi)', [
      'Prokaryotes have no nucleus. Their DNA is a single loop in the cytoplasm, often with small extra rings called plasmids.',
      'Prokaryotes are much smaller (about 1 µm, compared with 10 to 100 µm).',
      'Prokaryotes have no mitochondria or chloroplasts, but they do have ribosomes, a membrane and a cell wall.',
    ]),
    p('Levels of organisation: cell → tissue → organ → organ system → organism. For example, muscle cells form muscle tissue, which is part of the heart, which is part of the circulatory system.'),
    terms([
      ['Diffusion', 'Net movement of particles from high to low concentration. Passive (no energy needed).'],
      ['Osmosis', 'Diffusion of water across a partially permeable membrane, from a dilute solution to a more concentrated one.'],
      ['Active transport', 'Moving substances against the concentration gradient (low to high). Needs energy from respiration and carrier proteins.'],
      ['Turgid', 'A plant cell swollen with water, pushing against its wall.'],
      ['Plasmolysed', 'A plant cell that has lost so much water the membrane pulls away from the wall.'],
      ['Stem cell', 'An unspecialised cell that can divide and become other cell types.'],
    ]),
    list('Examples to quote', [
      'Diffusion: oxygen from the alveoli into the blood; CO₂ into a leaf.',
      'Osmosis: water entering root hair cells from the soil.',
      'Active transport: root hairs taking in mineral ions; glucose absorbed in the gut when its concentration is low.',
    ]),
    p('Diffusion is faster with a bigger surface area, a steeper concentration gradient, a shorter distance and a higher temperature. Big organisms have a small surface area to volume ratio, so diffusion through the skin is too slow and they need lungs, gills, villi and a transport system.'),
    formulas([
      ['Magnification = image size ÷ actual size', 'Convert to the same unit first. 1 mm = 1000 µm.'],
      ['SA : V ratio = surface area ÷ volume', 'A 1 cm cube has 6 : 1. A 3 cm cube has 54 : 27 = 2 : 1.'],
    ]),
    example('A cell is 5 mm long in a drawing at ×500 magnification. How big is it really?', ['Actual size = image ÷ magnification = 5 ÷ 500 = 0.01 mm', '0.01 mm × 1000 = 10 µm'], '10 µm'),
    watch([
      'Animal cells in pure water burst. Plant cells do not, because the wall stops them.',
      'Osmosis is only about water. Do not say "salt moved by osmosis".',
    ]),
  ]),

  section('Nutrition, enzymes and digestion', [
    p('Digestion breaks big insoluble molecules into small soluble ones that can be absorbed into the blood. Enzymes do this, so this topic is really a topic about enzymes.'),
    table(
      ['Nutrient', 'Used for', 'Good sources'],
      [
        ['Carbohydrates', 'Main energy source', 'Rice, bread, potatoes'],
        ['Proteins', 'Growth and repair, making enzymes', 'Meat, fish, eggs, beans'],
        ['Lipids (fats)', 'Energy store, insulation, cell membranes', 'Butter, oil, nuts'],
        ['Vitamins', 'Small amounts for health (vitamin C prevents scurvy, D prevents rickets)', 'Fruit, vegetables, sunlight for D'],
        ['Minerals', 'Iron for haemoglobin, calcium for bones', 'Red meat, spinach, milk'],
        ['Fibre', 'Keeps food moving through the gut', 'Vegetables, wholegrains'],
        ['Water', 'Reactions, transport, temperature control', 'Drinks, food'],
      ],
    ),
    table(
      ['Enzyme', 'Breaks down', 'Into', 'Made in'],
      [
        ['Amylase (a carbohydrase)', 'Starch', 'Sugars (maltose)', 'Salivary glands, pancreas'],
        ['Protease (e.g. pepsin)', 'Proteins', 'Amino acids', 'Stomach, pancreas'],
        ['Lipase', 'Lipids', 'Fatty acids + glycerol', 'Pancreas'],
      ],
    ),
    list('The journey through the gut', [
      'Mouth: teeth break food up, amylase starts digesting starch.',
      'Stomach: hydrochloric acid kills microbes and gives pepsin the acidic pH it needs. Muscles churn the food.',
      'Liver makes bile, stored in the gall bladder. Bile neutralises acid and emulsifies fat into small droplets (bigger surface area for lipase).',
      'Small intestine: pancreatic enzymes finish digestion. Products are absorbed through villi.',
      'Large intestine: water is absorbed. What is left leaves as faeces.',
    ]),
    p('Villi are adapted for absorption: a huge surface area (plus microvilli), walls one cell thick, and a dense network of capillaries that carries absorbed food away to keep the concentration gradient steep.'),
    list('How enzymes work', [
      'Enzymes are biological catalysts: proteins that speed up reactions without being used up.',
      'Each has an active site with a specific shape. Only one substrate fits (the lock-and-key model).',
      'Temperature: activity rises up to the optimum (about 37 °C for human enzymes), then drops fast as the enzyme denatures. The active site changes shape and the substrate no longer fits.',
      'pH: each enzyme has its own optimum. Pepsin works best at pH 2, most others near pH 7 to 8.',
    ]),
    table(
      ['Food test', 'Reagent', 'Positive result'],
      [
        ['Starch', 'Iodine', 'Orange-brown → blue-black'],
        ['Sugars (reducing)', 'Benedict\'s, heated in a water bath', 'Blue → green → yellow → brick red'],
        ['Protein', 'Biuret', 'Blue → purple'],
        ['Lipids', 'Ethanol, then water', 'Cloudy white emulsion'],
      ],
    ),
    watch([
      'Enzymes do not "die" at high temperatures. They are denatured.',
      'Low temperature does not denature an enzyme; it just slows it down. Warm it back up and it works again.',
    ]),
  ]),

  section('Transport and gas exchange', [
    p('Large animals and plants need transport systems because diffusion alone is too slow over long distances. In humans that means the lungs, heart, blood and blood vessels. In plants it means xylem and phloem.'),
    list('Breathing in (inhalation)', [
      'Intercostal muscles contract, lifting the ribs up and out.',
      'Diaphragm contracts and flattens.',
      'Volume of the chest increases, so pressure falls below air pressure.',
      'Air rushes in. Breathing out is the reverse, with muscles relaxing.',
    ]),
    p('Air path: nose/mouth → trachea → bronchi → bronchioles → alveoli. Alveoli are adapted with a huge surface area, walls one cell thick, a moist lining and a rich blood supply. Breathing and blood flow keep the concentration gradient steep.'),
    p('Smoking damages this system. Tar damages cilia (so mucus builds up and causes infections) and breaks down alveoli walls (emphysema), reducing the surface area. Carbon monoxide binds to haemoglobin, so blood carries less oxygen. Smoking also causes lung cancer and heart disease.'),
    list('The heart', [
      'Four chambers: two atria on top receive blood, two ventricles below pump it out.',
      'Right side pumps deoxygenated blood to the lungs. Left side pumps oxygenated blood to the body.',
      'The left ventricle wall is thicker because it pumps blood all around the body at high pressure.',
      'Valves stop blood flowing backwards.',
      'Double circulation: blood goes through the heart twice per full circuit (body → heart → lungs → heart → body). This keeps pressure high for the body.',
    ]),
    table(
      ['Vessel', 'Carries blood', 'Structure'],
      [
        ['Artery', 'Away from the heart, high pressure', 'Thick muscular and elastic walls, narrow lumen'],
        ['Vein', 'Back to the heart, low pressure', 'Thin walls, wide lumen, valves'],
        ['Capillary', 'Through tissues, exchanging substances', 'Wall one cell thick'],
      ],
    ),
    terms([
      ['Red blood cells', 'Carry oxygen using haemoglobin. No nucleus, biconcave shape for more surface area.'],
      ['White blood cells', 'Fight infection (phagocytes and lymphocytes).'],
      ['Platelets', 'Cell fragments that help blood clot.'],
      ['Plasma', 'Liquid that carries dissolved food, CO₂, urea, hormones and heat.'],
    ]),
    list('Plants', [
      'Xylem: dead, hollow tubes that carry water and minerals up from the roots. One way only.',
      'Phloem: living cells that carry dissolved sugars around the plant, up or down. This is translocation.',
      'Transpiration: water evaporates from leaves through stomata, pulling more water up the xylem.',
      'Transpiration is faster when it is hot, windy, dry and bright. Guard cells close stomata to save water.',
    ]),
    watch('Veins carry blood back to the heart, not always deoxygenated blood. The pulmonary vein carries oxygenated blood from the lungs.'),
  ]),

  section('Respiration and photosynthesis', [
    p('These two reactions are almost mirror images. Photosynthesis stores energy in glucose. Respiration releases it. Both come up in nearly every biology paper.'),
    formulas([
      ['Photosynthesis: carbon dioxide + water → glucose + oxygen', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (needs light and chlorophyll)'],
      ['Aerobic respiration: glucose + oxygen → carbon dioxide + water', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (in mitochondria)'],
      ['Anaerobic, animals: glucose → lactic acid', 'In muscles when oxygen runs short'],
      ['Anaerobic, yeast and plants: glucose → ethanol + carbon dioxide', 'Fermentation, used for bread and alcohol'],
    ]),
    list('Photosynthesis', [
      'Happens in chloroplasts. Chlorophyll absorbs light.',
      'It is endothermic: energy is taken in from light.',
      'Limiting factors: light intensity, CO₂ concentration and temperature. Whichever is shortest in supply holds the rate back.',
      'On a graph, a flat section means something other than the factor on the x-axis is now limiting.',
      'Glucose is used for respiration, stored as starch, made into cellulose for cell walls, or combined with nitrates to make proteins.',
    ]),
    list('Respiration', [
      'Happens all the time in every living cell, plants included, day and night.',
      'Releases energy for muscle contraction, building molecules, active transport and keeping warm.',
      'Aerobic releases much more energy than anaerobic, because glucose is fully broken down.',
      'After hard exercise, extra oxygen is needed to break down lactic acid. This is the oxygen debt.',
    ]),
    table(
      ['', 'Aerobic', 'Anaerobic'],
      [
        ['Oxygen needed?', 'Yes', 'No'],
        ['Where', 'Mitochondria', 'Cytoplasm'],
        ['Products', 'CO₂ and water', 'Lactic acid (animals) or ethanol + CO₂ (yeast)'],
        ['Energy released', 'A lot', 'Much less'],
      ],
    ),
    tip('If you are investigating light and photosynthesis by moving a lamp, light intensity is proportional to 1 ÷ distance². Doubling the distance cuts the light to a quarter.'),
    watch('Respiration is not breathing. Breathing moves air; respiration is a chemical reaction in cells.'),
  ]),

  section('Coordination and control', [
    p('Your body responds to changes using two systems: nerves (fast, short-lived) and hormones (slower, longer-lasting). Homeostasis uses both to keep conditions inside you steady.'),
    list('The nervous system', [
      'Central nervous system (CNS) = brain + spinal cord.',
      'Receptors detect stimuli (light, sound, touch, chemicals, temperature).',
      'Sensory neurones carry impulses to the CNS. Motor neurones carry them to effectors (muscles or glands).',
      'Neurones meet at synapses. A chemical diffuses across the gap to pass the signal on.',
    ]),
    p('Reflex arc: stimulus → receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector → response. It skips the conscious part of the brain, so it is fast and automatic, like pulling your hand off something hot.'),
    terms([
      ['Retina', 'Light-sensitive layer at the back of the eye (rods and cones).'],
      ['Cornea and lens', 'Focus light onto the retina.'],
      ['Iris', 'Controls the size of the pupil. Bright light → pupil gets smaller.'],
      ['Optic nerve', 'Carries impulses from the retina to the brain.'],
    ]),
    table(
      ['', 'Nervous', 'Hormonal'],
      [
        ['Signal', 'Electrical impulses', 'Chemicals in the blood'],
        ['Speed', 'Very fast', 'Slower'],
        ['How long it lasts', 'Short', 'Longer'],
        ['Area affected', 'Very precise', 'Can be widespread'],
      ],
    ),
    table(
      ['Hormone', 'Made by', 'Does'],
      [
        ['Insulin', 'Pancreas', 'Lowers blood glucose: cells take up glucose, liver stores it as glycogen'],
        ['Glucagon', 'Pancreas', 'Raises blood glucose: liver turns glycogen back into glucose'],
        ['Adrenaline', 'Adrenal glands', 'Fight or flight: faster heart rate and breathing, more glucose to muscles'],
        ['Oestrogen / testosterone', 'Ovaries / testes', 'Puberty and sex characteristics'],
        ['ADH', 'Pituitary gland', 'Controls how much water the kidneys reabsorb'],
      ],
    ),
    p('Type 1 diabetes: the pancreas makes little or no insulin, treated with insulin injections. Type 2: cells stop responding properly to insulin, linked to obesity and treated with diet, exercise and medication.'),
    list('Homeostasis', [
      'Keeps temperature, blood glucose and water levels steady so enzymes and cells work properly.',
      'Uses negative feedback: if something goes up, the body brings it down, and vice versa.',
      'Too hot: sweating, and blood vessels near the skin widen (vasodilation) so more heat is lost.',
      'Too cold: shivering, and blood vessels near the skin narrow (vasoconstriction).',
    ]),
    p('Plants respond too, using a hormone called auxin. Shoots grow towards light (positive phototropism) because auxin builds up on the shaded side and makes those cells grow longer. Roots grow down with gravity (positive gravitropism).'),
    watch('Blood vessels do not move closer to the skin when you are hot. They get wider.'),
  ]),

  section('Immunity and disease', [
    p('Communicable diseases are caused by pathogens and can spread. Non-communicable diseases (heart disease, most cancers, type 2 diabetes) cannot be caught.'),
    table(
      ['Pathogen', 'Example disease', 'Notes'],
      [
        ['Virus', 'Measles, flu, HIV, COVID-19', 'Reproduces inside your cells. Antibiotics do not work.'],
        ['Bacterium', 'Salmonella, tuberculosis', 'May release toxins. Treated with antibiotics.'],
        ['Fungus', 'Athlete\'s foot', 'Treated with antifungals.'],
        ['Protist', 'Malaria', 'Spread by mosquitoes (a vector).'],
      ],
    ),
    p('Diseases spread through the air (coughs and sneezes), water, food, direct contact, body fluids and vectors like mosquitoes. Washing hands, vaccination, clean water and controlling vectors all reduce spread.'),
    list('Three lines of defence', [
      'First line, barriers: skin, mucus and cilia in the airways (physical), and stomach acid and enzymes in tears (chemical).',
      'Second line, non-specific: phagocytes engulf and digest any pathogen.',
      'Third line, specific: lymphocytes recognise antigens on a particular pathogen. B cells make antibodies that fit it, and some become memory cells.',
    ]),
    terms([
      ['Antigen', 'A molecule on the surface of a pathogen that the immune system recognises.'],
      ['Antibody', 'A protein made by B lymphocytes that fits one specific antigen.'],
      ['Antitoxin', 'Neutralises toxins released by bacteria.'],
      ['Memory cell', 'Stays in the blood and responds quickly if the same pathogen returns.'],
      ['Vaccine', 'A dead, weakened or partial pathogen (or its instructions) that triggers memory cells without causing illness.'],
      ['Herd immunity', 'When enough people are immune, the disease cannot spread, protecting those who are not vaccinated.'],
    ]),
    table(
      ['Type of immunity', 'How you get it', 'Example'],
      [
        ['Natural active', 'You catch the disease and make your own antibodies', 'Getting chickenpox'],
        ['Artificial active', 'A vaccine makes you produce antibodies and memory cells', 'MMR vaccine'],
        ['Natural passive', 'Antibodies passed to you, short-lived', 'From mother to baby in breast milk'],
        ['Artificial passive', 'Antibodies injected', 'Anti-venom'],
      ],
    ),
    list('Developing a new drug', [
      'Discovery: find a possible compound (often from plants or computer modelling).',
      'Pre-clinical testing on cells and animals to check toxicity and dose.',
      'Clinical trials: small groups of healthy volunteers first, then patients, then large trials.',
      'Double-blind trials with a placebo group: neither patients nor doctors know who gets the real drug, so expectations cannot bias the results.',
    ]),
    p('Antibiotic resistance: random mutations make some bacteria resistant. When antibiotics kill the rest, the resistant ones survive and multiply. Overuse and not finishing courses make this worse. MRSA is the classic example.'),
    watch('Vaccines do not contain antibodies. They make your body produce its own.'),
  ]),

  section('Genetics, evolution and reproduction', [
    p('This topic links small (DNA) to big (how species change over millions of years).'),
    list('DNA', [
      'DNA is a double helix made of two strands joined by base pairs: A with T, C with G.',
      'A gene is a section of DNA that codes for a protein. The order of bases sets the order of amino acids.',
      'Chromosomes are long DNA molecules. Humans have 23 pairs in each body cell.',
    ]),
    terms([
      ['Allele', 'A different version of the same gene (e.g. for blue or brown eyes).'],
      ['Dominant', 'Shows up even if there is only one copy (capital letter, B).'],
      ['Recessive', 'Only shows if there are two copies (lower case, bb).'],
      ['Homozygous', 'Two identical alleles (BB or bb).'],
      ['Heterozygous', 'Two different alleles (Bb).'],
      ['Genotype', 'The alleles an organism has.'],
      ['Phenotype', 'The characteristic you can see.'],
    ]),
    example('Two parents are both Bb (B = brown eyes, dominant). What are the chances of a blue-eyed child?', ['Gametes from each parent: B or b', 'Punnett square gives BB, Bb, Bb, bb', 'Only bb shows the recessive blue eyes'], '1 in 4, so 25% (ratio 3 brown : 1 blue)'),
    table(
      ['', 'Mitosis', 'Meiosis'],
      [
        ['Purpose', 'Growth, repair, asexual reproduction', 'Making gametes (sex cells)'],
        ['Divisions', 'One', 'Two'],
        ['Cells made', 'Two, identical, diploid', 'Four, all different, haploid'],
      ],
    ),
    table(
      ['', 'Asexual reproduction', 'Sexual reproduction'],
      [
        ['Parents', 'One', 'Two'],
        ['Offspring', 'Identical clones', 'Varied'],
        ['Advantage', 'Fast, no mate needed', 'Variation helps survival when things change'],
      ],
    ),
    list('Natural selection', [
      'Individuals in a population vary, partly because of mutations.',
      'There is competition for food, mates and space.',
      'Those best adapted are more likely to survive and reproduce.',
      'They pass on their alleles, so useful alleles become more common.',
      'Over many generations, this is evolution. If populations are isolated and become too different to breed, a new species forms (speciation).',
    ]),
    p('Evidence for evolution includes fossils, antibiotic resistance in bacteria and similarities in DNA. Extinction happens when a species cannot adapt fast enough to new predators, diseases, competition or environmental change.'),
    p('Classification groups living things. The five kingdoms are animals, plants, fungi, protists and prokaryotes. All living things share the MRS GREN features: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.'),
    watch('Organisms do not "choose" or "try" to adapt. Variation already exists and the environment selects.'),
  ]),

  section('Ecology and human impact', [
    p('Ecology is about how organisms interact with each other and their environment, and how humans are changing that balance.'),
    terms([
      ['Habitat', 'The place an organism lives.'],
      ['Population', 'All the organisms of one species in an area.'],
      ['Community', 'All the populations in an area.'],
      ['Ecosystem', 'The community plus its non-living environment.'],
      ['Abiotic factors', 'Non-living: light, temperature, water, pH, soil minerals, wind.'],
      ['Biotic factors', 'Living: food, predators, pathogens, competition.'],
    ]),
    table(
      ['Relationship', 'What happens', 'Example'],
      [
        ['Mutualism', 'Both benefit', 'Bees and flowers; clownfish and anemones'],
        ['Commensalism', 'One benefits, the other is not affected', 'Barnacles on a whale'],
        ['Parasitism', 'One benefits, the host is harmed', 'Tapeworms, ticks'],
        ['Predation', 'Predator kills and eats prey', 'Fox and rabbit'],
      ],
    ),
    p('Competition within a species is intraspecific; between different species it is interspecific. In predator-prey cycles, the predator population rises after the prey population, then falls after it.'),
    list('Energy and food chains', [
      'Producers (plants) make food by photosynthesis. Then come primary, secondary and tertiary consumers.',
      'Only about 10% of energy passes to the next trophic level. The rest is lost as heat from respiration, in waste and in parts that are not eaten.',
      'This is why food chains rarely have more than five links, and why pyramids of biomass get narrower at the top.',
    ]),
    list('Cycles', [
      'Carbon cycle: photosynthesis removes CO₂; respiration, decomposition and combustion return it.',
      'Nitrogen cycle: bacteria in soil and root nodules fix nitrogen into nitrates; decomposers turn waste into ammonia; denitrifying bacteria return nitrogen to the air.',
      'Decomposers (bacteria and fungi) recycle nutrients from dead material.',
    ]),
    list('Human impact', [
      'Deforestation: loss of habitat and biodiversity, less CO₂ absorbed, and burning releases more.',
      'Global warming: extra CO₂ and methane trap more heat (the enhanced greenhouse effect).',
      'Pollution: air (smoke, acid rain), water (sewage, fertiliser run-off causing eutrophication), land (landfill, pesticides).',
      'Overexploitation: overfishing and poaching remove animals faster than they can breed.',
    ]),
    list('Conservation and solutions', [
      'Nature reserves and protected areas, breeding programmes, seed banks.',
      'Fishing quotas and larger net mesh sizes so young fish escape.',
      'Reforestation, recycling, renewable energy and reducing meat consumption.',
    ]),
    p('Biodiversity is the variety of life in an area: genetic diversity, species diversity and ecosystem diversity. High biodiversity makes an ecosystem more stable, because losing one species is less likely to collapse the food web.'),
  ]),

  section('Biotechnology', [
    p('Biotechnology uses living things or their parts to make products or solve problems. It is a favourite for Criterion D questions because it raises so many ethical arguments.'),
    list('Genetic modification (GM): how human insulin is made', [
      'Cut the insulin gene out of human DNA using restriction enzymes.',
      'Cut open a bacterial plasmid with the same enzyme.',
      'Join the gene into the plasmid using ligase.',
      'Put the plasmid back into bacteria. They multiply in huge fermenters and make human insulin.',
    ]),
    table(
      ['Use of GM', 'Example', 'Concern'],
      [
        ['Medicine', 'Insulin, human growth hormone', 'Few: widely accepted'],
        ['Pest resistance', 'Bt crops that make their own insecticide', 'Effects on other insects, gene spread to wild plants'],
        ['Nutrition', 'Golden rice with vitamin A', 'Costs, corporate control of seeds'],
        ['Herbicide resistance', 'Crops sprayed without being killed', 'More weedkiller use, resistant weeds'],
      ],
    ),
    list('Cloning', [
      'Plant cuttings and tissue culture: cheap, quick, identical plants.',
      'Adult cell cloning (Dolly the sheep, 1996): take the nucleus from a body cell, put it into an egg cell with its nucleus removed, give an electric shock to start division, implant the embryo into a surrogate.',
      'Reproductive cloning aims to produce a whole organism. Therapeutic cloning makes an embryo to harvest stem cells that match a patient, so they would not be rejected.',
    ]),
    list('Newer technology', [
      'Genome mapping: the Human Genome Project (2003) mapped all human genes. It helps find disease risks and supports personalised medicine.',
      'Gene therapy: inserting working copies of genes to treat genetic disorders like cystic fibrosis.',
      '3D bioprinting: printing layers of living cells to build tissue, for transplants or drug testing. Still mostly experimental.',
    ]),
    table(
      ['For', 'Against'],
      [
        ['Treats diseases and saves lives', 'Long-term effects are still unknown'],
        ['Higher crop yields could reduce hunger', 'Reduces genetic variety in crops and animals'],
        ['Fewer pesticides needed', 'Big companies can control seed supply'],
        ['Could reduce animal testing (bioprinting)', 'Religious and ethical objections to "playing God"'],
      ],
    ),
    tip('In a Criterion D essay about GM or cloning, say which use you are discussing. Making insulin and cloning humans are very different arguments.'),
  ]),

  ...scienceSkills({
    hypothesisExample: 'Biology example hypothesis: "If the temperature increases from 20 °C to 40 °C, the rate of amylase activity will increase, because the enzyme and starch molecules have more kinetic energy and collide more often. Above about 40 °C the rate will fall because the active site will be denatured."',
    variablesExample: 'For a photosynthesis experiment with pondweed: independent = distance of the lamp (10, 20, 30, 40, 50 cm); dependent = bubbles of oxygen per minute (or better, volume of gas in a syringe); control = temperature (heat shield), the same piece of pondweed, CO₂ (add the same amount of sodium hydrogencarbonate), and room lights off.',
    dExample: 'Biology example: "Evaluate the use of biological washing powders." Explain how protease and lipase break down protein and fat stains (lock and key, lower temperatures needed). Then weigh up the benefits (lower energy use, better cleaning) against problems (skin allergies, enzymes denatured in hot washes), and finish with a judgement.',
  }),
]
