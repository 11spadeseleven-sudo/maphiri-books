"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";

const pillars = [
  { number: "01", title: "Read with confidence", copy: "Stories that make reading feel exciting, relevant and full of possibility." },
  { number: "02", title: "Make smart money moves", copy: "Simple lessons about saving, spending, sharing and planning for young minds." },
  { number: "03", title: "Think like an entrepreneur", copy: "Big ideas, brave pitches and practical steps that help children believe they can build." },
];

const products = [
  {
    title: "Maphiri’s Marvellous Money Moves",
    type: "Children’s novel",
    image: "/assets/maru-front-cover.png",
    tone: "product-pink",
    accent: "pink",
    heroLabel: "The book that started it all",
    heroCopy:
      "Meet Maphiri Monama — a fierce 12-year-old with big ideas, an entrepreneurial spirit and plenty to learn about friendship, family and money.",
  },
  {
    title: "Maphiri’s Power Moves",
    type: "Book two",
    image: "/assets/power-moves.png",
    tone: "product-green",
    accent: "green",
    heroLabel: "Maphiri’s next adventure",
    heroCopy:
      "The journey continues with bigger ideas, new challenges and more lessons about confidence, choices, leadership and making smart moves.",
  },
  {
    title: "The Mini-Mogul’s Finance Journal",
    type: "52-week journal",
    image: "/assets/finance-journal.png",
    tone: "product-gold",
    accent: "gold",
    heroLabel: "52 weeks to raise a mini-mogul",
    heroCopy:
      "A practical journal that helps young minds build better money habits through saving, spending, sharing, planning and weekly reflection.",
  },
];

const galleryImages = [
  {
    src: "/assets/2.png",
    alt: "Maphiri and her friends",
    className: "gallery-wide",
  },
  {
    src: "/assets/4.png",
    alt: "Maphiri’s Marvellous Money Moves",
    className: "gallery-wide",
  },
  {
    src: "/assets/3.png",
    alt: "Maphiri’s Power Moves",
    className: "gallery-wide",
  },
  {
    src: "/assets/5.png",
    alt: "The Mini-Mogul’s Finance Journal",
    className: "gallery-wide",
  },
  {
    src: "/assets/6.png",
    alt: "The Mini-Mogul’s Finance Journal",
    className: "gallery-wide",
  },
  {
    src: "/assets/7.png",
    alt: "The Mini-Mogul’s Finance Journal",
    className: "gallery-wide",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  const activeProduct = products[activeSlide];

  const goToPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + products.length) % products.length);
  };

  const goToNextSlide = () => {
    setActiveSlide((current) => (current + 1) % products.length);
  };

  useEffect(() => {
    if (sliderPaused) return;

    const sliderTimer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % products.length);
    }, 6500);

    return () => window.clearInterval(sliderTimer);
  }, [sliderPaused]);

  const openDonateModal = () => setIsDonateOpen(true);
  const closeDonateModal = () => setIsDonateOpen(false);

  const handleDonationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const quantity = String(formData.get("quantity") || "1");
    const organisation = String(formData.get("organisation") || "");
    const message = String(formData.get("message") || "");

    const subject = encodeURIComponent("Donate a Book enquiry");
    const body = encodeURIComponent(
      [
        "Donate a Book enquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Number of books: ${quantity}`,
        `School / organisation: ${organisation || "Not provided"}`,
        "",
        "Message:",
        message || "No additional message.",
      ].join("\n")
    );

    window.location.href = `mailto:partnerships@maphirisbooks.co.za?subject=${subject}&body=${body}`;
  };

  useEffect(() => {
    if (!isDonateOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDonateModal();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDonateOpen]);

  return (
    <main>
      <div className="announcement">Free delivery in South Africa on orders over R500</div>

      <header className="site-header shell">
        <a className="wordmark" href="/" aria-label="Maphiri Books home">
          <span className="wordmark-main">Maphiri's</span>
          <span className="wordmark-sub">BOOKS</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#story">Our Story</a>
          <a href="/books">Books</a>
          <a href="/author">Author</a>
          <a href="#money">Money Moves</a>
          <a href="/gallery">Gallery</a>
          <a href="/foundation">Foundation</a>
          <a href="/contact">Contact</a>
        </nav>

        <a className="header-shop" href="/books">
          Shop <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section
        className={`product-hero product-hero-${activeProduct.accent}`}
        id="top"
        aria-roledescription="carousel"
        aria-label="Featured Maphiri books and journals"
        onMouseEnter={() => setSliderPaused(true)}
        onMouseLeave={() => setSliderPaused(false)}
      >

      <div className="product-hero-video" aria-hidden="true">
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

        <div className="product-hero-video-overlay" />
      </div>  

        <div className="shell product-hero-inner">
          <div className="product-hero-copy" aria-live="polite">
            <div className="product-hero-kicker">
              <span className="product-hero-count">
                {String(activeSlide + 1).padStart(2, "0")}
              </span>
              <p className="eyebrow">{activeProduct.heroLabel}</p>
            </div>

            <h1>{activeProduct.title}</h1>

            <p className="product-hero-intro">{activeProduct.heroCopy}</p>

            <div className="product-hero-meta">
              <span>{activeProduct.type}</span>
              <span>Made for ages 10–14</span>
              <span>South African stories</span>
            </div>

            <div className="product-hero-actions">
              <a className="button button-primary" href="/books">
                Shop this title <span>→</span>
              </a>
              <a className="text-link" href="/books">
                Browse all books <span>↗</span>
              </a>
            </div>

            <div className="product-hero-controls">
              <div className="product-hero-arrows">
                <button
                  type="button"
                  className="product-hero-arrow"
                  onClick={goToPreviousSlide}
                  aria-label="Previous featured product"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="product-hero-arrow"
                  onClick={goToNextSlide}
                  aria-label="Next featured product"
                >
                  →
                </button>
              </div>

              <div className="product-hero-dots" aria-label="Choose a featured product">
                {products.map((product, index) => (
                  <button
                    type="button"
                    key={product.title}
                    className={`product-hero-dot ${index === activeSlide ? "is-active" : ""}`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show ${product.title}`}
                    aria-current={index === activeSlide ? "true" : undefined}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="product-hero-visual">
            <span className="product-hero-doodle product-hero-doodle-one">✦</span>

            <div className="product-hero-image-wrap">
              <Image
                key={activeProduct.image}
                src={activeProduct.image}
                alt={`${activeProduct.title} cover`}
                width={827}
                height={1169}
                priority
                className="product-hero-image"
              />
            </div>

            <div className="product-hero-stamp">
              <span>Dream it.</span>
              <strong>BUILD IT.</strong>
            </div>
          </div>
          
        </div>

        <div className="shell product-hero-progress">
          <span>{String(activeSlide + 1).padStart(2, "0")}</span>
          <div className="product-hero-progress-track">
            <div
              className="product-hero-progress-fill"
              style={{ width: `${((activeSlide + 1) / products.length) * 100}%` }}
            />
          </div>
          <span>{String(products.length).padStart(2, "0")}</span>
        </div>
      </section>

      <section className="marquee" aria-label="Maphiri values">
        <div>
          READ <span>✦</span> DREAM <span>✦</span> SAVE <span>✦</span> BUILD <span>✦</span> SHARE <span>✦</span> GROW
        </div>
      </section>

      <section className="products-section shell" id="books">
        <div className="section-heading centered">
          <p className="eyebrow">The Maphiri bookshelf</p>
          <h2>
            Stories, lessons and tools<br />
            <em>for young changemakers.</em>
          </h2>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className={`product-card ${product.tone}`} key={product.title}>
              <span className="product-type">{product.type}</span>
              <div className="product-image">
                <Image src={product.image} alt={`${product.title} cover`} width={827} height={1169} />
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <a href="/books" aria-label={`Shop ${product.title}`}>
                  Shop now <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <a className="button button-primary centered-button" href="/books">
          Visit the shop <span>→</span>
        </a>
      </section>

      <section className="story-section shell" id="story">
        <div className="story-visual">
          <div className="story-frame">
            <Image src="/assets/maphiri-character.png" alt="Maphiri wearing her pink hoodie and backpack" width={1024} height={1536} />
          </div>
          <span className="story-note">Johannesburg, South Africa</span>
        </div>

        <div className="story-copy">
          <p className="eyebrow">Meet your new favourite mini-mogul</p>
          <h2>
            She’s ambitious.<br />
            She’s brave.<br />
            <em>She’s figuring it out.</em>
          </h2>
          <p>Maphiri Monama is a Grade 7 learner at Crowland Prep. Between school, friendships, family and her next big business idea, life is never short of an adventure.</p>
          <p>Follow her as she learns that the smartest money moves are not always about the money — they’re about courage, choices and believing in yourself.</p>
          <a className="button button-outline" href="/gallery">
            Step into her world <span>→</span>
          </a>
        </div>
      </section>

      <section className="pillars-section" id="money">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow eyebrow-light">More than a good story</p>
              <h2>
                Building bright minds,<br />
                <em>one page at a time.</em>
              </h2>
            </div>
            <p>Every Maphiri story turns everyday choices into lessons children can carry into the real world.</p>
          </div>

          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article className="pillar-card" key={pillar.number}>
                <span>{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="shell gallery-heading">
          <div>
          </div>
        </div>

        <div className="gallery-slider">
          <div className="gallery-track">
            {[...galleryImages, ...galleryImages].map((image, index) => (
              <div
                className={`gallery-slide ${image.className}`}
                key={`${image.src}-${index}`}
              >
                <Image
                  src={image.src}
                  alt={index < galleryImages.length ? image.alt : ""}
                  width={350}
                  height={350}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="characters-section" id="characters">
        <div className="shell characters-inner">
          <div className="characters-copy">
            <p className="eyebrow">Friends, family & plenty of opinions</p>
            <h2>
              Meet the people in 
              <em> Maphiri’s world.</em>
            </h2>
            <p>Every adventure is better with a colourful crew. Get to know the friends and classmates who challenge, support and surprise Maphiri along the way.</p>
            <a className="text-link" href="/gallery">
              Meet the characters <span>→</span>
            </a>
          </div>

          <div className="characters-image">
            <Image src="/assets/characters-line.png" alt="The characters from Maphiri's stories" width={1371} height={1151} />
          </div>
        </div>
      </section>

      <section className="foundation-section shell" id="foundation">
        <div className="foundation-card">
          <div>
            <p className="eyebrow eyebrow-light">Buy one. Donate one. Empower one.</p>
            <h2>Help place a powerful story in a child’s hands.</h2>
            <p>Your support helps Grade 6 and 7 learners in under-resourced schools discover reading, financial confidence and the courage to dream bigger.</p>
            <button className="button button-pink" type="button" onClick={openDonateModal}>
              Donate a book <span>→</span>
            </button>
          </div>
          <div className="foundation-stat">
            <strong>1</strong>
            <span>
              book can begin<br />
              a new story
            </span>
          </div>
        </div>
      </section>

      <section className="shop-strip" id="shop">
        <div className="shell shop-strip-inner">
          <div>
            <p className="eyebrow eyebrow-light">Ready to raise a mini-mogul?</p>
            <h2>Bring Maphiri’s world home.</h2>
          </div>
          <a className="button button-light" href="/books">
            Shop all books & journals <span>→</span>
          </a>
        </div>
      </section>

      <footer id="contact">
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
            <a href="#story">Our story</a>
            <a href="/books">Books & journals</a>
            <a href="#money">Money moves</a>
            <a href="/foundation">Foundation</a>
          </div>

          <div>
            <h3>Get involved</h3>
            <a href="/books">Shop</a>
            <button className="footer-link-button" type="button" onClick={openDonateModal}>Donate a book</button>
            <a href="/contact?topic=partnerships">Partnerships</a>
            <a href="/contact">Contact us</a>
          </div>

          <div>
            <h3>Stay in the loop</h3>
            <p>News, activities and smart money moves for your inbox.</p>
            <form>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="Your email address" />
              <button type="submit" aria-label="Subscribe">→</button>
            </form>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>© 2026 Maphiri's Books</span>
          <span>Johannesburg, South Africa</span>
          <span>Instagram · Facebook · TikTok</span>
        </div>
      </footer>

      {isDonateOpen && (
        <div
          className="donate-modal-backdrop"
          onMouseDown={closeDonateModal}
        >
          <div
            className="donate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="donate-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="donate-modal-close"
              type="button"
              onClick={closeDonateModal}
              aria-label="Close donation form"
            >
              ×
            </button>

            <div className="donate-modal-heading">
              <p className="eyebrow">Buy one. Donate one. Empower one.</p>
              <h2 id="donate-modal-title">Donate a book</h2>
              <p>
                Help place Maphiri’s Marvellous Money Moves in the hands of a
                Grade 6 or 7 learner who needs it most.
              </p>
            </div>

            <form className="donate-form" onSubmit={handleDonationSubmit}>
              <div className="donate-form-grid">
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
                  <span>Number of books *</span>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    defaultValue="1"
                    required
                  />
                </label>
              </div>

              <label>
                <span>School / organisation</span>
                <input
                  type="text"
                  name="organisation"
                  placeholder="Optional"
                />
              </label>

              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us anything we should know about your donation."
                />
              </label>

              <div className="donate-form-actions">
                <button
                  className="button button-outline"
                  type="button"
                  onClick={closeDonateModal}
                >
                  Cancel
                </button>

                <button className="button button-primary" type="submit">
                  Send donation enquiry <span>→</span>
                </button>
              </div>

              <p className="donate-form-note">
                Submitting opens your email app with the form details pre-filled.
              </p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
