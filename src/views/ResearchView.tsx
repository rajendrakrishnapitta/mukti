import { useState } from "react";
import { research } from "../data/research";
import { useLanguage } from "../i18n";
import styles from "./ResearchView.module.css";

type Topic = "manifestation" | "hoffman";

const references = {
  manifestation: [
    ["Treva Brandon Scharf · Interview", "https://helenetstelian.com/getting-married-for-the-first-time-at-51-trevas-story/"],
    ["Abhinav Bindra · PTI", "https://sports.ndtv.com/olympics-2016/of-abhinav-bindra-fear-pizza-pole-and-olympic-gold-1482474"],
    ["Mary Grams · Associated Press", "https://abc13.com/amp/post/carrot-reveals-long-lost-diamond-ring-in-bizarre-story/2317341/"],
    ["Lindsay et al. (2019) · Social contact", "https://pubmed.ncbi.nlm.nih.gov/30808743/"],
    ["Rominger et al. (2024) · Meaningful coincidences", "https://pubmed.ncbi.nlm.nih.gov/38722266/"],
    ["Diaconis & Mosteller (1989) · Methods for studying coincidences", "https://www.stat.berkeley.edu/~aldous/157/Papers/diaconis_mosteller.pdf"],
    ["Williams (2021) · Release of effort, pp. 888–889", "https://www.journalofscientificexploration.org/index.php/jse/article/download/2359/1487#page=60"],
    ["Maier et al. (2018) · Quantum randomness", "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.00379/full"],
    ["Leser & Thoma (2026) · Manifestation research", "https://link.springer.com/article/10.1007/s12144-026-09315-y"],
  ],
  hoffman: [
    ["Hoffman, Singh & Prakash (2015) · The interface theory of perception", "https://doi.org/10.3758/s13423-015-0890-8"],
    ["Prakash et al. (2021) · Fitness beats truth in the evolution of perception", "https://pubmed.ncbi.nlm.nih.gov/33231784/"],
    ["Berke et al. (2022) · Flexible goals and accurate representations", "https://perception.yale.edu/papers/22-Berke-EtAl-CogSci.pdf"],
    ["Mattes (2026) · The case against The Case Against Reality", "https://link.springer.com/article/10.1007/s13752-026-00531-0"],
    ["Hoffman, Prakash & Prentner (2023) · Fusions of consciousness", "https://pubmed.ncbi.nlm.nih.gov/36673270/"],
    ["Hoffman (2008) · Conscious realism and the mind-body problem", "https://sites.socsci.uci.edu/~ddhoff/ConsciousRealism2.pdf#page=13"],
  ],
};

function Probability() {
  const { language, locale } = useLanguage();
  const t = research[language].manifestation;
  const [rate, setRate] = useState(2);
  const [count, setCount] = useState(50);
  const probability = 1 - (1 - rate / 100) ** count;
  const percent = (value: number) =>
    value.toLocaleString(locale, { style: "percent", maximumFractionDigits: 1 });
  return (
    <section className={styles.experiment}>
      <h2>{t.chance}</h2>
      <p>{t.setup}</p>
      <div className={styles.controls}>
        <label>
          <span>{t.rate} <b>{percent(rate / 100)}</b></span>
          <input type="range" min="0.5" max="7" step="0.5" value={rate}
            aria-label={t.rate} aria-valuetext={percent(rate / 100)}
            onChange={(e) => setRate(e.currentTarget.valueAsNumber)} />
        </label>
        <label>
          <span>{t.trials} <b>{count.toLocaleString(locale)}</b></span>
          <input type="range" min="1" max="100" value={count} aria-label={t.trials}
            onChange={(e) => setCount(e.currentTarget.valueAsNumber)} />
        </label>
      </div>
      <output className={styles.output} aria-live="polite">
        <strong>{percent(probability)}</strong> {t.result}
      </output>
      <div className={styles.track} aria-hidden="true">
        <div style={{ width: `${probability * 100}%` }} />
      </div>
      <p className={styles.note}>{t.math}</p>
    </section>
  );
}

const perspectives = ["depth", "small", "large"] as const;
const depths = [15, 65, 30, 95, 45];

function Pools() {
  const { language, locale } = useLanguage();
  const t = research[language].hoffman;
  const [mode, setMode] = useState<(typeof perspectives)[number]>("depth");
  return (
    <section className={styles.experiment}>
      <h2>{t.demo}</h2>
      <p>{t.setup}</p>
      <div className={styles.choices} role="group" aria-label={t.mode}>
        {perspectives.map((id) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
            {t[id]}
          </button>
        ))}
      </div>
      <ul className={styles.pools} aria-live="polite" aria-atomic="true">
        {depths.map((depth, i) => {
          const measure = mode === "depth";
          const feeds = mode === "small" ? depth <= 30 : depth >= 60;
          const level = measure ? depth : feeds ? 85 : 8;
          return (
            <li key={depth}>
              <span>{t.pool} {(i + 1).toLocaleString(locale)}</span>
              <svg viewBox="0 0 100 86" aria-hidden="true" className={measure || feeds ? styles.water : undefined}>
                <rect x="6" y="4" width="88" height="78" rx="14" fill="none" stroke="currentColor" opacity=".4" />
                <path d={`M11 ${71 - level * 0.65} q19 -6 39 0 t39 0 V67 Q89 77 79 77 H21 Q11 77 11 67Z`}
                  fill="currentColor" opacity={measure || feeds ? .45 : .16} />
                {!measure && <path d={feeds ? "M35 43L46 54L66 31" : "M37 43H63"} fill="none"
                  stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
              </svg>
              <b>{measure ? depth.toLocaleString(locale) : feeds ? t.suitable : t.unsuitable}</b>
            </li>
          );
        })}
      </ul>
      <p className={styles.note}>{t.example}</p>
    </section>
  );
}

function Horizon({ topic }: { topic: Topic }) {
  const sun = topic === "manifestation";
  return (
    <svg viewBox="0 0 260 200" className={styles.art} aria-hidden="true" fill="none">
      <g stroke="currentColor" opacity=".4">
        {[86, 73, 59].map((r) => <circle key={r} cx="130" cy="100" r={r} strokeDasharray={r === 73 ? "2 5" : undefined} />)}
        <path d="M5 100H255M130 2V198" />
      </g>
      {sun ? (
        <>
          <path d="M86 100a44 44 0 1 1 88 0" fill="var(--accent-secondary)" />
          <path d="M10 100H250" stroke="currentColor" />
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx="130" cy={110 + i * 6} rx={92 - i * 6} ry={4 + i * 0.22}
              stroke="currentColor" opacity={0.85 - i * 0.055} />
          ))}
          <path stroke="var(--accent-secondary)" strokeWidth="2" strokeLinecap="round"
            d="M100 107h58m-46 6h41m-46 7h48m-34 7h21m-18 7h16m-17 7h10" />
        </>
      ) : (
        <>
          <path d="M15 100Q130 -17 245 100Q130 217 15 100Z" fill="var(--bg-card)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="130" cy="100" r="48" stroke="var(--accent-secondary)" />
          {Array.from({ length: 18 }, (_, i) => (
            <ellipse key={i} cx="130" cy="100" rx="42" ry="14" stroke="currentColor"
              opacity=".7" transform={`rotate(${i * 10} 130 100)`} />
          ))}
          <circle cx="130" cy="100" r="20" fill="var(--bg-deep)" />
          <circle cx="137" cy="93" r="5" fill="var(--accent-secondary)" />
        </>
      )}
    </svg>
  );
}

export function ResearchView({ topic }: { topic: Topic }) {
  const { language } = useLanguage();
  const copy = research[language];
  const t = copy[topic];
  const m = copy.manifestation;
  const h = copy.hoffman;

  return (
    <article className={styles.reading} aria-labelledby="research-heading">
      <header className={styles.hero}>
        <div>
          <h1 id="research-heading">{t.title}</h1>
          <p>{t.question}</p>
        </div>
        <Horizon topic={topic} />
      </header>
      <p className={styles.lead}>{t.intro}</p>
      {topic === "manifestation" ? (
        <>
          <section>
            <h2>{m.stories}</h2>
            <ol className={styles.stories}>
              {[m.love, m.sport, m.ring].map((story, i) => <li key={i}>{story}</li>)}
            </ol>
            <p>{m.limit}</p>
          </section>
          <section>
            <h2>{m.evidence}</h2>
            <p>{m.behavior}</p>
            <p>{m.attention}</p>
          </section>
          <Probability />
          <section>
            <h2>{m.physics}</h2>
            <p>{m.test}</p>
            <p>{m.conclusion}</p>
          </section>
        </>
      ) : (
        <>
          <section>
            <h2>{h.interface}</h2>
            <p>{h.theory}</p>
          </section>
          <Pools />
          <section>
            <h2>{h.fitness}</h2>
            <p>{h.model}</p>
            <p>{h.criticism}</p>
          </section>
          <section>
            <h2>{h.realism}</h2>
            <p>{h.agents}</p>
            <p>{h.boundary}</p>
          </section>
        </>
      )}
      <aside className={styles.prompt}>
        <h2>{copy.reflect}</h2>
        <p>{t.prompt}</p>
      </aside>
      <details key={topic} className={styles.sources}>
        <summary>{copy.sources} ({references[topic].length})</summary>
        <ul lang="en">
          {references[topic].map(([label, href]) => (
            <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
          ))}
        </ul>
      </details>
    </article>
  );
}
