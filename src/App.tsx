import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Heart, Volume2, VolumeX, Sparkles, Flower2 } from "lucide-react";

const stars = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: (index * 37 + 11) % 100,
  top: (index * 53 + 7) % 100,
  delay: (index % 9) * 0.55,
  size: index % 5 === 0 ? 3 : 2,
}));

/**
 * 143 — A Thousand Ways to Say I Love You
 *
 * BEGINNER GUIDE:
 * - Each chapter is a semantic <section> so it remains readable and accessible.
 * - CSS handles the ambient background and responsive layout.
 * - We add scroll animation chapter-by-chapter after the visual foundation is approved.
 * - Replace the portrait placeholder in Chapter 4 with Rimm's chosen photo asset.
 */
export default function App() {
  const [musicOn, setMusicOn] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  // Keep the browser theme bar in sync with the dark visual identity.
  useEffect(() => {
    document.documentElement.style.colorScheme = "dark";
  }, []);

  const beginStory = () => {
    setShowIntro(false);
    // Browsers require sound to begin after a visitor's tap.
    // The real soundtrack will be connected in the audio implementation step.
  };

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="star-field" aria-hidden="true">
        {stars.map((star) => (
          <span
            className="star"
            key={star.id}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
              width: star.size,
              height: star.size,
            }}
          />
        ))}
      </div>

      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="143 home">
          <span className="wordmark-heart">♡</span> 143
        </a>
        <button
          className="sound-button"
          type="button"
          onClick={() => setMusicOn((value) => !value)}
          aria-label={musicOn ? "Turn music off" : "Turn music on"}
          title="Sound setting — soundtrack coming in the next build step"
        >
          {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          <span>{musicOn ? "Sound on" : "Sound off"}</span>
        </button>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={13} /> A LITTLE SOMETHING, MADE WITH LOVE</div>
          <p className="hero-kicker">For Rimm <span>💝</span></p>
          <h1 id="hero-title">A thousand ways<br />to say <em>I love you.</em></h1>
          <p className="hero-copy">
            Some feelings are too beautiful for just one language.
            So I made you a little world of them.
          </p>
          <button className="primary-button" onClick={beginStory} type="button">
            <span>{showIntro ? "Begin our little story" : "Our story begins"}</span>
            <ArrowUpRight size={17} />
          </button>
          <div className="hero-signature">with love, <span>Harry Potter</span></div>
        </div>
        <div className="hero-flower" aria-hidden="true">
          <div className="flower-glow" />
          <div className="flower-core">♡</div>
          <div className="petal petal-1" /><div className="petal petal-2" />
          <div className="petal petal-3" /><div className="petal petal-4" />
          <div className="petal petal-5" /><div className="petal petal-6" />
          <div className="petal petal-7" /><div className="petal petal-8" />
          <span className="flower-caption">one little feeling, in every petal</span>
        </div>
        <a className="scroll-cue" href="#rose">
          <span>SCROLL TO WANDER</span><ArrowDown size={15} />
        </a>
      </section>

      <section className="chapter rose-chapter" id="rose">
        <div className="chapter-label"><span>01</span> THE LANGUAGE OF LOVE</div>
        <div className="chapter-copy">
          <p className="overline">143 little letters</p>
          <h2>A flower made<br />of <em>every language.</em></h2>
          <p>Across the world, the words may change. The feeling doesn't. Imagine every petal carrying a different way to say the same beautiful thing.</p>
        </div>
        <div className="rose-art" aria-label="An illustrated glowing rose made of delicate petals">
          <div className="rose-halo" />
          <div className="rose-head"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="rose-stem" />
          <div className="rose-leaf leaf-left" /><div className="rose-leaf leaf-right" />
          <span className="rose-word word-a">I love you</span>
          <span className="rose-word word-b">Je t'aime</span>
          <span className="rose-word word-c">Te amo</span>
          <span className="rose-word word-d">আমি তোমায় ভালোবাসি</span>
        </div>
        <p className="chapter-footnote">One heart. A thousand ways to say it.</p>
      </section>

      <section className="chapter dream-chapter" id="dream">
        <div className="chapter-label"><span>02</span> A WORLD I IMAGINED</div>
        <div className="dream-scene" aria-hidden="true">
          <div className="moon" />
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="lake" />
          <div className="lake-shimmer" />
          {Array.from({ length: 12 }, (_, index) => (
            <span className="firefly" key={index} style={{ left: `${(index * 29 + 5) % 95}%`, top: `${(index * 41 + 8) % 70}%`, animationDelay: `${index * 0.4}s` }} />
          ))}
          <div className="lotus lotus-one">✿</div><div className="lotus lotus-two">✿</div><div className="lotus lotus-three">✿</div>
        </div>
        <div className="dream-copy">
          <p className="overline">If I could build you a place</p>
          <h2>It might feel<br />a little like <em>this.</em></h2>
          <p>A quiet sky, a thousand tiny lights, and a lake that keeps every little wish safe.</p>
        </div>
      </section>

      <section className="chapter reflection-chapter" id="reflection">
        <div className="chapter-label"><span>03</span> A LITTLE REFLECTION</div>
        <div className="portrait-frame">
          <div className="portrait-placeholder">
            <Flower2 size={34} strokeWidth={1} />
            <span>Rimm's portrait will bloom here</span>
            <small>Photo asset to be added</small>
          </div>
          <div className="portrait-reflection" aria-hidden="true" />
        </div>
        <div className="chapter-copy centered-copy">
          <p className="overline">The loveliest part of the view</p>
          <h2>Some people make<br />the world <em>softer.</em></h2>
          <p>And somehow, just being themselves, they make ordinary moments feel like something worth remembering.</p>
        </div>
      </section>

      <section className="chapter bouquet-chapter" id="bouquet">
        <div className="chapter-label"><span>04</span> FLOWERS, JUST FOR YOU</div>
        <div className="bouquet" aria-label="A bouquet of glowing pink flowers">
          {["✿", "✽", "❀", "✿", "✽"].map((flower, index) => (
            <span className={`bouquet-flower bloom-${index + 1}`} key={index}>{flower}</span>
          ))}
          <div className="bouquet-stems" />
          <div className="bouquet-ribbon">♡</div>
        </div>
        <div className="chapter-copy centered-copy">
          <p className="overline">A garden, gathered for you</p>
          <h2>If I could give you<br />every flower, <em>I would.</em></h2>
          <p>Until then, here's a little bouquet made of the words I hope you never forget.</p>
        </div>
      </section>

      <section className="final-chapter" id="letter">
        <div className="final-sparkle">✧</div>
        <p className="overline">ONE LAST THING</p>
        <h2>Dear Rimm,</h2>
        <div className="letter">
          <p>If the whole world had a thousand languages, I'd still look for a thousand and one ways to remind you how special you are.</p>
          <p>May life be gentle with your heart. May little things keep making you smile. And may you always find a bit of magic waiting around the corner.</p>
          <p className="letter-end">You are my favourite kind of wonder. <span>♡</span></p>
        </div>
        <div className="final-143">143</div>
        <p className="final-meaning">I (1) · LOVE (4) · YOU (3)</p>
        <p className="final-signature">Made with love, <em>Harry Potter</em></p>
        <a className="replay-link" href="#home"><Heart size={14} /> Begin again</a>
      </section>

      <footer className="footer">A little universe, made for Rimm <span>♡</span></footer>
    </main>
  );
}