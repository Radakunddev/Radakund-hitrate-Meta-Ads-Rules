import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { marked } from "marked";
import { media } from "./media";
import { Link } from "./router";

/** Copies by the old way where a browser inside another app refuses the new one. */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

export function CopyButton({
  text,
  label = "Copy prompt",
  name,
  small,
}: {
  text: () => string;
  label?: string;
  name: string;
  small?: boolean;
}) {
  const [state, setState] = useState<"idle" | "copied" | "blocked">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    setState((await writeClipboard(text())) ? "copied" : "blocked");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };
  return (
    <button
      type="button"
      className={small ? "copy small" : "copy"}
      data-state={state}
      aria-label={`${label}: ${name}`}
      onClick={() => void copy()}
    >
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "blocked" ? "Select it by hand" : label}
      </span>
    </button>
  );
}

export type Clip = { video: string; loop: string; poster: string };
export const clip = (folder: string, id: string): Clip => ({
  video: media(`${folder}/${id}.mp4`),
  loop: media(`${folder}/${id}.loop.mp4`),
  poster: media(`${folder}/${id}.webp`),
});

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A card whose hook plays silently when pointed at, or on a phone when in full view. */
export function ClipCard({
  to,
  name,
  note,
  files,
  prompt,
}: {
  to: string;
  name: string;
  note: string;
  files: Clip;
  prompt: () => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!ref.current || !matchMedia("(hover: none)").matches || still()) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(Boolean(entry && entry.intersectionRatio >= 0.85)),
      { threshold: [0, 0.85] },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <article className="clip">
      <div
        ref={ref}
        className="frame"
        onPointerEnter={(event) => event.pointerType === "mouse" && setActive(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setActive(false)}
      >
        <Link to={to} aria-label={`Open ${name}`} onFocus={() => setActive(true)} onBlur={() => setActive(false)}>
          <img src={files.poster} alt="" loading="lazy" decoding="async" />
          {active && <video src={files.loop} muted loop autoPlay playsInline />}
        </Link>
      </div>
      <div className="under">
        <div>
          <h3>{name}</h3>
          <p>{note}</p>
        </div>
        <CopyButton small label="Copy" name={name} text={prompt} />
      </div>
    </article>
  );
}

export function Player({ files }: { files: Clip }) {
  return (
    <video key={files.video} className="player" src={files.video} poster={files.poster} controls playsInline preload="metadata" loop />
  );
}

/** Our own Markdown from content/, never a visitor's. */
export function Text({ children }: { children: string }) {
  // A link inside the site also works when the site lives in a subfolder.
  const html = useMemo(
    () => marked.parse(children, { async: false }).replaceAll('href="/', `href="${import.meta.env.BASE_URL}`),
    [children],
  );
  return <div className="text" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Head({ title, aside, children }: { title: string; aside?: string; children?: ReactNode }) {
  return (
    <header className="head">
      <h1>{title}{aside && <> <small className="aside">{aside}</small></>}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}

/** The fan of playing clips: posters first, then the loops. */
export function Fan({ items }: { items: { to: string; name: string; files: Clip }[] }) {
  const [play, setPlay] = useState(false);
  useEffect(() => setPlay(!still()), []);
  const middle = (items.length - 1) / 2;
  return (
    <div className="fan">
      {items.map(({ to, name, files }, index) => {
        const at = index - middle;
        const far = Math.abs(at);
        return (
          <Link
            key={to}
            to={to}
            aria-label={`Open ${name}`}
            className={far === 3 ? "wide" : undefined}
            style={{
              translate: `calc(-50% + ${at} * var(--step)) ${far * far * 9}px`,
              rotate: `${at * 4}deg`,
              zIndex: 10 - far,
            }}
          >
            <img src={files.poster} alt="" />
            {play && <video src={files.loop} muted loop autoPlay playsInline />}
          </Link>
        );
      })}
    </div>
  );
}
