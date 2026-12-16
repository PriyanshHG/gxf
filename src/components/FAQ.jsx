import { faq } from '../data/site';
import Icon from './Icon';

export default function FAQ() {
  return (
    <section className="section white" id="faq">
      <div className="section-inner faq-grid">
        <div className="faq-head"><p className="kicker">{faq.kicker}</p><h2 className="faq-heading">{faq.heading}</h2></div>
        <div className="faq-list">{faq.items.map((item) => <details className="faq-item" key={item.q}><summary className="faq-question"><span>{item.q}</span><Icon name="chevron-down" size={18} className="faq-icon"/></summary><p className="faq-answer">{item.a}</p></details>)}</div>
      </div>
    </section>
  );
}
