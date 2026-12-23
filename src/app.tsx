import { useEffect, useMemo, useState } from "react";
import {
  AGENTS, ANIMATION, CONCEPTS, FOLDERS, REPOS, RULES, SAMPLES, WORKFLOWS,
  animationPrompt, conceptPrompt, fit, list, rulePrompt, steps, workflowPrompt, type Doc,
} from "./content";
import { Flow, Logos } from "./flow";
import lumenBrain from "./logos/lumenbrain.webp";
import { Link, usePath } from "./router";
import { STYLES, STYLE_MUSIC, stylePrompt, type VideoStyle } from "./styles";
import { EDIT_TOOLS, VIDEO_STYLE_THEMES, isEditTool, type EditTool } from "./styles/options";
import { Tips } from "./tips";
import { ClipCard, CopyButton, Fan, Head, Player, Text, clip } from "./ui";

const sampleClips = (id: string) =>
  Array.from({ length: SAMPLES[id] ?? 0 }, (_, index) => clip("concepts", `${id}-${index + 1}`));

const SECTIONS = [
  { to: "/agents", name: "Agents" },
  { to: "/workflow", name: "Workflow" },
  { to: "/concepts", name: "Concept types" },
  { to: "/editing", name: "Editing styles" },
  { to: "/animation", name: "Animation styles" },
  { to: "/rules", name: "Rules" },
  { to: "/repos", name: "Repositories" },
  { to: "/tips", name: "Pro tips" },
];

/** The hooks that play in the start page's fan, each with its concept type. */
const FAN = ["microdrama", "reality-show", "game-look", "retro-cartoon", "family-animation", "handmade-worlds", "nature-documentary-animated"];

const REPO = "https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules.git";
/** What to paste to Claude Code: the whole repository, and later its newest version. */
const COMMANDS = [
  {
    label: "Copy everything to Claude",
    text: `Run git clone ${REPO} ~/hitrate-playbook, then read its AGENTS.md and follow it.`,
  },
  {
    label: "Make it up to date",
    text: "Run git -C ~/hitrate-playbook pull --ff-only, then read its CHANGELOG.md and tell me what is new.",
  },
];

/** The rule pages that are also skills, in skills/. */
const SKILLS = RULES.filter(({ head }) => head.skill);
const INSTALL = "npx skills add Radakunddev/Radakund-hitrate-Meta-Ads-Rules";

/** The program the prompts are written for, kept between visits. */
function useTool() {
  const [tool, setTool] = useState<EditTool>(() => {
    try {
      const saved = localStorage.getItem("tool");
      return isEditTool(saved) ? saved : "ae";
    } catch {
      return "ae";
    }
  });
  const choose = (next: EditTool) => {
    setTool(next);
    try {
      localStorage.setItem("tool", next);
    } catch {
      /* A private window may refuse it; the choice still holds on this page. */
    }
  };
  return [tool, choose] as const;
}

function ToolSwitch({ tool, onChange }: { tool: EditTool; onChange: (tool: EditTool) => void }) {
  return (
    <div className="switch" role="group" aria-label="Prompt for">
      {EDIT_TOOLS.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={id === tool} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}

const styleCard = (style: VideoStyle, tool: EditTool) => (
  <ClipCard
    key={style.id}
    to={`/editing/${style.id}`}
    name={style.name}
    note={style.bestFor.slice(0, 2).join(", ")}
    files={clip("editing", style.id)}
    prompt={() => stylePrompt(style, tool)}
  />
);

const conceptCard = (doc: Doc) => (
  <ClipCard
    key={doc.id}
    to={`/concepts/${doc.id}`}
    name={doc.head.title!}
    note={doc.head.summary!}
    files={sampleClips(doc.id)[0]!}
    prompt={() => conceptPrompt(doc)}
  />
);

const animationCard = (doc: Doc) => (
  <ClipCard
    key={doc.id}
    to={`/animation/${doc.id}`}
    name={doc.head.title!}
    note={doc.head.summary!}
    files={clip("animation", doc.id)}
    prompt={() => animationPrompt(doc)}
  />
);

/** The concept types under the name of their group, on the start page and on their own. */
function ConceptGroups() {
  return [...new Set(CONCEPTS.map((item) => item.head.group))].map((group) => (
    <section key={group} className="group">
      <h2>{group}</h2>
      <div className="wall">{CONCEPTS.filter((item) => item.head.group === group).map(conceptCard)}</div>
    </section>
  ));
}

function Rows({ docs, folder, prompt }: { docs: readonly Doc[]; folder: string; prompt: (doc: Doc) => string }) {
  return (
    <ul className="rows">
      {docs.map((doc) => (
        <li key={doc.id}>
          <Link to={`/${folder}/${doc.id}`}>
            <h3>{doc.head.title}</h3>
            <p>{doc.head.summary}</p>
          </Link>
          <CopyButton small label="Copy" name={doc.head.title!} text={() => prompt(doc)} />
        </li>
      ))}
    </ul>
  );
}

/** The sample videos name the app the styles were first made for. */
const MadeFor = () => (
  <p className="made-for">
    I first made these styles for my own app, <a href="https://lumenbrain.app" target="_blank" rel="noreferrer"><img src={lumenBrain} alt="" width="18" height="18" />Lumen Brain</a>,
    so the voice in the videos mentions it. Here I share them with everyone: you don't need the app to use them.
  </p>
);

/** The types with a sample video first, as cards; the others as rows. */
function Home({ tool, setTool }: ToolProps) {
  return (
    <>
      <section className="hero">
        <h1>AI Video Ads Workflows</h1>
        <p>
          Built to be run by agents, and to move fast: several concepts at once, each with its own agent. It asks first how
          many you want. You approve every concept, then the pictures and the budget. <Link to="/agents">See how it works</Link>
        </p>
        <div className="commands">
          {COMMANDS.map(({ label, text }) => (
            <div key={label} className="command">
              <code>{text}</code>
              <CopyButton small label={label} name="for Claude Code" text={() => text} />
            </div>
          ))}
        </div>
        <Fan
          items={FAN.map((id) => ({
            to: `/concepts/${id}`,
            name: CONCEPTS.find((item) => item.id === id)!.head.title!,
            files: clip("work", id),
          }))}
        />
      </section>
      <section className="block">
        <h2>Concept types</h2>
        <ConceptGroups />
        <Link className="more" to="/concepts">See all {CONCEPTS.length} concept types</Link>
      </section>
      <section className="block">
        <h2>How we make one</h2>
        <Rows docs={WORKFLOWS} folder="workflow" prompt={workflowPrompt} />
      </section>
      <section className="block">
        <div className="bar">
          <h2>Editing styles <small className="aside">(Works with every tool)</small></h2>
          <ToolSwitch tool={tool} onChange={setTool} />
        </div>
        <MadeFor />
        <div className="wall">{STYLES.slice(0, 12).map((style) => styleCard(style, tool))}</div>
        <Link className="more" to="/editing">See all {STYLES.length} editing styles</Link>
      </section>
      <section className="block">
        <h2>Animation styles</h2>
        <div className="wall">{ANIMATION.map(animationCard)}</div>
      </section>
      <section className="block">
        <h2>Rules</h2>
        <Rows docs={RULES.slice(0, 5)} folder="rules" prompt={rulePrompt} />
        <Link className="more" to="/rules">See all {RULES.length} rule pages</Link>
      </section>
    </>
  );
}

type ToolProps = { tool: EditTool; setTool: (tool: EditTool) => void };

function Editing({ tool, setTool }: ToolProps) {
  const [theme, setTheme] = useState("");
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/);
  const shown = STYLES.filter((style) => {
    const text = [style.name, style.tagline, style.placement, ...style.bestFor].join(" ").toLowerCase();
    return (!theme || style.theme === theme) && words.every((word) => text.includes(word));
  });
  return (
    <>
      <Head title="Editing styles" aside="(Works with every tool)">
        Each one is shown on the same sample video. Pick your program, then copy the prompt.
      </Head>
      <MadeFor />
      <div className="tools">
        <ToolSwitch tool={tool} onChange={setTool} />
        <input type="search" placeholder="Search styles" aria-label="Search styles" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="filters" role="group" aria-label="Theme">
        {["", ...VIDEO_STYLE_THEMES].map((name) => (
          <button key={name} type="button" aria-pressed={theme === name} onClick={() => setTheme(name)}>
            {name || "All"}
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="wall">{shown.map((style) => styleCard(style, tool))}</div>
      ) : (
        <p className="empty">No style matches that. Try a shorter word.</p>
      )}
    </>
  );
}

function StylePage({ style, tool, setTool }: { style: VideoStyle } & ToolProps) {
  const prompt = useMemo(() => stylePrompt(style, tool), [style, tool]);
  const at = STYLES.indexOf(style);
  const track = STYLE_MUSIC[style.id];
  return (
    <div className="detail">
      <Player files={clip("editing", style.id)} />
      <div className="side">
        <Head title={style.name}>{style.tagline}</Head>
        <dl>
          <dt>Best for</dt>
          <dd>{style.bestFor.join(", ")}</dd>
          <dt>Text position</dt>
          <dd>{style.placement}</dd>
          <dt>Colours</dt>
          <dd className="dots">
            {style.palette.map((colour) => (
              <span key={colour} title={colour} style={{ background: colour }} />
            ))}
          </dd>
        </dl>
        <ToolSwitch tool={tool} onChange={setTool} />
        <CopyButton name={style.name} text={() => prompt} />
        <pre tabIndex={0} aria-label="Prompt">{prompt}</pre>
        {track && (
          <p className="credit">
            Music: “{track}” by <a href="https://www.scottbuckley.com.au" rel="noreferrer">Scott Buckley</a>, CC BY 4.0
          </p>
        )}
        <Steps folder="editing" items={STYLES.map(({ id, name }) => ({ id, name }))} at={at} />
      </div>
    </div>
  );
}

function Steps({ folder, items, at }: { folder: string; items: { id: string; name: string }[]; at: number }) {
  const before = items[at - 1];
  const after = items[at + 1];
  return (
    <nav className="steps" aria-label="Previous and next">
      {before ? <Link to={`/${folder}/${before.id}`}>‹ {before.name}</Link> : <span />}
      {after && <Link to={`/${folder}/${after.id}`}>{after.name} ›</Link>}
    </nav>
  );
}

function Workflow({ doc }: { doc: Doc }) {
  return (
    <>
      <Head title="Workflow">What to make, in which order, and with which model. Use any tool that has the model.</Head>
      <nav className="switch" aria-label="Kind of video">
        {WORKFLOWS.map(({ id, head }) => (
          <Link key={id} to={`/workflow/${id}`} aria-current={id === doc.id ? "page" : undefined}>{head.title}</Link>
        ))}
      </nav>
      <p className="lead">{doc.head.summary}</p>
      <CopyButton label="Copy the whole workflow" name={doc.head.title!} text={() => workflowPrompt(doc)} />
      <ol className="path">
        {steps(doc).map((step) => (
          <li key={step.name}>
            <h2>{step.name}</h2>
            <dl>
              <dt>Model</dt>
              <dd className="model"><Logos of={step.model} />{step.model}</dd>
              <dt>Made from</dt>
              <dd>{step.from}</dd>
              <dt>You get</dt>
              <dd>{step.result}</dd>
            </dl>
            <Text>{step.text}</Text>
            {step.prompt && (
              <div className="prompt">
                <CopyButton small label="Copy prompt" name={step.name} text={() => step.prompt} />
                <pre tabIndex={0} aria-label={`Prompt: ${step.name}`}>{step.prompt}</pre>
              </div>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}

/** The checks of content/rules/agent-feedback-loops.md, in a line each. */
const LOOPS = [
  ["Look", "Opens every picture and clip, and the frames at every changed cut."],
  ["Listen", "Measures music, sound effects and loudness. Never guesses."],
  ["Read", "Transcribes every clip and export, and compares it with the script."],
  ["Same voice", "Compares all the clips of one person."],
  ["Verify", "Size, length, black frames and loudness of every export."],
  ["Learn", "Turns each note into a rule, so the fault does not come back."],
] as const;

/** Who hands work to whom, then each agent's prompt. */
function Agents() {
  return (
    <>
      <Head title="Agents">
        The whole workflow runs in agents, and several concepts are made at once. You make the decisions; they write the
        prompts, make the videos and check them.
      </Head>
      <ol className="crew">
        <li><h2>You</h2><p>Pick the ideas and approve every concept, before production starts.</p></li>
        <li><h2>Lead</h2><p>Starts an agent for each concept and collects the questions.</p></li>
        <li className="side-by-side">
          {[1, 2, 3].map((number) => (
            <div key={number}><h2>Concept {number}</h2><p>Pictures, clips, edit, export.</p></div>
          ))}
        </li>
        <li><h2>Checker</h2><p>Did not make it, so it sees the faults.</p></li>
        <li><h2>You</h2><p>Judge the finished videos.</p></li>
      </ol>
      <h2>Fast on one computer</h2>
      <ul className="fast">
        <li>All concepts are written and approved before production starts, so nobody stops to rewrite a script.</li>
        <li>Pictures, clips and voices are made on the models’ servers, so every concept can wait for them at the same time.</li>
        <li>While one concept’s clips are being made, another is checked or edited.</li>
        <li>Only the edit and the final render use your computer. The concepts take turns.</li>
        <li>Questions come to you together, so one answer moves the whole batch.</li>
      </ul>
      <h2>How the agents check their own work</h2>
      <dl className="loops">
        {LOOPS.map(([name, text]) => (
          <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
        ))}
      </dl>
      <Link className="more loops-more" to="/rules/agent-feedback-loops">See every check in detail</Link>
      <h2>Where the files go</h2>
      <p className="lead">Every finished video is in one folder. Each concept keeps its own sources and only links to its videos, so nothing is stored twice.</p>
      <pre className="folders" tabIndex={0} aria-label="The project's folders">{FOLDERS}</pre>
      <Link className="more loops-more" to="/rules/output-folders">See the folder rules</Link>
      <ol className="path">
        {AGENTS.map(({ id, head, body }) => (
          <li key={id}>
            <h2>{head.title}</h2>
            <p className="lead">{head.summary}</p>
            <dl>
              <dt>Who uses it</dt>
              <dd>{head.who}</dd>
            </dl>
            <div className="prompt">
              <CopyButton small label="Copy prompt" name={head.title!} text={() => body} />
              <pre tabIndex={0} aria-label={`Prompt: ${head.title}`}>{body}</pre>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function AnimationPage({ doc }: { doc: Doc }) {
  return (
    <div className="detail">
      <Player files={clip("animation", doc.id)} />
      <div className="side">
        <Head title={doc.head.title!}>{doc.head.summary}</Head>
        <dl>
          <dt>Pictures</dt>
          <dd><Logos of={doc.head.pictures!} />{doc.head.pictures}</dd>
          <dt>{doc.head.made ? "Video, recommended now" : "Video"}</dt>
          <dd><Logos of={doc.head.video!} />{doc.head.video}</dd>
          {doc.head.made && <><dt>This sample was made with</dt><dd>{doc.head.made}</dd></>}
          <dt>Best for</dt>
          <dd>{list(doc.head.best).join(", ")}</dd>
          {doc.head.asked && <><dt>Also asked for as</dt><dd>{doc.head.asked}</dd></>}
        </dl>
        <CopyButton label="Copy system prompt" name={doc.head.title!} text={() => animationPrompt(doc)} />
        <Text>{doc.body}</Text>
      </div>
    </div>
  );
}

function DocPage({ doc, docs, folder, prompt, label }: { doc: Doc; docs: Doc[]; folder: string; prompt: string; label: string }) {
  return (
    <article className={folder === "concepts" ? "doc wide" : "doc"}>
      <Head title={doc.head.title!}>{doc.head.summary}</Head>
      <CopyButton label={label} name={doc.head.title!} text={() => prompt} />
      {folder === "concepts" && SAMPLES[doc.id] && (
        <div className="samples">
          {sampleClips(doc.id).map((files) => <Player key={files.video} files={files} />)}
        </div>
      )}
      {folder === "concepts" && (
        <section className="fit">
          <h2>Who it is for</h2>
          <dl>
            {fit(doc).map(([name, text], at) => (
              <div key={name} className={["yes", "no"][at]}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {folder === "concepts" && <Flow id={doc.id} />}
      <Text>{doc.body}</Text>
      <Steps folder={folder} items={docs.map(({ id, head }) => ({ id, name: head.title! }))} at={docs.indexOf(doc)} />
    </article>
  );
}

function Repos() {
  return (
    <>
      <Head title="Repositories">
        Our own skills to install, and the open tools the pipeline uses.
      </Head>
      <section className="skills">
        <h2>Our own skills</h2>
        <p>Install all six in Claude Code with one line, or copy a single one.</p>
        <div className="command">
          <code>{INSTALL}</code>
          <CopyButton small label="Copy" name="the install command" text={() => INSTALL} />
        </div>
        <Rows docs={SKILLS} folder="rules" prompt={rulePrompt} />
      </section>
      <h2>Tools by others</h2>
      <p className="made-for">We link to them and copy none of their code. Check each licence before you build on it.</p>
      <ul className="rows">
        {REPOS.map((repo) => (
          <li key={repo.url}>
            <a href={repo.url} rel="noreferrer">
              <h3>{repo.name}</h3>
              <p>{repo.use}</p>
              <p className="licence">{repo.licence}</p>
            </a>
            <CopyButton small label="Copy link" name={repo.name} text={() => repo.url} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Page({ path, ...tools }: { path: string } & ToolProps) {
  const [, section, id] = path.split("/");
  const doc = (docs: Doc[]) => docs.find((item) => item.id === id);
  if (path === "/") return <Home {...tools} />;
  if (path === "/editing") return <Editing {...tools} />;
  if (path === "/agents") return <Agents />;
  if (path === "/repos") return <Repos />;
  if (path === "/tips") return <Tips />;
  if (path === "/animation")
    return (
      <>
        <Head title="Animation styles">Play a style, then copy its system prompt and give your assistant a script.</Head>
        <div className="wall">{ANIMATION.map(animationCard)}</div>
      </>
    );
  if (path === "/concepts")
    return (
      <>
        <Head title="Concept types">Pick the format before the script. Each prompt carries the rules of its format.</Head>
        <ConceptGroups />
      </>
    );
  if (path === "/rules")
    return (
      <>
        <Head title="Rules">Read them here, or copy a page into your assistant as a system prompt.</Head>
        <Rows docs={RULES} folder="rules" prompt={rulePrompt} />
      </>
    );
  if (section === "workflow") {
    const found = id ? doc(WORKFLOWS) : WORKFLOWS[0];
    if (found) return <Workflow key={found.id} doc={found} />;
  }
  if (section === "editing") {
    const style = STYLES.find((item) => item.id === id);
    if (style) return <StylePage style={style} {...tools} />;
  }
  if (section === "animation") {
    const found = doc(ANIMATION);
    if (found) return <AnimationPage doc={found} />;
  }
  if (section === "concepts") {
    const found = doc(CONCEPTS);
    if (found) return <DocPage doc={found} docs={CONCEPTS} folder="concepts" label="Copy prompt" prompt={conceptPrompt(found)} />;
  }
  if (section === "rules") {
    const found = doc(RULES);
    if (found) return <DocPage doc={found} docs={RULES} folder="rules" label="Copy as system prompt" prompt={rulePrompt(found)} />;
  }
  return (
    <Head title="This page is not here">
      <Link to="/">Go to the start page</Link>
    </Head>
  );
}

export function App() {
  const path = usePath();
  const [tool, setTool] = useTool();
  useEffect(() => {
    const title = document.querySelector("h1")?.textContent;
    document.title = path === "/" || !title ? "Hitrate workflow by Radakund" : `${title} · Hitrate workflow by Radakund`;
  }, [path]);
  return (
    <>
      <a className="skip" href="#main">Skip to the content</a>
      <div className="top">
        <Link to="/" className="logo">Hitrate workflow <small>by Radakund</small></Link>
        <nav aria-label="Sections">
          {SECTIONS.map(({ to, name }) => (
            <Link key={to} to={to} aria-current={path.startsWith(to) ? "page" : undefined}>{name}</Link>
          ))}
        </nav>
        <a className="github" href={REPO.replace(/\.git$/, "")} target="_blank" rel="noreferrer" aria-label="The whole repository on GitHub">
          <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
        </a>
      </div>
      <main id="main">
        <Page path={path} tool={tool} setTool={setTool} />
      </main>
    </>
  );
}
