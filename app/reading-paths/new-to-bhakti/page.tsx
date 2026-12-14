'use client'

import Link from 'next/link'
import { startTransition, useEffect, useState } from 'react'

type Lesson = {
  week: number
  suggestedTitle: string
  chapters: { title: string; url: string }[]
  summary: string
  keyTakeaways: string[]
  vocabulary: { term: string; definition: string }[]
  reflectionQuestions: string[]
  quiz: { question: string; answer: string }[]
  moralValues: string[]
  suggestedCategory: string
  editorialWarnings: string[]
}

const bookTitle = 'The Science of Self-Realization'
const bookURL = 'https://vedabase.io/en/library/ssr/'

const lessons: Lesson[] = [
  {
    week: 1,
    suggestedTitle: 'The Self, Life’s Purpose, and a Guide for Learning',
    chapters: [
      { title: 'Introduction', url: `${bookURL}introduction/` },
      { title: 'Chapter 1: Learning the Science of the Soul', url: `${bookURL}1/` },
      { title: 'Chapter 2: Choosing a Spiritual Master', url: `${bookURL}2/` },
    ],
    summary: String.raw`# The Science of the Soul: Discovering Krishna and Finding a Genuine Spiritual Master

  ## Introduction: Who Are We Really?
  Have you ever looked in a mirror and wondered, “Who am I, really?” Am I just my body, my name, my family, or the clothes I wear? What happens to me when my body grows old? Why do people experience happiness and sadness? Is there a purpose to our lives beyond studying, earning money, and becoming successful?

  These are important questions that people have asked for thousands of years. According to the Vedic scriptures, including the Bhagavad-gita and Srimad-Bhagavatam, the answers begin with understanding the difference between our temporary body and our eternal self, the soul.

  The two teachings presented in these documents explain the science of the soul, our relationship with Krishna, the importance of devotional service, and the role of a genuine spiritual master. Together, they teach us how to understand our true identity and make our lives meaningful.

  ## 1. We Are Souls, Not Just Bodies
  Imagine that you are wearing your favorite shirt. If you change your shirt, do you become a different person? Of course not! Your shirt may change, but you remain the same person.

  The Vedic teachings explain that our body is like a shirt, while our real identity is the eternal soul within it.

  Our bodies change throughout our lives. We begin as babies, grow into children, become adults, and eventually grow old. Yet we continue to feel that we are the same person inside, even though our bodies look different.

  According to the Bhagavad-gita, the soul is eternal. It does not perish when the body dies. The body is temporary, but the soul continues its journey.

  Understanding this difference is the beginning of spiritual education. Schools teach us about mathematics, science, history, and language. These subjects are useful, but spiritual knowledge helps us answer an even deeper question: Who am I, and what is the purpose of my life?

  The Vedic scriptures teach that we are spiritual beings, not merely physical bodies. Our nationality, appearance, age, and possessions describe aspects of our temporary lives, but they do not describe our complete spiritual identity.

  Key point: You are an eternal soul living in a temporary body. Understanding this is the first step toward spiritual wisdom.

  ## 2. Krishna Is the Supreme Father of All Living Beings
  If we are souls, where do we come from? The Vedic teachings explain that Krishna, the Supreme Personality of Godhead, is the original source of all living beings.

  Just as children have a relationship with their parents, every living being has an eternal relationship with Krishna. We are described as His parts and parcels, which means that we belong to Him and share a spiritual connection with Him.

  Consider the human body. The hands, feet, eyes, and ears are different parts, but they all belong to the same body. When the different parts cooperate for the well-being of the whole body, the body functions properly.

  Similarly, the Vedic teachings explain that all living beings are connected to Krishna. We may look different, speak different languages, and live in different countries, but our spiritual connection with Him is shared.

  We naturally like to care for others. We serve our parents, help our friends, look after our pets, and contribute to our communities. The teachings explain that serving is a natural part of our nature.

  However, we may sometimes feel dissatisfied even after working hard to please others. The scriptures compare this situation to watering the leaves of a tree without watering its roots. The leaves may receive some water, but the tree will not flourish as well as it would if its roots were watered.

  In the same way, the teachings explain that serving Krishna, the original source of all living beings, helps us understand how to serve others in harmony with our spiritual nature.

  This does not mean that we should neglect our families or friends. Rather, devotional service teaches us to care for others while remembering our relationship with Krishna.

  Key point: Krishna is the Supreme Father, and all living beings are spiritually connected to Him.

  ## 3. What Is the Purpose of Human Life?
  People work hard to obtain food, comfortable homes, good education, money, and other necessities. These things can be important, but are they the only purpose of life?

  Think about a student who spends all day decorating a schoolbag but never uses it to carry books to school. The bag may look beautiful, but its main purpose is being forgotten.

  The first document uses a similar idea to explain human life. Our bodies are valuable because they provide us with an opportunity to learn, grow, understand spiritual knowledge, and develop our relationship with Krishna.

  Human life gives us the ability to ask questions, make thoughtful decisions, and seek answers about our existence.

  According to the Vedic teachings, the highest purpose of human life is to understand our spiritual identity and revive our loving relationship with Krishna.

  This does not mean we should stop studying, working, or helping our families. Instead, we can perform these activities responsibly while remembering that our lives have a spiritual purpose.

  We can study sincerely, speak truthfully, help someone who is struggling, care for animals, and use our talents to benefit others. When these activities are performed with devotion and a desire to please Krishna, they can become part of our spiritual journey.

  The scriptures also teach that material possessions and achievements cannot provide permanent happiness. A new toy may make us happy for a while, but eventually we may want another one. Our bodies also experience difficulties, such as illness and aging.

  Spiritual knowledge encourages us to look beyond temporary pleasures and discover a deeper form of happiness.

  Key point: Human life is a precious opportunity to develop spiritual knowledge, love Krishna, and serve others with devotion.

  ## 4. What Is Reincarnation?
  Have you ever wondered what happens after death?

  According to the Vedic scriptures, the soul does not cease to exist when the body dies. Instead, the soul continues its journey and receives another body according to the laws described in the scriptures. This process is called reincarnation.

  The Bhagavad-gita compares the soul's journey through different bodies to a person changing clothes. When old clothes are no longer useful, a person changes into new ones. Similarly, the body changes, but the soul continues to exist.

  The first document explains that the soul has passed through many changes of bodily existence and that human life offers a special opportunity for spiritual progress.

  Imagine receiving a ticket to visit a wonderful place. Would you spend the entire journey sleeping without ever looking outside? You would miss the opportunity to see what makes the journey special!

  In the same way, the Vedic teachings encourage us not to waste human life simply chasing temporary pleasures. We should use our time to develop wisdom and devotion.

  The ultimate spiritual goal described in these teachings is to return to Krishna's spiritual abode, where the soul can experience eternal spiritual life.

  Key point: According to the Vedic teachings, the soul is eternal, and human life provides an opportunity to make spiritual progress.

  ## 5. How Can We Awaken Our Love for Krishna?
  If our relationship with Krishna is eternal, why do we sometimes forget Him?

  The teachings explain that our original spiritual consciousness can become covered by material desires, distractions, and misunderstandings.

  Srila Prabhupada compares our consciousness to clear water. Water is naturally transparent, but mud can make it appear dirty. When the mud is removed, the water becomes clear again.

  Similarly, Krishna consciousness is described as our original spiritual consciousness, which can be awakened through the proper spiritual process.

  One important practice is chanting the Hare Krishna maha-mantra:

  Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare
  Hare Rama, Hare Rama, Rama Rama, Hare Hare

  The word Hare addresses the Lord's spiritual energy, while Krishna and Rama refer to the Supreme Lord. The mantra is a prayer asking Krishna to engage us in His service.

  Chanting helps us remember Krishna and turn our attention toward Him. It can be practiced at home, at a temple, individually, or with other devotees.

  Another important practice is hearing about Krishna through the Vedic scriptures and learning from people who sincerely follow their teachings.

  We can also develop Krishna consciousness through devotional activities, such as offering prayers, singing devotional songs, reading spiritual books, and helping others.

  For children, these practices can begin simply. You might chant for a few minutes each day, listen to a story about Krishna, or say a prayer before beginning an activity.

  The goal is not merely to repeat words mechanically. It is to develop a sincere desire to remember Krishna and strengthen our loving relationship with Him.

  Key point: Chanting Hare Krishna, hearing spiritual knowledge, and practicing devotional service help awaken our dormant love for Krishna.

  ## 6. What Does It Mean to Love God?
  What is the difference between doing something because we expect a reward and doing something because we genuinely love someone?

  Suppose you help a friend only because you expect a gift. If the gift never comes, you might stop helping. But if you help because you care about your friend, your kindness does not depend on receiving a reward.

  The second document explains that genuine devotion is based on love rather than personal profit.

  Similarly, we should not think of Krishna merely as someone who gives us everything we want. The teachings encourage us to develop a loving relationship with Him because He is the Supreme Lord and our eternal well-wisher.

  A child may love a parent not because the parent gives presents every day but because of the loving relationship they share. In a similar way, devotional service encourages us to serve Krishna with affection and sincerity.

  This love can influence how we treat everyone around us. We can become more patient with our siblings, more respectful toward our parents and teachers, and more compassionate toward animals.

  The Vedic teachings also encourage us to look beyond external differences. People may have different appearances, backgrounds, and abilities, but the spiritual perspective reminds us that all living beings deserve to be treated with care and respect.

  Key point: Real devotion means serving Krishna out of love, not simply asking Him for material rewards.

  ## 7. Who Is a Spiritual Master, or Guru?
  Learning something new is often easier when we have a good teacher.

  A mathematics teacher helps us understand numbers. A music teacher guides us as we learn an instrument. A science teacher helps us understand the world around us.

  Similarly, the Vedic scriptures explain that a genuine spiritual master, called a guru, guides students in understanding spiritual knowledge and their relationship with Krishna.

  The second document compares spiritual ignorance to darkness. Imagine walking through an unfamiliar room without any light. You might stumble over furniture because you cannot see where you are going.

  When someone turns on a light, you can see the room more clearly and understand where to go.

  A genuine spiritual master helps a sincere student move from spiritual ignorance toward spiritual understanding.

  The scriptures teach that spiritual knowledge should be learned from a qualified teacher who understands the Vedic teachings and follows the authentic tradition of spiritual teachers.

  A genuine guru does not invent a new message simply to become famous. According to these documents, the guru faithfully explains the teachings of Krishna and the previous spiritual masters.

  The guru's role is to help students understand spiritual life, practice devotion, and develop love for God.

  The documents also explain that a spiritual master is respected because he serves as a representative of Krishna. However, a genuine guru does not claim to be God Himself.

  Just as a messenger delivers a message from another person, the spiritual master transmits spiritual knowledge rather than replacing its original source.

  Key point: A genuine guru is a qualified spiritual teacher who guides students according to authentic spiritual teachings and helps them develop love for Krishna.

  ## 8. How Can We Recognize a Genuine Spiritual Master?
  Not everyone who claims to be a spiritual teacher is necessarily qualified to guide others. The second document warns that some people may use spiritual teachings to gain money, fame, or power.

  How, then, can we recognize a genuine spiritual master?

  First, a genuine guru teaches according to authentic scriptures rather than inventing teachings to attract followers. The guru respects the teachings of Krishna and the established tradition of spiritual knowledge.

  Second, a genuine guru is sincerely interested in spiritual life. The guru's purpose is to help people understand God and develop devotion, not simply to become wealthy or famous.

  Third, a genuine guru does not claim to be God or promise that people can become God through a quick trick. Instead, the guru teaches that we are eternal souls who can develop our relationship with Krishna through the proper spiritual process.

  Fourth, a genuine guru encourages sincere learning and spiritual practice. Just as becoming a doctor requires years of study and training, developing spiritual understanding requires seriousness, patience, and effort.

  Finally, the documents emphasize that students should examine a teacher carefully before accepting that person as their spiritual master. A spiritual relationship should not be established merely because a teacher is fashionable, impressive, or popular.

  The student should be willing to learn sincerely, ask appropriate questions, and follow sound spiritual guidance. The teacher should also be qualified to guide the student.

  Key point: Choose a spiritual teacher carefully. Look for genuine scriptural knowledge, sincere devotion, humility, and a commitment to guiding others toward Krishna.

  ## 9. How Should We Learn from a Spiritual Master?
  The Bhagavad-gita describes three important elements in approaching a spiritual teacher: humility, sincere questions, and service.

  Humility means recognizing that we do not know everything. Even intelligent students need teachers because there is always more to learn.

  Sincere questions help us understand difficult subjects. We should not be afraid to ask questions when we are confused. A good student asks respectfully because the goal is to understand the truth.

  Service means putting our learning into practice. If a teacher explains the importance of honesty, we should try to become more honest. If we learn that compassion is important, we should try to become kinder.

  Simply memorizing spiritual teachings is not enough. We should allow those teachings to improve our character and actions.

  For example, if we learn that all living beings are spiritually connected to Krishna, we can try to avoid hurting others unnecessarily. If we learn the importance of truthfulness, we can tell the truth even when doing so is difficult.

  A genuine spiritual teacher helps us apply spiritual knowledge to everyday life.

  Key point: Learn with humility, ask sincere questions, and put spiritual knowledge into practice through your actions.

  ## 10. Putting These Teachings into Practice
  Spiritual life does not have to begin with complicated activities. Children can begin with small, meaningful steps.

  Here are five ways to practice these teachings:

  1. Remember Krishna every day. Spend a few minutes chanting the Hare Krishna maha-mantra or offering a sincere prayer.
  2. Read spiritual stories. Learn about Krishna's activities and the teachings of the Bhagavad-gita and Srimad-Bhagavatam.
  3. Practice kindness. Help your parents, respect your teachers, care for animals, and be friendly toward others.
  4. Develop good habits. Try to be truthful, patient, responsible, and willing to learn from your mistakes.
  5. Seek authentic guidance. Learn from trustworthy, qualified spiritual teachers who explain the scriptures faithfully and encourage sincere devotional practice.

  These activities help us connect spiritual understanding with our everyday lives.

  We do not need to wait until we become adults to begin learning about the soul or developing devotion. Childhood is a wonderful time to cultivate good habits and build a strong foundation of spiritual knowledge.

  ## Conclusion: Discover Your True Identity
  The two documents share a central message: human life is a valuable opportunity to understand the eternal soul, revive our relationship with Krishna, and learn how to live with spiritual wisdom.

  The first document explains that we are not merely temporary bodies. We are eternal souls who have a relationship with Krishna, and we can awaken our original spiritual consciousness through chanting, hearing spiritual knowledge, and devotional service.

  The second document explains the importance of a genuine spiritual master who helps us understand these teachings. Such a teacher follows authentic scriptures, represents the teachings of Krishna, and guides students toward spiritual understanding rather than seeking personal fame or profit.

  Together, these teachings remind us that real success is not measured only by how much money we earn, how many possessions we own, or how famous we become. True success also involves developing wisdom, compassion, humility, and love for Krishna.

  Whenever you chant Hare Krishna, learn about the soul, help another person, or sincerely seek spiritual knowledge, you have an opportunity to make spiritual progress.

  Remember these three essential lessons:

  1. Know yourself: You are an eternal soul, not merely your temporary body.
  2. Know your relationship with Krishna: According to the Vedic teachings, Krishna is the Supreme Lord and the source of all living beings. Reviving your loving relationship with Him is the purpose of spiritual life.
  3. Learn from a genuine spiritual master: Seek authentic spiritual knowledge, ask sincere questions, and practice what you learn.

  By following these principles with sincerity and patience, we can gradually develop spiritual understanding and discover a deeper purpose in life.

  The journey begins with a simple but powerful question: “Who am I, and how can I revive my loving relationship with Krishna?”`,
    keyTakeaways: [
      'The book is an anthology; its introduction says readers may explore selections by topic.',
      'Chapter 1 argues that human life should include questions about identity and purpose, not only comfort and daily needs.',
      'Chapter 2 emphasizes careful selection of a teacher, sincere inquiry, and learning from an established teaching tradition.',
      'The examples and conclusions express the author’s Vedic and devotional viewpoint.',
    ],
    vocabulary: [
      { term: 'Self-realization', definition: 'The book’s term for learning about who you are beyond your changing body and roles.' },
      { term: 'Devotional service', definition: 'A practice of serving God with care and dedication, as described by the author.' },
      { term: 'Spiritual teacher', definition: 'A guide who teaches spiritual ideas; the chapter says learners should examine a teacher’s guidance carefully.' },
    ],
    reflectionQuestions: [
      'What is one big question about life that you would like to explore?',
      'How does the tree-root example help explain the author’s point about service?',
      'What are some safe ways to decide whether advice from a teacher or another adult is trustworthy?',
    ],
    quiz: [
      { question: 'What kind of book does the introduction describe?', answer: 'A collection of articles and other selections, including interviews, lectures, essays, and letters.' },
      { question: 'In the tree metaphor in Chapter 1, what does the author compare serving the root to?', answer: 'Serving the source is compared to watering a tree’s roots so the whole tree can benefit.' },
      { question: 'What three qualities of learning from a spiritual teacher are mentioned in Chapter 2?', answer: 'Approaching respectfully, asking sincere questions, and offering service.' },
      { question: 'According to Chapter 2, should a teacher claim to be God?', answer: 'No. The chapter says a genuine teacher represents and transmits the teaching rather than claiming to be God.' },
    ],
    moralValues: ['Curiosity about life’s purpose', 'Humility when learning', 'Careful judgment when choosing a guide'],
    suggestedCategory: 'Self-knowledge and learning',
    editorialWarnings: [
      'Draft for editorial approval only; not published.',
      'The summaries describe the author’s religious teachings and metaphors; they have not been independently fact-checked.',
      'Chapter 2 makes strong judgments about false teachers. Keep the children’s version focused on evaluating advice carefully and asking trusted adults for help.',
    ],
  },
  {
    week: 2,
    suggestedTitle: 'Looking at the Cultural Background',
    chapters: [
      { title: 'Chapter 3: Looking at the Cultural Background', url: `${bookURL}3/` },
      { title: 'Chapter 4: Understanding Kṛṣṇa and Christ', url: `${bookURL}4/` },
    ],
    summary: String.raw`Looking at the Cultural Background

A long time ago in India, there lived a very famous, super-smart teacher named Shankara. Thousands of people listened to him because he knew so much about ancient books and the secrets of the universe. Over time, many of Shankara’s followers started teaching a very specific idea: they said that God doesn't have a real face, a name, or a personality. They believed that God is just an invisible energy, an empty space, or a bright light floating everywhere. Because of this, they told people, "You don't need to pray to Lord Krishna or love Him as a person!"

However, in this chapter, the author (Srila Prabhupada) shows that those followers were totally wrong about what their own teacher believed! To prove it, he shares a beautiful nine-verse poem written by Shankara himself. In this poem, Shankara praises Lord Krishna as a real, wonderful person and celebrates Krishna’s famous guidebook of wisdom, the Bhagavad-gita.

Why Did Shankara Teach About "Invisible Energy" at First?
Before diving into the poem, the author explains a clever secret about Shankara. When Shankara was alive, many people in India believed that the ultimate goal of life was "nothingness" or a giant empty void. If Shankara had immediately told them about a spiritual world full of singing, dancing, cows, and a personal God named Krishna, they wouldn't have understood him at all! They would have thought Krishna was just an ordinary human being with a regular body like ours.

So, Shankara took things step-by-step. First, he taught people to look past the physical world of stuff and toys—he called this temporary world an illusion. He wanted them to understand that God is not made of ordinary dirt, water, or flesh like human bodies are. God’s body is completely spiritual, eternal, and made of pure joy and knowledge. Once Shankara helped people stop thinking of God as an ordinary man, he wrote his poem to reveal the bigger truth: Krishna is the Supreme Teacher of the universe, and loving Him is the best thing anyone can do.

The Pictures in Shankara’s Poem
Shankara’s poem uses colorful word-pictures to help us understand how amazing Krishna and the Bhagavad-gita are:

* The Gita is like sweet, healthy milk: Shankara compares the ancient books of wisdom (called the Upanishads) to a big herd of gentle cows. He says Lord Krishna—who grew up as a cowherd boy—is the one milking the cows. Krishna’s friend Arjuna is like a little calf, and the Bhagavad-gita is the warm, sweet milk of wisdom that comes out. Anyone who wants to grow strong in spirit gets to drink that delicious milk!
* Krishna is a brave boatman: Sometimes, life can feel like trying to swim across a terrifying, stormy river. Shankara describes a massive ancient battle as a giant, dangerous river. The enemy warriors were like steep riverbanks, snapping alligators, deadly sharks, crashing waves, and spinning whirlpools. Even in the middle of all that danger, Arjuna and his brothers made it across safely. Why? Because Lord Krishna was their boatman, steering them safely to the other side!
* Wisdom is like a blooming lotus flower: A great ancient writer named Vyasa collected all these true stories and put them into a giant history book called the Mahabharata. Shankara says Vyasa brightened the lamp of wisdom by filling it with the oil of these stories. He compares the book to a spotless, giant lotus flower floating on the water. The Bhagavad-gita is the irresistibly sweet smell coming from the center of the flower, and wise, happy people are like little bees buzzing around every day to sip the nectar.
* Krishna’s kindness gives superpowers: Shankara bows down to Krishna and calls Him the "wish-fulfilling tree" for anyone who loves Him. In one hand, Krishna holds a wooden staff for guiding cows; in the other hand, He touches His thumb and pointer finger together in a special sign of divine knowledge. Shankara says Krishna is so full of happiness and kindness that when He helps someone, amazing things happen—a person who cannot speak can suddenly give brilliant speeches, and a person who cannot walk can climb right over the tallest mountains!
* Even the gods sing Krishna’s praises: In the final verse of the poem, Shankara reminds us that Krishna isn't just admired by regular people on Earth. Even the powerful beings who run the universe—like Brahma the creator, Indra the king of heaven, and Shiva—sing songs to honor Krishna. Yogis who sit quietly in deep meditation are searching their minds just to catch a glimpse of Him.

Don't Get Trapped by Brainpower Alone!
One of Shankara’s strongest warnings in this chapter is for people who think they can figure out God just by being super smart. Some scholars love to show off by memorizing big dictionary words, arguing about tricky grammar rules, and making up complicated guesses about the universe.

Shankara calls this "word jugglery" and gives a very famous wake-up call: "You intellectual fools, just worship Govinda (Krishna)! Your fancy grammar rules and clever word games will not save you when your time in this world is up!" Studying big words without love in your heart is a waste of time. The real point of all ancient books isn't to win arguments—it's to help us become friends with Krishna.

The Big Lesson: Don't Be Like a Sleepy Owl
At the end of the chapter, the author compares people who ignore Krishna to owls hiding in the dark. Imagine a bright, sunny morning where golden sunlight is shining everywhere, warming up the whole world. While everyone else enjoys the sunshine, an owl squeezes its eyes tight shut and hides in a dark tree hollow because it is afraid of the bright light!

The author explains that people who claim Krishna isn't real—or who twist the Bhagavad-gita to hide Krishna's personality—are acting just like those owls. Shankara tried his best to point his students toward the bright sunshine of Krishna and His teachings. When we open our eyes, read the Bhagavad-gita as it really is, and offer our love and respect to Krishna, we step out of the darkness and find true joy, safety, and wisdom.`,
    keyTakeaways: [
  'Shankara’s poem shows that Krishna can be understood as a real, personal Supreme Person.',
  'The Bhagavad-gita is compared to nourishing wisdom that strengthens the spirit.',
  'Memorizing words or winning arguments is less important than loving and serving Krishna.',
  'Krishna’s teachings guide people from darkness toward joy, safety, and wisdom.',
    ],
    vocabulary: [
  { term: 'Illusion', definition: 'A temporary view that mistakes the physical world for the deepest reality.' },
  { term: 'Upanishads', definition: 'Ancient spiritual books of wisdom discussed in Shankara’s poem.' },
  { term: 'Supreme Person', definition: 'The spiritual being described in this lesson as Krishna, the Supreme Lord.' },
  { term: 'Word jugglery', definition: 'Using clever words and arguments without love or genuine understanding.' },
  { term: 'Bhagavad-gita', definition: 'Krishna’s guidebook of spiritual wisdom, given to Arjuna during the Mahabharata battle.' },
    ],
    reflectionQuestions: [
  'Why does the lesson say that knowledge without love is incomplete?',
  'Which picture in Shankara’s poem helps you understand Krishna or the Bhagavad-gita most clearly?',
  'When can studying big words or memorizing facts become more important than understanding and kindness?',
  'What does the “sleepy owl” picture teach us about being open to spiritual wisdom?',
    ],
    quiz: [
  { question: 'Why did Shankara first teach some people to look beyond the physical world?', answer: 'He wanted them to understand that God is spiritual and not merely an ordinary human body before explaining the personal nature of Krishna.' },
  { question: 'What does Shankara compare the Upanishads, Krishna, Arjuna, and the Bhagavad-gita to?', answer: 'He compares them to cows, a cowherd milking the cows, a calf, and the nourishing milk of wisdom.' },
  { question: 'What is “word jugglery”?', answer: 'It means using clever vocabulary and arguments to display intelligence without developing love or genuine understanding.' },
  { question: 'What is the meaning of the sleepy owl picture?', answer: 'It describes people who avoid spiritual truth by hiding from the “sunlight” of Krishna’s wisdom.' },
  { question: 'According to the summary, what is the real purpose of ancient books?', answer: 'Their purpose is to help people become friends with Krishna and live with wisdom and devotion.' },
    ],
moralValues: ['Love and respect for Krishna', 'Humility instead of intellectual pride', 'Open-minded learning', 'Using wisdom for kindness and spiritual growth'],
suggestedCategory: 'Krishna, the Bhagavad-gita, and spiritual wisdom',
    editorialWarnings: [
      'Draft for editorial approval only; not published.',
      'The summary presents Srila Prabhupada’s interpretation of Shankara’s teachings and should be clearly identified as that viewpoint.',
      'Historical and theological claims in the chapter should be checked independently before publication.',
      'Review age-appropriate wording and imagery for children ages 8–15.',
    ],
  },
  {
    week: 3,
    suggestedTitle: 'Finding Happiness, True Yoga, and a Peaceful World',
    chapters: [
      { title: 'Chapter 5: Practicing Yoga in the Age of Quarrel', url: `${bookURL}5/` },
      { title: 'Chapter 6: Finding the Cure for Today’s Social Ills', url: `${bookURL}6/` },
    ],
    summary: String.raw`Finding Happiness, True Yoga, and a Peaceful World

In Chapters 5 and 6 of The Science of Self-Realization, the author (Srila Prabhupada) explores two big questions that matter to everyone: How do we truly connect with God in a busy, modern world? And how can we fix big problems like crime and unfairness so that everyone can live together in peace?

Written in clear, everyday ideas, these two chapters show that the secret to both personal happiness and a peaceful neighborhood starts right inside our own hearts.

Part 1: Real Yoga and the Best Friend Inside Your Heart (Chapter 5)
When most people today hear the word yoga, they picture someone stretching on a mat, bending into tricky shapes, or doing breathing exercises. While stretching is good exercise, the author explains that real yoga is much deeper than gymnastics!

The word yoga actually means "linking up" with God.

Two Souls Inside You
To explain how yoga works, the author tells us a wonderful secret about who lives inside our bodies. Right inside your heart, there are actually two souls sitting side by side:

1. You (the individual soul): You can only feel what is happening inside your own body. If you stub your toe, you feel it, and you can tell your hand to rub it.
2. God (the Supersoul): God is sitting right next to you in your heart as a loyal best friend and a gentle guide. Unlike us, God is present everywhere at the exact same time—inside every person, every puppy, every bird, and even inside tiny atoms! Just like the sun shines in the sky above everyone's head at once, God is watching over everyone simultaneously.

True yoga means tuning in to that Best Friend inside your heart and connecting your thoughts and actions to His wisdom.

Why Chanting Works Best Today
Thousands of years ago, ancient yogis practiced connecting with God by sitting completely still in quiet forests, controlling their senses, and meditating for thousands of years. Even back then, a brave warrior named Arjuna told Lord Krishna, "This kind of strict meditation is way too hard for me!"

In today's noisy, busy world—which ancient books call the Age of Quarrel—sitting silently in a forest is nearly impossible. Plus, the author warns that some fake teachers claim you can do whatever unhealthy things you want and still succeed at meditation. Real spiritual growth requires cleaning up our habits, especially controlling what we eat and what we say.

So, if strict forest meditation is too hard today, how can anyone succeed at yoga? Around five hundred years ago, a golden teacher named Lord Caitanya showed the world an easy, joyful shortcut. Instead of struggling with difficult exercises, He taught people to practice bhakti-yoga (the yoga of love) simply by singing and chanting the names of God—like the Hare Krishna mantra—and sharing delicious, blessed food.

When you fill your mind with joyful music, good food, and thoughts of God, your senses naturally turn away from bad habits, just like a child who stops playing with broken toys when handed a brand-new bicycle!

Part 2: How to Cure Crime and Build a Peaceful World (Chapter 6)
In Chapter 6, a Chicago police officer named Lieutenant Mozee visits Srila Prabhupada to ask a very serious question: Why is there so much crime in the world, and how can we stop it?

The author gives an answer that surprises the police officer: Punishing people and building more jails will never stop crime on their own. To stop crime, we have to clean people’s hearts.

Why Laws Alone Aren't Enough
Think about someone who steals or hurts others. Do they break the rules because they don't know the law? No! Almost everyone knows that stealing is illegal and that getting caught means going to jail. They still make bad choices because their hearts are "sick" with greed, anger, and selfishness. Putting someone in jail without helping their heart change is like putting a bandage over a splinter without taking the splinter out.

Sharing God's Playground
The police officer agrees that crime happens whenever one person tramples on someone else's rights. The author takes this idea even deeper: Everything in the universe belongs to God.

Imagine a giant playground built by a loving parent for all of their children. Every child has the right to play on the swings, slide down the slides, and share the snacks. Trouble only starts when one kid yells, "This whole playground is MINE!" and pushes everyone else off. In the same way, when people forget that the Earth belongs to God and try to hoard everything for themselves, greed and fighting begin.

Humans vs. Puppies
Why do humans need to learn about God to live peacefully? The author points out a simple difference between people and pets. Both humans and dogs eat, sleep, protect themselves, and raise families. The special superpower that only human beings have is the ability to ask big questions, learn about God, and follow higher rules of kindness and fairness.

If you lock twelve puppies in a small room together, they will eventually start barking, snapping, and fighting over toys because they don't know any better. Similarly, if human beings grow up without ever learning how to love God and respect others, society becomes loud, angry, and unsafe.

A Hospital for the Heart
To fix this problem, the author suggests opening "spiritual hospitals" in every neighborhood—not just in poor areas, and not just in rich areas, because greed and anger can make anyone's heart sick, no matter how much money they have in the bank!

In fact, having too much money can sometimes make it harder to remember God, because wealthy people often start thinking they don't need anyone's help. Whether someone is rich or poor, or whether they are Christian, Muslim, Hindu, or anything else, the cure is the same: learn to truly love God and follow His rules of kindness.

If leaders help communities come together to sing God's names, celebrate together, and share healthy, blessed meals, people’s hearts naturally become cleaner, happier, and more peaceful. When your heart is full of joy and friendship, you don't want to hurt or steal from anyone—you just want to share!`,
    keyTakeaways: [
      'Real yoga is presented as a loving connection with God, not merely physical exercise.',
      'The individual soul and Supersoul are described as being together in the heart.',
      'Chanting God’s names and sharing blessed food are presented as an easy practice for busy modern life.',
      'Punishment may control behavior, but the author argues that crime requires a change in the heart.',
      'Peace begins when people remember that everything belongs to God and learn kindness, fairness, and self-control.',
    ],
    vocabulary: [
      { term: 'Yoga', definition: 'In this lesson, the practice of linking thoughts and actions with God.' },
      { term: 'Individual soul', definition: 'The eternal inner self that experiences life within one particular body.' },
      { term: 'Supersoul', definition: 'The author’s name for God as the inner best friend and guide present within all beings.' },
      { term: 'Bhakti-yoga', definition: 'The yoga of love, practiced through chanting, singing, sharing food, and other acts of devotion.' },
      { term: 'Spiritual hospital', definition: 'A community center for helping people improve their hearts and lives through spiritual learning.' },
    ],
    reflectionQuestions: [
      'How is connecting with God different from only exercising or stretching the body?',
      'Why does the summary describe God as both the Supersoul and a loyal best friend?',
      'How could joyful music, good habits, and kind relationships make it easier to avoid bad choices?',
      'Why might helping someone change their heart matter as much as punishing bad behavior?',
      'What does sharing the playground teach us about ownership, fairness, and respect?',
    ],
    quiz: [
      { question: 'What does real yoga mean in Chapter 5?', answer: 'It means linking our thoughts and actions to God and tuning in to the Supersoul within the heart.' },
      { question: 'Why does the author recommend chanting in the modern age?', answer: 'The author presents bhakti-yoga and chanting as a joyful and practical way to practice in a busy age.' },
      { question: 'Why are jails not enough to stop crime, according to the author?', answer: 'Because he believes greed and selfishness remain in the heart unless people receive spiritual and moral education.' },
      { question: 'What does the playground picture teach?', answer: 'It teaches that people should share God’s creation instead of claiming and hoarding everything for themselves.' },
      { question: 'What is a “spiritual hospital” in this summary?', answer: 'A community center that helps people improve their hearts through spiritual learning and kind practice.' },
    ],
    moralValues: ['Self-discipline', 'Compassion', 'Fairness and sharing', 'Peaceful community', 'Respect for the spiritual nature of every person'],
    suggestedCategory: 'Real yoga, kindness, and peaceful society',
    editorialWarnings: [
      'Draft for editorial approval only; not published.',
      'The lesson presents the author’s devotional explanation of yoga, the Supersoul, chanting, crime, and society.',
      'The summary uses comparisons with puppies, wealth, and crime that should be reviewed for age-appropriate wording and respectful framing.',
      'Religious, sociological, and historical claims in Chapters 5 and 6 have not been independently fact-checked.',
    ],
  },
  {
    week: 4,
    suggestedTitle: 'Discovering Who You Really Are and How to Be Truly Happy',
    chapters: [
      { title: 'Chapter 7: Returning to the Eternal Religion', url: `${bookURL}7/` },
      { title: 'Chapter 8: Reaching Life’s Perfection', url: `${bookURL}8/` },
    ],
    summary: String.raw`Discovering Who You Really Are and How to Be Truly Happy

In Chapters 7 and 8 of The Science of Self-Realization, the author (Srila Prabhupada) shares two big adventures: sailing across the ocean to bring ancient wisdom to a brand-new land, and discovering the secret to wiping away sadness, worry, and confusion.

Written like a guidebook for life, these chapters explain that you are much more than just your physical body—you are an eternal spark of joy connected to God!

Part 1: A Brave Journey and the Secret of the Soul (Chapter 7)
In September 1965, an elderly teacher named Srila Prabhupada arrived in Boston Harbor on a cargo ship after a long, bumpy journey from India. He didn't arrive with pockets full of money or famous friends—he came carrying only boxes of ancient wisdom books and a giant heart full of kindness.

Standing on the ship, he wrote a heartfelt prayer to Lord Krishna. He noticed that people in the modern world were super busy chasing toys, money, and big buildings, thinking those things would make them completely happy. He prayed, "Dear Lord, I am just like a little puppet in Your hands. Please give me the words to help people understand Your message of love so they can find real happiness."

Later, speaking to students and leaders at a university in Africa, he shared the secret of who we really are:

* You are not your clothes—and you are not your body! Imagine wearing a red shirt today and a green jacket tomorrow. When you take off an old coat and put on a new one, you haven't changed—only your outfit has! The author explains that our bodies are just temporary outfits. Inside every living creature—whether a human, a puppy, an elephant, a bird, or even a tiny ant—lives a spirit soul.
* How small is a soul? The soul is tinier than an atom—ancient books say it is one ten-thousandth the size of the tip of a single hair! Even though doctors cannot see the soul under a microscope, we know it is there because it brings the body to life. Without the soul, a body cannot grow, smile, or move.
* A tiny spark of a giant fire: Just like a single drop of ocean water has the exact same salty ingredients as the giant ocean, every spirit soul is a tiny spark of God. Because we come from God, we are eternal—meaning the real "you" was never born and never dies!
* Build on spiritual ground: The author warns students not to copy nations that only build tall skyscrapers and dangerous weapons while forgetting about God. Without spiritual wisdom, a storm or a war can knock down everything we build. True progress means growing wiser and kinder on the inside.

Part 2: Wiping the Dust Off the Mirror of Your Heart (Chapter 8)
In Chapter 8, Srila Prabhupada speaks to a crowd in London about how to reach life’s perfection and stop worrying all the time. He uses several easy, everyday pictures to explain why people feel lost and how they can find peace:

1. Don't Hide Like a Scared Rabbit!
Some people look around and say, "I can't see God, so God must not exist!" The author compares this to a foggy morning in London. When thick gray mist covers the sky, you can't see the bright sun—but does that mean the sun disappeared? Of course not! The sun is way too giant to be covered by a tiny cloud; the fog is only covering your eyes.

Even funnier, when a wild rabbit sees danger coming and cannot run away, it squeezes its eyes tight shut and thinks, "If I can't see the problem, it isn't there!" Saying "God isn't real" just because we haven't looked closely at nature—like the amazing symmetrical patterns painted on a butterfly's wings or a blooming flower—is just like closing our eyes in the fog.

2. Cleaning a Dusty Mirror
Why do we forget our connection with God? Imagine looking into a mirror that hasn't been cleaned in years. Because it is covered in thick dust and fingerprints, you can't see your own face!

Your heart is just like that mirror. Every day, it takes pictures of everything we see, chase, and worry about, until the mirror gets dusty and we forget who we really are. In ancient times, people cleaned their hearts through strict forest meditation or reading thousands of giant philosophy books. Today, those paths are way too slow and difficult. Instead, a great teacher named Lord Caitanya gave everyone an easy, joyful feather-duster for the heart: singing and chanting the names of God (the Hare Krishna mantra).

3. Sweet Candy That Tastes Bitter at First
If chanting God's name is so wonderful, why do some people resist it at first? Imagine a kid who has a nasty tummy sickness called jaundice. If you hand a sick person a piece of delicious rock candy, their sick taste buds will make it taste super bitter! Funny enough, doctors say eating that exact sweet sugar is the cure for the sickness. Once they keep taking it and get better, they suddenly say, "Hey, this candy is super sweet!"

In the same way, when our hearts are cluttered with selfishness, spiritual practice might feel strange at first—but if we stick with it, our hearts heal and we taste pure joy.

4. The Ultimate Safety Net
In life, unexpected problems pop up like sudden forest fires—storms, sickness, and accidents happen even when we have strong houses, fast airplanes, and smart doctors. Those things help us, of course, but nothing in the physical world can protect us forever.

When we clean the mirror of our hearts and realize, "I am a loving child and helper of God," all our heavy fears melt away. We know that God is always watching over us, guiding us, and keeping our true spirit safe forever.`,
    keyTakeaways: [
      'The body is compared to a temporary outfit; the real person is described as an eternal spirit soul.',
      'Every soul is presented as a tiny spark of God, eternally connected to the Supreme.',
      'Prayers and chants can help people remember their identity and relationship with God.',
      'The dusty-mirror picture explains how distraction and selfishness hide the self.',
      'Spiritual practice is described as a safety net that brings peace even when physical things fail.',
    ],
    vocabulary: [
      { term: 'Spirit soul', definition: 'The eternal inner being described in this lesson as giving the body life.' },
      { term: 'Eternal', definition: 'Existing without a beginning or end, as the lesson describes the true self.' },
      { term: 'Dusty mirror', definition: 'A picture for a heart covered by worry, selfishness, and distraction.' },
      { term: 'Hare Krishna mantra', definition: 'A sacred chant recommended in the lesson for remembering God and clearing the heart.' },
      { term: 'Safety net', definition: 'Spiritual connection that gives lasting trust and protection beyond temporary physical things.' },
    ],
    reflectionQuestions: [
      'How does thinking of the body as a temporary outfit help explain the idea of the spirit soul?',
      'What are some things that make the “mirror” of your heart dusty?',
      'Why might chanting or prayer feel difficult at first, and how could patience help?',
      'When physical plans fail, what kinds of hope and protection could a spiritual viewpoint offer?',
      'How can remembering that every living being has a spiritual side change the way you treat others?',
    ],
    quiz: [
      { question: 'What does Prabhupada compare the body to in Chapter 7?', answer: 'A temporary outfit that the eternal person changes as the soul continues.' },
      { question: 'What does the tiny-spark-and-fire picture explain?', answer: 'It explains that every soul shares the nature of God even though each soul is individual and much smaller.' },
      { question: 'What does the dusty mirror represent?', answer: 'A heart covered by worry, selfishness, and distractions that makes it hard to remember the self and God.' },
      { question: 'Why does the summary use the candy example?', answer: 'To explain that spiritual practice may feel difficult during inner sickness but can become joyful as the heart heals.' },
      { question: 'What is the ultimate safety net in the summary?', answer: 'It is the realization of a lasting loving relationship with God, which brings courage and peace.' },
    ],
    moralValues: ['Self-awareness', 'Humility', 'Patience', 'Compassion for all living beings', 'Faith and courage'],
    suggestedCategory: 'Self-realization and true happiness',
    editorialWarnings: [
      'Draft for editorial approval only; not published.',
      'The summary presents the author’s religious claims about souls, eternity, God, and chanting; these are viewpoints, not independently verified facts.',
      'The rabbit, mirror, candy, and safety-net comparisons should be reviewed for age-appropriate clarity and respectful wording.',
      'Historical details and theological claims in Chapters 7 and 8 have not been independently fact-checked.',
    ],
  },
]

const storageKey = 'bluishboy-reading-path-progress-v1'
const legacyStorageKey = 'bluishboy-new-to-bhakti-ssr-progress-v1'
const progressPathId = 'new-to-bhakti'

function renderSummary(summary: string) {
  const blocks: string[] = []

  for (const block of summary.trim().split(/\n\s*\n+/)) {
    const previous = blocks[blocks.length - 1]
    if (/^\d+\.\s/.test(block) && previous && previous.split('\n').every((line) => /^\d+\.\s/.test(line))) {
      blocks[blocks.length - 1] = `${previous}\n${block}`
    } else {
      blocks.push(block)
    }
  }

  const inlineFormattedText = (text: string) => {
    const colonIndex = text.indexOf(':')
    if (colonIndex > 0 && colonIndex < 70) {
      return (
        <>
          <strong>{text.slice(0, colonIndex + 1)}</strong>
          {text.slice(colonIndex + 1)}
        </>
      )
    }
    return text
  }

  return blocks.map((block, index) => {
    const lines = block.split('\n')
    const heading = block.trimStart()
    if (heading.startsWith('# ')) return <h3 key={index}>{heading.slice(2)}</h3>
    if (heading.startsWith('## ')) return <p className="nbp-summary-bold-heading" key={index}><strong>{heading.slice(3)}</strong></p>
    if (
      [
        'Part 1: Real Yoga and the Best Friend Inside Your Heart (Chapter 5)',
        'Two Souls Inside You',
        'Why Chanting Works Best Today',
        'Part 2: How to Cure Crime and Build a Peaceful World (Chapter 6)',
        "Why Laws Alone Aren't Enough",
        "Sharing God's Playground",
        'Humans vs. Puppies',
        'A Hospital for the Heart',
      ].includes(block)
    ) {
      return <p className="nbp-summary-bold-heading" key={index}><strong>{block}</strong></p>
    }
    if (index === 0 && block.length <= 90) return <h3 key={index}>{block}</h3>
    if (/^\d+\.\s.+$/.test(block) && block.length <= 90) {
      return <h4 key={index}>{block.replace(/^\d+\.\s/, '')}</h4>
    }
    if (lines.every((line) => /^\*\s/.test(line))) {
      return (
        <ul className="nbp-summary-bullets" key={index}>
          {lines.map((line) => (
            <li key={line}>{inlineFormattedText(line.replace(/^\*\s/, ''))}</li>
          ))}
        </ul>
      )
    }
    if (lines.every((line) => /^\d+\.\s/.test(line))) {
      return (
        <ol className="nbp-summary-numbered" key={index}>
          {lines.map((line) => {
            const text = line.replace(/^\d+\.\s/, '')
            return <li key={line}>{inlineFormattedText(text)}</li>
          })}
        </ol>
      )
    }
    if (block.startsWith('Key point:')) {
      return <p key={index}><strong>Key point:</strong>{block.slice('Key point:'.length)}</p>
    }
    if (
      lines.length === 1 &&
      block === block.trim() &&
      block.length <= 90 &&
      (
        /^(Why Did|The Pictures|Don't Get|The Big Lesson|Part [12]:|Two Souls|Why Chanting|Why Laws|Sharing God's|Humans vs\.|A Hospital)/.test(block) ||
        /^(Your heart is just|When we clean|In [^.]+,? the author|If you lock)/.test(block)
      )
    ) {
      return <h4 key={index}>{block}</h4>
    }
    return <p key={index}>{block.replace(/\n/g, ' ')}</p>
  })
}

export default function NewToBhaktiPage() {
  const [activeLesson, setActiveLesson] = useState(0)
  const [completed, setCompleted] = useState<boolean[]>([])

  useEffect(() => {
    try {
      const savedProgress = window.localStorage.getItem(storageKey)
      const progress = savedProgress ? JSON.parse(savedProgress) : {}
      let savedLessons = progress?.[progressPathId]

      if (!Array.isArray(savedLessons)) {
        const legacyProgress = window.localStorage.getItem(legacyStorageKey)
        const parsedLegacyProgress = legacyProgress ? JSON.parse(legacyProgress) : null
        if (Array.isArray(parsedLegacyProgress)) {
          savedLessons = parsedLegacyProgress
          window.localStorage.setItem(storageKey, JSON.stringify({
            ...progress,
            [progressPathId]: savedLessons,
          }))
          window.localStorage.removeItem(legacyStorageKey)
        }
      }

      if (Array.isArray(savedLessons)) {
        startTransition(() => setCompleted(savedLessons.map(Boolean).slice(0, lessons.length)))
      }
    } catch {
      // Keep the path usable if browser storage is unavailable or malformed.
    }
  }, [])

  function setLessonComplete(index: number, isComplete: boolean) {
    setCompleted((current) => {
      const next = lessons.map((_, lessonIndex) => lessonIndex === index ? isComplete : Boolean(current[lessonIndex]))
      try {
        const savedProgress = window.localStorage.getItem(storageKey)
        const progress = savedProgress ? JSON.parse(savedProgress) : {}
        window.localStorage.setItem(storageKey, JSON.stringify({
          ...progress,
          [progressPathId]: next,
        }))
      } catch {
        // Completion remains available for this visit if storage is unavailable.
      }
      return next
    })
  }

  function resetProgress() {
    if (!window.confirm('Reset New to Bhakti progress and return to Week 1?')) return
    try {
      const savedProgress = window.localStorage.getItem(storageKey)
      const progress = savedProgress ? JSON.parse(savedProgress) : {}
      delete progress[progressPathId]
      window.localStorage.setItem(storageKey, JSON.stringify(progress))
      window.localStorage.removeItem(legacyStorageKey)
    } catch {
      // Reset in-memory progress even when browser storage is unavailable.
    }
    setCompleted([])
    setActiveLesson(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const lesson = lessons[activeLesson]
  const completeCount = completed.filter(Boolean).length

  return (
    <div className="reading-paths">
      <div className="rp-announcement">
        <div className="rp-announcement-inner nbp-announcement-inner">
          <Link href="/reading-paths" className="rp-home-link nbp-back-link">← Reading Paths</Link>
          <span className="nbp-announcement-title">Your Journey Back to Krishna Begins Here</span>
          <Link href="/" className="rp-home-link nbp-home-link">Home</Link>
        </div>
      </div>

      <main>
        <section className="rp-section nbp-intro">
          <div className="rp-container">
            <p className="rp-kicker">Beginner · 4 weeks · 1 book</p>
            <h1>New to Bhakti</h1>
            <p className="nbp-lead">Four weekly reading drafts from <em>{bookTitle}</em>. Each lesson is for editorial review and has not been published.</p>
            <div className="nbp-progress-row">
              <div className="nbp-progress-summary">
                <div className="rp-progress-label">
                  <strong>Reading progress</strong>
                  <span aria-live="polite">{completeCount} of {lessons.length} complete</span>
                </div>
                <progress max={lessons.length} value={completeCount} aria-label="New to Bhakti progress" />
              </div>
              <button className="nbp-reset" type="button" onClick={resetProgress} disabled={completeCount === 0 && activeLesson === 0}>
                Reset progress
              </button>
            </div>
          </div>
        </section>

        <section className="rp-section nbp-course" aria-label="Guided course">
          <div className="rp-container">
            <div className="rp-plan nbp-course-layout">
              <nav className="rp-plan-aside nbp-topic-nav" aria-label="Course topics">
                <span className="rp-level">Beginner · {lessons.length} weeks · 1 book</span>
                <h3>Weekly lessons</h3>
                <p className="rp-plan-description">Check off each week as you complete its reading; your progress stays on this device.</p>
                <ol className="rp-timeline nbp-topic-list">
                {lessons.map((item, index) => (
                  <li className="rp-step" key={item.week}>
                    <input
                      id={`new-to-bhakti-week-${item.week}`}
                      type="checkbox"
                      checked={Boolean(completed[index])}
                      aria-label={`Mark Week ${item.week} complete`}
                      onChange={(event) => setLessonComplete(index, event.target.checked)}
                    />
                    <button
                      className={`nbp-topic-button${activeLesson === index ? ' is-active' : ''}`}
                      type="button"
                      aria-current={activeLesson === index ? 'step' : undefined}
                      onClick={() => setActiveLesson(index)}
                    >
                      <span className="rp-week">Week {item.week}</span>
                      <span className="rp-book-title">{item.suggestedTitle}</span>
                    </button>
                  </li>
                ))}
                </ol>
              </nav>

            <article className="rp-plan-content nbp-lesson" aria-live="polite">
              <div className="nbp-draft-banner" role="note">Editorial draft · Not published · Requires approval</div>
              <p className="rp-kicker">Week {lesson.week} of {lessons.length}</p>
              <h2>{lesson.suggestedTitle}</h2>
              <p className="nbp-book-name">{bookTitle}</p>

              <section className="nbp-reading-block">
                <h3>Assigned reading</h3>
                <ul className="nbp-chapter-list">
                  {lesson.chapters.map((chapter) => (
                    <li key={chapter.url}><a href={chapter.url} target="_blank" rel="noreferrer">{chapter.title}</a></li>
                  ))}
                </ul>
              </section>

              <section className="nbp-reading-block">
                <h3>Summary</h3>
                <div className="nbp-summary-content">{renderSummary(lesson.summary)}</div>
              </section>

              <section className="nbp-reading-block">
                <h3>Key takeaways</h3>
                <ul className="nbp-editorial-list">
                  {lesson.keyTakeaways.map((takeaway) => <li key={takeaway}>{takeaway}</li>)}
                </ul>
              </section>

              <section className="nbp-reading-block">
                <h3>Vocabulary</h3>
                <dl className="nbp-vocabulary-list">
                  {lesson.vocabulary.map((entry) => (
                    <div key={entry.term}>
                      <dt>{entry.term}</dt>
                      <dd>{entry.definition}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="nbp-reading-block">
                <h3>Pause and reflect</h3>
                <ol className="nbp-editorial-list">
                  {lesson.reflectionQuestions.map((question) => <li key={question}>{question}</li>)}
                </ol>
              </section>

              <section className="nbp-reading-block">
                <h3>Quiz</h3>
                <ol className="nbp-quiz-list">
                  {lesson.quiz.map((item) => (
                    <li key={item.question}>
                      <p>{item.question}</p>
                      <details><summary>Show answer</summary><p>{item.answer}</p></details>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="nbp-reading-block">
                <h3>Moral values derived</h3>
                <ul className="nbp-value-list">
                  {lesson.moralValues.map((value) => <li key={value}>{value}</li>)}
                </ul>
              </section>

              <section className="nbp-reading-block nbp-source">
                <h3>Source metadata</h3>
                <p><strong>Book:</strong> {bookTitle}</p>
                <p><strong>Author named in source:</strong> A. C. Bhaktivedanta Swami Prabhupāda</p>
                <p><strong>Website:</strong> Bhaktivedanta Vedabase</p>
                <p><strong>Suggested category:</strong> {lesson.suggestedCategory}</p>
                <p><strong>Source URL:</strong> <a href={bookURL} target="_blank" rel="noreferrer">{bookURL}</a></p>
              </section>

              <section className="nbp-warning" aria-labelledby="editorial-warnings-title">
                <h3 id="editorial-warnings-title">Editorial warnings</h3>
                <ul>{lesson.editorialWarnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
              </section>

              <div className="nbp-navigation">
                <button
                  className="rp-button rp-button-secondary"
                  type="button"
                  disabled={activeLesson === 0}
                  onClick={() => setActiveLesson((current) => Math.max(0, current - 1))}
                >
                  <span aria-hidden="true">←</span> Previous topic
                </button>
                {activeLesson < lessons.length - 1 ? (
                  <button
                    className="rp-button"
                    type="button"
                    onClick={() => setActiveLesson((current) => Math.min(lessons.length - 1, current + 1))}
                  >
                    Next week <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <Link className="rp-button" href="/reading-paths#training-plans">
                    Return to all plans <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="rp-footer">
        <div className="rp-container">
          <p>© 2026 Bluish Boy. All rights reserved.</p>
          <p>Wisdom for the journey.</p>
        </div>
      </footer>
    </div>
  )
}
