import type { ReactNode } from "react";
import { earlier, logosIn, madeSample, makingOf, type Making } from "./making";
import { media } from "./media";
import { Link } from "./router";

/** The steps with nothing to photograph are drawn. */
const wave = [10, 22, 34, 18, 40, 26, 12, 30, 20, 36, 14];
const DRAWINGS: Partial<Record<Making, ReactNode>> = {
  voice: <g className="line">{wave.map((height, at) => <path key={at} d={`M${15 + at * 8} ${36 - height / 2}v${height}`} />)}</g>,
  screen: <g className="line">{[8, 27, 46].map((y, at) => <g key={y}><rect x="8" y={y} width="94" height="16" rx="3" /><path d={`M26 ${y}v16`} /><rect x={32 + at * 14} y={y + 3} width="10" height="10" rx="2" /></g>)}</g>,
  edit: <><g className="line"><rect x="8" y="14" width="40" height="12" rx="3" /><rect x="52" y="14" width="50" height="12" rx="3" /><rect x="8" y="31" width="62" height="12" rx="3" /><rect x="8" y="48" width="94" height="12" rx="3" /></g><path d="M64 6h8l-3 5v55h-2V11z" /></>,
};

export const Logos = ({ of }: { of: string }) =>
  logosIn(of).map(([name, logo]) => <img key={name} className="mark" src={logo} alt="" width="22" height="22" />);

export function Flow({ id }: { id: string }) {
  const note = earlier(id);
  return (
    <section className="making">
      <h2>How to make it</h2>
      <ol className="flow">
        {makingOf(id).map(({ kind, name, model, note: text }) => (
          <li key={name}>
            <div className="shown">
              {kind === "sheet" || kind === "frame" ? (
                <a href={media(`steps/${id}-${kind}.webp`)} target="_blank" rel="noreferrer" aria-label={`${name}, full size`}>
                  <img src={media(`steps/${id}-${kind}.webp`)} alt="" loading="lazy" />
                </a>
              ) : kind === "clip" ? (
                <video src={media(`concepts/${madeSample(id)}.loop.mp4`)} poster={media(`concepts/${madeSample(id)}.webp`)} muted loop playsInline autoPlay aria-label="The finished video, without sound" />
              ) : (
                <svg viewBox="0 0 110 72" aria-hidden="true">{DRAWINGS[kind]}</svg>
              )}
            </div>
            <h3>{name}</h3>
            <p className="model"><span><Logos of={model} /></span>{model}</p>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="credit">
        {note && `${note}. We now recommend ${makingOf(id).find(({ kind }) => kind === "clip")!.model}. `}
        <Link to="/workflow">See every step with its prompt</Link>
      </p>
    </section>
  );
}
