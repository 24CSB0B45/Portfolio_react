import { useState } from 'react';
import './ContactForm.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(field, value) {
  switch (field) {
    case 'name':
      return value.trim() ? '' : 'Name is required.';
    case 'email':
      if (!value.trim()) return 'Email is required.';
      return EMAIL_PATTERN.test(value) ? '' : 'Enter a valid email address.';
    case 'message':
      return value.trim() ? '' : 'Message is required.';
    default:
      return '';
  }
}

const INITIAL_FORM = { name: '', email: '', message: '' };

function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validate('name', formData.name),
      email: validate('email', formData.email),
      message: validate('message', formData.message),
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  const isDisabled =
    !formData.name.trim() ||
    !formData.email.trim() ||
    !formData.message.trim() ||
    Object.values(errors).some(Boolean);

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <span className="form-error" id="name-error">
            {errors.name}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span className="form-error" id="email-error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <span className="form-error" id="message-error">
            {errors.message}
          </span>
        )}
      </div>

      <button type="submit" className="btn btn-primary" disabled={isDisabled}>
        Send Message
      </button>

      {submitted && (
        <p className="form-success" role="status">
          Thanks for reaching out! I&rsquo;ll get back to you soon.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
