import { site } from '../../content/site';

// Tjänster: the brief's two side-by-side cards, type-led (no photographs outside the portfolio): each
// open card leads with its line of work set large, then its title, its text and what is included.
export default function Services() {
  const s = site.services;
  return (
    <section className="section" id="tjanster" aria-labelledby="tjanster-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="tjanster-h">{s.h2}</h2>
          <p>{s.lead}</p>
        </div>
        <div className="grid">
          {s.items.map((it) => (
            <article className="card card--open text-card span-6" key={it.title}>
              <p className="t-stat" aria-hidden="true">{it.word}</p>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
              <ul className="rows">
                {it.includes.map((x) => (
                  <li key={x}><span className="rows__name">{x}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
