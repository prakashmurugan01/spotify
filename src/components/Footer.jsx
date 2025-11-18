import React from 'react';
import './Footer.css';

const Footer = () => {
  const footerData = {
    company: [
      { name: 'About', href: '#' },
      { name: 'Jobs', href: '#' },
      { name: 'For the Record', href: '#' }
    ],
    communities: [
      { name: 'For Artists', href: '#' },
      { name: 'Developers', href: '#' },
      { name: 'Advertising', href: '#' },
      { name: 'Investors', href: '#' },
      { name: 'Vendors', href: '#' }
    ],
    usefulLinks: [
      { name: 'Support', href: '#' },
      { name: 'Web Player', href: '#' },
      { name: 'Free Mobile App', href: '#' },
      { name: 'Import your music', href: '#' }
    ],
    spotifyPlans: [
      { name: 'Premium Individual', href: '#' },
      { name: 'Premium Duo', href: '#' },
      { name: 'Premium Family', href: '#' },
      { name: 'Premium Student', href: '#' },
      { name: 'Spotify Free', href: '#' }
    ]
  };

  const legalLinks = [
    { name: 'Legal', href: '#' },
    { name: 'Safety & Privacy Center', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Cookies', href: '#' },
    { name: 'About Ads', href: '#' },
    { name: 'Accessibility', href: '#' }
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      href: '#',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: '#',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    }
  ];

  return (
    <footer className="spotify-footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Logo */}
          <div className="footer-logo">
            <svg width="132" height="40" viewBox="0 0 132 40" fill="white">
              <path d="M20 0C8.954 0 0 8.954 0 20s8.954 20 20 20 20-8.954 20-20S31.046 0 20 0zm9.167 28.861c-.368.604-1.154.794-1.758.426-4.816-2.944-10.878-3.614-18.025-1.98-.685.156-1.371-.268-1.527-.953-.156-.685.268-1.371.953-1.527 7.814-1.786 14.57-1.019 19.969 2.282.604.368.794 1.154.426 1.758l-.038-.006zm2.508-5.577c-.462.755-1.442.992-2.197.53-5.515-3.39-13.908-4.37-20.426-2.39-.828.252-1.706-.214-1.958-1.042-.252-.828.214-1.706 1.042-1.958 7.486-2.278 16.681-1.17 22.937 2.733.755.462.992 1.442.53 2.197l.072-.07zm.216-5.805c-6.616-3.929-17.534-4.293-23.853-2.375-.993.302-2.044-.26-2.346-1.253-.302-.993.26-2.044 1.253-2.346 7.248-2.198 19.245-1.774 26.896 2.741.908.536 1.206 1.705.67 2.613-.536.908-1.705 1.206-2.613.67l-.007-.05z"/>
            </svg>
          </div>

          {/* Footer Links Grid */}
          <div className="footer-links">
            <div className="footer-column">
              <h3 className="footer-heading">COMPANY</h3>
              <ul className="footer-list">
                {footerData.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">COMMUNITIES</h3>
              <ul className="footer-list">
                {footerData.communities.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">USEFUL LINKS</h3>
              <ul className="footer-list">
                {footerData.usefulLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">SPOTIFY PLANS</h3>
              <ul className="footer-list">
                {footerData.spotifyPlans.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="footer-social">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="social-link"
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-legal">
            {legalLinks.map((link, index) => (
              <React.Fragment key={index}>
                <a href={link.href} className="legal-link">
                  {link.name}
                </a>
                {index < legalLinks.length - 1 && <span className="separator">|</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="footer-info">
            <div className="country-selector">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zM7 14.9c-3.8-.5-6.7-3.7-6.9-7.6h2.3c.1 2.8.8 5.3 2 7.2.2.1.4.3.6.4zm2 0c.2-.1.4-.3.6-.4 1.2-1.9 1.9-4.4 2-7.2h2.3c-.2 3.9-3.1 7.1-6.9 7.6zm6.9-8.6h-2.3c-.1-2.8-.8-5.3-2-7.2-.2-.1-.4-.3-.6-.4 3.8.5 6.7 3.7 6.9 7.6zM9 1.1c.2.1.4.3.6.4 1.2 1.9 1.9 4.4 2 7.2H9V1.1zM7 1.1v7.6H4.4c.1-2.8.8-5.3 2-7.2.2-.1.4-.3.6-.4zM4.4 9.7H7v5.6c-.2-.1-.4-.3-.6-.4-1.2-1.9-1.9-4.4-2-7.2zm4.6 5.6V9.7h2.6c-.1 2.8-.8 5.3-2 7.2-.2.1-.4.3-.6.4z"/>
              </svg>
              <span>India (English)</span>
            </div>
            <div className="copyright">
              <span>© 2025 Spotify AB</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;