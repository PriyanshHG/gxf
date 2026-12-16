import { about } from '../data/site';
import GrowthVector from './GrowthVector';

export default function About() {
  return (
    <section className="section white" id="about">
      <div className="section-inner">
        <div className="about-intro">
          <h2 className="about-intro__heading">{about.intro.heading}</h2>
          <div className="about-intro__text">{about.intro.paragraphs.map((paragraph) => <p className="muted" key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <div className="about-split">
          <div className="about-copy">
            <p className="kicker">{about.kicker}</p>
            <h2 className="about-heading">{about.heading}</h2>
            <p className="about-lead">{about.lead}</p>
            {about.paragraphs.map((paragraph) => <p className="muted about-para" key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="about-approach">
            <h3 className="about-approach__heading">{about.approachHeading}</h3>
            <ol className="about-approach__list">{about.approach.map((step) => <li className="about-step" key={step.number}><span className="about-step__num">{step.number}</span><div><strong className="about-step__title">{step.title}</strong><p className="about-step__text muted">{step.text}</p></div></li>)}</ol>
          </div>
        </div>
        <GrowthVector className="about-vector"/>
      </div>
    </section>
  );
}
