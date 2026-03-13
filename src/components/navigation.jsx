import React, { useState } from "react";
import styles from "./navigation.module.css";

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <img src='../assets/images/fenetrust_logo-bg.png' alt="Fenetrust Logo" className={styles.logo} />

      <div
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <nav className={`${styles.navMenu} ${menuOpen ? styles.showMenu : ""}`}>
        <ul>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#certificationprocess">CERTIFICATION PROCESS</a></li>
          <li><a href="#certification">CERTIFICATION</a></li>
          <li><a href="#verify">VERIFY A DEALER</a></li>

          <li className={styles.mobileLogin}>
            <button>LOGIN</button>
          </li>
        </ul>
      </nav>

      <button className={styles.desktopLogin}>LOGIN</button>
    </header>
  );
}

export default Navigation;