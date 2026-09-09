"use client";

import { useEffect, useState, type FormEvent } from "react";

const recipients: Record<string, string> = {
  general: "info@maphirisbooks.co.za",
  books: "info@maphirisbooks.co.za",
  "donate-book": "info@maphirisbooks.co.za",
  "bulk-orders": "partnerships@maphirisbooks.co.za",
  partnerships: "partnerships@maphirisbooks.co.za",
  speaking: "keamogetswe@maphirisbooks.com",
};

type ContactIconType = "book" | "partnership" | "speaking";

function ContactIcon({ type }: { type: ContactIconType }) {
  if (type === "book") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 15.5c7.2-2.5 14.4-1.2 20 3.2v31.8c-5.6-4.4-12.8-5.7-20-3.2V15.5Z" />
        <path d="M52 15.5c-7.2-2.5-14.4-1.2-20 3.2v31.8c5.6-4.4 12.8-5.7 20-3.2V15.5Z" />
        <path d="M32 18.7v31.8" />
        <path d="m47 7 1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8L47 7Z" />
      </svg>
    );
  }

  if (type === "partnership") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="m10 24 10-8 12 8" />
        <path d="m54 24-10-8-12 8" />
        <path d="m18 27 8 8 6-6 6 6 8-8" />
        <path d="m14 31 12 12a5 5 0 0 0 7 0l17-17" />
        <path d="m50 31-12 12a5 5 0 0 1-7 0L14 26" />
        <circle cx="32" cy="13" r="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="23" y="10" width="18" height="30" rx="9" />
      <path d="M17 31c0 8.3 6.7 15 15 15s15-6.7 15-15" />
      <path d="M32 46v8" />
      <path d="M24 54h16" />
      <path d="m49 11 1.7 4.2 4.2 1.7-4.2 1.7-1.7 4.2-1.7-4.2-4.2-1.7 4.2-1.7L49 11Z" />
    </svg>
  );
}

const contactDetails: {
  icon: ContactIconType;
  label: string;
  email: string;
}[] = [
  {
    icon: "book",
    label: "General & book enquiries",
    email: "info@maphirisbooks.co.za",
  },
  {
    icon: "partnership",
    label: "Partnerships & bulk orders",
    email: "partnerships@maphirisbooks.co.za",
  },
  {
    icon: "speaking",
    label: "Author, speaking & panels",
    email: "keamogetswe@maphirisbooks.com",
  },
];

export default function ContactPage() {
  const [topic, setTopic] = useState("general");
  const [book, setBook] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedTopic = params.get("topic");
    const requestedBook = params.get("book");

    if (requestedTopic && recipients[requestedTopic]) setTopic(requestedTopic);
    if (requestedBook) {
      setBook(requestedBook);
      if (!requestedTopic) setTopic("books");
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const recipient = recipients[topic] || recipients.general;

    const subjectLabels: Record<string, string> = {
      general: "General Maphiri Books enquiry",
      books: "Book enquiry",
      "donate-book": "Donate a Book enquiry",
      "bulk-orders": "Bulk order enquiry",
      partnerships: "Partnership enquiry",
      speaking: "Speaking / panel engagement enquiry",
    };

    const subject = encodeURIComponent(subjectLabels[topic] || subjectLabels.general);
    const body = encodeURIComponent(
      [
        `Name: ${data.get("name") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Phone: ${data.get("phone") || "Not provided"}`,
        `Organisation: ${data.get("organisation") || "Not provided"}`,
        `Enquiry type: ${topic}`,
        book ? `Book: ${book}` : "",
        "",
        "Message:",
        String(data.get("message") || ""),
      ]
        .filter(Boolean)
        .join("\n")
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page">

      <div className="announcement">Free delivery in South Africa on orders over R500</div>

      <header className="site-header shell">
        <a className="wordmark" href="/" aria-label="Maphiri Books home">
          <span className="wordmark-main">Maphiri's</span>
          <span className="wordmark-sub">BOOKS</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="/#story">Our Story</a>
          <a href="/books">Books</a>
          <a href="/author">Author</a>
          <a href="/#money">Money Moves</a>
          <a href="/gallery">Gallery</a>
          <a href="/foundation">Foundation</a>
          <a href="/contact" aria-current="page">Contact</a>
        </nav>

        <a className="header-shop" href="/books">
          Shop <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="contact-hero">
        <div className="contact-hero-video" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/characters-line.png"
          >
            <source src="/assets/maphiri-hero.mp4" type="video/mp4" />
          </video>

          <div className="contact-hero-video-overlay" />
        </div>

        <div className="shell contact-hero-inner">
          <div className="contact-hero-content">
            <p className="eyebrow">Contact Maphiri Books</p>

            <h1>Start a conversation.</h1>

            <div className="contact-hero-options">
              <p>We’d love to hear from you about...</p>

              <div className="contact-hero-option-list">
                <span>Book enquiries</span>
                <span>School & bulk orders</span>
                <span>Donate a book</span>
                <span>Partnerships</span>
                <span>Speaking & panels</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-main shell">
        <div className="contact-details">
          {contactDetails.map((detail) => (
            <article className="contact-detail-card" key={detail.email}>
              <div
                className={`contact-detail-icon contact-detail-icon-${detail.icon}`}
                aria-hidden="true"
              >
                <ContactIcon type={detail.icon} />
              </div>

              <div className="contact-detail-content">
                <h3>{detail.label}</h3>

                <a href={`mailto:${detail.email}`}>
                  {detail.email}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <p className="eyebrow">Send an enquiry</p>
            <h2>How can we help?</h2>
          </div>

          <div className="contact-form-grid">
            <label>
              <span>Full name *</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Your full name"
              />
            </label>

            <label>
              <span>Email address *</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              <span>Phone number</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+27 ..."
              />
            </label>

            <label>
              <span>Organisation / school</span>
              <input
                type="text"
                name="organisation"
                placeholder="Optional"
              />
            </label>
          </div>

          <label>
            <span>Enquiry type *</span>
            <select
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              required
            >
              <option value="general">General enquiry</option>
              <option value="books">Book / order enquiry</option>
              <option value="donate-book">Donate a book</option>
              <option value="bulk-orders">School / bulk order</option>
              <option value="partnerships">Partnership</option>
              <option value="speaking">Speaking / panel engagement</option>
            </select>
          </label>

          {book && (
            <div className="contact-book-context">
              <strong>Book selected:</strong> {book.replaceAll("-", " ")}
            </div>
          )}

          <label>
            <span>Message *</span>
            <textarea
              name="message"
              rows={7}
              required
              placeholder="Tell us how we can help."
            />
          </label>

          <button className="button button-primary" type="submit">
            Send enquiry <span>→</span>
          </button>

          <p className="contact-form-note">
            Submitting opens your email app with your enquiry pre-filled.
          </p>
        </form>
      </section>

      <section className="contact-strip">
        <div className="shell contact-strip-inner">
          <p>Johannesburg, South Africa</p>
          <a href="/foundation">Explore the Foundation <span>↗</span></a>
          <a href="/books">Browse the books <span>↗</span></a>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <div>
            <div className="wordmark footer-wordmark">
              <span className="wordmark-main">Maphiri's</span>
              <span className="wordmark-sub">BOOKS</span>
            </div>
            <p>Growing readers, dreamers and future leaders — one page at a time.</p>
          </div>

          <div>
            <h3>Explore</h3>
            <a href="/#story">Our story</a>
            <a href="/books">Books & journals</a>
            <a href="/author">Author</a>
            <a href="/gallery">Gallery</a>
          </div>

          <div>
            <h3>Get involved</h3>
            <a href="/foundation">Foundation</a>
            <a href="/contact?topic=donate-book">Donate a book</a>
            <a href="/contact?topic=partnerships">Partnerships</a>
            <a href="/contact">Contact us</a>
          </div>

          <div>
            <h3>Stay in the loop</h3>
            <p>News, activities and smart money moves for your inbox.</p>
            <form>
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input id="footer-email" type="email" placeholder="Your email address" />
              <button type="submit" aria-label="Subscribe">→</button>
            </form>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>© 2026 Maphiri Books</span>
          <span>Johannesburg, South Africa</span>
          <span>Instagram · Facebook · TikTok</span>
        </div>
      </footer>

    </main>
  );
}
