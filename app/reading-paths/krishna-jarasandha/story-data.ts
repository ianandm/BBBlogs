import type { PictorialStoryConfig } from '@/app/components/PictorialStory'

const IMG = '/stories/krishna-jarasandha'

export const JARASANDHA_STORY: PictorialStoryConfig = {
  coverImage: `${IMG}/cover.jpg`,
  coverAlt:
    'Three disguised heroes—Kṛṣṇa holding a slender green twig, towering Bhīma, and poised Arjuna—looking over the lamp-lit five-hilled fortress city of Girivraja at golden dusk.',
  sanskritEpigraph: 'महाभारतम् · सभापर्व · जरासन्धवध',
  epigraphCaption: 'Inspired by the Mahābhārata (vedabase.io/en/library/mbk/)',
  coverTitleLines: ['The Fall of Jarāsandha'],
  coverSubtitle:
    'How Kṛṣṇa outwitted the undefeated tyrant of Magadha—guiding Bhīma with a single silent gesture to split a twig and set eighty-six captive kings free.',
  galleryTitle: 'Storyboard of Girivraja',
  gallerySubtitle:
    'Follow Kṛṣṇa’s masterplan from the council hall of Indraprastha to the final dawn of freedom over Magadha.',
  charactersSubtitle:
    'Spot every hero, rival, disguise, and telling clue across the seven illuminated paintings.',
  wisdomTitle: 'The Genius Behind the Victory',
  wisdomSubtitle:
    'Why Kṛṣṇa chose disguise, patience, and one silent green twig over a massive army.',
  traditionTitle: 'Reading Across Vedabase Sources',
  traditionCols: [
    {
      heading: 'Mahābhārata (Sabhā Parva · mbk)',
      body: 'In Kṛṣṇa Dharma’s retelling on Vedabase, Kṛṣṇa leads Bhīma and Arjuna into Girivraja disguised as snātaka brāhmaṇas, challenges Jarāsandha to choose one warrior, and watches the fierce wrestling duel rage for fourteen days and nights before silently splitting a blade of grass to reveal Jarāsandha’s fatal secret.',
    },
    {
      heading: 'Śrīmad-Bhāgavatam (10.72) & Kṛṣṇa Book',
      body: 'In Śrīla Prabhupāda’s Śrīmad-Bhāgavatam and Kṛṣṇa Book, the bare-handed duel continues day and night for twenty-seven to twenty-eight days before Bhīma tears Jarāsandha in half after Kṛṣṇa splits a twig and tosses the pieces in opposite directions—immediately freeing the captive kings and crowning Sahadeva.',
    },
  ],
  sourceUrl: 'https://vedabase.io/en/library/mbk/',
  sourceLabel: 'Mahābhārata — Vedabase Library (mbk)',
  perfectScoreMsg: 'Master strategist! You spotted every clue in Kṛṣṇa’s plan at Girivraja.',
  goodScoreMsg: 'Well observed! You caught the heart of Kṛṣṇa’s wisdom and Bhīma’s strength.',
  lowScoreMsg: 'A fine beginning! Revisit the palace and arena paintings to spot every secret hint.',
  chapters: [
    {
      id: 'j1',
      numeral: 'I',
      shortTitle: 'Council',
      title: 'The Council at Indraprastha',
      mood: 'Golden Morning · Strategy',
      image: `${IMG}/ch1.jpg`,
      alt: 'Inside the sunlit marble hall of Indraprastha, dusky sky-blue Kṛṣṇa points to an unrolled parchment map of a five-hilled fortress city while King Yudhiṣṭhira, Bhīma, Arjuna, Nakula, and Sahadeva listen intently.',
      epigraph: '“A mighty army would spill rivers of innocent blood; three brave hearts and wisdom can free a kingdom.”',
      summary:
        'When King Yudhiṣṭhira wishes to perform the Rājasūya sacrifice, Kṛṣṇa points to the real obstacle on the map: ruthless Jarāsandha of Magadha.',
      paragraphs: [
        'In the marble halls of Indraprastha, King Yudhiṣṭhira longed to celebrate the great Rājasūya sacrifice—a gathering uniting all righteous kings in peace. Kṛṣṇa laid out a calm, honest truth: no king could truly rule in dharma while Jarāsandha of Magadha held conquered monarchs captive behind the five hills of Girivraja.',
        'Yet Kṛṣṇa refused to march an army into a bloody war. Unrolling a painted map before the five Pāṇḍava brothers, he whispered a daring plan: he, Bhīma, and Arjuna would go alone—disguised as simple traveling brāhmaṇas—and settle the tyrant’s fate face to face.',
      ],
      hotspots: [
        {
          x: 35,
          y: 42,
          label: 'Kṛṣṇa’s Masterplan',
          detail: 'Rather than risking thousands of soldiers against Jarāsandha’s fortress, Kṛṣṇa pairs Bhīma’s strength and Arjuna’s courage with his own quiet strategy.',
        },
        {
          x: 50,
          y: 74,
          label: 'Map of the Five Hills',
          detail: 'Girivraja, capital of Magadha, stood ringed by five steep hills—a natural fortress almost impossible for an invading army to storm.',
        },
        {
          x: 20,
          y: 48,
          label: 'King Yudhiṣṭhira',
          detail: 'Ever committed to dharma, the eldest Pāṇḍava worries for his brothers’ safety, yet trusts Kṛṣṇa’s flawless judgment completely.',
        },
        {
          x: 52,
          y: 46,
          label: 'Eager Bhīma',
          detail: 'Strongest of all the brothers, Bhīma leans forward immediately—sensing that the coming battle will test his bare-handed power to the limit.',
        },
        {
          x: 69,
          y: 50,
          label: 'Arjuna & the Twins',
          detail: 'Peerless archer Arjuna sits ready beside Nakula and Sahadeva; Kṛṣṇa chooses Bhīma and Arjuna to accompany him on the secret mission.',
        },
      ],
    },
    {
      id: 'j2',
      numeral: 'II',
      shortTitle: 'Girivraja',
      title: 'Three Brāhmaṇas Enter Girivraja',
      mood: 'Mountain Dusk · Disguise',
      image: `${IMG}/ch2.jpg`,
      alt: 'At amber-and-indigo dusk on the steep rocky ridge of Chaityaka mountain, disguised Kṛṣṇa leads while muscular Bhīma topples a massive carved stone pillar monument and Arjuna strides behind above the lamp-lit citadel of Girivraja.',
      epigraph: '“Not by the front gate like suppliants, but over the sacred peak like lions in humble robes.”',
      summary:
        'Dressed as snātaka brāhmaṇas, Kṛṣṇa, Bhīma, and Arjuna climb the rugged ridge of Chaityaka, topple a hilltop monument, and enter the walled city.',
      paragraphs: [
        'Swapping royal crowns and armor for simple cream-and-saffron brāhmaṇa robes, sacred threads, and marigold garlands, the three heroes crossed rivers and forests toward Magadha. Instead of entering politely through the guarded gate, Kṛṣṇa led them straight up the steep face of Chaityaka—the proudest peak guarding Girivraja.',
        'At the summit, with a bold thunder of bare-handed might, Bhīma shoved over a massive carved victory pillar revered by Jarāsandha’s court. Pebbles tumbled into the misty valley as the three strangers descended into the lamp-lit citadel—announcing, without a single word, that destiny had arrived.',
      ],
      hotspots: [
        {
          x: 39,
          y: 34,
          label: 'Toppling the Victory Pillar',
          detail: 'Breaking the prized mountain monument on Chaityaka was a deliberate sign of fearless defiance—ensuring Jarāsandha would take these unusual visitors seriously.',
        },
        {
          x: 55,
          y: 58,
          label: 'Kṛṣṇa Leads in Disguise',
          detail: 'Wearing only humble robes and garlands, Kṛṣṇa still walks with the effortless poise of a monarch who already sees the end of the story.',
        },
        {
          x: 85,
          y: 76,
          label: 'Lamp-Lit Girivraja Below',
          detail: 'Beneath them glows the thick-walled capital of Magadha, where dozens of defeated kings awaited rescue in Jarāsandha’s dungeons.',
        },
        {
          x: 79,
          y: 26,
          label: 'The Five Protective Peaks',
          detail: 'Notice the jagged mountain ridges crowned with flying banners—the legendary natural fortifications around Jarāsandha’s throne.',
        },
      ],
    },
    {
      id: 'j3',
      numeral: 'III',
      shortTitle: 'Midnight',
      title: 'Midnight at the Palace',
      mood: 'Torchlight & Stars · Suspense',
      image: `${IMG}/ch3.jpg`,
      alt: 'In a torchlit sandstone audience hall at midnight beneath a starry crescent moon, suspicious King Jarasandha leans forward from his jade throne inspecting calm disguised Kṛṣṇa, broad Bhīma, and bowstring-marked Arjuna.',
      epigraph: '“Simple cloth may cloak a shoulder—yet a bowstring leaves its signature upon a warrior’s arm.”',
      summary:
        'Following a silent vow until midnight, the three guests meet Jarāsandha—whose sharp eyes immediately spot the marks of royal warriors.',
      paragraphs: [
        'Because Jarāsandha proudly honored wandering priests at night, Kṛṣṇa timed their audience cleanly. Observing the brāhmaṇas’ vow of silence until midnight, the three stood serenely in the torchlit hall while flickering oil lamps cast long shadows across the crimson carpets.',
        'Jarāsandha rose uneasily from his dark-jade throne. Priests did not stride with shoulders like stone gates, nor carry faint calluses etched deep into their forearms from endless years of drawing mighty bows! Narrowing his eyes, the suspicious monarch demanded to know who they truly were.',
      ],
      hotspots: [
        {
          x: 26,
          y: 36,
          label: 'Jarāsandha’s Suspicion',
          detail: 'An undefeated veteran of countless battles, Jarāsandha notices instantly that these three “priests” look far too regal and powerful to be ordinary mendicants.',
        },
        {
          x: 63,
          y: 46,
          label: 'Composure Under Scrutiny',
          detail: 'Notice Kṛṣṇa’s gentle folded hands and unshakeable half-smile—waiting for the exact moment to reveal their true identity.',
        },
        {
          x: 83,
          y: 52,
          label: 'Marks of the Bowstring',
          detail: 'Look closely at Arjuna’s bare forearm: faint weathered scars from pulling the mighty bow Gāṇḍīva gave away his warrior heritage.',
        },
        {
          x: 81,
          y: 23,
          label: 'Midnight Hour',
          detail: 'Framed between carved arches, the crescent moon and starry peacock sky mark the hour when Jarāsandha traditionally greeted honored guests.',
        },
      ],
    },
    {
      id: 'j4',
      numeral: 'IV',
      shortTitle: 'Challenge',
      title: 'The Royal Challenge',
      mood: 'Fire & Pride · Confrontation',
      image: `${IMG}/ch4.jpg`,
      alt: 'Radiant blue Kṛṣṇa extends an open hand introducing Bhīma and Arjuna as furious King Jarāsandha leaps up from his throne pointing directly at Bhīma before stunned guards.',
      epigraph: '“Choose any one of us to face you in single combat—your pride will select the very weapon of your fall.”',
      summary:
        'Throwing off the disguise, Kṛṣṇa challenges Jarāsandha to single combat against any one of the three—knowing his pride will choose Bhīma.',
      paragraphs: [
        'At midnight, Kṛṣṇa broke the silence with calm, ringing majesty. Casting aside his humble shawl, he revealed their names—Kṛṣṇa, Bhīma, and Arjuna—and denounced the cruelty of imprisoning helpless kings. Instead of a war, Kṛṣṇa offered a fair kṣatriya duel: “Release the kings, or fight any one of us right now!”',
        'That choice was Kṛṣṇa’s subtle trap. Too proud to fight young Arjuna or risk confronting Kṛṣṇa—who had defeated his armies seventeen times before—Jarāsandha surged up from his throne and pointed straight at towering Bhīma, eager to test his legendary strength in wrestling.',
      ],
      hotspots: [
        {
          x: 24,
          y: 48,
          label: 'The Offer of Choice',
          detail: 'By letting Jarāsandha choose his own opponent, Kṛṣṇa ensured the honor-bound king walked straight into a wrestling match with the mighty son of Vāyu.',
        },
        {
          x: 67,
          y: 36,
          label: 'Pride Chooses Bhīma',
          detail: 'Scorning disguise yet craving glory, Jarāsandha points straight at Bhīma—eager to crush the famously strong Pāṇḍava with his bare hands.',
        },
        {
          x: 36,
          y: 46,
          label: 'Bhīma Steps Forward',
          detail: 'With steel-steady resolve, Bhīma accepts the challenge silently—knowing he carries the hopes of dozens of captive kings on his shoulders.',
        },
        {
          x: 43,
          y: 47,
          label: 'Arjuna Stands Ready',
          detail: 'Bow strung and calm at his brother’s side, Arjuna guards the honor of the duel so no Magadhan guard dares interfere.',
        },
      ],
    },
    {
      id: 'j5',
      numeral: 'V',
      shortTitle: 'The Duel',
      title: 'The Endless Wrestling Match',
      mood: 'Sun & Moon · Endurance',
      image: `${IMG}/ch5.jpg`,
      alt: 'Inside a circular sandstone arena before awestruck crowds, muscular Bhīma and towering King Jarāsandha grapple fiercely amidst swirling dust while both a golden sun and a starry crescent moon shine above the five hills.',
      epigraph: '“Day melted into night and dawn flared again—yet every time he fell, the tyrant rose unbroken.”',
      summary:
        'Bhīma and Jarāsandha clash day and night without rest; whenever Bhīma seems to win, Jarāsandha mysteriously springs back with renewed strength.',
      paragraphs: [
        'In the sunlit sandstone arena of Girivraja, the two titans locked shoulders like crashing elephants. Bones creaked, dust billowed in spiraling clouds, and awestruck crowds packed every balcony as day surrendered to starlight—and starlight melted back into dawn.',
        'Again and again Bhīma hurled Jarāsandha against the earth, yet by a dark secret woven into his very birth, the king’s frame refused to stay broken! Growing weary after relentless days of struggle, Bhīma glanced desperately toward the one person who knew every hidden truth of the universe.',
      ],
      hotspots: [
        {
          x: 50,
          y: 14,
          label: 'Sun & Moon Together',
          detail: 'The painter shows both blazing sunlight and starry night above the five hills—a poetic miniature-art way to tell you the duel raged continuously for days and nights.',
        },
        {
          x: 50,
          y: 48,
          label: 'Equally Matched Titans',
          detail: 'Jarāsandha had once been born in two lifeless halves and fused together by a rākṣasī named Jarā—giving him eerie resilience against ordinary blows.',
        },
        {
          x: 50,
          y: 77,
          label: 'Unrelenting Power',
          detail: 'Swirling wind arcs and golden dust around their ankles emphasize days of thunderous bare-handed malla-yuddha grappling.',
        },
        {
          x: 18,
          y: 48,
          label: 'Awestruck Citizens',
          detail: 'Crowds watch in breathless hush as Magadha’s undefeated ruler faces the first opponent able to match him grip for grip.',
        },
      ],
      scriptureNote: {
        title: 'Scriptural Note: How Long Did the Duel Last?',
        body: 'In the Mahābhārata (Sabhā Parva / vedabase.io/en/library/mbk/), Bhīma and Jarāsandha wrestle continuously for fourteen days and nights. In Śrīmad-Bhāgavatam (10.72) and Kṛṣṇa Book (Ch. 16), the match continues for twenty-seven to twenty-eight days before Kṛṣṇa gives the decisive signal.',
      },
    },
    {
      id: 'j6',
      numeral: 'VI',
      shortTitle: 'Split Twig',
      title: 'Kṛṣṇa’s Silent Secret',
      mood: 'Golden Insight · Masterstroke',
      image: `${IMG}/ch6.jpg`,
      alt: 'In the foreground left beside attentive Arjuna, sky-blue Kṛṣṇa splits a glowing green twig cleanly down the middle with both hands, while across the dusty arena Bhīma glances back in sudden brilliant realization.',
      epigraph: '“He who was joined as two could only be ended as two—apart, never to meet again.”',
      summary:
        'Catching Bhīma’s weary gaze, Kṛṣṇa silently splits a slender green twig in half and casts the pieces in opposite directions—unlocking the secret.',
      paragraphs: [
        'Watching from the edge of the ring, Kṛṣṇa saw fatigue shadowing Bhīma’s brow. Without uttering a single word that could break the rules of a fair duel, Kṛṣṇa picked up a slender green twig, looked straight into Bhīma’s eyes, split the stalk cleanly lengthwise down the middle—and flicked the two halves apart in opposite directions!',
        'Lightning struck Bhīma’s mind! Remembering the secret of Jarāsandha’s birth—two halves once fused together by the demoness Jarā—Bhīma surged back with roaring power. He threw Jarāsandha down, tore him cleanly in two, and cast each half in opposite directions so they could never reunite.',
      ],
      hotspots: [
        {
          x: 42,
          y: 43,
          label: 'The Glowing Split Twig',
          detail: 'This single silent gesture is the turning point of the entire epic episode: split down the center, and thrown in opposite directions so the halves cannot merge again.',
        },
        {
          x: 31,
          y: 40,
          label: 'Kṛṣṇa’s Silent Wisdom',
          detail: 'Notice Kṛṣṇa never touches a weapon—yet one serene movement of his fingers completes the entire strategy he began back in Indraprastha.',
        },
        {
          x: 17,
          y: 46,
          label: 'Arjuna Watches in Awe',
          detail: 'Even the greatest archer understands at that instant that Kṛṣṇa’s mind sees deeper than any arrow could ever fly.',
        },
        {
          x: 68,
          y: 42,
          label: 'Bhīma Catches the Signal',
          detail: 'Mid-circle against his fierce opponent, Bhīma glances back over his shoulder—his widening eyes capturing the exact instant doubt turns to triumph.',
        },
      ],
      scriptureNote: {
        title: 'Why Opposite Directions Mattered',
        body: 'King Bṛhadratha’s two queens each bore half a child after sharing a magical fruit. Discarded outside the palace, the halves were accidentally pressed together by a rākṣasī named Jarā—creating Jarā-sandha (“joined by Jarā”). Casting the two halves apart reversed the very magic that gave him life.',
      },
    },
    {
      id: 'j7',
      numeral: 'VII',
      shortTitle: 'Freedom',
      title: 'Freedom for Magadha',
      mood: 'Apricot Dawn · Justice',
      image: `${IMG}/ch7.jpg`,
      alt: 'At golden-apricot dawn in the flower-strewn courtyard of Girivraja, sky-blue Kṛṣṇa gently crowns kneeling young Sahadeva while smiling Bhīma holds his mace, Arjuna stands with his bow, freed kings fold their palms, and white doves rise skyward.',
      epigraph: '“True victory does not seize a crown in pride—it lifts the burden from the fearful and restores dharma.”',
      summary:
        'Kṛṣṇa crowns Jarāsandha’s noble son Sahadeva as the new king of Magadha and sets every imprisoned monarch free to return home in peace.',
      paragraphs: [
        'At golden dawn, the heavy iron doors of Girivraja swung wide open. One by one, the imprisoned kings stepped blinking into the fresh morning air—falling to their knees with folded palms, grateful tears glistening as they beheld Kṛṣṇa, Bhīma, and Arjuna.',
        'Rather than claiming Magadha’s wealth for himself, Kṛṣṇa gently placed the golden crown upon Jarāsandha’s humble, virtuous son, Sahadeva. Marigold petals drifted softly across the sunlit courtyard as white doves rose above the five peaceful hills—proving that true power exists only to protect.',
      ],
      hotspots: [
        {
          x: 55,
          y: 53,
          label: 'Crowning Sahadeva',
          detail: 'In true kṣatriya dharma, Kṛṣṇa shows no vengeance toward the tyrant’s innocent son—honoring Sahadeva as Magadha’s rightful, righteous king.',
        },
        {
          x: 34,
          y: 45,
          label: 'Bhīma & Arjuna Triumphant',
          detail: 'Smiling calmly beside Kṛṣṇa, Bhīma rests his mighty mace while Arjuna keeps watch—their daring mission accomplished without shedding the blood of an army.',
        },
        {
          x: 10,
          y: 58,
          label: 'Freed Kings of Bharat',
          detail: 'Standing in renewed royal silks with palms joined in gratitude, the released monarchs later pledged peaceful alliance for Yudhiṣṭhira’s Rājasūya sacrifice.',
        },
        {
          x: 68,
          y: 22,
          label: 'Peace Over the Five Hills',
          detail: 'Soaring white doves and falling marigold petals mirror the calm restored to Magadha—echoing the blessings painted over Vrindavana when Talavana was freed.',
        },
      ],
    },
  ],
  characters: [
    {
      name: 'Śrī Kṛṣṇa',
      role: 'Architect of Dharma',
      image: `${IMG}/ch6.jpg`,
      position: '33% 42%',
      description:
        'Without lifting a single weapon inside Girivraja, Kṛṣṇa designs the entire mission—choosing disguise, timing the challenge, and giving Bhīma the one silent clue that breaks an invincible foe.',
      visualCue:
        'Dusky sky-blue skin, peacock feather crown in the council and finale, humble cream-saffron robes during the disguise, and serene knowing eyes.',
    },
    {
      name: 'Bhīmasena',
      role: 'Champion of Strength',
      image: `${IMG}/ch5.jpg`,
      position: '42% 42%',
      description:
        'Mighty son of the wind-god Vāyu, Bhīma topples the hilltop pillar, endures endless days and nights of wrestling, and translates Kṛṣṇa’s split-twig hint into unstoppable victory.',
      visualCue:
        'Broad muscular frame, vermilion-gold wrestler’s dhoti, tied dark hair, and fierce determination paired with deep devotion to Kṛṣṇa.',
    },
    {
      name: 'Arjuna',
      role: 'Watchful Protector',
      image: `${IMG}/ch3.jpg`,
      position: '82% 44%',
      description:
        'Peerless archer whose steady calm guards the brothers’ flank from Indraprastha to the arena of Magadha. The faint bowstring marks on his arm reveal his royal warrior identity.',
      visualCue:
        'Athletic build, royal blue-teal shawl, bow and quiver when out of disguise, and keen alert gaze watching every movement.',
    },
    {
      name: 'King Jarāsandha',
      role: 'Tyrant of Magadha',
      image: `${IMG}/ch4.jpg`,
      position: '71% 35%',
      description:
        'Born in two halves fused by the rākṣasī Jarā, he conquered kings through fierce might and kept them imprisoned in Girivraja—until his own pride chose Bhīma as his duel opponent.',
      visualCue:
        'Imposing bronze frame, thick mustache, tall iron-gold crown, maroon royal silks, and fierce commanding posture.',
    },
    {
      name: 'Prince Sahadeva',
      role: 'Rightful Heir of Magadha',
      image: `${IMG}/ch7.jpg`,
      position: '58% 58%',
      description:
        'Jarāsandha’s gentle, honorable son whom Kṛṣṇa immediately crowns as Magadha’s new ruler—showing that true justice replaces tyranny with compassion and stability.',
      visualCue:
        'Kneeling humbly in luminous white-and-gold royal robes with folded palms as Kṛṣṇa places the jeweled crown upon his head.',
    },
  ],
  allegories: [
    {
      icon: '🌿',
      title: 'Wisdom Over Brute Force',
      text: 'Even legendary strength alone could not defeat Jarāsandha—Bhīma struggled relentlessly until Kṛṣṇa’s quiet insight turned raw power into precision.',
    },
    {
      icon: '⚔️',
      title: 'Protecting the Innocent',
      text: 'By entering Magadha as three rather than marching a massive army, Kṛṣṇa spared thousands of ordinary soldiers’ lives and targeted only the tyrant holding dharma hostage.',
    },
    {
      icon: '👑',
      title: 'Victory Without Vengeance',
      text: 'The moment tyranny fell, Kṛṣṇa crowned Jarāsandha’s virtuous son Sahadeva and freed every captive king—replacing fear with lasting peace and fairness.',
    },
  ],
  quizQuestions: [
    {
      image: `${IMG}/ch2.jpg`,
      alt: 'Three disguised heroes overlooking Girivraja on the mountain ridge',
      question: 'In what disguise did Kṛṣṇa, Bhīma, and Arjuna enter Jarāsandha’s fortress city of Girivraja?',
      options: [
        'Traveling merchants selling silk',
        'Snātaka brāhmaṇas in simple robes',
        'Royal messengers from Hastināpura',
        'Wandering flute musicians',
      ],
      answerIndex: 1,
      explanation:
        'Because Jarāsandha proudly honored brāhmaṇas who visited at night, Kṛṣṇa chose brāhmaṇa robes so they could reach the king directly without fighting an army.',
    },
    {
      image: `${IMG}/ch3.jpg`,
      alt: 'King Jarāsandha inspecting the three disguised guests at midnight',
      question: 'What subtle clue made Jarāsandha suspect his “priestly” guests were really mighty warriors?',
      options: [
        'They carried golden swords beneath their shawls',
        'Their mighty shoulders and bowstring scars on their arms',
        'They arrived riding armored elephants',
        'They demanded tribute coins immediately',
      ],
      answerIndex: 1,
      explanation:
        'Jarāsandha noticed their powerful bearing, flower garlands, and the faint calluses etched into their arms from drawing great bows.',
    },
    {
      image: `${IMG}/ch4.jpg`,
      alt: 'Jarāsandha pointing directly at Bhīma in the palace court',
      question: 'How did Kṛṣṇa ensure Bhīma—not an army—would fight Jarāsandha?',
      options: [
        'He offered Jarāsandha his choice of any one of the three heroes',
        'He bribed the royal guards to step aside',
        'He cast a spell making Jarāsandha forget his weapons',
        'He challenged Jarāsandha to an archery contest',
      ],
      answerIndex: 0,
      explanation:
        'Kṛṣṇa calmly invited the proud king to choose one opponent. Too proud for anything less than a test of brute strength, Jarāsandha pointed straight at Bhīma.',
    },
    {
      image: `${IMG}/ch6.jpg`,
      alt: 'Kṛṣṇa splitting a green twig lengthwise while Bhīma watches from the arena',
      question: 'What silent signal did Kṛṣṇa give Bhīma to reveal how to defeat Jarāsandha?',
      options: [
        'He nodded toward the palace exit gate',
        'He snapped a wooden bow across his knee',
        'He split a green twig in half and cast the pieces apart',
        'He rang a brass temple bell twice',
      ],
      answerIndex: 2,
      explanation:
        'Because Jarāsandha had been fused from two halves by the rākṣasī Jarā, splitting a twig and throwing the halves in opposite directions showed Bhīma exactly how to end him.',
    },
    {
      image: `${IMG}/ch7.jpg`,
      alt: 'Kṛṣṇa crowning young Sahadeva among freed kings at dawn',
      question: 'Who did Kṛṣṇa place on the throne of Magadha after freeing the captive kings?',
      options: [
        'Bhīmasena took the throne for himself',
        'Jarāsandha’s honorable son, Sahadeva',
        'The eldest freed prisoner from the north',
        'A council of five Magadhan generals',
      ],
      answerIndex: 1,
      explanation:
        'Showing true justice without vengeance, Kṛṣṇa immediately crowned Jarāsandha’s virtuous son Sahadeva and released every imprisoned monarch.',
    },
  ],
}
