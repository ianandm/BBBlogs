export type StoryHotspot = {
  x: number
  y: number
  label: string
  detail: string
}

export type StoryChapter = {
  id: string
  numeral: string
  shortTitle: string
  title: string
  mood: string
  image: string
  alt: string
  epigraph: string
  summary: string
  paragraphs: string[]
  hotspots: StoryHotspot[]
  scriptureNote?: {
    title: string
    body: string
  }
}

export type StoryCharacter = {
  name: string
  role: string
  image: string
  position: string
  description: string
  visualCue: string
}

export type StoryAllegory = {
  icon: string
  title: string
  text: string
}

export type StoryQuizQuestion = {
  image: string
  alt: string
  question: string
  options: string[]
  answerIndex: number
  explanation: string
}

const IMG = '/stories/krishna-dhenukasura'

export const COVER_IMAGE = `${IMG}/cover.jpg`

export const CHAPTERS: StoryChapter[] = [
  {
    id: 'ch1',
    numeral: 'I',
    shortTitle: 'Vrindavana',
    title: 'The Song of Vrindavana',
    mood: 'Golden Morning · Journey',
    image: `${IMG}/ch1.jpg`,
    alt: 'Young Krishna playing his bamboo flute beside elder brother Balarama, four cheerful cowherd friends, and white calves walking along the lotus-filled Yamuna riverbank toward distant tall palm trees.',
    epigraph: '“Along the sweet banks of the Yamuna, the melody of Krishna’s flute called every cowherd heart to adventure.”',
    summary: 'Krishna, Balarama, and their cowherd friends set out on a sunlit morning beside the Yamuna toward the distant palm grove.',
    paragraphs: [
      'One radiant morning in Vrindavana, young Krishna walked along the blossoming banks of the Yamuna, weaving bright notes on his bamboo flute. At his side strode his fair, broad-shouldered elder brother Balarama, while four laughing cowherd friends and garlanded white calves trotted happily behind them.',
      'Parakeets darted across the saffron sky and peacocks stepped through the wildflowers. Far across the sunlit bend rose a towering emerald wall of palmyra palm trees—the mysterious forest of Talavana, whose sweetness no villager dared approach.',
    ],
    hotspots: [
      {
        x: 40,
        y: 44,
        label: 'Krishna & the Bamboo Flute',
        detail: 'Known by his dusky sky-blue complexion, peacock feather crown, and golden-yellow silk dhoti, young Krishna leads the morning walk with music that delights birds, calves, and friends alike.',
      },
      {
        x: 50,
        y: 46,
        label: 'Balarama, the Elder Brother',
        detail: 'Fair and luminous in royal blue silk, Balarama walks calmly beside Krishna. Wherever the two brothers wander together, they balance playful grace with fearless strength.',
      },
      {
        x: 69,
        y: 44,
        label: 'The Cowherd Friends',
        detail: 'Carrying rustic herding sticks and bright cloth turbans, Krishna’s closest companions—led by eager Sridama and Subala—turn every chore in the pasture into a festival.',
      },
      {
        x: 84,
        y: 23,
        label: 'Talavana on the Horizon',
        detail: 'Look far to the upper right: those unusually tall fan-leaved palmyra trees mark Talavana, the forbidden forest of fragrant ripe palm fruits.',
      },
      {
        x: 18,
        y: 68,
        label: 'The Lotus-Filled Yamuna',
        detail: 'Pink lotuses, herons, and kadamba blossoms frame the sacred river of Vrindavana, showing how peaceful the countryside feels before the adventure begins.',
      },
    ],
  },
  {
    id: 'ch2',
    numeral: 'II',
    shortTitle: 'The Grove',
    title: 'The Forbidden Forest of Sweet Fruits',
    mood: 'Sunbeams & Shadow · Mystery',
    image: `${IMG}/ch2.jpg`,
    alt: 'At the edge of the towering Talavana palm forest, cowherd friend Sridama points upward at heavy clusters of dark-purple ripe palm fruits while smiling Krishna and calm Balarama listen.',
    epigraph: '“A sweet fragrance drifted through the tall palms—yet fear kept everyone standing outside the shadows.”',
    summary: 'Sridama points to the irresistible clusters of ripe tala fruits hanging high in Talavana, guarded by a terrifying demon.',
    paragraphs: [
      'When they reached the edge of Talavana, the warm breeze carried a scent like honeyed nectar. Sridama pointed excitedly upward: massive clusters of dark, glossy ripe tala fruits weighed down the soaring fan-palm crowns, while tiny yellow birds fluttered around them.',
      '“Look how delicious they are!” Sridama cried eagerly. “Yet nobody in Vrindavana can taste even a single fruit—because a wicked demon named Dhenukasura hides inside those shadows in the shape of a giant wild donkey, chasing away every person and animal!” Krishna exchanged a quiet, knowing smile with Balarama.',
    ],
    hotspots: [
      {
        x: 17,
        y: 25,
        label: 'Heavy Clusters of Tala Fruits',
        detail: 'Palmyra (tala) fruits ripen high above the forest floor into glossy dark-purple and golden globes prized for their sweet fragrant pulp—impossible to reach without help.',
      },
      {
        x: 55,
        y: 48,
        label: 'Sridama’s Plea',
        detail: 'Full of childlike longing, Krishna’s friend Sridama points toward the treetops, asking the two brothers to make the forest safe so everyone may enjoy the fruits.',
      },
      {
        x: 65,
        y: 52,
        label: 'Krishna’s Knowing Smile',
        detail: 'Notice how calm and amused Krishna looks—his flute tucked gently at his waist, ready to listen with love to his friends’ wish and turn danger into joy.',
      },
      {
        x: 83,
        y: 38,
        label: 'The Deep Shadowed Grove',
        detail: 'Behind the sunlit edge, the painter darkens the deeper palms into cool indigo shadows, subtly foreshadowing the hidden demon Dhenukasura lurking within.',
      },
    ],
  },
  {
    id: 'ch3',
    numeral: 'III',
    shortTitle: 'Palms',
    title: 'Thunder in the Palm Grove',
    mood: 'Playful Strength · Action',
    image: `${IMG}/ch3.jpg`,
    alt: 'Inside Talavana, mighty Balarama grips and shakes a massive palmyra palm tree trunk so dozens of ripe dark-purple tala fruits rain down while Krishna watches with delight and cowherd boys catch fruits in scarves.',
    epigraph: '“With a single joyful shake, the giant palms rained dark sweetness down like a summer monsoon.”',
    summary: 'Balarama boldly shakes the giant palm trees until ripe tala fruits rain down in swirling arcs for the delighted cowherd boys.',
    paragraphs: [
      'Unfazed by warnings, the brothers stepped right into the sunlit clearing. Mighty Balarama wrapped his arms firmly around the thick trunk of a towering palm and shook it with playful, earth-trembling force—like a gentle giant ringing a great wooden bell.',
      'Leaves hissed, wind spiraled through the fronds, and dozens of heavy dark-purple fruits tumbled through golden shafts of sunlight! The cowherd boys cheered and stretched their cloth scarves wide to catch the falling feast, while Krishna raised a joyful hand from the left.',
    ],
    hotspots: [
      {
        x: 59,
        y: 51,
        label: 'Balarama’s Immense Strength',
        detail: 'Notice the painter’s curved wind lines sweeping across the upper fronds—showing that Balarama shakes a towering tree effortlessly, with a bright smile on his face.',
      },
      {
        x: 52,
        y: 34,
        label: 'A Monsoon of Tala Fruits',
        detail: 'Falling in dynamic curved arcs, the heavy ripe fruits thud onto the forest floor—making the deep booming sound that is about to wake the forest’s angry guardian!',
      },
      {
        x: 21,
        y: 44,
        label: 'Krishna Cheers Them On',
        detail: 'Raising his hand playfully on the left, Krishna delights in his elder brother’s strength and the laughter of all his friends across the clearing.',
      },
      {
        x: 79,
        y: 66,
        label: 'Scarves Raised to Catch',
        detail: 'Look at the boys’ outstretched white and cream shawls—every friend leaps in to gather the fallen harvest before a shadow rushes from the trees.',
      },
    ],
  },
  {
    id: 'ch4',
    numeral: 'IV',
    shortTitle: 'Demon',
    title: 'The Demon of Talavana Awakens',
    mood: 'Dust & Thunder · Suspense',
    image: `${IMG}/ch4.jpg`,
    alt: 'The monstrous giant donkey-demon Dhenukasura bursts out of dark dust clouds rearing fiercely with blazing eyes while cowherd boys scatter behind trees and Krishna and Balarama stand fearless.',
    epigraph: '“The ground trembled beneath furious hooves as Dhenukasura thundered out of the gloom.”',
    summary: 'Hearing the fruits crash down, the fierce giant donkey-demon Dhenukasura charges out in billowing dust—yet the brothers stand utterly calm.',
    paragraphs: [
      'The heavy thudding of fallen fruits echoed deep into the dark palms and roused Dhenukasura. Bursting through swirling clouds of amber dust came the ferocious asura in the body of a monstrous wild donkey—taller than a warhorse, with fiery eyes, bared teeth, and hooves hammering the earth.',
      'Startled cowherd boys scrambled behind palm trunks to stay safe. Yet right in the center of the clearing, young Krishna and Balarama did not take a single step backward. Radiant and serene, they faced the charging beast without a trace of fear.',
    ],
    hotspots: [
      {
        x: 63,
        y: 34,
        label: 'Dhenukasura’s Blazing Gaze',
        detail: 'Towering far above the boys, the demon Dhenukasura rears with fiery amber eyes and bared teeth—trying to scare everyone away from the sweet grove with sheer fury.',
      },
      {
        x: 79,
        y: 77,
        label: 'Thunderous Hooves & Dust',
        detail: 'Swirling amber clouds billow upward where the giant demon’s hooves hammer the forest earth, emphasizing the contrast between rage and divine stillness.',
      },
      {
        x: 12,
        y: 57,
        label: 'Friends Peek from Shelter',
        detail: 'Gripping their herding sticks behind the tall palm trunks, the cowherd boys watch anxiously as the brothers step forward to protect them.',
      },
      {
        x: 31,
        y: 55,
        label: 'Utterly Fearless Brothers',
        detail: 'Notice Krishna’s serene smile and Balarama’s calm posture—neither boy takes a single step back before the charging giant.',
      },
    ],
  },
  {
    id: 'ch5',
    numeral: 'V',
    shortTitle: 'The Whirl',
    title: 'Seized by the Hind Legs',
    mood: 'Golden Whirlwind · Climax',
    image: `${IMG}/ch5.jpg`,
    alt: 'Mighty Balarama plants his feet firmly and seizes the giant roaring dark-charcoal donkey-demon Dhenukasura by both hind legs, whirling him high through a glowing golden wind arc while Krishna stands calmly blessing the triumph.',
    epigraph: '“Like a mighty whirl of sunlight, the great beast was lifted skyward off the trembling earth.”',
    summary: 'As Dhenukasura kicks furiously, Balarama seizes both hind legs and whirls the massive demon high in a luminous golden arc.',
    paragraphs: [
      'Snorting with rage, Dhenukasura swung around and lashed out with both hind hooves straight at Balarama’s chest. In a heartbeat, faster than lightning, Balarama planted both feet firmly in the dust and caught the giant demon by both hind legs!',
      'With effortless, smiling strength, he lifted the massive beast off the ground and whirled him around in a breathtaking golden arc—dust, palm fronds, and roaring wind spinning together like a bright wheel against the amber sky. Beside him, Krishna stood serene and luminous, raising his hand to bless the decisive moment.',
    ],
    hotspots: [
      {
        x: 58,
        y: 52,
        label: 'The Decisive Grip',
        detail: 'In classic Sanskrit scripture, Balarama swiftly catches Dhenukasura’s attacking hind legs—turning the demon’s own violent kick into the very handle of his defeat.',
      },
      {
        x: 44,
        y: 28,
        label: 'Dhenukasura Lifted Aloft',
        detail: 'Suspended high in midair, the fearsome guardian of Talavana suddenly loses all power, kicking harmlessly against the open twilight sky.',
      },
      {
        x: 72,
        y: 36,
        label: 'Rings of Golden Wind',
        detail: 'The painter encircles the action with concentric golden arcs and flying palm fronds, a traditional miniature-painting device expressing unstoppable speed and divine energy.',
      },
      {
        x: 24,
        y: 50,
        label: 'Krishna’s Calm Presence',
        detail: 'Resting one hand casually on his hip and raising the other in reassurance, Krishna watches over the triumph with effortless grace.',
      },
    ],
    scriptureNote: {
      title: 'Scriptural Note: Who Subdues Dhenukasura?',
      body: 'In the Shrimad Bhagavatam (10.15) and Vishnu Purana, Balarama performs the iconic act of catching Dhenukasura by his hind legs and hurling him into the palm treetops, while Krishna stands ready beside him and fights the rest of the rushing demon herd alongside his brother. Because the episode belongs to Krishna’s Vrindavana pastimes—and many folk songs call it “Krishna killing Dhenukasura”—devotees celebrate both brothers together as one protective force.',
    },
  },
  {
    id: 'ch6',
    numeral: 'VI',
    shortTitle: 'Treetops',
    title: 'Hurled into the Treetops',
    mood: 'Crimson Dusk · Victory',
    image: `${IMG}/ch6.jpg`,
    alt: 'Under a blazing saffron-crimson dusk sky, Dhenukasura is hurled high through bending palmyra palm crowns showering dark purple fruits while below, Krishna leaps gracefully alongside Balarama to confront the charging wild donkey herd.',
    epigraph: '“The demon crashed into the high crowns—and when his fierce herd charged, both brothers met them together.”',
    summary: 'Flung high into the palm crowns, Dhenukasura falls defeated; when his wild herd rushes forward, Krishna and Balarama turn them back side by side.',
    paragraphs: [
      'With one tremendous sweep, Balarama hurled Dhenukasura soaring into the very top of the tallest palmyra palm! The great trunk bowed dramatically under the impact, showering ripe dark-purple fruits and golden dust across the crimson dusk sky. The giant demon’s reign over Talavana was broken at last.',
      'Seeing their leader fall, a herd of furious wild donkey-demons thundered out of the grove in a cloud of dust. Instantly, Krishna sprang forward with buoyant, fearless grace beside stalwart Balarama—working together in flawless harmony until the entire fierce herd was driven away and defeated, freeing the forest forever.',
    ],
    hotspots: [
      {
        x: 70,
        y: 31,
        label: 'Crashing Through the Canopy',
        detail: 'Sent flying into the high palm crowns, Dhenukasura bends the towering trees like grass—echoing the famous verse describing the palms swaying one after another.',
      },
      {
        x: 53,
        y: 28,
        label: 'Shower of Freed Fruits',
        detail: 'As the bending palm shakes vigorously, fresh clusters of dark-purple tala fruits burst loose—symbolizing abundance finally unlocked for everyone.',
      },
      {
        x: 68,
        y: 72,
        label: 'The Charging Demon Herd',
        detail: 'Dhenukasura was not alone: his kinsmen rush out through the swirling dust to avenge him, setting up the final test for both young heroes.',
      },
      {
        x: 29,
        y: 56,
        label: 'Krishna & Balarama Side by Side',
        detail: 'Here the painting highlights Krishna actively leaping into the battle alongside Balarama—showing how grace, agility, and strength unite to defeat the entire herd.',
      },
    ],
    scriptureNote: {
      title: 'Scriptural Note: Together Against the Herd',
      body: 'The Shrimad Bhagavatam (10.15.36–39) specifically praises how, after Balarama toppled Dhenukasura, both Krishna and Balarama swiftly grabbed the charging companion demons by their hind legs and cast them into the palms—making this truly a shared triumph of both brothers.',
    },
  },
  {
    id: 'ch7',
    numeral: 'VII',
    shortTitle: 'Feast',
    title: 'Sweetness Restored to Vrindavana',
    mood: 'Rose-Gold Sunset · Peace',
    image: `${IMG}/ch7.jpg`,
    alt: 'At golden sunset inside the peaceful sunlit Talavana forest, Krishna and Balarama sit smiling among wildflowers sharing sweet ripe tala fruits with Sridama and laughing cowherd friends while white cows graze and petals drift downward.',
    epigraph: '“Where fear once kept the grove locked in shadow, laughter and sweet fruit filled the evening air.”',
    summary: 'Freed from fear, Talavana welcomes everyone—Krishna, Balarama, and their friends feast on ripe sweet fruits as golden blessings drift from the sky.',
    paragraphs: [
      'When the last cloud of dust settled, Talavana felt completely transformed. Warm rose-gold sunset light poured between the towering palms, and the once-frightening shadows glowed soft and welcoming.',
      'Seated together on the emerald grass amid blooming wildflowers, Krishna and Balarama shared baskets of sweet, honeyed tala fruits with Sridama and every laughing cowherd boy. Gentle white cows grazed peacefully nearby, cranes glided homeward across the painted sky, and delicate celestial petals drifted down like silent blessings over Vrindavana.',
    ],
    hotspots: [
      {
        x: 52,
        y: 50,
        label: 'Krishna Shares the Fruit',
        detail: 'Holding his flute in one hand and lifting a sweet golden tala fruit in the other, Krishna turns the whole grove into an intimate celebration with his friends.',
      },
      {
        x: 42,
        y: 49,
        label: 'Balarama’s Warm Rest',
        detail: 'Glowing softly at Krishna’s side after shaking the palms and subduing the demon, Balarama rests happily among the companions he protected.',
      },
      {
        x: 46,
        y: 80,
        label: 'Feast on Banana Leaves',
        detail: 'Heaps of ripe tala fruits sit neatly on fresh green banana leaves, freely enjoyed by every boy in the circle—generosity triumphing over selfish fear.',
      },
      {
        x: 54,
        y: 24,
        label: 'Drifting Petals & Cranes',
        detail: 'Rose-pink celestial petals drift softly across the sunset sky while white cranes soar homeward, marking peace restored across all of Vrindavana.',
      },
      {
        x: 11,
        y: 58,
        label: 'Peaceful Cows & Calves',
        detail: 'Even the gentle cows and calves stand calm and unafraid beside the palms—a sign that Talavana is now safe for everyone.',
      },
    ],
  },
]

export const CHARACTERS: StoryCharacter[] = [
  {
    name: 'Shri Krishna',
    role: 'Hero · Flute & Grace',
    image: `${IMG}/cover.jpg`,
    position: '58% 36%',
    description: 'The beloved dark-blue boy of Vrindavana whose flute draws hearts together. Calm, clever, and endlessly loving toward his friends, he turns danger into a joyful pastime.',
    visualCue: 'Look for dusky sky-blue skin, a bright peacock feather tucked in a golden crown, a saffron-yellow silk dhoti, and his wooden bamboo flute.',
  },
  {
    name: 'Balarama',
    role: 'Hero · Elder Brother',
    image: `${IMG}/ch5.jpg`,
    position: '66% 52%',
    description: 'Krishna’s devoted elder brother, blessed with boundless strength and a radiant smile. He shakes the towering palms and delivers the iconic throw that defeats Dhenukasura.',
    visualCue: 'Look for fair glowing skin, curly dark hair with a gold crown or headband, and a flowing royal indigo-blue silk dhoti.',
  },
  {
    name: 'Sridama & Cowherd Friends',
    role: 'Companions of Vrindavana',
    image: `${IMG}/ch2.jpg`,
    position: '56% 50%',
    description: 'Energetic, warm-hearted friends who roam the pastures with Krishna and Balarama. Sridama’s innocent longing for the ripe tala fruits sets the whole adventure in motion.',
    visualCue: 'Dressed in rustic orange, crimson, and earth-toned dhotis, often carrying herding sticks, pointing upward, or stretching scarves to catch falling fruit.',
  },
  {
    name: 'Dhenukasura',
    role: 'Guardian Demon of Talavana',
    image: `${IMG}/ch4.jpg`,
    position: '70% 34%',
    description: 'A ferocious asura who took the form of a colossal wild donkey to guard Talavana selfishly, keeping frightened villagers and cows away from its sweet fruit.',
    visualCue: 'Towering dark-charcoal wild donkey silhouette, blazing amber eyes, flaring nostrils, and heavy kicking hooves surrounded by dust.',
  },
  {
    name: 'Talavana & Tala Fruits',
    role: 'Sacred Setting & Symbol',
    image: `${IMG}/ch2.jpg`,
    position: '22% 28%',
    description: 'The lush forest of towering palmyra palms laden with fragrant, glossy dark-purple fruits—representing pure sweetness guarded behind layers of stubborn fear.',
    visualCue: 'Extremely tall fan-leaved palm trunks bearing heavy drooping bunches of round dark-violet and amber fruits near the crown.',
  },
]

export const ALLEGORIES: StoryAllegory[] = [
  {
    icon: '🌫',
    title: 'Blind Ignorance & Stubbornness',
    text: 'In the Bhakti tradition, Dhenukasura represents heavy-hearted ignorance (tamas) and stubborn pride—like a beast carrying treasures without ever tasting their sweetness, while keeping everyone else away.',
  },
  {
    icon: '⚡',
    title: 'Strength Guided by Grace',
    text: 'Balarama embodies fearless spiritual strength, while Krishna embodies wisdom and loving joy. Together, they show that real courage is steady, calm, and always used to protect others.',
  },
  {
    icon: '🍇',
    title: 'Sweetness Shared by All',
    text: 'The ripe tala fruits symbolize inner bliss and divine knowledge. Once fear and selfishness are cleared away, the grove becomes open, welcoming, and joyful for the entire community.',
  },
]

export const QUIZ_QUESTIONS: StoryQuizQuestion[] = [
  {
    image: `${IMG}/ch2.jpg`,
    alt: 'Sridama pointing up at clusters of dark-purple tala fruits',
    question: 'Which sweet fruits made Talavana so famous—and so tempting to Krishna’s friends?',
    options: [
      'Ripe palmyra palm (tala) fruits',
      'Golden riverside mangoes',
      'Wild Himalayan apples',
      'Red pomegranate blossoms',
    ],
    answerIndex: 0,
    explanation: 'Talavana literally means “Forest of Palms,” famous for its heavy clusters of fragrant dark-purple ripe tala fruits.',
  },
  {
    image: `${IMG}/ch3.jpg`,
    alt: 'Balarama shaking a towering palm tree',
    question: 'How did the brothers get the fruits down from the very top of the tall palm trees?',
    options: [
      'They built tall bamboo ladders',
      'Balarama joyfully shook the trunks until fruits rained down',
      'They asked peacocks to peck the stems loose',
      'They waited for a midnight rainstorm',
    ],
    answerIndex: 1,
    explanation: 'Balarama wrapped his strong arms around the towering trunks and shook them so vigorously that ripe fruits showered down into the boys’ scarves.',
  },
  {
    image: `${IMG}/ch5.jpg`,
    alt: 'Balarama gripping Dhenukasura by both hind legs',
    question: 'In what creature’s form did the demon Dhenukasura attack the forest clearing?',
    options: [
      'A giant river crocodile',
      'A blazing forest serpent',
      'A colossal ferocious wild donkey',
      'A horned mountain bison',
    ],
    answerIndex: 2,
    explanation: 'Dhenukasura appeared as a huge, terrifying wild donkey who kicked violently at anyone entering Talavana.',
  },
  {
    image: `${IMG}/ch6.jpg`,
    alt: 'Dhenukasura crashing into the high palm treetops while Krishna and Balarama face the herd',
    question: 'According to the Shrimad Bhagavatam, what happened when Dhenukasura’s fierce herd rushed in?',
    options: [
      'The brothers hid inside the Yamuna river',
      'Krishna and Balarama fought side by side to defeat the entire herd',
      'Sridama scared the herd away with a drum',
      'The herd quietly shared fruits with the cows',
    ],
    answerIndex: 1,
    explanation: 'After Balarama hurled Dhenukasura into the palm crowns, both Krishna and Balarama swiftly confronted and defeated the charging herd together.',
  },
  {
    image: `${IMG}/ch7.jpg`,
    alt: 'Peaceful sunset feast beneath the palm trees of Talavana',
    question: 'What deeper lesson do traditional storytellers draw from freeing Talavana?',
    options: [
      'Always travel alone in deep forests',
      'Strength should be used to hoard treasures',
      'When ignorance and fear are cleared, joy can be shared by everyone',
      'Palm trees only grow along sandy beaches',
    ],
    answerIndex: 2,
    explanation: 'Dhenukasura symbolizes stubborn ignorance blocking the sweet fruit of joy; once removed through courage and grace, everyone feasts together in peace.',
  },
]
