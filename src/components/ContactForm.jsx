import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import "./ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      // Send email via EmailJS
      emailjs
        .send(
          'service_m6xyys6',    // replace with your EmailJS service ID
          'template_vxtde5n',   // replace with your EmailJS template ID
          formData,
          'FoTYdUCqEC1l1IZco'        // replace with your EmailJS user ID (public key)
        )
        .then(
          (result) => {
            console.log('Email successfully sent!', result.text);
            setSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
            setErrors({});
          },
          (error) => {
            console.error('Failed to send email:', error.text);
          }
        );
    } else {
      setErrors(validationErrors);
      setSubmitted(false);
    }
  };

  return (
    <div className="contact-form-container">
      <h2>Contact Us</h2>
      {submitted && <p className="success-message">Thanks for contacting us!</p>}
      <form onSubmit={handleSubmit} noValidate>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Message:</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ContactForm;
// Remember to install EmailJS SDK with: npm install @emailjs/browser