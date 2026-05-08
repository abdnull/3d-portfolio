import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Independent Brand Manager</h4>
                <h5>Upwork & Direct Clients</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Managing 20+ active brand accounts across Amazon, Walmart, Shopify,
              and TikTok Shop. Full-account management — PPC, catalog, operations,
              launches. Clients include AXIL, Grotrax, Paulina Fitness, OurKindra,
              Opopop, and 65+ more brands globally.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Brand Manager</h4>
                <h5>E-Commerce Agency</h5>
              </div>
              <h3>2021–22</h3>
            </div>
            <p>
              Managed large-scale Amazon accounts for agency clients. Led
              cross-functional teams across PPC, catalog, and creative. Handled
              multi-store operations, client reporting, and growth strategy for
              brands doing $1M–$10M annually on Amazon.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Amazon PPC Specialist</h4>
                <h5>E-Commerce Agency</h5>
              </div>
              <h3>2019–21</h3>
            </div>
            <p>
              Built and managed PPC campaigns for 30+ brands simultaneously.
              Specialized in campaign architecture, keyword strategy, and bid
              optimization. Reduced average TACOS by 20–35% across managed
              accounts while maintaining or growing revenue.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>E-Commerce Executive</h4>
                <h5>Agency — Entry Level</h5>
              </div>
              <h3>2017–19</h3>
            </div>
            <p>
              Started in e-commerce operations — listing creation, catalog
              management, basic PPC, and account setup. Built the foundational
              skills in Amazon Seller Central, flat files, and marketplace
              operations that underpin everything I do today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;