import { hero } from '../data/site';
import Icon from './Icon';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true"/>
      <div className="hero__inner section-inner">
        <div className="hero__copy">
          <h1 className="hero__headline">{hero.titleLines.map((line, index) => <span key={line} className={`hero__line${index === 1 ? ' hero__line--accent' : ''}`}>{line}</span>)}</h1>
          <div className="hero__rule" aria-hidden="true"/>
          <p className="hero__desc">{hero.description}</p>
          <div className="hero__ctas">
            <a href={hero.primaryCta.href} className="hero__cta-pill">{hero.primaryCta.label}<span className="hero__cta-pill__arrow"><Icon name="arrow-up-right" size={16}/></span></a>
            <a href={hero.secondaryCta.href} className="btn btn--outline btn--lg">{hero.secondaryCta.label}<Icon name="arrow-right" size={17}/></a>
          </div>
        </div>
      </div>
    </section>
  );
}
