import { SiteNav } from "@/components/SiteNav";

const themeSections = [
  {
    title: "Faith as performance art",
    body: [
      "Punpun treats prayer like blackmail. He bargains with an afro-headed deity who laughs back. The joke is that the god is just his own intrusive thought wearing a party wig.",
      "The Pegasus cult weaponizes self-help platitudes. Their scripture is a collage of self-improvement slogans pasted over doomsday diagrams. It’s the natural endpoint of desperate belief."
    ],
    detail:
      "Hidden detail: whenever a character prays, the panel gutters thicken. The narrative literally boxes them in."
  },
  {
    title: "Love as mutually assured destruction",
    body: [
      "Every romance subplot ends with collateral damage. Punpun and Aiko trail police reports. Yuuichi and Midori inherit scars. Seki watches from afar, convinced love is a scam.",
      "Asano draws intimacy scenes with clinical precision—no hatching, no speed lines. It feels like holding your breath. You’re waiting for the inevitable fracture."
    ],
    detail:
      "Count the eyes: characters look directly at each other in fewer than a dozen panels. Usually they stare past, as if the future might offer a softer sentence. It never does."
  },
  {
    title: "Capitalism’s flavorless hell",
    body: [
      "Adult Punpun works dead-end logistics jobs. The break rooms are fluorescent coffins with motivational posters, the text blurred out. Even inspiration refuses to clock in.",
      "Money never solves anything. Debts get paid, but guilt accrues interest."
    ],
    detail:
      "Volume 10 inserts receipts and invoices as panel backgrounds. You’re literally reading expenditures instead of dialogue."
  },
  {
    title: "Violence of inheritance",
    body: [
      "Trauma in Punpun is a relay race. Parents hand the baton to children while apologizing mid-stride.",
      "Yuichi’s flashbacks bleed into Punpun’s present-day scenes. The page layouts merge timelines, implying history refuses to stay buried."
    ],
    detail:
      "Note the repeated motif of staircases. Falling, climbing, stalling. The vertical axis is destiny and nobody can decide which direction is salvation."
  }
];

export default function ThemesPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section>
          <p className="meta">Motives exposed</p>
          <h1 className="section-heading">Themes & Rot</h1>
          <p>
            Punpun is generous with despair. Every volume peels back another
            societal comfort blanket. These are the culprits underneath. Stark.
            Unforgiving. Mildly amused by how hard we try to look away.
          </p>
        </section>

        {themeSections.map((theme) => (
          <section key={theme.title}>
            <h2 className="section-sub">{theme.title}</h2>
            <div className="grid">
              {theme.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="meta">{theme.detail}</p>
            </div>
          </section>
        ))}

        <section>
          <p className="meta">The joke nobody laughs at</p>
          <div className="grid">
            <p>
              Asano seeds comedy to make the dread digestible. The afro-god is a
              gag. The cult’s theme song is a gag. The little astronomy club
              anecdote is a gag. Every joke curdles. Laughter is the set-up, not
              the release.
            </p>
            <p>
              It’s why the series feels exhausting yet irresistible. You keep
              reading because the punchline might redeem someone. It won’t. The
              only reward is clarity—and the slow realization that clarity is
              heavier than ignorance.
            </p>
          </div>
        </section>
      </main>
      <footer>
        Themes catalogued. Optimism misplaced in the nearest bin.
      </footer>
    </>
  );
}
