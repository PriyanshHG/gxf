import { experience } from '../data/site';
import Icon from './Icon';

export default function Experience() {
  return (
    <section className="section surface" id="work">
      <div className="section-inner">
        <div className="exp-head"><p className="kicker">{experience.kicker}</p><h2 className="exp-heading">{experience.heading}</h2><p className="muted exp-desc">{experience.description}</p></div>
        <div className="exp-empty"><p>{experience.emptyState}</p><a href={experience.cta.href} className="btn btn--outline">{experience.cta.label}<Icon name="arrow-right" size={17}/></a></div>
      </div>
    </section>
  );
}
