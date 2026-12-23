// The Pro tips page: each tip with a drawn scene that shows what it does.
import type { ReactNode } from "react";
import { PRO_TIPS, TIPS } from "./content";
import pinterest from "./logos/pinterest.svg";
import youtube from "./logos/youtube.svg";
import { media } from "./media";
import { CopyButton, Head, Text, clip } from "./ui";

const Poster = ({ of, className }: { of: string; className?: string }) => (
  <img className={className} src={media(`${of}.webp`)} alt="" loading="lazy" />
);
const Loop = ({ folder, id }: { folder: string; id: string }) => {
  const files = clip(folder, id);
  return <video src={files.loop} poster={files.poster} muted loop autoPlay playsInline />;
};
const Phone = ({ children }: { children: ReactNode }) => <div className="phone">{children}</div>;
const Laptop = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="laptop"><div className="screen"><b>{name}</b>{children}</div></div>
);
const Job = ({ name, state, done }: { name: string; state: string; done: number }) => (
  <div className="job"><span>{name}</span><small>{state}</small><i style={{ width: `${done}%` }} /></div>
);

/** The pins are our own samples. The chosen one and the result share a style. */
const LEFT = ["animation/clay-winter", "animation/rubber-hose-1930s", "animation/felt-puppets"];
const RIGHT = ["animation/pixel-art", "animation/open-world-game", "animation/knitted-documentary"];
const CHOSEN = "animation/rubber-hose-1930s";
const pins = (ids: string[]) => ids.map((id) => (
  <div key={id} className={id === CHOSEN ? "pin chosen" : "pin"}><Poster of={id} />{id === CHOSEN && <span>Copy link</span>}</div>
));

const SCENES: Record<string, { shows: string; scene: ReactNode }> = {
  "Copy a style from Pinterest or YouTube": {
    shows: "A pin with a style you like, its link sent to Claude, and your own video in the same style.",
    scene: (
      <>
        <div className="board">
          <header><img src={pinterest} alt="" /><span>1930s cartoon style</span><img src={youtube} alt="" /></header>
          <div className="pins"><div>{pins(LEFT)}</div><div>{pins(RIGHT)}</div></div>
        </div>
        <div className="chat">
          <p className="mine">Make my video in exactly the same style as this.</p>
          <p className="mine link"><img src={pinterest} alt="" />pinterest.com/pin/…</p>
          <p>Thick ink, greys only, film grain, rubber arms. Here is one test frame next to it. Go on?</p>
          <p className="mine">Yes!</p>
        </div>
        <Phone><Loop folder="concepts" id="black-and-white-cartoon-2" /></Phone>
      </>
    ),
  },
  "Run it on two computers": {
    shows: "Two computers with three concepts each. All finished videos arrive in one shared folder.",
    scene: (
      <>
        <div className="pair">
          <Laptop name="Computer 1">
            <Job name="Concept 1" state="Rendering" done={85} />
            <Job name="Concept 2" state="Editing" done={60} />
            <Job name="Concept 3" state="Clips" done={35} />
          </Laptop>
          <Laptop name="Computer 2">
            <Job name="Concept 4" state="Rendering" done={90} />
            <Job name="Concept 5" state="Editing" done={55} />
            <Job name="Concept 6" state="Clips" done={30} />
          </Laptop>
        </div>
        <div className="shared">
          <b>all-exports/</b>
          <div>
            {["microdrama-1", "talking-head-1", "game-look-1", "family-animation-1", "podcast-1", "handmade-worlds-1"].map((id) => (
              <Poster key={id} of={`concepts/${id}`} />
            ))}
          </div>
        </div>
      </>
    ),
  },
  "Leave it running and message it from anywhere": {
    shows: "A computer working at home, and a phone on which you approve a picture.",
    scene: (
      <>
        <Laptop name="At home, still on">
          <Job name="Concept 1" state="Waiting for you" done={45} />
          <Job name="Concept 2" state="Clips" done={65} />
          <Job name="Concept 3" state="Editing" done={80} />
        </Laptop>
        <Phone>
          <div className="chat">
            <p>Concept 1: the first frame is ready.</p>
            <Poster className="shot" of="steps/family-animation-frame" />
            <p className="mine">Good. Make the clips.</p>
            <p>Started. I will send you the export.</p>
          </div>
        </Phone>
      </>
    ),
  },
  "Use a server that is always on": {
    shows: "A server that works at night, and the finished video on your phone in the morning.",
    scene: (
      <>
        <div className="server">
          <header><i /><i /><i /><b>03:12</b></header>
          <ul>
            <li>Clips downloaded</li>
            <li>Every line transcribed</li>
            <li>Cut with code</li>
            <li className="now">Checking the exports</li>
          </ul>
        </div>
        <Phone>
          <Loop folder="concepts" id="narrated-3d-story-1" />
          <p className="notice"><b>07:30</b> Concept 3 is ready to watch.</p>
        </Phone>
      </>
    ),
  },
};

export function Tips() {
  return (
    <>
      <Head title={PRO_TIPS!.head.title!}>{PRO_TIPS!.head.summary}</Head>
      {TIPS.map(({ name, text, prompt }) => {
        const drawn = SCENES[name];
        if (!drawn) throw new Error(`src/tips.tsx has no scene for "${name}"`);
        return (
          <section key={name} className="tip">
            <h2>{name}</h2>
            <div className="scene" role="img" aria-label={drawn.shows}>{drawn.scene}</div>
            <Text>{text}</Text>
            {prompt && (
              <div className="prompt">
                <CopyButton small label="Copy prompt" name={name} text={() => prompt} />
                <pre tabIndex={0} aria-label={`Prompt: ${name}`}>{prompt}</pre>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
