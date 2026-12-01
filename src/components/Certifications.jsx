import { useState, useEffect, useCallback } from 'react';
import { certifications } from '../data/certifications';

const Certifications = () => {
  const [openCertIndex, setOpenCertIndex] = useState(null);
  const [activeCardIndex, setActiveCardIndex] = useState(null);

  const openModal = useCallback((index) => {
    setOpenCertIndex(index);
    setActiveCardIndex(index);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setOpenCertIndex(null);
    setActiveCardIndex(null);
    document.body.style.overflow = '';
  }, []);

  const navigateModal = useCallback((direction) => {
    if (openCertIndex === null) return;
    const newIndex = openCertIndex + direction;
    if (newIndex >= 0 && newIndex < certifications.length) {
      setOpenCertIndex(newIndex);
      setActiveCardIndex(newIndex);
    }
  }, [openCertIndex]);

  const handleKeyDown = useCallback((e) => {
    if (openCertIndex === null) return;
    
    switch (e.key) {
      case 'Escape':
        closeModal();
        break;
      case 'ArrowLeft':
        navigateModal(-1);
        break;
      case 'ArrowRight':
        navigateModal(1);
        break;
      default:
        break;
    }
  }, [openCertIndex, closeModal, navigateModal]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const currentCert = openCertIndex !== null ? certifications[openCertIndex] : null;

  return (
    <>
      <section id="certifications" className="section">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className={`cert-card ${activeCardIndex === index ? 'active' : ''}`}
                onClick={() => openModal(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${cert.title} certificate`}
              >
                <h3>{cert.title}</h3>
                <span className="view-cert">View Certificate →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {currentCert && (
        <div 
          className="modal-overlay" 
          onClick={(e) => e.target === e.currentTarget && closeModal()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="modal-content">
            <button
              className="modal-nav prev"
              onClick={() => navigateModal(-1)}
              disabled={openCertIndex === 0}
              aria-label="Previous certificate"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className="modal-header">
              <h3 id="modal-title" className="modal-title">{currentCert.title}</h3>
              <button 
                className="modal-close" 
                onClick={closeModal}
                aria-label="Close certificate view"
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-image-container">
                <img 
                  src={currentCert.image} 
                  alt={`${currentCert.title} certificate`}
                  className="modal-image"
                />
              </div>
              <div className="modal-meta">
                <div className="modal-meta-item">
                  <span className="modal-meta-label">Issuer</span>
                  <span className="modal-meta-value">{currentCert.issuer}</span>
                </div>
                <div className="modal-meta-item">
                  <span className="modal-meta-label">Date</span>
                  <span className="modal-meta-value">{currentCert.date}</span>
                </div>
                <div className="modal-meta-item">
                  <span className="modal-meta-label">Credential ID</span>
                  <span className="modal-meta-value">{currentCert.credentialId}</span>
                </div>
                <div className="modal-meta-item">
                  <span className="modal-meta-label">Verify</span>
                  <span className="modal-meta-value">
                    <a href={currentCert.verificationUrl} target="_blank" rel="noopener noreferrer">
                      View on Credly
                    </a>
                  </span>
                </div>
              </div>
            </div>

            <button
              className="modal-nav next"
              onClick={() => navigateModal(1)}
              disabled={openCertIndex === certifications.length - 1}
              aria-label="Next certificate"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Certifications;