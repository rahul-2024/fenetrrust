import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import styles from "./hero.module.css";

const CheckListIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4"/>
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const BadgeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const items = [
  { icon: <CheckListIcon />, title: "Trusted & Verified",    desc: "Submit your application for review" },
  { icon: <SearchIcon />,    title: "Stringent Standards",   desc: "Comprehensive screening and assessment" },
  { icon: <BadgeIcon />,     title: "Industry Recognized",   desc: "Achieve approved dealer status" },
];

function Hero() {
  const [company, setCompany]   = useState("");
  const [certId, setCertId]     = useState("");
  const [location, setLocation] = useState("");

  // Portal target = the outermost wrapper (hero + bottombar together)
  const wrapperRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (wrapperRef.current) setReady(true);
  }, []);

  return (
    <div className={styles.ftHeroWrapper} ref={wrapperRef}>

      {/* ── HERO SECTION ── */}
      <section
        className={styles.ftHero}
        style={{ backgroundImage: `url('/assets/images/heroImg.jpg')` }}
      >
        <div className={styles.ftHeroBg} />
        <div className={styles.ftHeroGrid} />
        <div className={styles.ftBuildingSim} />

        <div className={styles.ftHeroContent}>
          <h1 className={styles.ftHeroTitle}>
            Verify Certified Window <span>& Door Dealers</span>
          </h1>

          <p className={styles.ftHeroSub}>
            Search the official registry of vetted and approved fenestration professionals.
          </p>

          <div className={styles.ftSearchBar}>
            <input
              className={styles.ftSearchInput}
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <input
              className={styles.ftSearchInput}
              type="text"
              placeholder="Certificate ID"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
            />
            <select
              className={styles.ftSearchSelect}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="">City / State</option>
              <option>New York, NY</option>
              <option>Los Angeles, CA</option>
              <option>Chicago, IL</option>
              <option>Houston, TX</option>
              <option>Phoenix, AZ</option>
            </select>
            <button className={styles.ftVerifyBtn}>Verify Certification</button>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BAR ── */}
      <div className={styles.bottombar}>
        {items.map((item, i) => (
          <div className={styles.baritem} key={i}>
            <div className={styles.iconwrap}>{item.icon}</div>
            <div className={styles.bartext}>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {ready && ReactDOM.createPortal(
        <div className={styles.ftLogoPortal}>
          <img
            src="../assets/images/fenetrust_logo-bg.png"
            alt="FeneTrust Logo"
          />
        </div>,
        wrapperRef.current
      )}
    </div>
  );
}

export default Hero;