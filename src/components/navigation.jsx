import React, { useState, useEffect, useRef } from "react";
import styles from "./navigation.module.css";

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menu when resizing above mobile breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.navbar} ref={navRef}>

      {/* Logo */}
      <div className={styles.logoContainer}>
        <img
          src="../assets/images/fenetrust_logo-bg.png"
          alt="Fenetrust Logo"
          className={styles.logo}
          loading="lazy"
        />
      </div>

      {/* Hamburger — mobile only */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerActive : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="main-nav"
      >
        <span className={styles.hamburgerLine} />
        <span className={styles.hamburgerLine} />
        <span className={styles.hamburgerLine} />
      </button>

      {/* Nav links */}
      <nav
        id="main-nav"
        className={`${styles.navMenu} ${menuOpen ? styles.navMenuOpen : ""}`}
        aria-label="Main navigation"
      >
        <ul>
          <li>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
          </li>
          <li>
            <a href="#certificationprocess" onClick={closeMenu}>CERTIFICATION PROCESS</a>
          </li>
          <li>
            <a href="#certification" onClick={closeMenu}>CERTIFICATION</a>
          </li>
          <li>
            <a href="#verify" onClick={closeMenu}>VERIFY A DEALER</a>
          </li>
          <li className={styles.mobileLogin}>
            <button
              className={`${styles.loginBtn} ${styles.mobileLoginBtn}`}
              onClick={closeMenu}
            >
              LOGIN
            </button>
          </li>
        </ul>
      </nav>

      {/* Login button — desktop only */}
      <button className={`${styles.loginBtn} ${styles.desktopLogin}`}>
        LOGIN
      </button>

    </header>
  );
}

export default Navigation;