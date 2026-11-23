import { site } from '../../content/site';

// Om oss, type-led (no photographs outside the portfolio): the h2, the story set large in the display
// face across the wrap, then the three values as open cards across.
export default function About() {
  const s = site.about;
  return (
    <section className="section" id="om" aria-labelledby="om-h">
      <div className="wrap about">
        <h2 id="om-h">{s.h2}</h2>
        <p className="about__story">{s.story}</p>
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
