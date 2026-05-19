import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthModal from '../components/AuthModal';
import MedicineBg from '../components/MedicineBg';
import styles from './WelcomePage.module.css';

const features = [
  { icon: 'ti-package', label: 'Smart inventory & expiry tracking' },
  { icon: 'ti-receipt-tax', label: 'GST-ready sales invoices & PDF export' },
  { icon: 'ti-license', label: 'Drug license & KYC management' },
  { icon: 'ti-file-upload', label: 'Purchase list upload & reports' },
  { icon: 'ti-alert-triangle', label: 'Short expiry medicine alerts' },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const [authTab, setAuthTab] = useState('login');

  const handleAuthSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className={styles.page}>
      {/* Blurred medicine background */}
      <MedicineBg />

      {/* Dark overlay */}
      <div className={styles.overlay} />

      {/* Floating badges */}
      <div className={`${styles.floatingBadge} ${styles.badgeTop}`}>
        <i className="ti ti-shield-check" aria-hidden="true" />
        GST compliant
      </div>
      <div className={`${styles.floatingBadge} ${styles.badgeBottom}`}>
        <i className="ti ti-certificate" aria-hidden="true" />
        Drug license verified
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Left: branding + features */}
        <div className={styles.left}>
          <div className={styles.brand}>
            <div className={styles.brandIcon}>
              <i className="ti ti-pill" aria-hidden="true" />
            </div>
            <span className={styles.brandName}>MedPortal</span>
          </div>

          <h1 className={styles.heading}>
            Welcome to<br />
            <span className={styles.highlight}>Bhawna</span> Medicines
          </h1>

          <p className={styles.subheading}>
            Your complete pharmacy management portal — inventory,
            billing, licenses & compliance in one place.
          </p>

          <ul className={styles.featureList}>
            {features.map((f) => (
              <li key={f.label} className={styles.feature}>
                <span className={styles.featureDot} />
                <i className={`ti ${f.icon}`} aria-hidden="true" />
                {f.label}
              </li>
            ))}
          </ul>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>Medicines tracked</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>GST</span>
              <span className={styles.statLabel}>Invoice ready</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Compliant</span>
            </div>
          </div>
        </div>

        {/* Right: Auth modal */}
        <div className={styles.right}>
          <AuthModal
            activeTab={authTab}
            onTabChange={setAuthTab}
            onSuccess={handleAuthSuccess}
          />
        </div>
      </div>
    </div>
  );
}