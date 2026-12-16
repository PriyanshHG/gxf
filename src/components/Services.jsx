import { services } from '../data/site';
import Icon from './Icon';

export default function Services() {
  return (
    <section className="section surface" id="services">
      <div className="section-inner">
        <div className="services-head"><div><p className="kicker">{services.kicker}</p><h2 className="services-heading">{services.heading}</h2></div><p className="muted services-desc">{services.description}</p></div>
        <div className="services-grid">{services.categories.map((service, index) => <article id={service.id} className={`service-card${index === 1 ? ' service-card--accent' : ''}`} key={service.id}><div className="service-card__top"><span className="service-card__icon"><Icon name={service.icon} size={20}/></span><span className="service-card__num">{service.number}</span></div><h3 className="service-card__title">{service.title}</h3><p className="service-card__summary muted">{service.summary}</p><ul className="service-card__list">{service.items.map((item) => <li key={item}>{item}</li>)}</ul>{service.note && <p className="service-card__note">{service.note}</p>}</article>)}</div>
      </div>
    </section>
  );
}
