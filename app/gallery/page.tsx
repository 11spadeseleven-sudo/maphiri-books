"use client";

import Image from "next/image";
import { useState } from "react";

const galleryImages = [
  { src: "/assets/2.png", alt: "Maphiri and her friends" },
  { src: "/assets/4.png", alt: "Maphiri book world" },
  { src: "/assets/3.png", alt: "Maphiri characters and story artwork" },
  { src: "/assets/5.png", alt: "Maphiri literacy artwork" },
  { src: "/assets/6.png", alt: "Maphiri reading and learning artwork" },
  { src: "/assets/7.png", alt: "Maphiri community artwork" },
  { src: "/assets/characters-line.png", alt: "Characters from Maphiri’s stories" },
  { src: "/assets/donate-school-group.jpg", alt: "Learners together at school" },
  { src: "/assets/student-classroom.jpg", alt: "Learner in a classroom" },
  { src: "/assets/partner-children.jpg", alt: "Children participating in a group activity" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null);

  return (
    <main className="gallery-page">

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
          <a href="/gallery" aria-current="page">Gallery</a>
          <a href="/foundation">Foundation</a>
          <a href="/contact">Contact</a>
        </nav>

        <a className="header-shop" href="/books">
          Shop <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="gallery-page-hero shell">
        <p className="eyebrow">Inside Maphiri’s world</p>
        <h1>
          Stories brought to life,<br />
          <em>one moment at a time.</em>
        </h1>
        <p>
          Explore the characters, books, learning moments and community work
          that make up the growing Maphiri world.
        </p>
      </section>

      <section className="gallery-mosaic shell" aria-label="Maphiri gallery">
        {galleryImages.map((image, index) => (
          <button
            className={`gallery-mosaic-item gallery-mosaic-item-${(index % 5) + 1}`}
            type="button"
            key={image.src}
            onClick={() => setSelectedImage(image)}
            aria-label={`Open image: ${image.alt}`}
          >
            <Image src={image.src} alt={image.alt} width={1000} height={800} />
            <span>View image ↗</span>
          </button>
        ))}
      </section>

      <section className="gallery-cta">
        <div className="shell gallery-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">Bring the story closer</p>
            <h2>Explore the books behind the world.</h2>
          </div>
          <a className="button button-light" href="/books">
            Browse books & journals <span>→</span>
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

      {selectedImage && (
        <div className="gallery-lightbox" onMouseDown={() => setSelectedImage(null)}>
          <div
            className="gallery-lightbox-inner"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.alt}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              ×
            </button>
            <Image src={selectedImage.src} alt={selectedImage.alt} width={1600} height={1200} />
            <p>{selectedImage.alt}</p>
          </div>
        </div>
      )}
    </main>
  );
}
