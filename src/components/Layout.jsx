import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';

export const WHATSAPP_URL =
  "https://wa.me/17038140753?text=Hello%20V5%20Tech%20Innovations%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services.";
export const LINKEDIN_URL =
  'https://www.linkedin.com/company/v5-tech-innovations/?viewAsMember=true';

export default function Layout({ children }) {
  const [navOpen, setNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const lenisRef = useRef(null);
  const headerRef = useRef(null);
  const location = useLocation();

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll to hash or top on route change
  useEffect(() => {
    setNavOpen(false);
    setOpenDropdown(null);

    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        window.setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -80 });
          } else {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }, 60);
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Header scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body / Lenis when mobile nav is open
  useEffect(() => {
    if (navOpen) {
      document.body.classList.add('nav-open');
      if (lenisRef.current) lenisRef.current.stop();
    } else {
      document.body.classList.remove('nav-open');
      if (lenisRef.current) lenisRef.current.start();
    }
  }, [navOpen]);

  // Close dropdowns / mobile nav on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setNavOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setNavOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 800) {
        setNavOpen(false);
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClickOutside);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClickOutside);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const toggleDropdown = (name, e) => {
    e.stopPropagation();
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <header ref={headerRef} className={`site-header${scrolled ? ' scrolled' : ''}`} id="site-header">
        <div className="container nav-wrap">
          <Link className="brand" to="/" aria-label="V5 Tech Innovations home">
            <img src="/logo.png" alt="V5 Tech Innovations" className="brand-logo" width="170" height="46" />
          </Link>

          <button
            className={`nav-toggle${navOpen ? ' is-open' : ''}`}
            id="nav-toggle"
            type="button"
            aria-label={navOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={navOpen}
            aria-controls="main-nav"
            onClick={() => setNavOpen((v) => !v)}
          >
            <span></span><span></span><span></span>
          </button>

          <nav className={`main-nav${navOpen ? ' is-open' : ''}`} id="main-nav" aria-label="Primary navigation">
            <Link className="nav-link" to="/">Home</Link>

            <div className={`nav-dropdown${openDropdown === 'services' ? ' is-open' : ''}`}>
              <button
                className="nav-link nav-dropdown-trigger"
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="true"
                onClick={(e) => toggleDropdown('services', e)}
              >
                Services
                <svg className="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="nav-dropdown-menu" role="menu">
                <Link className="nav-dropdown-link" to="/ai-services" role="menuitem">AI Services</Link>
                <Link className="nav-dropdown-link" to="/cybersecurity" role="menuitem">Cybersecurity Services</Link>
                <Link className="nav-dropdown-link" to="/it-consulting" role="menuitem">IT Consulting</Link>
                <Link className="nav-dropdown-link" to="/staffing" role="menuitem">Staffing Solutions</Link>
                <Link className="nav-dropdown-link" to="/rpo" role="menuitem">RPO Services</Link>
                <Link className="nav-dropdown-link" to="/payroll" role="menuitem">Payroll Services</Link>
              </div>
            </div>

            <Link className="nav-link" to="/about">About Us</Link>
            <Link className="nav-link" to="/#why-us">Why V5</Link>
            <Link className="nav-link" to="/#contact">Contact Us</Link>

            <div className={`nav-dropdown${openDropdown === 'legal' ? ' is-open' : ''}`}>
              <button
                className="nav-link nav-dropdown-trigger"
                type="button"
                aria-expanded={openDropdown === 'legal'}
                aria-haspopup="true"
                onClick={(e) => toggleDropdown('legal', e)}
              >
                Legal
                <svg className="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="nav-dropdown-menu" role="menu">
                <Link className="nav-dropdown-link" to="/terms-of-use" role="menuitem">Terms of Use</Link>
                <Link className="nav-dropdown-link" to="/privacy-policy" role="menuitem">Privacy Policy</Link>
              </div>
            </div>

            <Link className="nav-link nav-link-cta" to="/#contact">Enquiry Now</Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand-col">
            <Link className="brand brand-footer" to="/" aria-label="V5 Tech Innovations home">
              <img src="/logo.png" alt="V5 Tech Innovations" className="brand-logo brand-logo-footer" width="170" height="46" />
            </Link>
            <p className="footer-tagline">
              A leading AI, cybersecurity, staffing, and IT consulting firm delivering customized solutions that drive success.
            </p>
            <div className="footer-social">
              <a className="social-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M20.52 3.449A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </a>
              <a className="social-link" href="mailto:info@v5tech.ai" aria-label="Email">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m22 6-10 7L2 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6"/></svg>
              </a>
              <a className="social-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/#why-us">Why V5</Link></li>
              <li><Link to="/#contact">Contact Us</Link></li>
              <li><a href="https://www.v5tech.ai/careers/" target="_blank" rel="noopener noreferrer">Careers</a></li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><Link to="/ai-services">AI Services</Link></li>
              <li><Link to="/cybersecurity">Cybersecurity Services</Link></li>
              <li><Link to="/it-consulting">IT Consulting</Link></li>
              <li><Link to="/staffing">Staffing Solutions</Link></li>
              <li><Link to="/rpo">RPO Services</Link></li>
              <li><Link to="/payroll">Payroll Services</Link></li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links footer-contact-list">
              <li><a href="tel:+17038140753">+1-703-814-0753</a></li>
              <li><a href="mailto:info@v5tech.ai">info@v5tech.ai</a></li>
              <li><span className="footer-muted">Sterling, Virginia, USA</span></li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-copy">&copy; 2027 V5 Tech Innovations. All Rights Reserved.</p>
          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
          </div>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        id="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M20.52 3.449A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span className="whatsapp-float-label">Chat with us</span>
      </a>
    </>
  );
}
