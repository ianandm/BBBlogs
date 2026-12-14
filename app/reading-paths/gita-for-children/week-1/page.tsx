import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Bhagavad Gita Chapter 1 | Gita for Children | Bluish Boy',
  description: 'A 15-minute, child-friendly lesson plan for Bhagavad-gita Chapter 1: Arjuna’s dilemma on the battlefield.',
}

export default function GitaForChildrenWeekOnePage() {
  return (
    <div className="reading-paths gita-week-page">
      <div className="rp-announcement">
        <div className="rp-announcement-inner">
          <Link href="/reading-paths#gita-for-children" className="rp-home-link">← Gita for Children</Link>
          <span>Week 1 · Bhagavad-gita Chapters 1–2</span>
          <Link href="/reading-paths" className="rp-home-link">Reading Paths</Link>
        </div>
      </div>

      <main className="rp-section">
        <article className="rp-container gita-lesson">
          <p className="rp-kicker">Gita for Children · Week 1 · 15-minute lesson plan</p>
          <h1>Bhagavad Gita Chapter 1: The Dilemma on the Battlefield</h1>
          <p className="gita-lesson-subtitle">A Fast-Paced 15-Minute Kids&apos; Lesson Plan (Arjuna Vishada Yoga)</p>

          <section className="gita-lesson-overview" aria-labelledby="lesson-overview">
            <h2 id="lesson-overview">Lesson Overview</h2>
            <ul>
              <li><strong>Target Age:</strong> 7–12 years old</li>
              <li><strong>Duration:</strong> 15 Minutes</li>
              <li><strong>Core Theme:</strong> Facing tough choices, staying calm when overwhelmed, and asking for help.</li>
              <li><strong>Materials Needed:</strong> Whiteboard or large chart paper, dry-erase markers (black, gold/yellow, blue, and red), student printed activity sheets.</li>
            </ul>
            <div className="gita-lesson-table-wrap">
              <table>
                <thead>
                  <tr><th>Component</th><th>Detail</th></tr>
                </thead>
                <tbody>
                  <tr><td>Pacing Breakdown</td><td>0–3 min: Hook &amp; Setup · 3–8 min: Storytelling · 8–11 min: Vocab · 11–14 min: Quiz · 14–15 min: Wrap-Up</td></tr>
                  <tr><td>Big Idea</td><td>Even brave heroes get overwhelmed. True strength means pausing and reaching out to wise guides.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="gita-lesson-section" aria-labelledby="lesson-script">
            <h2 id="lesson-script">15-Minute Lesson Script &amp; Visual Cues</h2>

            <h3>Minutes 0–3: The Hook — “Have You Ever Felt Frozen?”</h3>
            <h4>Teacher Script</h4>
            <blockquote>
              <p>“Good morning, everyone! Quick question: Raise your hand if you have ever had to make a choice that felt completely impossible. Maybe you had two close friends having an argument, and both wanted you on their side. Or maybe you walked out onto a field for a big championship game, or opened a hard exam, and your knees suddenly felt like jelly.</p>
              <p>Today we are stepping into Chapter 1 of the Bhagavad Gita. It takes place not in a peaceful classroom, but right in the center of an enormous historic battlefield called Kurukshetra. And our hero—one of the strongest archers to ever walk the earth—experiences that exact same feeling of freezing up.”</p>
            </blockquote>

            <aside className="gita-visual-cue">
              <h4>Visual &amp; Illustration Cue 1</h4>
              <ul>
                <li><strong>Whiteboard Sketch:</strong> Draw two large blocks facing each other across the board.</li>
                <li>Label the left side: Pandavas (5 Good Brothers).</li>
                <li>Label the right side: Kauravas (Their Cousins).</li>
                <li>In the exact empty middle space between them, sketch a simple chariot outline with wheels and a small flag.</li>
                <li><strong>Teacher Tip:</strong> Point to the empty middle ground to emphasize how lonely and intense that spot felt.</li>
              </ul>
            </aside>

            <h3>Minutes 3–8: The Story — Arjuna&apos;s Big Pause</h3>
            <h4>Teacher Script</h4>
            <blockquote>
              <p>“Our story opens with King Dhritarashtra sitting in his palace. Because he cannot see, he asks his wise advisor, Sanjaya, ‘Tell me: what are my sons and the Pandava brothers doing on the sacred field of Kurukshetra?’”</p>
            </blockquote>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 1.1</p>
              <p className="gita-sanskrit">dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ<br />māmakāḥ pāṇḍavāś caiva kim akurvata sañjaya</p>
              <p>“Dhritarashtra said: O Sanjaya, after my sons and the sons of Pandu assembled in the place of pilgrimage at Kurukshetra, desiring to fight, what did they do?”</p>
            </div>
            <blockquote>
              <p>Across the plain, thousands of warriors stand in armor. Suddenly, a deafening sound fills the sky! Warriors lift massive sea shells to their lips. Krishna lifts his radiant conch named Panchajanya, and Arjuna raises his conch named Devadatta. They blow a booming blast that shakes the ground.</p>
              <p>Arjuna is riding in a magnificent golden chariot pulled by four white horses. Driving the chariot is his dearest friend and mentor, Krishna. Arjuna says: ‘Krishna, drive my chariot into the middle of the field between both armies. I want to see who has come to fight.’”</p>
            </blockquote>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 1.21–22</p>
              <p className="gita-sanskrit">arjuna uvāca<br />senayor ubhayor madhye rathaṁ sthāpaya me ’cyuta<br />yāvad etān nirīkṣe ’haṁ yoddhu-kāmān avasthitān<br />kair mayā saha yoddhavyam asmin raṇa-samudyame</p>
              <p>“Arjuna said: O infallible one, please draw my chariot between the two armies so that I may see those present here, who desire to fight, and with whom I must contend in this great trial of arms.”</p>
            </div>
            <blockquote>
              <p>Krishna steers the chariot directly into the center.</p>
            </blockquote>

            <aside className="gita-visual-cue">
              <h4>Visual &amp; Illustration Cue 2</h4>
              <ul>
                <li><strong>Whiteboard Sketch:</strong> Zoom in on the chariot in the middle.</li>
                <li>Draw a figure standing tall with a long curved bow (Gandiva).</li>
                <li>Draw a serene figure at the reins wearing a peacock feather (Krishna).</li>
                <li>Draw a large thought bubble over Arjuna filled with worried faces: an elderly teacher (Drona) and an honored grandfather (Bhishma).</li>
                <li>Draw the bow slipping out of Arjuna’s fingers down toward the chariot floor.</li>
              </ul>
            </aside>

            <h4>Teacher Script</h4>
            <blockquote>
              <p>“Arjuna looks across the line. Instead of wicked monsters or distant strangers, what does he see? He sees his cousins, his childhood friends, his beloved teacher Drona who taught him how to shoot an arrow, and his grandfather Bhishma who held him as a child.</p>
              <p>His heart breaks. His hands begin to tremble. His mouth turns dry. His skin burns, and his legendary bow, Gandiva, slips completely out of his fingers. He sinks onto the chariot bench, tears filling his eyes. He tells Krishna: ‘I cannot do this. How can I fight the people I love? My mind is spinning.’</p>
              <p>This feeling is called Vishada—deep grief, confusion, and feeling totally overwhelmed. But here is the most important part of the chapter: Arjuna does not pretend he is fine. He doesn’t act reckless. He stops, sits down, and prepares to ask his wise friend Krishna for help.”</p>
            </blockquote>

            <h4>Teacher Script (Why Arjuna Felt So Torn — Texts 23–46)</h4>
            <blockquote>
              <p>“In verses 23 through 46, Arjuna pours his whole heart out to Krishna. He doesn’t just say, ‘I’m scared.’ Instead, he explains four big, thoughtful reasons why fighting feels so wrong to him:”</p>
              <ol>
                <li><strong>Love and Compassion for His Family (Texts 23–30):</strong> Looking across both armies, Arjuna sees grandfathers, teachers, uncles, brothers, sons, and friends ready to fight. His heart fills with compassion, and his body shakes because he cannot bear the thought of hurting the people he loves.</li>
                <li><strong>No Happiness in Winning (Texts 31–35):</strong> Arjuna wonders what good a kingdom, victory, or treasure could ever bring if the very people he wants to celebrate and share life with are gone.</li>
                <li><strong>Fear of Making a Terrible Mistake (Texts 36–38):</strong> Even though the other side acted unfairly, Arjuna worries that fighting his own elders and relatives will bring deep guilt and bad consequences, believing it is better to forgive than to destroy.</li>
                <li><strong>Worrying About Broken Families and Chaos (Texts 39–44):</strong> Arjuna explains that when war destroys families, sacred traditions break down, elders can no longer guide the young, and society loses its peace and moral values.</li>
              </ol>
              <p><strong>Arjuna&apos;s Final Choice (Texts 45–46):</strong> Completely overwhelmed by sorrow and unsure of the right path (dharma), Arjuna sets aside his legendary bow and arrows and sits down quietly in his chariot, his mind heavy, ready to seek guidance from Krishna.”</p>
            </blockquote>
          </section>

          <section className="gita-lesson-section" aria-labelledby="vocabulary">
            <h2 id="vocabulary">Minutes 8–11: Vocabulary Builder &amp; Practice</h2>
            <blockquote>
              <p>“Let’s look at the key Sanskrit and story terms from Chapter 1 so you know the language of the epic.”</p>
            </blockquote>
            <ol>
              <li><strong>Kurukshetra (also called Dharmakshetra):</strong> The sacred open plain where the two armies assembled.</li>
              <li><strong>Charioteer:</strong> The driver and guide of a horse-drawn chariot (Krishna’s trusted role).</li>
              <li><strong>Conch Shell (Shankha):</strong> A large sea shell blown like a trumpet to announce important moments or battle.</li>
              <li><strong>Dilemma:</strong> A challenging situation where you must choose between two difficult paths.</li>
              <li><strong>Gandiva:</strong> The special, invincible bow crafted for Arjuna.</li>
              <li><strong>Vishada:</strong> Deep sadness, sorrow, or feeling frozen by overwhelming emotions.</li>
            </ol>

            <h3>Exercise A: Match the Word to Its Meaning</h3>
            <p>Draw a line connecting each term on the left to its matching definition on the right.</p>
            <div className="gita-lesson-table-wrap">
              <table>
                <thead><tr><th>Vocabulary Term</th><th>Matching Definition</th></tr></thead>
                <tbody>
                  <tr><td>1. Charioteer</td><td>A. Feeling overwhelmed, deeply sad, or emotionally frozen</td></tr>
                  <tr><td>2. Gandiva</td><td>B. The driver and guide of a chariot</td></tr>
                  <tr><td>3. Vishada</td><td>C. A tough situation where you must pick between hard choices</td></tr>
                  <tr><td>4. Kurukshetra</td><td>D. Arjuna’s famous, powerful bow</td></tr>
                  <tr><td>5. Conch Shell</td><td>E. The open plain where the armies gathered</td></tr>
                  <tr><td>6. Dilemma</td><td>F. A sea shell trumpet blown to signal the start of events</td></tr>
                </tbody>
              </table>
            </div>

            <h3>Exercise B: Fill in the Blanks</h3>
            <p><strong>Word Bank:</strong> Gandiva · Dilemma · Vishada · Charioteer</p>
            <ol>
              <li>When Arjuna felt deep confusion and sorrow, he experienced ______________.</li>
              <li>Krishna served as Arjuna’s trusted friend and ______________.</li>
              <li>When Arjuna’s hands began to shake, his mighty bow named ______________ slipped to the floor.</li>
              <li>Arjuna faced a heavy ______________ because both choices in front of him felt painful.</li>
            </ol>
          </section>

          <section className="gita-lesson-section" aria-labelledby="quick-check">
            <h2 id="quick-check">Minutes 11–14: Quick Kid-Friendly Check</h2>
            <blockquote>
              <p>“Let’s test what you caught from the story! Circle the correct answer for questions 1 through 4, then write your idea for question 5.”</p>
            </blockquote>
            <ol className="gita-quiz">
              <li>Who drove Arjuna’s chariot onto the middle of the battlefield?
                <ul><li>A) Bhishma</li><li>B) Krishna</li><li>C) Sanjaya</li><li>D) Dhritarashtra</li></ul>
              </li>
              <li>What did the great warriors blow to signal the start of the battle?
                <ul><li>A) Wooden flutes</li><li>B) Brass bells</li><li>C) Conch shells</li><li>D) Iron horns</li></ul>
              </li>
              <li>Where did Arjuna ask Krishna to position the chariot?
                <ul><li>A) Behind the protective hills</li><li>B) Right in the middle between both armies</li><li>C) Back inside the family palace</li><li>D) Along the edge of the riverbank</li></ul>
              </li>
              <li>How did Arjuna react when he looked across at his family and teachers?
                <ul><li>A) Excited and cheering loudly</li><li>B) Sleepy and indifferent</li><li>C) Overwhelmed, sad, and shaking</li><li>D) Furious at his chariot driver</li></ul>
              </li>
              <li><strong>Reflection Question:</strong> When you feel overwhelmed or have a tough choice like Arjuna, who is one wise person (a parent, teacher, relative, or coach) you can turn to for advice?
                <p><strong>My Wise Guide:</strong> __________________________________________________</p>
              </li>
            </ol>
          </section>

          <section className="gita-lesson-section" aria-labelledby="wrap-up">
            <h2 id="wrap-up">Minutes 14–15: Wrap-Up &amp; Take-Home Challenge</h2>
            <aside className="gita-visual-cue">
              <h4>Visual &amp; Illustration Cue 3</h4>
              <p><strong>Whiteboard Sketch:</strong> Draw a bold circle around a universal two-bar PAUSE symbol.</p>
            </aside>
            <h4>Teacher Script</h4>
            <blockquote>
              <p>“Remember this lesson from Chapter 1: Feeling overwhelmed does not mean you are weak; it means you care. When a big moment freezes you up, follow Arjuna’s example: hit the ‘Pause’ button, don’t rush, and talk to your guide.”</p>
            </blockquote>
            <h3>1-Minute Take-Home Challenge</h3>
            <p>Sometime this week, when you feel stuck on homework, frustrated with a sibling, or nervous about practice, take three deep belly breaths, pause, and ask your chosen wise guide for one sentence of guidance before you act!</p>
          </section>

          <section className="gita-lesson-section" aria-labelledby="answer-key">
            <h2 id="answer-key">Teacher&apos;s Answer Key</h2>
            <h3>Vocabulary Exercise A: Matching</h3>
            <ol>
              <li>Charioteer → B (The driver and guide of a chariot)</li>
              <li>Gandiva → D (Arjuna’s famous, powerful bow)</li>
              <li>Vishada → A (Feeling overwhelmed, deeply sad, or emotionally frozen)</li>
              <li>Kurukshetra → E (The open plain where the armies gathered)</li>
              <li>Conch Shell → F (A sea shell trumpet blown to signal the start of events)</li>
              <li>Dilemma → C (A tough situation where you must pick between hard choices)</li>
            </ol>
            <h3>Vocabulary Exercise B: Fill in the Blanks</h3>
            <ol>
              <li>Vishada.</li>
              <li>Charioteer.</li>
              <li>Gandiva.</li>
              <li>Dilemma.</li>
            </ol>
            <h3>Quiz Answers</h3>
            <ol>
              <li>B — Krishna</li>
              <li>C — Conch shells</li>
              <li>B — Right in the middle between both armies</li>
              <li>C — Overwhelmed, sad, and shaking</li>
              <li>Open-ended reflection: Look for specific, trusted individuals named by the student (e.g., Mom, Dad, a grandparent, a teacher, a big brother/sister, or a team coach).</li>
            </ol>
          </section>

          <section className="gita-lesson-section" aria-labelledby="bonus-trivia">
            <h2 id="bonus-trivia">Bonus Trivia: Famous Bows &amp; Weapons of the Gods</h2>
            <p>Curious about the legendary bows and celestial weapons carried by Shiva, Vishnu, and other deities in Hindu epics? Here is a quick guide:</p>
            <div className="gita-lesson-table-wrap">
              <table>
                <thead><tr><th>Deity</th><th>Famous Bow</th><th>Signature Celestial Weapon(s)</th></tr></thead>
                <tbody>
                  <tr><td>Lord Shiva</td><td>Pinaka (also called Ajagava — a mighty bow so heavy almost no mortal could lift it)</td><td>Trishula (three-pronged trident), Pashupatastra (supreme celestial weapon)</td></tr>
                  <tr><td>Lord Vishnu</td><td>Sharanga (celestial bow crafted by Vishwakarma)</td><td>Sudarshana Chakra (spinning radiant discus), Kaumodaki (divine mace)</td></tr>
                  <tr><td>Lord Rama (Avatar of Vishnu)</td><td>Kodanda (famous bow; Rama is known as Kodandapani, holder of the Kodanda)</td><td>Brahmastra (invincible celestial arrow/missile)</td></tr>
                  <tr><td>Lord Krishna (Avatar of Vishnu)</td><td>Sharanga</td><td>Sudarshana Chakra (though in the Mahabharata war, Krishna famously vowed not to pick up any weapon!)</td></tr>
                  <tr><td>Lord Indra (King of the Devas)</td><td>Vijaya (celestial bow, also associated with Karna) / Indradhanush (the rainbow)</td><td>Vajra (unbreakable thunderbolt weapon)</td></tr>
                  <tr><td>Lord Kamadeva (God of Love)</td><td>Pushpadhanva (bow made of sugarcane with a bowstring of honeybees)</td><td>Panchabana (five flower-tipped arrows)</td></tr>
                  <tr><td>Arjuna (Hero of the Gita)</td><td>Gandiva (invincible bow gifted by Agni, the god of fire)</td><td>Pashupatastra (gifted to Arjuna by Lord Shiva after intense penance)</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="gita-lesson-footer">
            <Link className="rp-button rp-button-secondary" href="/reading-paths#gita-for-children">← Back to Gita for Children</Link>
          </div>
        </article>
      </main>
    </div>
  )
}
