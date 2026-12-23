import { earlier, logosIn, makingOf, type Making } from "./making";
import { Link } from "./router";

/** What a step gives you, drawn small: a sheet, a frame, a clip, a voice, an edit. */
const person = (x: number, y: number, size: number) => (
  <g key={x}>
    <circle cx={x} cy={y} r={size} />
    <path d={`M${x - size * 1.7} ${y + size * 4.2}v-${size * 1.1}a${size * 1.7} ${size * 1.7} 0 0 1 ${size * 3.4} 0v${size * 1.1}z`} />
  </g>
);
const wave = [10, 22, 34, 18, 40, 26, 12, 30, 20, 36, 14];
const DRAWINGS: Record<Making, React.ReactNode> = {
  script: <g className="line"><rect x="32" y="6" width="46" height="60" rx="4" /><path d="M41 20h28M41 30h28M41 40h28M41 50h16" /></g>,
  sheet: <><rect className="line" x="6" y="12" width="98" height="48" rx="4" />{person(22, 27, 4.4)}{person(40, 27, 4.4)}{person(58, 27, 4.4)}{person(84, 27, 6.6)}</>,
  frame: <><rect className="line" x="36" y="4" width="38" height="64" rx="4" />{person(55, 30, 6.5)}<path className="line" d="M37 58h36" /></>,
  clip: <><rect className="line" x="20" y="8" width="32" height="56" rx="4" /><rect className="line" x="58" y="8" width="32" height="56" rx="4" /><path d="M30 28v16l14-8zM68 28v16l14-8z" /></>,
  voice: <g className="line">{wave.map((height, at) => <path key={at} d={`M${15 + at * 8} ${36 - height / 2}v${height}`} />)}</g>,
  music: <><path className="line" d="M42 52V16l30-6v36" /><circle cx="36" cy="52" r="7" /><circle cx="66" cy="46" r="7" /></>,
  screen: <><rect className="line" x="16" y="10" width="78" height="48" rx="4" /><path className="line" d="M40 66h30" /><path d="M48 24l18 9-8 2.500-3 8z" /></>,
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
            <svg viewBox="0 0 110 72" aria-hidden="true">{DRAWINGS[kind]}</svg>
            <h3>{name}</h3>
            <p className="model"><Logos of={model} />{model}</p>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="credit">
        {note && `${note}. Happy Wan is what we use now. `}
        <Link to="/workflow">See every step with its prompt</Link>
      </p>
    </section>
  );
}
