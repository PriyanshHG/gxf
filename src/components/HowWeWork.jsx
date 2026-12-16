import { process } from '../data/site';
import Icon from './Icon';

export default function HowWeWork() {
  return (
    <section className="section black" id="process">
      <div className="section-inner">
        <div className="how-head"><p className="kicker">{process.kicker}</p><h2 className="how-heading">{process.heading}</h2></div>
        <ul className="how-steps">{process.steps.map((step) => <li className="how-step" key={step.number}><div className="how-step__top"><span className="how-step__icon"><Icon name={step.icon} size={19}/></span><span className="how-step__num">{step.number}</span></div><h3 className="how-step__title">{step.title}</h3><p className="how-step__text">{step.text}</p></li>)}</ul>
      </div>
    </section>
  );
}
