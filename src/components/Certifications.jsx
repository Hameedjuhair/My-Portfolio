import { useCallback, useEffect, useState } from 'react';
import { certifications } from '../data/certifications.js';

const BASE_URL = import.meta.env.BASE_URL;

function Certifications() {
  const [openIndex, setOpenIndex] = useState(null);

  const openModal = (index) => setOpenIndex(index);
  const closeModal = () => setOpenIndex(null);

  const navigate = useCallback((direction) => {
    setOpenIndex((current) => {
      if (current === null) return current;
      const next = current + direction;
      if (next < 0 || next >= certifications.length) return current;
      return next;
    });
  }, []);

  useEffect(() => {
    if (openIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') navigate(-1);
      if (event.key === 'ArrowRight') navigate(1);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openIndex, navigate]);

  const current = openIndex === null ? null : certifications[openIndex];

  return (
    <>
      <section id="certifications" className="section">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Click any card to view the certificate.</p>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <button
                type="button"
                key={cert.id}
                className="cert-card"
                onClick={() => openModal(index)}
                aria-label={`View ${cert.title} certificate`}
              >
                <img className="cert-thumb" src={`${BASE_URL}${cert.image}`} alt="" loading="lazy" />
                <span className="cert-info">
                  <strong>{cert.title}</strong>
                  <small>{cert.issuer}</small>
                </span>
                <span className="view-cert">View Certificate →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {current && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="modal-content">
            <div className="modal-header">
              <h3 id="cert-modal-title" className="modal-title">{current.title}</h3>
              <button type="button" className="modal-close" onClick={closeModal} aria-label="Close certificate view">
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-image-container">
                <img src={`${BASE_URL}${current.image}`} alt={`${current.title} certificate`} className="modal-image" />
              </div>
              <div className="modal-meta">
                <div className="modal-meta-item">
                  <span className="modal-meta-label">Issuer</span>
                  <span className="modal-meta-value">{current.issuer}</span>
                </div>
                <div className="modal-meta-item">
                  <span className="modal-meta-label">Date</span>
                  <span className="modal-meta-value">{current.date}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="modal-nav prev"
              onClick={() => navigate(-1)}
              disabled={openIndex === 0}
              aria-label="Previous certificate"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              className="modal-nav next"
              onClick={() => navigate(1)}
              disabled={openIndex === certifications.length - 1}
              aria-label="Next certificate"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Certifications;
