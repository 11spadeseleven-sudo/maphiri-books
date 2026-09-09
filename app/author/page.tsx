import Image from "next/image";

const awards = [
  "Sasol Women In Mining Cohort Member 2023",
  "Finalist of the Standard Bank Top Women (Young Achiever) Awards 2020",
  "Finalist of Nedbank Business Ignite 2020",
];

export default function AuthorPage() {
  return (
    <main className="author-page">

      <div className="announcement">Free delivery in South Africa on orders over R500</div>

      <header className="site-header shell">
        <a className="wordmark" href="/" aria-label="Maphiri Books home">
          <span className="wordmark-main">Maphiri's</span>
          <span className="wordmark-sub">BOOKS</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="/#story">Our Story</a>
          <a href="/books">Books</a>
          <a href="/author" aria-current="page">Author</a>
          <a href="/#money">Money Moves</a>
          <a href="/gallery">Gallery</a>
          <a href="/foundation">Foundation</a>
          <a href="/contact">Contact</a>
        </nav>

        <a className="header-shop" href="/books">
          Shop <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="author-hero shell">
        <div className="author-photo-wrap">
          <Image
            className="author-photo"
            src="/assets/author-keamogetswe.jpg"
            alt="Keamogetswe Matsho"
            width={700}
            height={950}
            priority
          />
          <span className="author-photo-note">Author · Entrepreneur · Advocate</span>
        </div>

        <div className="author-hero-copy">
          <p className="eyebrow">About the author</p>
          <h1>
            Keamogetswe<br />
            <em>Matsho.</em>
          </h1>
          <p className="author-role">
            Children’s book author, entrepreneur and children’s literacy
            development advocate.
          </p>
          <p>
            Keamogetswe Matsho is a South African entrepreneur, executive leader
            and author with over 14 years of private-sector experience. She
            currently serves as Managing Director of Lamont Group and Maru
            Maphiri Group and is a shareholder at Green Leaf Holdings.
          </p>
          <a className="button button-primary" href="/contact?topic=speaking">
            Speaking & partnerships <span>→</span>
          </a>
        </div>
      </section>

      <section className="author-story">
        <div className="shell author-story-grid">
          <div>
            <p className="eyebrow">Leadership, literacy & possibility</p>
            <h2>Building businesses.<br /><em>Building young minds.</em></h2>
          </div>

          <div className="author-story-copy">
            <p>
              She was previously COO at Mzansi Holdings, CEO at Tocobyte and CEO
              at Aqua Air Africa, where she led groundbreaking innovations
              including the building of Africa’s first atmospheric water
              generation plant. She was also a non-executive director at
              Makhamisa Foods.
            </p>
            <p>
              Beyond her corporate work, Keamogetswe is passionate about
              women’s empowerment and fostering a love of reading among young
              children. She has served on the board of Action Development
              Agency and currently chairs Maphiri Foundation NPC, focused on
              literacy, entrepreneurship skills and financial literacy through
              reading.
            </p>
            <p>
              In 2025, she released her debut children’s book,
              <strong> Maphiri’s Marvellous Money Moves</strong>, combining her
              business experience and storytelling to teach children about
              financial literacy and entrepreneurship.
            </p>
          </div>
        </div>
      </section>

      <section className="author-awards shell">
        <div className="section-heading centered">
          <p className="eyebrow">Recognition</p>
          <h2>Awards & <em>affiliations.</em></h2>
        </div>

        <div className="author-awards-grid">
          {awards.map((award, index) => (
            <article key={award}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{award}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="author-contact-strip">
        <div className="shell author-contact-strip-inner">
          <div>
            <p className="eyebrow eyebrow-light">Invite Keamogetswe</p>
            <h2>Speaking, panels & partnership engagements.</h2>
          </div>
          <a className="button button-light" href="mailto:keamogetswe@maphirisbooks.com">
            keamogetswe@maphirisbooks.com <span>↗</span>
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

    </main>
  );
}
