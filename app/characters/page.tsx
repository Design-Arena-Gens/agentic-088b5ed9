import { SiteNav } from "@/components/SiteNav";

const characterSheets = [
  {
    name: "Punpun Punyama",
    tag: "The ghost wearing a bird mask",
    notes: [
      "Presented as a geometric doodle to weaponize projection. His invisibility lets the reader graft their own dread onto him.",
      "Speech balloons shrink as he ages. The white space around his words widens, implying soundless shouting.",
      "Hidden detail: his pupils only appear during dissociative breaks. Look at volume 11, chapter 134—pinpoint eyes aligned with the panel gutters."
    ]
  },
  {
    name: "Aiko Tanaka",
    tag: "Comet pilgrim",
    notes: [
      "Drawn with cinematic realism to counter Punpun’s abstraction. The imbalance sells the power differential.",
      "Her childhood injuries are framed off-panel; all we see is aftermath. Asano refuses voyeurism while still indicting the violence.",
      "She repeats the phrase “let’s run away” 11 times across the series. Each iteration loses syllables, ending as a hoarse whisper."
    ]
  },
  {
    name: "Sachi Nanjou",
    tag: "Failed documentarian",
    notes: [
      "Introduced as an outsider artist tracking trauma with field notes. She’s the stand-in for any reader trying to narrativize chaos.",
      "Her draft manga mimics early Punpun chapters—an admission that telling the story risks replicating the harm.",
      "Volume 12 reveals she keeps Polaroids of clouds. Background detail on page corners. She is cataloguing skies Punpun ignores."
    ]
  },
  {
    name: "Yuuichi Punyama",
    tag: "Uncle with a rusted halo",
    notes: [
      "Trauma’s echo chamber. His arcs repeat Punpun’s future in rehearsal mode, offering a warning he can’t hear.",
      "Panels with Yuuichi often tilt two degrees off vertical. Your subconscious reads the imbalance as motion sickness.",
      "He jokes about movies to dodge intimacy. Check the frequency: film references spike before every relapse."
    ]
  }
];

const satellites = [
  {
    header: "Pegasus Cult Trio",
    body:
      "Their slapstick choreography masks apocalyptic intent. Observe their apartment: empty shelves, folding chairs, dream boards with missing pictures. They emptied their lives on purpose to make room for annihilation."
  },
  {
    header: "Seki & Shimizu",
    body:
      "Elementary classmates weaponized by adult neglect. Seki’s arc is a manual for quiet self-destruction: steady job, empty apartment, unspoken jealousy for Punpun’s collapse because at least it’s honest."
  },
  {
    header: "Midori (Aiko’s mother)",
    body:
      "A walking cautionary tale. Her scenes are bathed in fluorescent white, no shadows. She’s already a ghost, even before the kitchen knife."
  }
];

export default function CharactersPage() {
  return (
    <>
      <SiteNav />
      <main>
        <section>
          <p className="meta">Personnel file</p>
          <h1 className="section-heading">Character Ruins</h1>
          <p>
            No heroes reside here. Just people rehearsing their coping routines
            until the routines calcify. Goodnight Punpun hands each character a
            ritual and watches it devour them. Below are the autopsies.
          </p>
        </section>

        <section>
          <p className="meta">Primary subjects</p>
          <div className="grid">
            {characterSheets.map((sheet) => (
              <article key={sheet.name}>
                <h2 className="section-sub">{sheet.name}</h2>
                <p>{sheet.tag}</p>
                <ul>
                  {sheet.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Satellite bodies</p>
          <div className="grid grid--two">
            {satellites.map((item) => (
              <article key={item.header}>
                <h3 className="section-sub">{item.header}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <p className="meta">Anatomy of silence</p>
          <div className="grid">
            <p>
              Punpun’s “voice” balloon is black ink on white void. Aiko’s is
              standard manga typography. When he finally confesses love, the font
              sizes align for a single page. After that, hers shrinks and his
              stays bold. The relationship dies right there. Hidden in plain
              sight.
            </p>
            <p>
              Watch the hands. Every major decision is telegraphed through hand
              framing. Punpun’s tremors during the convenience-store scene,
              Yuuichi’s clenched fist before the stairwell incident, Aiko’s open
              palm when she asks to run. Hands confess what dialogue refuses.
            </p>
            <p>
              Secondary cast members like Harumi and Keiko receive micro-panels,
              two inches wide, where they stare directly at readers. It’s Asano’s
              indictment. You kept flipping pages while they drowned.
            </p>
          </div>
        </section>
      </main>
      <footer>Faces logged. Empathy optional.</footer>
    </>
  );
}
