import { useState, useEffect } from "react";
import { LuClipboardCheck } from "react-icons/lu";
import { MdManageSearch, MdOutlineVerifiedUser } from "react-icons/md";
import { GoVerified } from "react-icons/go";
import styles from "./footer.module.css";

const steps = [
  {
    icon: <LuClipboardCheck size={52} className={styles.silverIcon} />,
    title: "Apply for Evaluation",
    desc: "Submit your application for review.",
  },
  {
    icon: <MdManageSearch size={56} className={styles.silverIcon} />,
    title: "Detailed Vetting",
    desc: "Comprehensive screening and assessment.",
  },
  {
    icon: <GoVerified size={50} className={styles.silverIcon} />,
    title: "Get Certified",
    desc: "Achieve approved dealer status.",
  },
];

export default function CertificationFooter() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.overlay} />

      <div className={styles.content}>
        {/* Header */}
        <div
          className={`${styles.header} ${
            visible ? styles.visible : styles.hidden
          }`}
        >
          <div className={styles.titleWrapper}>
            <div className={styles.dividerLine} />
            <h2 className={styles.title}>How It Works</h2>
            <div className={styles.dividerLine} />
          </div>
          <p className={styles.subtitle}>— Our Certification Process —</p>
        </div>

        {/* Steps */}
        <div className={styles.stepsContainer}>
          {steps.map((step, index) => (
            <div
              key={index}
              className={`${styles.step} ${
                visible ? styles.visible : styles.hidden
              } ${index < steps.length - 1 ? styles.stepWithBorder : ""}`}
              style={{
                transitionDelay: visible ? `${0.2 + index * 0.15}s` : "0s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(180,180,180,0.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <div className={styles.iconWrapper}>{step.icon}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust Bar */}
        <div
          className={`${styles.trustBar} ${
            visible ? styles.visible : styles.hidden
          }`}
        >
          <div className={styles.trustItem}>
            <MdOutlineVerifiedUser size={22} className={styles.trustIcon} />
            <span className={styles.trustText}>
              Secure &amp;{" "}
              <span className={styles.trustTextLight}>Accredited</span>
            </span>
          </div>

          <div className={styles.trustDivider} />

          <div className={styles.trustItem}>
            <span className={styles.ansiBadge}>ANSI</span>
            <span className={styles.trustLabel}>Accredited</span>
          </div>

          <div className={styles.trustDivider} />

          <div className={styles.trustItem}>
            <span className={styles.isoBadge}>ISO</span>
            <span className={styles.trustLabel}>Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}