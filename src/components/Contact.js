import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("Sending...");

    window.setTimeout(() => {
      setStatus("Message sent! I will respond as soon as possible.");
      setForm({ name: "", email: "", message: "" });
    }, 700);
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">
        <span className="highlight">05.</span> Contact
      </h2>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Let's build something together</h3>
          <p>
            Have a question or want to collaborate? Send a message and I will
            get back to you shortly.
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:hello@example.com">hello@example.com</a>
          </p>
          <p>
            <strong>Social:</strong>{" "}
            <a href="#">LinkedIn</a> · <a href="#">GitHub</a>
          </p>
        </div>
        <form className="contact-form card" onSubmit={handleSubmit} style={{ padding: '2rem' }}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Tell me about your project"
            />
          </label>
          <button className="btn btn-primary" type="submit" style={{ marginTop: '1rem' }}>
            Send message
          </button>
          {status && (
            <p style={{ marginTop: "1rem", color: "var(--accent)" }}>
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
