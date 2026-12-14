import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Bhagavad Gita Chapter 2 | Gita for Children | Bluish Boy',
  description: 'A 15-minute, child-friendly lesson plan for Bhagavad-gita Chapter 2: the eternal soul, Karma Yoga, and a steady mind.',
}

export default function GitaForChildrenWeekTwoPage() {
  return (
    <div className="reading-paths gita-week-page">
      <div className="rp-announcement">
        <div className="rp-announcement-inner">
          <Link href="/reading-paths#gita-for-children" className="rp-home-link">← Gita for Children</Link>
          <span>Week 2 · Bhagavad-gita Chapters 3–4</span>
          <Link href="/reading-paths" className="rp-home-link">Reading Paths</Link>
        </div>
      </div>

      <main className="rp-section">
        <article className="rp-container gita-lesson">
          <p className="rp-kicker">Gita for Children · Week 2 · 15-minute lesson plan</p>
          <h1>Bhagavad Gita Chapter 2: The Secret of Who You Really Are</h1>
          <p className="gita-lesson-subtitle">A Fast-Paced 15-Minute Kids&apos; Lesson Plan (Sankhya Yoga)</p>

          <section className="gita-lesson-overview" aria-labelledby="lesson-overview">
            <h2 id="lesson-overview">Lesson Overview</h2>
            <ul>
              <li><strong>Target Age:</strong> 7–12 years old</li>
              <li><strong>Duration:</strong> 15 Minutes</li>
              <li><strong>Core Theme:</strong> Asking for wisdom, understanding the eternal soul vs. the changing body, doing your duty without worrying about results, and staying steady like a calm ocean.</li>
              <li><strong>Materials Needed:</strong> Whiteboard or large chart paper, dry-erase markers (black, gold/yellow, blue, and red), student printed activity sheets.</li>
            </ul>
            <div className="gita-lesson-table-wrap">
              <table>
                <thead><tr><th>Component</th><th>Detail</th></tr></thead>
                <tbody>
                  <tr><td>Pacing Breakdown</td><td>0–3 min: Hook &amp; Setup · 3–8 min: Chapter 2 Themes &amp; Verses · 8–11 min: Vocab · 11–14 min: Quiz · 14–15 min: Wrap-Up</td></tr>
                  <tr><td>Big Idea</td><td>You are not just your body or your mood—you are an eternal, bright soul. Do your best work with focus, and stay calm whether you win or lose!</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="gita-lesson-section" aria-labelledby="lesson-script">
            <h2 id="lesson-script">15-Minute Lesson Script &amp; Visual Cues</h2>
            <h3>Minutes 0–3: The Hook — “Are You Your Jacket or the Person Inside?”</h3>
            <h4>Teacher Script</h4>
            <blockquote>
              <p>“Raise your hand if you still wear the exact same winter jacket or sneakers you wore when you were two years old! No way, right? They wouldn’t even fit over your elbow today!</p>
              <p>When clothes get too small or wear out with holes, what do your parents do? They get you a new jacket that fits your bigger size. But let me ask you a mystery question: When you took off that tiny baby jacket and put on your kid jacket, did you disappear? Did you become a totally different person?</p>
              <p>Of course not! You are still the exact same person living inside those clothes. Today, we are opening Bhagavad Gita Chapter 2, where Shri Krishna reveals one of the most exciting secrets in the whole universe: the secret of who you really are inside!”</p>
            </blockquote>
            <aside className="gita-visual-cue">
              <h4>Visual &amp; Illustration Cue 1</h4>
              <p>Draw three outlines across the board: a tiny baby t-shirt, a kid&apos;s hoodie, and a tall adult jacket. Inside each one, use a gold or yellow marker to draw a glowing, five-pointed star. Explain: “The shirts change, but the bright star inside stays exactly the same!”</p>
            </aside>

            <h3>Minutes 3–8: The Story &amp; Five Core Themes of Chapter 2</h3>
            <h4>Bridge from Chapter 1</h4>
            <blockquote>
              <p>“Remember where we left off? Prince Arjuna was sitting down on his chariot on the battlefield of Kurukshetra. He was crying, his hands were trembling, and he had put down his mighty bow, Gandiva. He felt completely confused about what was right.</p>
              <p>In Chapter 2, Arjuna stops arguing and turns to Krishna with deep respect. He asks Krishna to be his teacher (guru). The moment Arjuna becomes ready to listen, Krishna smiles gently and explains life’s biggest secrets in five clear lessons.”</p>
            </blockquote>

            <h3>Theme 1: Becoming a Willing Student &amp; Asking for Help (Texts 1–10)</h3>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 2.7</p>
              <p className="gita-sanskrit">kārpaṇya-doṣopahata-svabhāvaḥ pṛcchāmi tvāṁ dharma-sammūḍha-cetāḥ<br />yac chreyaḥ syān niścitaṁ brūhi tan me śiṣyas te ’haṁ śādhi māṁ tvāṁ prapannam</p>
              <p>“Now I am confused about my duty and have lost all composure because of miserly weakness. In this condition I am asking You to tell me for certain what is best for me. Now I am Your disciple, a soul surrendered unto You. Please instruct me.”</p>
            </div>
            <p><strong>What Krishna Teaches Us:</strong> True wisdom starts when we stop pretending we know everything. When we feel overwhelmed, panic does not solve problems. Humility gives us the courage to say: “I need help. Please guide me.”</p>
            <p><strong>Real-Life Example for Kids:</strong> Imagine getting totally stuck on a difficult long-division math problem or having a painful misunderstanding with your best friend. Instead of throwing your pencil or giving up in tears, you raise your hand and ask: “Can you please show me the right way to work through this?”</p>

            <h3>Theme 2: You Are the Eternal Soul, Not the Temporary Body (Texts 11–30)</h3>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 2.13</p>
              <p className="gita-sanskrit">dehino ’smin yathā dehe kaumāraṁ yauvanaṁ jarā<br />tathā dehāntara-prāptir dhīras tatra na muhyati</p>
              <p>“As the embodied soul continuously passes, in this body, from boyhood to youth to old age, the soul similarly passes into another body at death. A sober person is not bewildered by such a change.”</p>
            </div>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 2.22</p>
              <p className="gita-sanskrit">vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti naro ’parāṇi<br />tathā śarīrāṇi vihāya jīrṇāny anyāni saṁyāti navāni dehī</p>
              <p>“As a person puts on new garments, giving up old ones, the soul similarly accepts new material bodies, giving up the old and useless ones.”</p>
            </div>
            <p><strong>What Krishna Teaches Us:</strong> Your physical body changes constantly—from a baby crawling on a rug, to a student running in gym class, to an elderly grandparent with gray hair. But the true you—the spirit soul (Atma)—never gets old, never gets sick, and can never be harmed by fire, water, wind, or weapons.</p>
            <p><strong>Real-Life Example for Kids:</strong> Think about looking at an old photo album of yourself as an infant. Your height, baby teeth, and voice have completely changed. Yet you are the exact same conscious person who remembers those happy memories.</p>
            <aside className="gita-visual-cue">
              <h4>Visual &amp; Illustration Cue 2</h4>
              <p>Draw a green turtle shell with its head, four flippers, and tail tucked safely inside. Next to the turtle, draw a tall, crashing wave that splashes right over the shell without shaking the turtle at all. Write underneath: <strong>Sthita-prajna = Safe, Steady, and Calm inside!</strong></p>
            </aside>

            <h3>Theme 3: Doing Your Duty Courageously (Texts 31–38)</h3>
            <p><strong>What Krishna Teaches Us:</strong> Every person has important responsibilities (dharma) that belong to their role in life. Running away from duty because something feels scary or difficult does not bring peace. Standing up bravely for justice and truth builds real character and honor.</p>
            <p><strong>Real-Life Example for Kids:</strong> Being the goalie during penalty kicks in a championship match, or standing up for a classmate who is being teased on the playground. Even when your stomach does backflips, you stand tall and do the right thing.</p>

            <h3>Theme 4: Focus on Your Effort, Not Just the Trophy — Karma Yoga (Texts 39–53)</h3>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 2.47</p>
              <p className="gita-sanskrit">karmaṇy evādhikāras te mā phaleṣu kadācana<br />mā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi</p>
              <p>“You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.”</p>
            </div>
            <p><strong>What Krishna Teaches Us:</strong> Give 100% of your energy, heart, and focus to your work, but do not obsess over the score, the prize, or what other people think. When you let go of the pressure of winning or losing, your mind stays peaceful, sharp, and happy (Buddhi Yoga).</p>
            <p><strong>Real-Life Example for Kids:</strong> Practicing your piano solo or building a science fair volcano. You control how carefully you rehearse, paint, and measure. You cannot control what ribbons the judges hand out. Giving your absolute best effort makes you a champion on the inside!</p>

            <h3>Theme 5: Staying Calm Like the Deep Ocean — Sthita-Prajna (Texts 54–72)</h3>
            <div className="gita-verse">
              <p className="gita-verse-reference">Bhagavad Gita 2.70</p>
              <p className="gita-sanskrit">āpūryamāṇam acala-pratiṣṭhaṁ samudram āpaḥ praviśanti yadvat<br />tadvat kāmā yaṁ praviśanti sarve sa śāntim āpnoti na kāma-kāmī</p>
              <p>“A person who is not disturbed by the incessant flow of desires—that enter like rivers into the ocean, which is ever being filled but is always still—can alone achieve peace, and not the man who strives to satisfy such desires.”</p>
            </div>
            <p><strong>What Krishna Teaches Us:</strong> A wise person with steady intelligence (Sthita-prajna) is like the deep blue ocean. Hundreds of roaring, rushing rivers flow into the ocean day and night, yet the ocean never overflows or loses its calm balance. In the same way, wise people do not lose their cool when things go well or when things go wrong.</p>
            <p><strong>Real-Life Example for Kids:</strong> When someone says something unkind, or you lose a board game on the final turn. Instead of erupting like a volcano, you take a deep breath and stay steady like the ocean. You choose peace over anger!</p>
          </section>

          <section className="gita-lesson-section" aria-labelledby="vocabulary">
            <h2 id="vocabulary">Minutes 8–11: Vocabulary Builder &amp; Practice</h2>
            <h3>Key Terms to Know</h3>
            <ul>
              <li><strong>Atma (Soul):</strong> The eternal, conscious spark of life inside every living being that never dies and never changes.</li>
              <li><strong>Dharma:</strong> Your sacred duty, moral responsibility, and doing what is right and fair for the world.</li>
              <li><strong>Karma Yoga:</strong> The art of doing your best work with full dedication without getting stressed about the reward or result.</li>
              <li><strong>Sthita-prajna:</strong> A person with steady wisdom who remains peaceful, balanced, and calm in both easy and hard times.</li>
              <li><strong>Shishya:</strong> A humble student or disciple who respectfully seeks guidance from a trusted, wise teacher.</li>
              <li><strong>Samatvam:</strong> Balance and evenness of mind—staying calm whether you win or lose, succeed or face a setback.</li>
            </ul>
            <h3>Exercise A: Match the Word to Its Meaning</h3>
            <p>Draw a line from the term in Column 1 to its matching description in Column 2:</p>
            <div className="gita-lesson-table-wrap">
              <table>
                <thead><tr><th>Column 1: Sanskrit Term</th><th>Column 2: Description</th></tr></thead>
                <tbody>
                  <tr><td>1. Atma</td><td>C. The eternal, living spark inside that never gets harmed or destroyed</td></tr>
                  <tr><td>2. Karma Yoga</td><td>A. Doing your duty with full effort without worrying about the score or prize</td></tr>
                  <tr><td>3. Sthita-prajna</td><td>E. A wise person whose mind stays steady and calm like a deep ocean</td></tr>
                  <tr><td>4. Shishya</td><td>B. A sincere student who asks a wise mentor for guidance</td></tr>
                  <tr><td>5. Samatvam</td><td>D. An even, balanced mind that stays peaceful whether you win or lose</td></tr>
                </tbody>
              </table>
            </div>
            <h3>Exercise B: Fill in the Blanks</h3>
            <p><strong>Word Bank:</strong> Atma · Karma Yoga · Sthita-prajna · Shishya</p>
            <ol>
              <li>When Arjuna asked Krishna to guide him, he became a humble ____________ ready to learn.</li>
              <li>Even when our physical bodies grow older, the ____________ inside remains ever-youthful and eternal.</li>
              <li>Studying hard for a spelling test and letting go of test anxiety is a great example of ____________.</li>
              <li>Like a turtle tucking into its shell, a ____________ stays calm and does not get distracted by anger.</li>
            </ol>
          </section>

          <section className="gita-lesson-section" aria-labelledby="quick-check">
            <h2 id="quick-check">Minutes 11–14: Quick Kid-Friendly Check</h2>
            <ol className="gita-quiz">
              <li>In Bhagavad Gita 2.7, what does Arjuna ask Krishna to become?
                <ul><li>A. His chariot mechanic</li><li>B. His king and general</li><li>C. His teacher (guru)</li><li>D. His competitor</li></ul>
              </li>
              <li>According to Krishna in Verse 2.22, changing from an old body to a new body is just like:
                <ul><li>A. Painting the outside of a house</li><li>B. Changing out of old, worn clothes into fresh, new clothes</li><li>C. Building a tall sandcastle at the beach</li><li>D. Climbing up a rocky mountain</li></ul>
              </li>
              <li>What does Krishna teach us in Verse 2.47 about Karma Yoga?
                <ul><li>A. Only work if someone promises you a giant gold trophy</li><li>B. Stop doing your chores whenever they feel difficult</li><li>C. Focus on your effort with your whole heart, not on worrying about results</li><li>D. Let other people do all your homework for you</li></ul>
              </li>
              <li>In Verse 2.70, what does Krishna compare a peaceful, steady mind to?
                <ul><li>A. A deep, still ocean that remains calm even as rivers pour into it</li><li>B. A loud, crackling campfire in the woods</li><li>C. A fast car zooming around a racetrack</li><li>D. A kite spinning in a hurricane</li></ul>
              </li>
              <li><strong>Reflection Question:</strong> Think of one thing you have to do this week (such as sports practice, homework, cleaning your room, or practicing an instrument). How can you practice Karma Yoga while doing it?
                <p><strong>Write your answer here:</strong> __________________________________________________________________</p>
              </li>
            </ol>
          </section>

          <section className="gita-lesson-section" aria-labelledby="wrap-up">
            <h2 id="wrap-up">Minutes 14–15: Wrap-Up &amp; Take-Home Challenge</h2>
            <aside className="gita-visual-cue">
              <h4>Visual &amp; Illustration Cue 3</h4>
              <p>Draw a wide blue water line representing the deep ocean. Draw three small wavy arrows labeled “Praise”, “Losing a Game”, and “Chores” flowing right into the ocean water. Write in bold: <strong>“The Ocean Stays Still!”</strong></p>
            </aside>
            <h4>Teacher Closing Script</h4>
            <blockquote>
              <p>“Class, whenever you feel nervous, angry, or disappointed this week, remember the two great animal and nature lessons of Chapter 2:</p>
              <ol>
                <li>The Turtle: Pull your senses back when someone is trying to pull you into an argument.</li>
                <li>The Deep Ocean: Let little frustrations flow in like raindrops or rivers without letting them stir up your peace.</li>
              </ol>
              <p>You are the bright, eternal Atma inside. Put your whole heart into everything you do today!”</p>
            </blockquote>
            <h3>1-Minute Take-Home Challenge: “The Turtle &amp; Ocean Check-In”</h3>
            <p>Once every day before dinner, pause for 30 seconds. Take three deep ocean breaths, tuck away any worries just like a turtle pulls into its shell, and remind yourself: “I will do my best today and leave the rest with peace!”</p>
          </section>

          <section className="gita-lesson-section" aria-labelledby="answer-key">
            <h2 id="answer-key">Teacher&apos;s Answer Key</h2>
            <h3>Vocabulary Exercise A: Matching</h3>
            <ol>
              <li>Atma — C: The eternal, living spark inside that never gets harmed or destroyed.</li>
              <li>Karma Yoga — A: Doing your duty with full effort without worrying about the score or prize.</li>
              <li>Sthita-prajna — E: A wise person whose mind stays steady and calm like a deep ocean.</li>
              <li>Shishya — B: A sincere student who asks a wise mentor for guidance.</li>
              <li>Samatvam — D: An even, balanced mind that stays peaceful whether you win or lose.</li>
            </ol>
            <h3>Vocabulary Exercise B: Fill in the Blanks</h3>
            <ol><li>Shishya</li><li>Atma</li><li>Karma Yoga</li><li>Sthita-prajna</li></ol>
            <h3>Quiz Answers</h3>
            <ol>
              <li>C — His teacher / guru</li>
              <li>B — Changing out of old, worn clothes into fresh, new clothes</li>
              <li>C — Focus on your effort with your whole heart, not on worrying about results</li>
              <li>A — A deep, still ocean that remains calm even as rivers pour into it</li>
              <li>Sample answer: “During my soccer game on Saturday, I will sprint hard, pass to my teammates, and have fun instead of crying if our team doesn&apos;t win the trophy.”</li>
            </ol>
          </section>

          <section className="gita-lesson-section" aria-labelledby="bonus-trivia">
            <h2 id="bonus-trivia">Bonus Trivia: Famous Analogies of Chapter 2</h2>
            <div className="gita-lesson-table-wrap">
              <table>
                <thead><tr><th>Analogy / Symbol</th><th>Where It Appears</th><th>Kid-Friendly Meaning</th></tr></thead>
                <tbody>
                  <tr><td>Changing Old Garments</td><td>Text 2.22</td><td>Just as we swap worn-out t-shirts for new ones, the eternal soul (Atma) puts on and sheds material bodies through lifetimes.</td></tr>
                  <tr><td>A Large Reservoir vs. a Small Well</td><td>Text 2.46</td><td>When you have a vast lake of fresh water, you don&apos;t need a tiny puddle. When you understand the supreme wisdom of the soul, small rituals become simple steps.</td></tr>
                  <tr><td>The Turtle Retracting Limbs</td><td>Text 2.58</td><td>When bad influences, angry fights, or temptations appear, a wise child tucks their mind away from trouble just like a turtle pulls into its shell.</td></tr>
                  <tr><td>A Boat Swept by the Wind</td><td>Text 2.67</td><td>If a sailboat lets any passing wind blow its sails wildly, it drifts off course. If we let every passing desire control us, we lose our calm focus.</td></tr>
                  <tr><td>Rivers Entering the Deep Ocean</td><td>Text 2.70</td><td>Thousands of gallons of rushing river water enter the ocean every second, yet the ocean stays completely steady. A wise person receives wins and losses with total calm.</td></tr>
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
