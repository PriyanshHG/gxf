import { philosophy } from '../data/site';
import Icon from './Icon';

export default function Philosophy() {
  return (
    <section className="section black" id="philosophy">
      <div className="section-inner">
        <div className="phil-head"><div className="phil-head__text"><p className="kicker">{philosophy.kicker}</p><h2 className="phil-heading">{philosophy.heading}</h2><p className="muted phil-desc">{philosophy.description}</p></div><div className="phil-shape-glow"><img src="/images/shape-3d.png" alt="" className="phil-shape" loading="lazy" decoding="async" width="280" height="316"/></div></div>
        <div className="phil-grid">{philosophy.items.map((item) => <article className="phil-card" key={item.title}><span className="phil-card__icon"><Icon name={item.icon} size={22}/></span><h3 className="phil-card__title">{item.title}</h3><p className="phil-card__text">{item.text}</p></article>)}</div>
      </div>
    </section>
  );
}
