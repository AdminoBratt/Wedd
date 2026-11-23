import { site } from '../../content/site';

// Om oss: the h2 and the story on the left line above the grid, then the three values across as cards
// (no photographs outside the portfolio).
export default function About() {
  const s = site.about;
  return (
    <section className="section" id="om" aria-labelledby="om-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="om-h">{s.h2}</h2>
          <p>{s.story}</p>
        </div>
        <ul className="grid values">
          {s.values.map((v) => (
            <li className="card card--open text-card span-4" key={v.name}>
              <h3>{v.name}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
