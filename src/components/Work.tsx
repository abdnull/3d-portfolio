import { useState, useCallback } from "react";
import "./styles/Work.css";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "AXIL",
    category: "Tactical Audio — Full Brand Management",
    tools: "PPC, Catalog, Buy Box Optimization, Launch Strategy",
    result: "+174% YoY · $1.8M Revenue",
    color: "#111",
  },
  {
    title: "Grotrax",
    category: "Lawn & Garden — Seasonal Scaling",
    tools: "PPC Management, Inventory Coordination, Catalog",
    result: "+67% YoY · $1M+ Revenue",
    color: "#111",
  },
  {
    title: "Paulina Fitness",
    category: "Supplements — Full Amazon Launch",
    tools: "Brand Launch, Listing Build, PPC, Keyword Seeding",
    result: "Zero to $568K · +264% Traffic",
    color: "#111",
  },
  {
    title: "OurKindra",
    category: "Health & Wellness — Growth Management",
    tools: "PPC, Catalog, Buy Box, Traffic Growth",
    result: "+75% YoY · 99.69% Buy Box",
    color: "#111",
  },
  {
    title: "Opopop",
    category: "Food & Beverage — Account Management",
    tools: "PPC, Catalog, Seasonal Strategy, DSP",
    result: "+92% YoY · $1M+ Revenue",
    color: "#111",
  },
  {
    title: "Ramen Bae",
    category: "Food Brand — Brand Management",
    tools: "PPC, Listing Optimization, Launch Strategy",
    result: "+16% YoY · Consistent Growth",
    color: "#111",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Services Delivered</span>
                          <p>{project.tools}</p>
                        </div>
                        <div className="carousel-tools" style={{marginTop: "12px"}}>
                          <span className="tools-label">Result</span>
                          <p style={{color: "#22d3ee", fontWeight: 500}}>{project.result}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <div style={{
                        width: "100%",
                        height: "100%",
                        background: "#0a0a0a",
                        border: "1px solid #222",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "8px",
                      }}>
                        <div style={{textAlign: "center"}}>
                          <div style={{
                            fontSize: "clamp(48px, 8vw, 96px)",
                            fontFamily: "'Geist', sans-serif",
                            fontWeight: 600,
                            color: "#fff",
                            letterSpacing: "4px",
                            lineHeight: 1,
                          }}>
                            {project.title}
                          </div>
                          <div style={{
                            fontSize: "13px",
                            color: "#22d3ee",
                            letterSpacing: "3px",
                            textTransform: "uppercase",
                            marginTop: "16px",
                            fontFamily: "monospace",
                          }}>
                            {project.result}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;