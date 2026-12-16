import { audience } from '../data/site';
import Icon from './Icon';

export default function Audience() {
  return (
    <section className="section white" id="who-we-work-with">
      <div className="section-inner">
        <div className="who-head"><div className="who-head__left"><p className="kicker">{audience.kicker}</p><h2 className="who-heading">{audience.heading}</h2></div><p className="muted who-desc">{audience.description}</p></div>
        <ul className="who-segments">{audience.segments.map((segment, index) => <li className="who-segment" key={segment.title}><span className="who-segment__num">{String(index+1).padStart(2,'0')}</span><h3 className="who-segment__title">{segment.title}</h3><p className="who-segment__text muted">{segment.text}</p></li>)}</ul>
        <div className="who-markets"><div><h3 className="who-markets__heading"><Icon name="globe" size={18}/>{audience.markets.heading}</h3><p className="who-markets__text muted">{audience.markets.text}</p></div><ul className="who-markets__tags">{audience.markets.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
      </div>
    </section>
  );
}
