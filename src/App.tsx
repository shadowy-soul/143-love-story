import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Heart, Sparkles } from "lucide-react";

const stars = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: (index * 37 + 11) % 100,
  top: (index * 53 + 7) % 100,
  delay: (index % 9) * 0.55,
  size: index % 5 === 0 ? 3 : 2,
}));

// A small phrase library is repeated as 143 individual notes in the rose.
// Translation wording can vary by dialect; native-speaker review is welcome.
const loveNotes = [
  "I love you", "Je t'aime", "Te amo", "Ich liebe dich", "Ti amo",
  "Eu te amo", "Я тебя люблю", "愛してる", "사랑해", "我爱你",
  "আমি তোমায় ভালোবাসি", "أحبك", "मैं तुमसे प्यार करता हूँ",
  "Seni seviyorum", "Ik hou van jou", "Kocham cię", "愛してます",
  "Σ' αγαπώ", "T'estimo", "Miluji tě", "Jeg elsker dig",
  "Jag älskar dig", "Ninakupenda", "Nakupenda", "Mahal kita",
  "ฉันรักคุณ", "Anh yêu em", "Te iubesc", "Volim te",
  "Aš tave myliu", "Mən səni sevirəm", "Ես քեզ սիրում եմ",
  "אני אוהב אותך", "دوستت دارم", "Main tumse pyar karta hoon",
  "আমি তোমাকে ভালোবাসি", "હું તને પ્રેમ કરું છું", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
  "நான் உன்னை காதலிக்கிறேன்", "నేను నిన్ను ప్రేమిస్తున్నాను",
  "હું તને ચાહું છું", "Mo nifẹ rẹ", "Ngiyakuthanda",
  "Ke a go rata", "Aloha wau iā ʻoe", "Ua here au ia oe",
];

const roseNotes = Array.from({ length: 143 }, (_, index) => {
  // A sunflower-like spiral, kept inside the rose-head silhouette.
  const angle = index * 2.399963;
  const radius = 7 + Math.sqrt(index / 143) * 88;
  return {
    id: index,
    x: 210 + Math.cos(angle) * radius,
    y: 145 + Math.sin(angle) * radius * 0.83,
    phrase: loveNotes[index % loveNotes.length],
    rotate: Math.sin(angle) * 12,
  };
});

function AsciiPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = "https://images.unsplash.com/photo-1554836712-e6754d8f02ad?auto=format&fit=crop&w=1000&q=85";
    let frame = 0;
    let disposed = false;

    const render = () => {
      if (disposed || !context || !canvas.clientWidth) return;
      const columns = Math.max(48, Math.min(116, Math.floor(canvas.clientWidth / 5.2)));
      const rows = Math.round(columns * 0.8);
      const cellWidth = 8;
      const cellHeight = 10;
      const sample = document.createElement("canvas");
      sample.width = columns;
      sample.height = rows;
      const sampleContext = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleContext) return;

      sampleContext.fillStyle = "#170d20";
      sampleContext.fillRect(0, 0, columns, rows);
      try {
        sampleContext.drawImage(image, 0, 0, columns, rows);
        const pixels = sampleContext.getImageData(0, 0, columns, rows).data;
        canvas.width = columns * cellWidth;
        canvas.height = rows * cellHeight;
        context.fillStyle = "#120b1b";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = "9px 'Courier New', monospace";
        const shades = " .,:;!+*x%#@";
        for (let y = 0; y < rows; y += 1) {
          for (let x = 0; x < columns; x += 1) {
            const offset = (y * columns + x) * 4;
            const red = pixels[offset];
            const green = pixels[offset + 1];
            const blue = pixels[offset + 2];
            const brightness = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
            const char = shades[Math.min(shades.length - 1, Math.floor(brightness * shades.length))];
            context.fillStyle = `rgba(${Math.min(255, red + 28)},${Math.max(90, green - 5)},${Math.min(255, blue + 22)},${0.5 + brightness * 0.5})`;
            context.fillText(char, x * cellWidth + cellWidth / 2, y * cellHeight + cellHeight / 2);
          }
        }
      } catch {
        context.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const onLoad = () => { frame = window.requestAnimationFrame(render); };
    image.addEventListener("load", onLoad);
    if (image.complete && image.naturalWidth) onLoad();
    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(render);
    });
    observer.observe(canvas);
    return () => {
      disposed = true;
      image.removeEventListener("load", onLoad);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="ascii-portrait"
      role="img"
      aria-label="A blush-pink rose rendered as a delicate portrait made from tiny ASCII characters"
    />
  );
}

/**
 * 143 — A Thousand Ways to Say I Love You
 *
 * BEGINNER GUIDE:
 * - Every chapter is a semantic section with a stable anchor ID.
 * - The IntersectionObserver below reveals chapters as they enter view.
 * - The rose contains 143 individually positioned multilingual text notes.
 * - Add Rimm's portrait only after the repository is private.
 */
export default function App() {
  const [chosenNote, setChosenNote] = useState<string | null>(null);
  const [roseOpened, setRoseOpened] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  useEffect(() => {
    document.documentElement.style.colorScheme = "dark";

    // Scroll reveals are intentionally lightweight and respect reduced motion.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chapters = document.querySelectorAll<HTMLElement>(".chapter, .final-chapter");

    if (reducedMotion || !("IntersectionObserver" in window)) {
      chapters.forEach((chapter) => chapter.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  const beginStory = () => {
    document.getElementById("rose")?.scrollIntoView({ behavior: "smooth", block: "start" });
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
        <span className="topbar-note">A story for Rimm</span>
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
            <span>Begin our little story</span>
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
          <h2>A flower made<br />of <em>love notes.</em></h2>
          <p>Across the world, the words may change. The feeling doesn't. Each tiny note is a reminder that love can find its way into any language.</p>
        </div>
        <div className={`rose-art ${roseOpened ? "rose-opened" : ""}`} role="group" aria-label="Interactive rose formed from 143 tiny multilingual love notes">
          <div className="rose-halo" />
          <svg className="rose-notes" viewBox="0 0 420 460" role="group" aria-label="143 love notes in many languages">
            <defs>
              <linearGradient id="noteGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffe4f2" />
                <stop offset="100%" stopColor="#e77ab9" />
              </linearGradient>
            </defs>
            {roseNotes.map((note) => (
              <text
                key={note.id}
                x={note.x}
                y={note.y}
                transform={`rotate(${note.rotate} ${note.x} ${note.y})`}
                textAnchor="middle"
                className="rose-note"
                role="button"
                tabIndex={0}
                aria-label={`Read love note: ${note.phrase}`}
                onClick={() => { setChosenNote(note.phrase); setRoseOpened(true); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setChosenNote(note.phrase);
                    setRoseOpened(true);
                  }
                }}
              >{note.phrase}</text>
            ))}
            <path className="note-stem" d="M210 232 C212 290 204 350 210 420" />
            <path className="note-leaf" d="M207 330 C158 290 118 308 132 342 C151 359 180 347 207 330Z" />
            <path className="note-leaf" d="M211 365 C255 324 294 340 280 371 C259 390 235 378 211 365Z" />
          </svg>
          <button type="button" className="rose-touch-hint" onClick={() => { setRoseOpened((opened) => !opened); setChosenNote(loveNotes[Math.floor(Math.random() * loveNotes.length)]); }} aria-label="Reveal a love note from the rose">{roseOpened ? "a little more love ♡" : "touch a petal"}</button>
          {chosenNote && <div className="rose-note-reveal" role="status" aria-live="polite"><span>♡</span> {chosenNote}<button type="button" onClick={() => setChosenNote(null)} aria-label="Close love note">×</button></div>}
        </div>
        <p className="chapter-footnote">143 notes. One feeling. A whole universe.</p>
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
          <div className="scroll-love-notes" aria-hidden="true"><span>you are a little bit of magic</span><span>may your heart always feel at home</span><span>the world is softer with you in it</span><span>143 wishes, and they all find you</span><span>you make ordinary days glow</span></div>
        </div>
        <div className="dream-copy">
          <p className="overline">If I could build you a place</p>
          <h2>It might feel<br />a little like <em>this.</em></h2>
          <p>A quiet sky, a thousand tiny lights, and a lake that keeps every little wish safe.</p>
        </div>
      </section>

      <section className="chapter reflection-chapter" id="reflection">
        <div className="chapter-label"><span>03</span> A LITTLE REFLECTION</div>
        <div className="portrait-frame ascii-portrait-frame">
          {/* Temporary source image rendered as ASCII. Replace the source with Rimm's approved photo after the repo is private. */}
          <AsciiPortrait />
          <div className="ascii-caption" aria-hidden="true">R I M M · 1 4 3</div>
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

      <section className={`final-chapter ${letterOpened ? "letter-is-open" : ""}`} id="letter">
        <div className="final-sparkle">✧</div>
        <p className="overline">ONE LAST THING</p>
        <h2>A letter, just for you.</h2>
        <p className="envelope-invitation">{letterOpened ? "A little piece of my heart, unfolded." : "I tucked a few words inside. Open it when you're ready."}</p>
        <div className={`love-envelope-wrap ${letterOpened ? "is-open" : ""}`}>
          <article id="letter-message" className="letter-paper" aria-hidden={!letterOpened}>
            <p className="letter-greeting">Dear Rimm,</p>
            <p>If the whole world had a thousand languages, I'd still look for a thousand and one ways to remind you how special you are.</p>
            <p>May life be gentle with your heart. May little things keep making you smile. And may you always find a bit of magic waiting around the corner.</p>
            <p className="letter-end">You are my favourite kind of wonder. <span>♡</span></p>
            <p className="letter-paper-sign">Forever in these little words,<br /><em>Harry Potter</em></p>
          </article>
          <button
            className="envelope-button"
            type="button"
            aria-expanded={letterOpened}
            aria-controls="letter-message"
            onClick={() => setLetterOpened((opened) => !opened)}
            aria-label={letterOpened ? "Fold the letter back into its envelope" : "Open the envelope and read the letter"}
          >
            <span className="envelope-back" />
            <span className="envelope-flap" />
            <span className="envelope-pocket" />
            <span className="envelope-seal" aria-hidden="true">♡</span>
            <span className="envelope-hint">{letterOpened ? "close my letter" : "tap to open"} <span aria-hidden="true">✧</span></span>
          </button>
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
