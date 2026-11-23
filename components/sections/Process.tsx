import { site } from '../../content/site';

// Så går det till: the four steps as a row of open cards, each led by its number set large (type-led,
// no photographs outside the portfolio).
export default function Process() {
  const s = site.process;
  return (
    <section className="section" id="arbetsgang" aria-labelledby="arbetsgang-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="arbetsgang-h">{s.h2}</h2>
          <p>{s.lead}</p>
        </div>
        <ol className="grid steps">
          {s.steps.map((st, i) => (
            <li className="card card--open text-card span-3" key={st.title}>
              <p className="t-stat" aria-hidden="true">{i + 1}</p>
              <h3>{st.title}</h3>
              <p>{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
