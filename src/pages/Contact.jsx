import { useState } from 'react';
import { Send } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }
  return <section className="content-page contact-page">
    <p className="eyebrow">GET IN TOUCH</p><h1>Contact us.</h1>
    <p className="lead">Have a suggestion or found something that could be improved? Send a message using the form below.</p>
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" /></div>
      <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div>
      <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required placeholder="Write your message…" /></div>
      <button className="primary-button" type="submit"><Send size={16} /> Send message</button>
      {submitted && <p className="success-message" role="status">Thank you. Your message has been recorded in this demo.</p>}
    </form>
    <p className="data-note">Demo form only: messages are not sent to a server or stored.</p>
  </section>;
}
