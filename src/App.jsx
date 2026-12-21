import { useState } from "react";
import { createWhatsAppUrl } from "./config/site.js";

const paths = [
  {
    number: "01",
    title: "Build your foundations",
    description: "Get comfortable with number, algebra and the ideas that make everything else click.",
    label: "Basic & upper basic",
    icon: "∑",
    tone: "mint",
  },
  {
    number: "02",
    title: "Own your school work",
    description: "Make sense of school maths and physics, one clear concept and worked example at a time.",
    label: "Secondary school",
    icon: "x²",
    tone: "peach",
  },
  {
    number: "03",
    title: "Get exam-ready",
    description: "Prepare with focused practice, past-question strategies and a plan that fits your exam.",
    label: "WAEC · NECO · JAMB",
    icon: "✓",
    tone: "yellow",
  },
  {
    number: "04",
    title: "Take the next step",
    description: "Strengthen the maths and physics you need for university admission and beyond.",
    label: "Aspirants & university",
    icon: "π",
    tone: "lavender",
  },
];

const faqs = [
  {
    question: "Who are the lessons for?",
    answer:
      "Lessons are tailored for learners at different stages—from basic and upper basic through secondary school, exam preparation, university aspirants and university-level support.",
  },
  {
    question: "Which subjects can I learn?",
    answer:
      "Mathematics is the main focus, with physics lessons also available. Umar Farouk teaches IT.",
  },
  {
    question: "How do online lessons work?",
    answer:
      "Lessons take place online with a tutor. You can discuss your level, goals and preferred schedule before choosing a learning plan.",
  },
  {
    question: "Can I focus on one topic or an upcoming exam?",
    answer:
      "Yes. Sessions can focus on a topic you find difficult, ongoing school work, or preparation for an upcoming exam.",
  },
];

function Arrow({ className = "" }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="KafMaths home">
      <span className="brand-symbol" aria-hidden="true">
        <span>K</span><i />
      </span>
      <span className="brand-word">kaf<span>maths</span></span>
    </a>
  );
}

function MathsArt() {
  return (
    <div className="hero-art" aria-label="A visual sketch of a quadratic graph and equation" role="img">
      <div className="art-topline">
        <span className="live-dot" /> YOUR NEXT BREAKTHROUGH
        <span className="art-coordinate">(x, y)</span>
      </div>
      <div className="graph-paper">
        <div className="graph-axis graph-axis-x"><span>x</span></div>
        <div className="graph-axis graph-axis-y"><span>y</span></div>
        <svg className="parabola" viewBox="0 0 460 260" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 30 C83 207 141 239 230 239 S377 205 438 30" />
          <circle cx="230" cy="239" r="5" />
          <circle cx="112" cy="169" r="4" />
          <circle cx="348" cy="169" r="4" />
        </svg>
        <span className="graph-note">turning point</span>
        <span className="graph-coordinate">y = x² − 4</span>
      </div>
      <div className="equation-card">
        <span className="equation-icon">∫</span>
        <div>
          <span className="equation-kicker">SMALL STEPS. BIG IDEAS.</span>
          <strong>y = mx + c</strong>
        </div>
        <span className="equation-check">✓</span>
      </div>
      <div className="floating-note note-left"><span>+ − × ÷</span><small>It starts to make sense.</small></div>
      <div className="floating-note note-right"><span>∠</span><small>Ask every question.</small></div>
      <div className="art-sticker" aria-hidden="true">aha!</div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Learning paths", "#paths"],
    ["How it works", "#how"],
    ["Meet the tutors", "#tutors"],
    ["FAQs", "#faqs"],
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Brand />
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav is-open" : "nav"} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
        </nav>
        <a
          className="button button-dark header-cta"
          href={createWhatsAppUrl("Hello KafMaths! I'd like help finding the right learning path.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          Find your starting point <Arrow />
        </a>
      </div>
    </header>
  );
}

function PathCard({ path }) {
  return (
    <article className={`path-card ${path.tone}`}>
      <div className="path-card-top">
        <span className="path-number">{path.number} / LEARNING PATH</span>
        <span className="path-icon" aria-hidden="true">{path.icon}</span>
      </div>
      <h3>{path.title}</h3>
      <p>{path.description}</p>
      <div className="path-card-bottom">
        <span>{path.label}</span>
        <a
          href={createWhatsAppUrl(`Hello KafMaths! I'd like to ask about ${path.label}.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${path.label}`}
        >
          <Arrow />
        </a>
      </div>
    </article>
  );
}

function TutorCard({ initials, name, role, subject, description, featured, photo }) {
  return (
    <article className={`tutor-card${featured ? " tutor-featured" : ""}`}>
      <div className={`tutor-avatar${photo ? " has-photo" : ""}`} aria-hidden="true">
        {photo ? (
          <img
            className="tutor-photo"
            src={photo}
            alt=""
            width="768"
            height="768"
            loading="lazy"
            decoding="async"
          />
        ) : <span>{initials}</span>}
        <i>{featured ? "MSc" : "IT"}</i>
      </div>
      <div className="tutor-copy">
        <span className="eyebrow">{role}</span>
        <h3>{name}</h3>
        <span className="tutor-subject">{subject}</span>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <h1>Maths that<br />finally <em>makes sense.</em></h1>
            <p className="hero-intro">
              Clear explanations. Patient tutors. A learning plan that starts right where you are.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#paths">Explore learning paths <Arrow /></a>
              <a className="text-link" href="#how">See how it works <span>↓</span></a>
            </div>
            <div className="hero-proof">
              <div className="proof-mark" aria-hidden="true"><span>∑</span><span>π</span><span>√</span></div>
              <p><strong>For every stage.</strong><br />From first principles to your next big exam.</p>
            </div>
          </div>
          <MathsArt />
          <div className="hero-bottomline"><span>01 — UNDERSTAND</span><span>02 — PRACTISE</span><span>03 — GROW IN CONFIDENCE</span></div>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-band-inner">
            <p>Learning isn't one-size-fits-all.<br /><strong>Your lessons shouldn't be either.</strong></p>
            <span className="intro-band-note">A real tutor. A clear plan.<br />Progress you can feel.</span>
            <span className="intro-band-symbol" aria-hidden="true">↗</span>
          </div>
        </section>

        <section className="paths-section section-wrap section-space" id="paths">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> FIND YOUR PATH</span>
              <h2>Start where you are.<br /><em>Go further from there.</em></h2>
            </div>
            <p>Whether you're filling in the gaps or reaching for a bigger goal, we'll shape the learning around you.</p>
          </div>
          <div className="path-grid">
            {paths.map((path) => <PathCard key={path.number} path={path} />)}
          </div>
        </section>

        <section className="method-section" id="how">
          <div className="section-wrap method-inner">
            <div className="method-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> THE KAFMATHS WAY</span>
              <h2>Less memorising.<br /><em>More understanding.</em></h2>
              <p>We break big ideas into manageable steps, connect them to examples you recognise, and make room for questions along the way.</p>
              <a
                className="button button-dark"
                href={createWhatsAppUrl("Hello KafMaths! I'd like to talk through my learning goals.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk through your goals <Arrow />
              </a>
            </div>
            <div className="method-steps">
              <article className="method-step">
                <span className="step-count">01</span>
                <div><h3>We find your level</h3><p>Start with what you know and what you want to get better at.</p></div>
                <span className="step-symbol">⌕</span>
              </article>
              <article className="method-step">
                <span className="step-count">02</span>
                <div><h3>We make a plan</h3><p>Choose the subjects, topics and pace that suit your goals.</p></div>
                <span className="step-symbol">↗</span>
              </article>
              <article className="method-step">
                <span className="step-count">03</span>
                <div><h3>We learn by doing</h3><p>Work through examples together, then practise with support.</p></div>
                <span className="step-symbol">∴</span>
              </article>
              <div className="method-note"><span>“Wait, I get it now.”</span><small>That’s the moment we’re working towards.</small></div>
            </div>
          </div>
        </section>

        <section className="tutors-section section-wrap section-space" id="tutors">
          <div className="section-heading tutor-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> PEOPLE WHO TEACH</span>
              <h2>Good teachers make<br /><em>hard things feel possible.</em></h2>
            </div>
            <p>Learn with a small, focused team that cares about helping you understand—not just get through the question.</p>
          </div>
          <div className="tutor-grid">
            <TutorCard
              initials="AF"
              photo="/images/faisol.jpeg"
              name="Azeez Faisol"
              role="Founder & CEO · Lead tutor"
              subject="Mathematics · Physics"
              description="BSc and MSc in Mathematics from the University of Ibadan. Faisol leads KafMaths and teaches learners across levels."
              featured
            />
            <TutorCard
              initials="UF"
              name="Umar Farouk"
              role="Instructor"
              subject="Information Technology"
              description="Makes technology approachable with practical, learner-friendly online instruction."
            />
          </div>
          <div className="credential-note"><span>✳</span> Two instructors. Personal attention. Lessons built around your goals.</div>
        </section>

        <section className="faq-section">
          <div className="section-wrap faq-inner" id="faqs">
            <div className="faq-heading">
              <span className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</span>
              <h2>Questions?<br /><em>Start here.</em></h2>
              <p>Still wondering if KafMaths is right for you? We can talk through it together.</p>
              <a
                className="text-link"
                href={createWhatsAppUrl("Hello KafMaths! I have a question about lessons.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Let's talk <Arrow />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article className={`faq-item${openFaq === index ? " is-open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{faq.question}</span><i>{openFaq === index ? "−" : "+"}</i>
                  </button>
                  {openFaq === index && <p>{faq.answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-decoration" aria-hidden="true">∫</div>
            <span className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT STEP</span>
            <h2>Ready for the<br /><em>“aha” moment?</em></h2>
            <p>Tell us what you're working towards. We'll help you find the right place to begin.</p>
            <a
              className="button button-lime contact-button"
              href={createWhatsAppUrl("Hello KafMaths! I'd like to discuss lessons. I'm working towards: ")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message KafMaths <Arrow />
            </a>
            <span className="contact-footnote">Maths · Physics · IT · Online, at your pace</span>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <Brand />
          <p>Make sense of maths. Make room for what's next.</p>
          <a href="#home">Back to top ↑</a>
          <span className="copyright">© {new Date().getFullYear()} KafMaths</span>
        </div>
      </footer>
    </>
  );
}
