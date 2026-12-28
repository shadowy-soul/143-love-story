import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const chapters = [
  { id: "home", label: "The beginning", number: "00" },
  { id: "rose", label: "The language of love", number: "01" },
  { id: "dream", label: "A world I imagined", number: "02" },
  { id: "reflection", label: "A little reflection", number: "03" },
  { id: "bouquet", label: "Flowers, just for you", number: "04" },
  { id: "letter", label: "One last thing", number: "05" },
];

export default function StoryNavigation() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        setProgress(ratio * 100);
        document.documentElement.style.setProperty("--story-parallax", `${ratio * -34}px`);\n        document.documentElement.style.setProperty("--scroll-progress", String(ratio));\n        document.documentElement.style.setProperty("--scroll-glow", `${0.12 + ratio * 0.22}`);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <>
      <div className="story-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <div className="story-nav-wrap">
        <button
          className={`story-nav-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close chapter navigation" : "Open chapter navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Heart size={15} />
          <span>{chapters.find((chapter) => chapter.id === active)?.number ?? "00"} / 05</span>
        </button>
        <nav className={`story-nav ${menuOpen ? "is-open" : ""}`} aria-label="Story chapters">
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              className={active === chapter.id ? "active" : ""}
              aria-label={`Go to ${chapter.label}`}
              aria-current={active === chapter.id ? "location" : undefined}
              onClick={() => jumpTo(chapter.id)}
            >
              <span className="story-nav-dot" />
              <span className="story-nav-label">{chapter.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
