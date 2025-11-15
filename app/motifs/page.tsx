import { SiteNav } from "@/components/SiteNav";

const signals = [
  {
    label: "The God Head",
    description:
      "A leering afro-faced apparition breaking panel borders. It’s Punpun’s conscience wearing absurdist drag. Appears most often when he contemplates violence. The grin widens in direct proportion to his denial.",
    detail:
      "Volume 5, chapter 55: the God head rotates ninety degrees, aligning perfectly with the page edge. It’s the only time it looks serious. That chapter ends with a blood pact."
  },
  {
    label: "Comets & Astral Debris",
    description:
      "Aiko’s iconography. Comets streak across quiet panels whenever she narrates escape. Asano cues them like stage lights.",
    detail:
      "Hidden detail: the comet trail mirrors Tokyo’s train map. Their promised freedom is mapped onto infrastructure they never escape."
  },
  {
    label: "Urban Static",
    description:
      "Cityscapes rendered from photographic reference. Hyper-real skyscrapers swallowing the cartoon bird-boy. The contrast screams: reality does not resize itself to fit your neuroses.",
    detail:
      "Look at the streetlights—they tilt inward over Punpun, forming cage bars. The composition isn’t random."
  },
  {
    label: "Triangles",
    description:
      "Triangles slip into panel backgrounds, signage, even pizza slices. The cult uses them overtly; Punpun encounters them subconsciously.",
    detail:
      "Inio Asano has said nothing about it publicly, but compare the triangle placements with Maslow’s hierarchy diagrams. Each sighting matches a rung Punpun is failing to climb."
  }
];

const techniques = [
  {
    title: "Negative space monologues",
    content:
      "Punpun’s internal narration floats in white voids that swallow surrounding panels. The emptiness is louder than any art. The technique matures: early voids are tidy rectangles, later ones balloon to swallow entire spreads."
  },
  {
    title: "Photographic collage",
    content:
      "Asano renders backgrounds from photos of Tokyo, flattened and over-inked. The uncanny realism against cartoon figures makes every setting feel indifferent. It’s a silent accusation: the city keeps functioning while these kids implode."
  },
  {
    title: "Silent chapter breaks",
    content:
      "Entire chapters run without dialogue, relying on posture and weather to do the talking. Volume 10’s rain-soaked chase is a prime example. The storm audio plays in your head because the panels leave you no other option."
  }
];

export default function MotifsPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section>
          <p className="meta">Signal index</p>
          <h1 className="section-heading">Symbols, Birds, Static</h1>
          <p>
            Goodnight Punpun whispers in iconography. The recurring imagery acts
            like a subliminal script. Stare long enough and the pattern announces
            itself, deadpan and merciless.
          </p>
        </section>

        <section>
          <p className="meta">Recurring apparitions</p>
          <div className="grid grid--two">
            {signals.map((signal) => (
              <article key={signal.label}>
                <h2 className="section-sub">{signal.label}</h2>
                <p>{signal.description}</p>
                <p className="meta">{signal.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Formal sleight of hand</p>
          <div className="grid">
            {techniques.map((technique) => (
              <article key={technique.title}>
                <h3 className="section-sub">{technique.title}</h3>
                <p>{technique.content}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Soundtrack of silence</p>
          <div className="grid">
            <p>
              There’s an implied auditory landscape: buzzing lights, distant
              trains, the hum of refrigerators in cramped apartments. Asano draws
              these as onomatopoeic glyphs wedged into gutters. Most readers skim
              past them. Don’t. They are the white noise slowly boiling the frog.
            </p>
            <p>
              One more buried clue: whenever hope flickers, Asano adds dust
              motes—little floating circles—into the air. By the final volume
              they vanish. The atmosphere turns clean, sterile, hostile.
            </p>
          </div>
        </section>
      </main>
      <footer>Signals decrypted. Static still buzzing.</footer>
    </>
  );
}
