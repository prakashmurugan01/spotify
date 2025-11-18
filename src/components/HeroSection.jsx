import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const albumCovers = [
    {
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop",
      alt: "Pop Music",
      title: "POP"
    },
    {
      src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop",
      alt: "Friday Hits",
      title: "FRIDAY"
    },
    {
      src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop",
      alt: "Electronic",
      title: "PHONK"
    },
    {
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop",
      alt: "House Work",
      title: "HOUSEWERK"
    },
    {
      src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop",
      alt: "Reggaeton",
      title: "REGGAETON"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop",
      alt: "Indie",
      title: "INDIE"
    }
  ];

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          {/* Left Content */}
          <div className="hero-text">
            <h1 className="hero-title">
              Listen without limits. Try 3 months of Premium Individual for ₹139.
            </h1>
            <p className="hero-subtitle">
              Only ₹139/month after. Cancel anytime.
            </p>
            
            <div className="hero-buttons">
              <button className="btn-primary">
                Try 3 months for ₹139
              </button>
              <button className="btn-secondary">
                View all plans
              </button>
            </div>
            
            <p className="hero-disclaimer">
              Premium Individual only. ₹139 for 3 months, then ₹139 per month after. 
              Offer only available if you haven't tried Premium before.{' '}
              <a href="#" className="terms-link">Terms apply</a>. 
              Offer ends 23 September 2025.
            </p>
          </div>

          {/* Right Image Grid */}
          <div className="hero-images">
            <div className="image-grid">
              {albumCovers.map((album, index) => (
                <div 
                  key={index} 
                  className={`album-cover album-${index + 1}`}
                  style={{ '--delay': `${index * 0.1}s` }}
                >
                  <img src={album.src} alt={album.alt} />
                  <div className="album-overlay">
                    <span className="album-title">{album.title}</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Floating elements for extra visual appeal */}
            <div className="floating-elements">
              <div className="floating-circle circle-1"></div>
              <div className="floating-circle circle-2"></div>
              <div className="floating-circle circle-3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
