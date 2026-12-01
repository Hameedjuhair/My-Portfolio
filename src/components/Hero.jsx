import profileImage from '../assets/profile.jpg';

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Hameedjuhair',
    path: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hameed-juhair-197413257',
    path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z',
    extra: (
      <>
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:juhairhameed@gmail.com',
    path: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z',
    extra: <polyline points="22,6 12,13 2,6" />,
  },
];

function Hero() {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="hero">
      <div className="hero-content">
        <div className="profile-container">
          <img src={profileImage} alt="Hameed Juhair" className="profile-image" />
        </div>

        <h1 className="hero-title">
          <span className="gradient-text">
            Software Development Enthusiast &amp; Cloud Computing Learner
          </span>
        </h1>

        <p className="hero-subtitle">
          Crafting scalable solutions with AWS, Java, and Web Technologies
        </p>

        <div className="social-links">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="social-icon"
              aria-label={social.label}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={social.path} />
                {social.extra}
              </svg>
            </a>
          ))}
        </div>

        <button type="button" onClick={scrollToAbout} className="scroll-down" aria-label="Scroll to about">
          <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Hero;
