"use client";

import Image from "next/image";
import { useRef } from "react";

const work = [
  {
    title: "School-based literacy initiatives",
    icon: "book",
  },
  {
    title: "Financial literacy and entrepreneurial workshops for Grades 6–7 learners",
    icon: "workshop",
  },
  {
    title: "Reading and entrepreneurship toolkits",
    icon: "toolkit",
  },
  {
    title: "National literacy campaigns",
    icon: "megaphone",
  },
  {
    title: "Capacity building for children’s book clubs",
    icon: "community",
  },
  {
    title: "Teacher training opportunities for unemployed graduate educators",
    icon: "training",
  },
] as const;

type WorkIconType = (typeof work)[number]["icon"];

function WorkIcon({ type }: { type: WorkIconType }) {
  if (type === "book") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 16c7-2.4 14.2-1.2 20 3.2v31.5c-5.8-4.4-13-5.6-20-3.2V16Z" />
        <path d="M52 16c-7-2.4-14.2-1.2-20 3.2v31.5c5.8-4.4 13-5.6 20-3.2V16Z" />
        <path d="M32 19.2v31.5" />
        <path d="M17 11h8" />
        <path d="M21 7v8" />
      </svg>
    );
  }

  if (type === "workshop") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="13" y="13" width="38" height="25" rx="3" />
        <path d="M21 47h22" />
        <path d="M32 38v9" />
        <circle cx="25" cy="25" r="4" />
        <path d="M19 33c1.7-3.1 4.1-4.6 6-4.6s4.3 1.5 6 4.6" />
        <path d="M37 21h8" />
        <path d="M37 27h8" />
      </svg>
    );
  }

  if (type === "toolkit") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="10" y="20" width="44" height="31" rx="5" />
        <path d="M23 20v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5" />
        <path d="M10 31h44" />
        <path d="M27 36h10" />
        <path d="m41 40 3 3 6-7" />
      </svg>
    );
  }

  if (type === "megaphone") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 31v8h9l22 10V21L21 31h-9Z" />
        <path d="m21 39 4 12h8l-5-9" />
        <path d="M49 26c3 2 4.5 4.8 4.5 8S52 40 49 42" />
        <path d="M49 15v5" />
        <path d="m55 18-3.5 3.5" />
      </svg>
    );
  }

  if (type === "community") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="23" cy="23" r="7" />
        <circle cx="43" cy="25" r="6" />
        <path d="M10 48c1.5-8 6.5-12 13-12s11.5 4 13 12" />
        <path d="M34 48c1-6 4.8-9.5 9.5-9.5S52 42 53 48" />
        <path d="M29 18h7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="m8 24 24-12 24 12-24 12L8 24Z" />
      <path d="M18 30v11c7 6 21 6 28 0V30" />
      <path d="M54 25v15" />
      <circle cx="54" cy="44" r="2" />
    </svg>
  );
}


export default function FoundationPage() {
  const workSliderRef = useRef<HTMLDivElement>(null);

const scrollWorkSlider = (direction: "previous" | "next") => {
  const slider = workSliderRef.current;

  if (!slider) return;

  slider.scrollBy({
    left:
      direction === "next"
        ? slider.clientWidth
        : -slider.clientWidth,
    behavior: "smooth",
  });
};


  return (
    <main className="foundation-page">
      <div className="announcement">
        Free delivery in South Africa on orders over R500
      </div>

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
          <a href="/contact">Contact</a>
        </nav>

        <a className="header-shop" href="/books">
          Shop <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="foundation-header">
        <div className="foundation-header-video" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/foundation-school.jpg"
          >
            <source src="/assets/maphiri-hero.mp4" type="video/mp4" />
          </video>
          <div className="foundation-header-video-overlay" />
        </div>

        <div className="shell foundation-header-inner">
          <div className="foundation-header-content">
            <p className="eyebrow">Maphiri Foundation NPC</p>

            <h1>
              Empowering young readers.
              <em> Growing future leaders.</em>
            </h1>

            <p className="foundation-header-intro">
              The Maphiri Foundation NPC is the non-profit arm of Maru Maphiri
              Group, focused on literacy development, entrepreneurship skills
              and financial education for youth in townships and rural areas.
            </p>

            <div className="foundation-header-focus">
              <span>Literacy development</span>
              <span>Financial education</span>
              <span>Entrepreneurship skills</span>
            </div>
          </div>
        </div>
      </section>

      <section className="foundation-impact">
        <div className="shell foundation-impact-grid">
          <div className="foundation-impact-image">
            <Image
              src="/assets/foundation-learners.jpg"
              alt="Learners together at school"
              width={1000}
              height={760}
            />
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Why it matters</p>
            <h2>Literacy and money skills belong together.</h2>
            <br/>
            <p>
              Poor literacy and a lack of financial education create a
              compounding barrier to economic participation. Maphiri’s
              Marvellous Money Moves addresses both through a culturally
              relevant narrative designed to engage young readers.
            </p>
            <br/>
          </div>
        </div>
      </section>

      <section className="foundation-work">
  <div className="shell">
    <div className="foundation-work-heading">
      <div>
        <p className="eyebrow">What we do</p>
        <h2>Practical programmes for <em>young learners.</em></h2>
      </div>

      <div className="foundation-work-heading-right">
        <p>Our work brings together reading, financial education and entrepreneurship in ways that are practical, relevant and engaging for young people.</p>

        <div className="foundation-work-controls">
          <button
            type="button"
            onClick={() => scrollWorkSlider("previous")}
            aria-label="Previous Foundation initiatives"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => scrollWorkSlider("next")}
            aria-label="Next Foundation initiatives"
          >
            →
          </button>
        </div>
      </div>
    </div>
  </div>

  <div className="shell foundation-work-slider-shell">
    <div
      className="foundation-work-slider"
      ref={workSliderRef}
    >
      {work.map((item, index) => (
        <article
          className="foundation-work-slide"
          key={item.title}
        >
          <div className="foundation-work-slide-top">
            <div
              className={`foundation-work-icon foundation-work-icon-${item.icon}`}
              aria-hidden="true"
            >
              <WorkIcon type={item.icon} />
            </div>

            <span className="foundation-work-marker">
              ✦
            </span>
          </div>

          <div className="foundation-work-slide-content">
            <p>{item.title}</p>
          </div>

          <span className="foundation-work-slide-index">
            {index + 1} / {work.length}
          </span>
        </article>
      ))}
    </div>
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
