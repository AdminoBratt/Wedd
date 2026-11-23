import { site } from '../../content/site';

// Om oss, type-led (no photographs outside the portfolio): the h2, the story set large in the display
// face across the wrap, then the three values as a plain list across (names and text, no cards, so the
// card layout stays with Tjänster and Arbetsgång).
export default function About() {
  const s = site.about;
  return (
    <section className="section" id="om" aria-labelledby="om-h">
      <div className="wrap about">
        <h2 id="om-h">{s.h2}</h2>
        <p className="about__story">{s.story}</p>
        <dl className="grid values">
          {s.values.map((v) => (
            <div className="value span-4" key={v.name}>
              <dt>{v.name}</dt>
              <dd>{v.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
