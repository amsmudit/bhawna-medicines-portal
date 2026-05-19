import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const shopName = localStorage.getItem('shopName') || 'Bhawna Medicines';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('shopName');
    navigate('/');
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <i className="ti ti-pill" aria-hidden="true" />
          <span>MedPortal</span>
        </div>
        <h1 className={styles.shopName}>{shopName}</h1>
        <button className={styles.logoutBtn} onClick={handleLogout}>
          <i className="ti ti-logout" aria-hidden="true" />
          Logout
        </button>
      </header>

      <main className={styles.main}>
        <p className={styles.coming}>
          <i className="ti ti-tools" aria-hidden="true" />
          Dashboard coming soon — inventory, invoices & more
        </p>
      </main>
    </div>
  );
}