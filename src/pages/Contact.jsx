import ContactForm from '../components/ContactForm';
import './Contact.css';

function Contact() {
  return (
    <section className="contact" aria-labelledby="contact-heading">
      <div className="container contact-div">
        <div className="contact-info">
          <h2 id="contact-heading">Get In Touch</h2>
          <p>Have a project in mind or just want to say hi? My inbox is always open.</p>
          <ul className="contact-details">
            <li>
              <span className="contact-label">Email:</span>
              <a href="mailto:miryalaavas2006@gmail.com">miryalaavas2006@gmail.com</a>
            </li>
            <li>
              <span className="contact-label">Phone:</span>
              <a href="tel:+919059973753">+91-9059973753</a>
            </li>
            <li>
              <span className="contact-label">Location:</span>
              <span>Warangal, Telangana, India</span>
            </li>
            <li>
              <span className="contact-label">GitHub:</span>
              <a href="https://github.com/MIRYALA-AVAS">github.com/MIRYALA-AVAS</a>
            </li>
            <li>
              <span className="contact-label">LinkedIn:</span>
              <a href="https://linkedin.com/in/miryala-avas">linkedin.com/in/miryala-avas</a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

export default Contact;
