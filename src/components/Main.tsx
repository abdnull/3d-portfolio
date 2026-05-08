import "./styles/main.css";

const Main = () => {
  return (
    <div className="site">

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">ABDULLAH</div>
        <ul className="nav-links">
          <li><a href="#results">Results</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <a href="https://calendly.com/abdullah-brandmanager/30min" target="_blank" className="nav-cta">Book a Call</a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <p className="eyebrow">E-Commerce Brand Manager — 8+ Years</p>
        <h1 className="hero-h1">I grow brands.<br /><span className="italic">Not just numbers.</span></h1>
        <p className="hero-sub">Full-account management built around real profitability. PPC, catalog, operations, launches — across Amazon, Walmart, Shopify, and beyond.</p>
        <div className="hero-ctas">
          <a href="https://calendly.com/abdullah-brandmanager/30min" target="_blank" className="btn-primary">Book Strategy Call</a>
          <a href="#work" className="btn-ghost">See My Work</a>
        </div>
      </section>

      {/* METRICS */}
      <div className="metrics">
        <div className="metric">
          <span className="metric-num">8+</span>
          <span className="metric-label">Years Experience</span>
        </div>
        <div className="metric">
          <span className="metric-num">70+</span>
          <span className="metric-label">Brands Managed</span>
        </div>
        <div className="metric">
          <span className="metric-num">$10M+</span>
          <span className="metric-label">Revenue Generated</span>
        </div>
        <div className="metric">
          <span className="metric-num">10+</span>
          <span className="metric-label">Marketplaces</span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="section-label">Services</div>
        <div className="services-grid">
          <div className="service">
            <div className="service-num">01</div>
            <div className="service-title">Full Account Management</div>
            <div className="service-desc">End-to-end brand management. PPC, listings, inventory, operations. You focus on the product — I handle everything else.</div>
          </div>
          <div className="service">
            <div className="service-num">02</div>
            <div className="service-title">PPC & Advertising</div>
            <div className="service-desc">Campaign architecture built around profit targets. Sponsored Products, Brands, Display, DSP. No wasted spend.</div>
          </div>
          <div className="service">
            <div className="service-num">03</div>
            <div className="service-title">Listing & Catalog</div>
            <div className="service-desc">SEO-driven listing copy, variation strategy, flat file fixes, A+ content. Built to convert and rank.</div>
          </div>
          <div className="service">
            <div className="service-num">04</div>
            <div className="service-title">Brand Launch</div>
            <div className="service-desc">New to Amazon or expanding to a new marketplace? Full launch system — from setup to first sales to rank acceleration.</div>
          </div>
          <div className="service">
            <div className="service-num">05</div>
            <div className="service-title">Account Audit</div>
            <div className="service-desc">Full diagnostic of your account. Find exactly where money is being lost and get a clear action plan within 7 days.</div>
          </div>
          <div className="service">
            <div className="service-num">06</div>
            <div className="service-title">Multi-Platform Expansion</div>
            <div className="service-desc">Amazon to Walmart, Shopify, TikTok Shop, Target, Wayfair. I've launched and managed on all of them.</div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="section" id="work">
        <div className="section-label">Selected Work</div>
        <div className="cases">
          <div className="case">
            <div className="case-tag">Tactical Audio — AXIL</div>
            <div className="case-title">$584K in a single month. +174% year over year.</div>
            <div className="case-result">+174% YoY</div>
            <div className="case-desc">Full brand management on a premium tactical audio brand. Built PPC infrastructure from ground up, maintained 97%+ Buy Box, scaled from early-stage to $1.8M revenue in under 12 months.</div>
          </div>
          <div className="case">
            <div className="case-tag">Lawn & Garden — Grotrax</div>
            <div className="case-title">$512K April alone. 14,000+ units in one month.</div>
            <div className="case-result">+67% YoY</div>
            <div className="case-desc">Managed seasonal scaling for a high-volume lawn product. Coordinated inventory, PPC, and catalog to capture peak demand. $1M+ in revenue year to date.</div>
          </div>
          <div className="case">
            <div className="case-tag">Health & Wellness — Paulina Fitness</div>
            <div className="case-title">Zero to $568K. Launched from scratch.</div>
            <div className="case-result">Brand Launch</div>
            <div className="case-desc">Full Amazon launch for a supplement brand — listing build, PPC launch, keyword seeding, review strategy. +264% traffic growth YoY. Now doing $109K/month.</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-label">About</div>
        <div className="about">
          <div className="about-left">
            <h2 className="about-h2">8 years managing brands.<br />Not tasks.</h2>
          </div>
          <div className="about-right">
            <p>I spent my first 4 years inside agencies — managing large client accounts, multi-store operations, and cross-functional teams. That's where I learned how serious e-commerce actually works at scale.</p>
            <p>The last 4 years I've worked directly with brand owners — mostly through Upwork and LinkedIn — as a full-account brand manager. 70+ brands across Amazon US, UK, EU, Walmart, Shopify, TikTok Shop, Target, Wayfair, Bol.com, and more.</p>
            <p>My focus is always the same: profitable growth. Not big vanity numbers. Real margin, real systems, real results.</p>
            <div className="platforms">
              <span>Amazon</span><span>Walmart</span><span>Shopify</span><span>TikTok Shop</span><span>Target</span><span>Wayfair</span><span>Bol.com</span><span>Best Buy</span>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="results">
        <div className="section-label">Client Results</div>
        <div className="testimonials">
          <div className="testimonial">
            <div className="t-text">"Exactly what our brand needed — someone who understands the full picture, not just ads. Our account finally feels like it has a real strategy behind it."</div>
            <div className="t-attr">— Jahred · Killerspin USA · Active Client</div>
          </div>
          <div className="testimonial">
            <div className="t-text">"Abdullah manages everything. Listings, PPC, catalog issues — he handles it before I even notice there's a problem. That's rare."</div>
            <div className="t-attr">— David Lewis · Harbor Creek · Active Client</div>
          </div>
          <div className="testimonial">
            <div className="t-text">"We launched on Amazon with zero experience. Abdullah built everything from scratch. We're now doing consistent five-figure months."</div>
            <div className="t-attr">— Steeve · Super Medic · Active Client</div>
          </div>
          <div className="testimonial">
            <div className="t-text">"PPC was bleeding money before he touched it. Restructured everything in two weeks. TACOS dropped significantly and sales held."</div>
            <div className="t-attr">— Sarah Crowell · PROPR · Active Client</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-block">
        <h2 className="cta-h2">Your brand deserves<br />better management.</h2>
        <p className="cta-sub">Whether you're stuck, scaling, or starting fresh — let's talk about what's actually holding your account back.</p>
        <a href="https://calendly.com/abdullah-brandmanager/30min" target="_blank" className="btn-primary">Book a Free Strategy Call</a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-text">ABDULLAH — E-Commerce Brand Manager</div>
        <div className="footer-text">abdullah.fyi · 2026</div>
      </footer>

    </div>
  );
};

export default Main;