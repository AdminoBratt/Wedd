import { site } from '../../content/site';
import Arrow from '../Arrow';

// hero-word (assets/layout/hero-word.html): type does the work, no photograph. The oversized h1 ends on
// one live word (layout.js cycles data-ly-word), then the foot row: the line and the buttons on the left
// half, four facts from the copy as a column on the right half.
export default function Hero() {
  const h = site.hero;
  return (
    <section className="hero hero--word" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero__in">
          <h1 id="hero-h" data-ly-letters="wdth">
            {h.h1}{' '}
            <span className="ly-word" data-ly-word={JSON.stringify(h.words.slice(1))}>{h.words[0]}</span>
          </h1>
          <div className="grid hero__foot">
            <div className="span-5">
              <p className="hero__lead">{h.lead}</p>
              <div className="btn-row">
                <a className="btn btn--primary" href={site.phoneHref}>{site.actions.call}<Arrow /></a>
                <a className="btn btn--secondary" href={site.emailHref}>{site.actions.email}</a>
              </div>
            </div>
            <dl className="hero__facts hero__facts--col span-6 start-7">
              {h.facts.map((f) => (
                <div key={f.dt}><dt>{f.dt}</dt><dd>{f.dd}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
