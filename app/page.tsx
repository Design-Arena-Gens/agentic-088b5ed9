import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";

const dossier = [
  {
    slug: "characters",
    title: "Character Ruins",
    excerpt:
      "Every Punpun mirror cracked in slow motion. Profiles of the boy, the comet girl, and the adults who call themselves grown."
  },
  {
    slug: "themes",
    title: "Themes & Rot",
    excerpt:
      "Faith, futility, intimacy, and the casual violence of hope. No tidy morals. Just lingering stains."
  },
  {
    slug: "motifs",
    title: "Symbols, Birds, Static",
    excerpt:
      "Icons that look like jokes until they cut you. Omniscient triangles, cult hymns, collapsing cities."
  },
  {
    slug: "process",
    title: "Craft & Machinery",
    excerpt:
      "Inio Asano’s mechanical precision disguised as chaos. Layout tricks, panel pacing, photographic grit."
  }
];

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <section>
          <p className="meta">Field report</p>
          <h1 className="section-heading">Goodnight Punpun: Exhaustive Autopsy</h1>
          <p>
            They said it was a coming-of-age story. Cute bird-boy, adolescent
            malaise. They were lying. Goodnight Punpun is a sustained psychic
            collapse told with the patience of a funeral director and the venom
            of a late-night radio confession. This archive strips the carcass.
          </p>
        </section>

        <section>
          <p className="meta">Orientation</p>
          <div className="grid grid--two">
            {dossier.map((item) => (
              <article key={item.slug}>
                <h2 className="section-sub">{item.title}</h2>
                <p>{item.excerpt}</p>
                <p>
                  <Link href={`/${item.slug}`}>Enter dossier →</Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Synopsis without anesthetic</p>
          <div className="grid">
            <p>
              Punpun Punyama starts as a doodle with dot eyes. The anonymity is
              deliberate. He is every isolated kid in post-bubble Japan, numb
              beneath fluorescent lighting. His family fractures. A girl named
              Aiko promises escape through a comet cult fantasy. The story never
              blinks. Punpun keeps growing older, taller, sharper, yet remains
              drawn as a crude bird thing. The dissonance fuels the dread.
            </p>
            <p>
              Across thirteen volumes, we witness love curdle, faith metastasize,
              and adulthood masquerade as competence. Side characters orbit with
              their own cataclysms: Sachi sketching a manga she can’t finish,
              Pegasus preaching ecstatic oblivion, Uncle Yuichi repeating trauma
              like a mantra. Punpun cycles through self-loathing, passive
              cruelty, and the hollow idea of redemption. Nobody gets absolution.
            </p>
          </div>
        </section>

        <section>
          <p className="meta">Timeline, because chaos still obeys clocks</p>
          <div className="timeline">
            <div className="timeline-item">
              <h3 className="section-sub">Childhood Reverberation</h3>
              <p>
                Volumes 1-3. Elementary school. Father jailed for domestic abuse.
                Mother fading. Punpun weaponizes silent compliance. Aiko’s comet
                oath becomes their private religion. God appears as a leering
                afro-headed caricature, mocking every prayer they attempt.
              </p>
            </div>
            <div className="timeline-item">
              <h3 className="section-sub">Hormonal Apocalypse</h3>
              <p>
                Volumes 4-7. Middle school into high school. Sexual awakening
                framed as horror. Punpun’s internal monologue fractures into
                multiple voices. He stalks, retreats, sabotages. Sachi arrives,
                diagnosing his inertia. Pegasus cult surfaces, offering cheery
                annihilation. Nobody laughs.
              </p>
            </div>
            <div className="timeline-item">
              <h3 className="section-sub">Adult Ruin</h3>
              <p>
                Volumes 8-13. Aiko re-enters. Flight fantasy turns into a
                murder-suicide road trip. They run. Punpun fails to save her.
                He returns home with guilt as the only souvenir. Final chapters
                deny catharsis: Punpun remains a walking absence, raising a child
                under a sky that refuses epiphanies.
              </p>
            </div>
          </div>
        </section>

        <section>
          <p className="meta">Thesis fragments</p>
          <div className="grid">
            <blockquote className="pullquote">
              Adolescence isn’t a bridge. It’s a landfill we pretend is
              temporary while we keep dumping formative garbage into it.
            </blockquote>
            <blockquote className="pullquote">
              Faith is portrayed as cosplay performed for gods who already know
              you’re bluffing. They grant wishes anyway, as a joke.
            </blockquote>
            <blockquote className="pullquote">
              Love survives, technically, but only by downgrading itself into
              mutual toleration. Punpun accepts this because the alternative is
              oblivion, and he’s already tried that.
            </blockquote>
          </div>
        </section>
      </main>
      <footer>
        Compiled in monochrome. No highlighted spoilers. Every bruise catalogued.
      </footer>
    </>
  );
}
