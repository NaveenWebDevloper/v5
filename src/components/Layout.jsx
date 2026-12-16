import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const LINKEDIN_URL =
  'https://www.linkedin.com/company/v5-tech-innovations/?viewAsMember=true';

export default function Layout({ children }) {
  const [navOpen, setNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const lenisRef = useRef(null);
  const headerRef = useRef(null);
  const mainRef = useRef(null);
  const location = useLocation();

  // Initialize Lenis smooth scrolling + sync with GSAP ScrollTrigger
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

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // GSAP micro-animations & scroll-triggered staggers per route
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      // Hero entrance stagger
      const heroItems = gsap.utils.toArray('.hero-copy > *, .page-hero-inner > *');
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform'
        });
      }

      const heroPanel = document.querySelector('.hero-panel .panel-card');
      if (heroPanel) {
        gsap.from(heroPanel, {
          y: 26,
          opacity: 0,
          scale: 0.98,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform'
        });
      }

      // Subtle scroll parallax on hero orbs
      gsap.utils.toArray('.hero-orb-a').forEach((orb) => {
        gsap.to(orb, {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero, .page-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8
          }
        });
      });

      gsap.utils.toArray('.hero-orb-b').forEach((orb) => {
        gsap.to(orb, {
          y: -45,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero, .page-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8
          }
        });
      });

      // Staggered card groups on scroll
      const staggerGroups = [
        '.ai-spotlight-grid .ai-spotlight-card',
        '.services-grid .service-card',
        '.industries-grid .industry-card',
        '.detail-grid-2 .detail-card',
        '.detail-grid-3 .detail-card',
        '.industry-tags .industry-tag-card',
        '.office-grid .office-card',
        '.job-grid .job-card',
        '.why-list .why-item'
      ];

      staggerGroups.forEach((selector) => {
        const items = gsap.utils.toArray(selector);
        if (!items.length) return;
        const parent = items[0].parentElement;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: parent,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Single-block reveals on scroll
      const revealBlocks = [
        '.section-heading',
        '.clients-header',
        '.staffing-spotlight',
        '.about-media',
        '.about-copy',
        '.solution-table-wrap',
        '.cta-banner-inner',
        '.contact-intro',
        '.contact-form-wrap'
      ];

      revealBlocks.forEach((selector) => {
        gsap.utils.toArray(selector).forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          });
        });
      });
    }, mainRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [location.pathname]);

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
            <Link className="nav-link" to="/careers">Careers</Link>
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

      <main ref={mainRef}>{children}</main>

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
              <a className="social-link" href="mailto:hr@v5tech.ai" aria-label="Email">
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
              <li><Link to="/careers">Careers</Link></li>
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
              <li><a href="mailto:hr@v5tech.ai">hr@v5tech.ai</a></li>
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
    </>
  );
}

