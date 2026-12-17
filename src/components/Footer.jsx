import { brochureGuides, contact, footer } from '../data/site';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="section-inner footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo" aria-label={`${footer.brand} – Home`}><img src="/images/gxf-logo-light.png" alt="Growth X Factor" width="1131" height="538" loading="lazy" /></a>
          <p className="footer__descriptor">{footer.descriptor}</p><p className="footer__promise">{footer.promise}</p>
          <a href={footer.brochure.href} target="_blank" rel="noopener noreferrer" className="btn btn--outline footer__brochure"><Icon name="download" size={17}/>{footer.brochure.label}</a>
          <div className="footer__brochures" id="brochures">
            <h3 className="footer__brochures-heading">Brochures &amp; pricing models</h3>
            <div className="footer__brochure-grid">{brochureGuides.map(({ market, documents }) => <div className="footer__brochure-market" key={market}><p>{market}</p><ul>{documents.map(({ label, href, filename }) => <li key={href}><a href={href} download={filename} type="application/pdf" aria-label={`${market} ${label} (PDF)`}><Icon name="download" size={15}/><span>{label}</span></a></li>)}</ul></div>)}</div>
          </div>
        </div>
        <nav className="footer__col" aria-label="Footer navigation"><h3 className="footer__heading">Pages</h3><ul className="footer__links">{footer.pages.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}</ul></nav>
        <div className="footer__col"><h3 className="footer__heading">Contact</h3><ul className="footer__links"><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li><li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: {contact.whatsappDisplay}</a></li><li><a href="#contact">Project enquiry</a></li></ul></div>
      </div>
      <div className="footer__bottom"><div className="section-inner footer__bottom-inner"><p>© {new Date().getFullYear()} Growth X Factor. All rights reserved.</p><a href="#top">Back to top<Icon name="arrow-up" size={15}/></a></div></div>
    </footer>
  );
}
