import { SiteNav } from "@/components/SiteNav";

const processItems = [
  {
    heading: "Drafting the void",
    text:
      "Asano scripts scenes like engineering diagrams. He blocks panel layouts first, ensuring emotional beats land on page turns. That’s why cliffhangers hit like trapdoors—you literally flip into despair."
  },
  {
    heading: "Digital photogrammetry",
    text:
      "The backgrounds come from 3D composites of real Tokyo alleys. He photographs, models, then inks over the renders. The accuracy borders on obsessive. It makes every setting feel documented, not imagined."
  },
  {
    heading: "Typewriter narration",
    text:
      "Internal monologues read like transcribed therapy notes. Asano uses mechanical fonts in SFX to evoke typewriter rhythm, reinforcing the investigative tone. You’re not reading feelings. You’re reading evidence."
  }
];

const recommendations = [
  {
    label: "Read the volumes twice",
    detail:
      "First pass for narrative shock, second for panel composition. On reread, you notice background figures mimicking Punpun’s posture. The city is mirroring his decline."
  },
  {
    label: "Track weather patterns",
    detail:
      "Rain precedes confessions, sun accompanies denial. It’s melodramatic, sure, but executed with surgical restraint."
  },
  {
    label: "Listen to post-rock",
    detail:
      "Asano reportedly looped Mogwai and Mono while drafting. That droning melancholy is baked into the pacing. Try reading volume 9 with Explosions in the Sky—uncannily synchronized."
  }
];

export default function ProcessPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section>
          <p className="meta">Behind the curtain</p>
          <h1 className="section-heading">Craft & Machinery</h1>
          <p>
            The nihilism feels effortless, but it’s engineered. Asano’s workflow
            is meticulous, bordering on cruel. Every panel has intent, even the
            empty ones. Especially the empty ones.
          </p>
        </section>

        <section>
          <p className="meta">Production notes</p>
          <div className="grid">
            {processItems.map((item) => (
              <article key={item.heading}>
                <h2 className="section-sub">{item.heading}</h2>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Reading protocol</p>
          <div className="grid grid--two">
            {recommendations.map((item) => (
              <article key={item.label}>
                <h3 className="section-sub">{item.label}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Why the typewriter skin matters</p>
          <div className="grid">
            <p>
              We present this analysis in stark black and white with a typewriter
              face because Goodnight Punpun itself reads like a dossier smuggled
              out of some bureaucratic nightmare. The font keeps the tone
              forensic. The absence of color denies comfort. Layout gridlines are
              kept straight, but paragraphs fracture. Just like Punpun, we keep
              it together until we don’t.
            </p>
          </div>
        </section>
      </main>
      <footer>Process unveiled. The machinery keeps grinding.</footer>
    </>
  );
}
