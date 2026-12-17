import { useState } from 'react';
import { contact, enquiry } from '../data/site';
import Icon from './Icon';

const initial = { name: '', company: '', email: '', country: '', website: '', requirement: enquiry.form.requirementOptions[0], description: '' };

function makeMailto(values) {
  const body = [
    `Full Name: ${values.name}`, `Business / Company: ${values.company}`, `Work Email: ${values.email}`, `Country: ${values.country}`,
    values.website ? `Website: ${values.website}` : null, `Requirement: ${values.requirement}`, '', 'Project description:', values.description,
  ].filter(Boolean).join('\n');
  return `mailto:${contact.email}?subject=${encodeURIComponent(enquiry.form.mailSubject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState('idle');
  const update = (event) => { const { name, value } = event.target; setValues((current) => ({ ...current, [name]: value })); };
  const submit = (event) => { event.preventDefault(); setStatus('submitting'); window.location.href = makeMailto(values); setStatus('success'); };

  return (
    <section className="section black" id="contact">
      <div className="section-inner contact-grid">
        <div className="contact-intro"><p className="kicker">{enquiry.kicker}</p><h2 className="contact-heading">{enquiry.heading}</h2><p className="muted contact-desc">{enquiry.description}</p>
          <ul className="contact-details"><li><span className="contact-details__label"><Icon name="mail" size={15}/> Email</span><a href={`mailto:${contact.email}`} className="contact-details__value">{contact.email}</a></li><li><span className="contact-details__label"><Icon name="link" size={15}/> LinkedIn</span><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="contact-details__value">Growth X Factor</a></li><li><span className="contact-details__label"><Icon name="chat" size={15}/> WhatsApp</span><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="contact-details__value">{contact.whatsappDisplay}</a></li></ul>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form__row"><label className="field"><span className="field__label">{enquiry.form.fields.name}</span><input type="text" name="name" value={values.name} onChange={update} autoComplete="name" required/></label><label className="field"><span className="field__label">{enquiry.form.fields.company}</span><input type="text" name="company" value={values.company} onChange={update} autoComplete="organization" required/></label></div>
          <div className="contact-form__row"><label className="field"><span className="field__label">{enquiry.form.fields.email}</span><input type="email" name="email" value={values.email} onChange={update} autoComplete="email" required/></label><label className="field"><span className="field__label">{enquiry.form.fields.country}</span><input type="text" name="country" value={values.country} onChange={update} autoComplete="country-name" required/></label></div>
          <label className="field"><span className="field__label">{enquiry.form.fields.website}</span><input type="url" name="website" value={values.website} onChange={update} placeholder="https://" autoComplete="url"/></label>
          <label className="field"><span className="field__label">{enquiry.form.fields.requirement}</span><select name="requirement" value={values.requirement} onChange={update} required>{enquiry.form.requirementOptions.map((option) => <option value={option} key={option}>{option}</option>)}</select></label>
          <label className="field"><span className="field__label">{enquiry.form.fields.description}</span><textarea name="description" value={values.description} onChange={update} rows={4} required/></label>
          <button type="submit" className="btn btn--primary btn--lg contact-form__submit" disabled={status === 'submitting'}>{status === 'submitting' ? enquiry.form.submitting : enquiry.form.submit}<Icon name="arrow-right" size={18}/></button>
          {status === 'success' && <p className="contact-form__status contact-form__status--ok" role="status">{enquiry.form.success}</p>}
          {status === 'error' && <p className="contact-form__status contact-form__status--error" role="alert">{enquiry.form.error}</p>}
        </form>
      </div>
    </section>
  );
}
