import React from "react";

const expectations = [
  {
    number: "01",
    title: "Curated Setlist",
    copy:
      "Your music is shaped around the tone of the day, from processional choices and cocktail favorites to a reception set that feels personal.",
  },
  {
    number: "02",
    title: "Distinct Flair",
    copy:
      "A polished performance style with graceful movement, expressive presence, and the confidence to draw guests into the moment.",
  },
  {
    number: "03",
    title: "Seamless Integration",
    copy:
      "Timing, entrances, vendor coordination, and song cues are prepared in advance so the music feels effortless on the day itself.",
  },
  {
    number: "04",
    title: "Impeccable Service",
    copy:
      "Clear communication, refined presentation, and thoughtful preparation create a calm experience from inquiry to final note.",
  },
];

const logos = ["Piaget", "ESPYS", "Oh Polly", "Ritz Carlton", "Style Me Pretty", "Montage"];

const services = [
  "Proposals",
  "Ceremony music",
  "Cocktail music",
  "Reception music",
];

const corporate = ["Fundraisers", "Awards ceremonies", "Galas", "Brand experiences"];

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Manuela Choma home">
          <span>MC</span>
          <strong>Manuela Choma</strong>
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#contact">Inquire</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#home">Home</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-inner">
            <p className="script">To Make Every Moment Feel Complete</p>
            <h1 id="hero-title">Refined Music</h1>
            <h2>An event as opulent as yours . . .</h2>
            <p>
              Deserves a true entertainer who understands timing, atmosphere,
              and the way one unforgettable song can transform the entire room.
            </p>
          </div>
        </section>

        <section className="image-intro" id="experience">
          <div className="portrait portrait-one" aria-hidden="true" />
          <div className="intro-card">
            <p className="eyebrow">Keep reading to discover what to expect</p>
            <h2>Calls for an experienced professional who knows how to bring it to life.</h2>
            <p className="large-label">LA wedding & event violinist</p>
          </div>
          <div className="portrait portrait-two" aria-hidden="true" />
        </section>

        <section className="logo-band" aria-label="Featured clients and events">
          {logos.concat(logos).map((logo, index) => (
            <span key={`${logo}-${index}`}>{logo}</span>
          ))}
        </section>

        <section className="section expectations">
          <div className="section-head centered">
            <div className="monogram" aria-hidden="true">
              MC
            </div>
            <p className="eyebrow">What you can expect</p>
            <h2>Music chosen with care, performed with presence.</h2>
          </div>

          <div className="expectation-grid">
            {expectations.map((item) => (
              <article key={item.title}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
          <a className="button" href="#contact">
            Inquire now
          </a>
        </section>

        <section className="testimonial feature-testimonial">
          <div className="testimonial-image" aria-hidden="true" />
          <div>
            <p className="client-name">Omid</p>
            <p className="soft-copy">
              Beautiful touch and an awesome performance the entire time. Thank
              you so much for making our moment feel complete.
            </p>
            <blockquote>
              "A five-star rating is not enough for what you brought to our
              special day."
            </blockquote>
          </div>
        </section>

        <section className="quote-row">
          <article>
            <p className="client-name">Mary</p>
            <h2>"He went above and beyond"</h2>
            <p>And made it a memorable experience for our sponsors and donors.</p>
          </article>
          <article>
            <p className="client-name">Eric</p>
            <h2>"He made us feel extremely comfortable."</h2>
            <p>
              From booking to coordinating the wedding details, the process felt
              responsive, engaged, and calm.
            </p>
          </article>
        </section>

        <section className="section signature" id="portfolio">
          <div className="signature-head">
            <div>
              <p className="eyebrow">Weddings</p>
              <h2>Signature Services</h2>
            </div>
            <a className="button" href="#contact">
              Inquire now
            </a>
          </div>

          <div className="service-layout">
            <div className="service-image" aria-hidden="true" />
            <div>
              <p>
                Like the perfect finishing touch, the right wedding musician can
                transform beautiful moments into a world of their own, with
                stylish sights and sophisticated sounds guests remember.
              </p>
              <h3>Immersive Experiences</h3>
              <ul>
                {services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section corporate">
          <div>
            <p className="eyebrow">Corporate Events</p>
            <h2>Unique entertainment for refined gatherings.</h2>
          </div>
          <div>
            <p>
              With every elegant note and dynamic transition, the performance
              creates a captivating experience that aligns with your event tone
              and leaves guests talking long after the evening ends.
            </p>
            <ul>
              {corporate.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="closing-testimonial">
          <div className="monogram" aria-hidden="true">
            MC
          </div>
          <blockquote>
            "Our guests could not stop complimenting the stunning performance."
          </blockquote>
          <p className="client-name">Kelsey</p>
        </section>

        <section className="section about" id="about">
          <div className="about-image" aria-hidden="true" />
          <div>
            <p className="eyebrow">About</p>
            <h2>Manuela Choma</h2>
            <p>
              A refined violin experience for weddings, private events, and
              luxury celebrations. Replace this copy with Manuela's full
              biography, repertoire details, testimonials, and booking process
              when the final content is ready.
            </p>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">Inquire</p>
          <h2>Begin planning music for an unforgettable event.</h2>
          <a className="button button-light" href="mailto:hello@example.com">
            hello@example.com
          </a>
        </section>
      </main>

      <footer>
        <div className="footer-logo">Manuela Choma</div>
        <a href="#contact">Inquire</a>
        <p>Manuela Choma (c) 2026</p>
      </footer>
    </div>
  );
}

export default App;
