export const scenarios = [
  {
    id: 'pollution',
    icon: '🏭',
    title: 'Pollution',
    subtitle: 'The Silent Killer',
    color: '#ff6b35',
    colorRgb: '255, 107, 53',
    gradient: 'linear-gradient(135deg, #ff6b35, #ff3d00)',
    description:
      'Industrial waste and toxic emissions are poisoning our air, water, and soil at unprecedented rates. Without intervention, the world faces a catastrophic decline in livable environments.',
    stats: [
      { value: '9M+', label: 'Premature deaths annually from pollution' },
      { value: '91%', label: 'Of world population breathes polluted air' },
      { value: '14B', label: 'Pounds of trash dumped in oceans yearly' },
    ],
    consequences: [
      'Smog-filled cities with toxic air quality',
      'Contaminated water bodies and dead ocean zones',
      'Declining human health and rising disease rates',
      'Collapse of marine ecosystems',
    ],
    prompt:
      'A dystopian industrial city in the year 2100, choked by dense layers of toxic smog and chemical haze. Massive abandoned factories with crumbling smokestacks belch dark acrid smoke into an orange-gray sky. Rivers flow with thick contaminated sludge glowing with chemical runoff. The ground is littered with industrial waste and rusted metal debris. Dead leafless trees line cracked toxic streets. Abandoned vehicles corroded by acid rain. A haunting post-apocalyptic atmosphere with no signs of life. Hyper-realistic environmental disaster scene.',
    loadingMessages: [
      'Simulating industrial emission patterns...',
      'Modeling atmospheric contamination spread...',
      'Generating toxic waste accumulation zones...',
      'Rendering smog-filled urban decay...',
      'Applying acid rain corrosion effects...',
      'Finalizing dystopian pollution landscape...',
    ],
  },
  {
    id: 'sea-level-rise',
    icon: '🌊',
    title: 'Sea Level Rise',
    subtitle: 'The Rising Tide',
    color: '#0077b6',
    colorRgb: '0, 119, 182',
    gradient: 'linear-gradient(135deg, #0077b6, #023e8a)',
    description:
      'Melting ice caps and thermal expansion are causing ocean levels to rise dramatically. Coastal cities face imminent submersion, displacing billions and erasing infrastructure.',
    stats: [
      { value: '3.6mm', label: 'Sea level rise per year (accelerating)' },
      { value: '680M', label: 'People living in low-lying coastal zones' },
      { value: '$14T', label: 'In coastal assets at risk by 2100' },
    ],
    consequences: [
      'Flooded coastal megacities and submerged infrastructure',
      'Mass displacement of climate refugees',
      'Destruction of freshwater supplies by saltwater intrusion',
      'Shrinking landmass and loss of island nations',
    ],
    prompt:
      'A once-thriving coastal metropolis now half-submerged under murky rising ocean waters in the year 2100. Tall skyscrapers and apartment buildings partially underwater, with waves lapping at upper floors. Boats and makeshift rafts navigate between flooded buildings. Submerged highways, bridges, and overpasses visible beneath the waterline. A vast endless gray ocean stretches where neighborhoods once existed. Overcast stormy sky with dark clouds. Debris floating on the water surface. Abandoned vehicles partially visible underwater. A haunting, melancholic post-apocalyptic flooded cityscape. Hyper-realistic climate disaster.',
    loadingMessages: [
      'Calculating polar ice melt trajectories...',
      'Modeling ocean thermal expansion...',
      'Simulating coastal flooding patterns...',
      'Submerging urban infrastructure...',
      'Generating climate refugee displacement...',
      'Finalizing drowned cityscape...',
    ],
  },
  {
    id: 'deforestation',
    icon: '🌲',
    title: 'Deforestation',
    subtitle: 'The Vanishing Lungs',
    color: '#2d6a4f',
    colorRgb: '45, 106, 79',
    gradient: 'linear-gradient(135deg, #2d6a4f, #1b4332)',
    description:
      'Massive clear-cutting of forests is destroying Earth\'s lungs. Without trees, CO₂ levels skyrocket, biodiversity collapses, and soil erosion renders landscapes uninhabitable.',
    stats: [
      { value: '10M', label: 'Hectares of forest lost every year' },
      { value: '80%', label: 'Of terrestrial biodiversity lives in forests' },
      { value: '15%', label: 'Of global emissions from deforestation' },
    ],
    consequences: [
      'Total loss of ancient forests and wildlife habitats',
      'Massive soil erosion and desertification',
      'Skyrocketing atmospheric CO₂ levels',
      'Complete collapse of terrestrial ecosystems',
    ],
    prompt:
      'A vast desolate barren wasteland in the year 2100 where ancient magnificent forests once thrived. An endless horizon of rotting tree stumps and dry cracked earth stretching in all directions. Deep erosion gullies carved into exposed soil. Massive dust storms swirling on the distant horizon. A few skeletal dead trees with bare branches stand as monuments to what was lost. No wildlife, no greenery, complete ecological collapse. Abandoned rusted logging equipment and machinery scattered across the landscape. Pale washed-out sky with oppressive heat haze. A devastating monument to environmental destruction. Hyper-realistic deforestation aftermath.',
    loadingMessages: [
      'Modeling forest canopy removal patterns...',
      'Simulating soil erosion and desertification...',
      'Calculating biodiversity collapse rates...',
      'Generating barren wasteland terrain...',
      'Applying dust storm atmospheric effects...',
      'Finalizing deforested landscape...',
    ],
  },
];
