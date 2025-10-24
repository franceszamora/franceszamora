import React, { useState, useEffect } from "react";

/*
  Portfolio component:
  - Shows a single project thumbnail (the one project you have).
  - Clicking the thumbnail opens a modal slideshow with all project slides.
  - Images are loaded from public/assets/images.
*/

const projectImageNames = [
  "project1a.png","project1b.png","project1c.png","project1d.png","project1e.png","project1f.png",
  "project1g.png","project1h.png","project1i.png","project1j.png","project1k.png","project1l.png",
  "project1m.png","project1n.png","project1o.png","project1p.png","project1q.png","project1r.png",
  "project1s.png","project1t.png"
];

const projectImages = projectImageNames.map((n) => `/assets/images/${n}`);

export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function onKey(e) {
      if (!isOpen) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, index]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const open = (i = 0) => {
    setIndex(i);
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);
  const next = () => setIndex((i) => (i + 1) % projectImages.length);
  const prev = () => setIndex((i) => (i - 1 + projectImages.length) % projectImages.length);
  const goTo = (i) => setIndex(i);

  return (
    <div className="portfolio-section">
      <h2>Project</h2>

      <div className="projects-grid">
        <div
          className="project-card reactive-hover"
          onClick={() => open(0)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter") open(0); }}
          aria-label="Open project gallery"
        >
          <img src={projectImages[0]} alt="Project thumbnail" />
          <h3>Design and Development of Online Boarding House Finder and Occupancy Platform System for Region 8</h3>
        </div>
      </div>

      <p className="gallery-note">Click the thumbnail above to view the full project gallery.</p>

      {isOpen && (
        <div className="modal" onClick={close} role="dialog" aria-modal="true">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={close} aria-label="Close">×</button>

            <div className="slideshow-container">
              <button className="prev" onClick={prev} aria-label="Previous">&#10094;</button>

              <img src={projectImages[index]} alt={`Slide ${index + 1}`} className="slide-image" />

              <button className="next" onClick={next} aria-label="Next">&#10095;</button>
            </div>

            <div className="dots" role="tablist" aria-label="Slide picker">
              {projectImages.map((_, i) => (
                <span
                  key={i}
                  className={`dot ${i === index ? "active" : ""}`}
                  onClick={() => goTo(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter") goTo(i); }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}