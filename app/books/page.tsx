"use client";

import Image from "next/image";
import { useState } from "react";

const books = [
  {
    slug: "maphiris-marvellous-money-moves",
    title: "Maphiri’s Marvellous Money Moves",
    type: "Children’s novel",
    image: "/assets/maru-front-cover.png",
    tone: "books-card-pink",
    age: "Ages 10–14",
    description:
      "Meet Maphiri Monama — ambitious, determined and always thinking of her next big idea. Follow her through friendship, school, family, entrepreneurship and the lessons that come with chasing a dream.",
    highlights: ["Friendship", "Entrepreneurship", "Money lessons"],
  },
  {
    slug: "maphiris-power-moves",
    title: "Maphiri’s Power Moves",
    type: "Book two",
    image: "/assets/power-moves.png",
    tone: "books-card-green",
    age: "Ages 10–14",
    description:
      "Maphiri returns with bigger ideas, new challenges and another adventure shaped by confidence, leadership, friendship and making smart choices.",
    highlights: ["Leadership", "Confidence", "Problem solving"],
  },
  {
    slug: "mini-moguls-finance-journal",
    title: "The Mini-Mogul’s Finance Journal",
    type: "52-week journal",
    image: "/assets/finance-journal.png",
    tone: "books-card-gold",
    age: "Ages 10–14",
    description:
      "A practical journal designed to help young minds build better money habits through saving, spending, sharing, planning and weekly reflection.",
    highlights: ["Saving", "Planning", "Weekly activities"],
  },
];

export default function BooksPage() {
  const [selectedBook, setSelectedBook] = useState<(typeof books)[number] | null>(null);

  return (
    <main className="books-page">

      <div className="announcement">Free delivery in South Africa on orders over R500</div>

      <header className="site-header shell">
        <a className="wordmark" href="/" aria-label="Maphiri Books home">
          <span className="wordmark-main">Maphiri's</span>
          <span className="wordmark-sub">BOOKS</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="/#story">Our Story</a>
          <a href="/books" aria-current="page">Books</a>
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

<section className="books-hero">
  <div className="books-hero-video" aria-hidden="true">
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

    <div className="books-hero-video-overlay" />
  </div>

  <div className="shell books-hero-inner">
    <div className="books-hero-content">
      <p className="eyebrow">The Maphiri bookshelf</p>

      <h1>
        Stories that entertain.
        <em> Lessons that stay.</em>
      </h1>

      <div className="books-hero-retailers">
        <p>Also available at...</p>

        <div className="books-hero-retailer-list">
          <span>Takealot</span>
          <span>Amazon</span>
          <span>Paperback & Kindle</span>
          <span>Book Circle Capital</span>
          <span>Ethnikids</span>
        </div>
      </div>
    </div>
  </div>
</section>

      <section className="books-catalogue shell" aria-label="Books and journals">
        {books.map((book, index) => (
          <article className={`books-card ${book.tone}`} key={book.slug}>
            <div className="books-card-number">{String(index + 1).padStart(2, "0")}</div>

            <div className="books-card-image">
              <Image
                src={book.image}
                alt={`${book.title} cover`}
                width={827}
                height={1169}
                priority={index === 0}
              />
            </div>

            <div className="books-card-content">
              <div className="books-card-meta">
                <span>{book.type}</span>
                <span>{book.age}</span>
              </div>

              <h2>{book.title}</h2>
              <p>{book.description}</p>

              <div className="books-card-tags">
                {book.highlights.map((highlight) => (
                  <span key={highlight}>{highlight}</span>
                ))}
              </div>

              <div className="books-card-actions">
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => setSelectedBook(book)}
                >
                  View book <span>→</span>
                </button>

                <a className="text-link" href={`/contact?book=${book.slug}`}>
                  Ask about this title <span>↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="books-retailers">
        <div className="shell books-retailers-inner">
          <p className="eyebrow">Available at</p>
          <div className="retailer-list" aria-label="Retailers">
            <span>Takealot</span>
            <span>Amazon · Paperback & Kindle</span>
            <span>Book Circle Capital</span>
            <span>Ethnikids</span>
          </div>
        </div>
      </section>

      <section className="books-note">
        <div className="shell books-note-inner">
          <div>
            <p className="eyebrow eyebrow-light">For schools & organisations</p>
            <h2>Ordering for a classroom, club or programme?</h2>
          </div>
          <a className="button button-light" href="/contact?topic=bulk-orders">
            Ask about bulk orders <span>→</span>
          </a>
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

      {selectedBook && (
        <div className="book-detail-backdrop" onMouseDown={() => setSelectedBook(null)}>
          <div
            className="book-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-detail-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="book-detail-close"
              type="button"
              onClick={() => setSelectedBook(null)}
              aria-label="Close book details"
            >
              ×
            </button>

            <div className="book-detail-image">
              <Image
                src={selectedBook.image}
                alt={`${selectedBook.title} cover`}
                width={827}
                height={1169}
              />
            </div>

            <div className="book-detail-copy">
              <p className="eyebrow">{selectedBook.type}</p>
              <h2 id="book-detail-title">{selectedBook.title}</h2>
              <p>{selectedBook.description}</p>

              <div className="books-card-tags">
                {selectedBook.highlights.map((highlight) => (
                  <span key={highlight}>{highlight}</span>
                ))}
              </div>

              <div className="book-detail-actions">
                <a
                  className="button button-primary"
                  href={`/contact?book=${selectedBook.slug}`}
                >
                  Enquire to order <span>→</span>
                </a>

                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => setSelectedBook(null)}
                >
                  Keep browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
