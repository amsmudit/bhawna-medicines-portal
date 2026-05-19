import React, { useState } from 'react';
import axios from 'axios';
import styles from './AuthModal.module.css';

export default function AuthModal({ activeTab, onTabChange, onSuccess }) {
  const [loginForm, setLoginForm] = useState({ mobile: '', password: '' });
  const [signupForm, setSignupForm] = useState({
    ownerName: '',
    firmName: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSignupChange = (e) => {
    setSignupForm({ ...signupForm, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.mobile || !loginForm.password) {
      setError('Please enter mobile number and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', loginForm);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('shopName', res.data.shopName);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { ownerName, firmName, mobile, password, confirmPassword } = signupForm;
    if (!ownerName || !firmName || !mobile || !password) {
      setError('All fields are required.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (mobile.length < 10) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', signupForm);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('shopName', res.data.shopName);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modal}>
      {/* Tab switcher */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'login' ? styles.tabActive : ''}`}
          onClick={() => { onTabChange('login'); setError(''); }}
          type="button"
        >
          Login
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'signup' ? styles.tabActive : ''}`}
          onClick={() => { onTabChange('signup'); setError(''); }}
          type="button"
        >
          Sign up
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className={styles.errorBox}>
          <i className="ti ti-alert-circle" aria-hidden="true" />
          {error}
        </div>
      )}

      {/* ── LOGIN FORM ── */}
      {activeTab === 'login' && (
        <form onSubmit={handleLogin} noValidate>
          <div className={styles.formHeader}>
            <p className={styles.formTitle}>Welcome back</p>
            <p className={styles.formSub}>Sign in to your pharmacy account</p>
          </div>

          <div className={styles.fieldGroup}>
            <div className={styles.inputWrap}>
              <i className="ti ti-phone" aria-hidden="true" />
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile number"
                value={loginForm.mobile}
                onChange={handleLoginChange}
                maxLength={10}
                autoComplete="tel"
              />
            </div>
            <div className={styles.inputWrap}>
              <i className="ti ti-lock" aria-hidden="true" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={handleLoginChange}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`ti ${showPassword ? 'ti-eye-off' : 'ti-eye'}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={styles.forgotRow}>
            <button type="button" className={styles.forgot}>Forgot password?</button>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <>Sign in <i className="ti ti-arrow-right" aria-hidden="true" /></>
            )}
          </button>

          <p className={styles.switchNote}>
            New here?{' '}
            <button type="button" onClick={() => onTabChange('signup')}>
              Create an account
            </button>
          </p>
        </form>
      )}

      {/* ── SIGNUP FORM ── */}
      {activeTab === 'signup' && (
        <form onSubmit={handleSignup} noValidate>
          <div className={styles.formHeader}>
            <p className={styles.formTitle}>Create account</p>
            <p className={styles.formSub}>Register your medical shop</p>
          </div>

          <div className={styles.fieldGroup}>
            <div className={styles.inputWrap}>
              <i className="ti ti-user" aria-hidden="true" />
              <input
                type="text"
                name="ownerName"
                placeholder="License owner name"
                value={signupForm.ownerName}
                onChange={handleSignupChange}
                autoComplete="name"
              />
            </div>
            <div className={styles.inputWrap}>
              <i className="ti ti-building-store" aria-hidden="true" />
              <input
                type="text"
                name="firmName"
                placeholder="Firm / shop name"
                value={signupForm.firmName}
                onChange={handleSignupChange}
              />
            </div>
            <div className={styles.inputWrap}>
              <i className="ti ti-phone" aria-hidden="true" />
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile number"
                value={signupForm.mobile}
                onChange={handleSignupChange}
                maxLength={10}
                autoComplete="tel"
              />
            </div>
            <div className={styles.inputWrap}>
              <i className="ti ti-lock" aria-hidden="true" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Create password"
                value={signupForm.password}
                onChange={handleSignupChange}
                autoComplete="new-password"
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`ti ${showPassword ? 'ti-eye-off' : 'ti-eye'}`} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.inputWrap}>
              <i className="ti ti-lock-check" aria-hidden="true" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={signupForm.confirmPassword}
                onChange={handleSignupChange}
                autoComplete="new-password"
              />
            </div>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <>Register shop <i className="ti ti-arrow-right" aria-hidden="true" /></>
            )}
          </button>

          <p className={styles.switchNote}>
            Already registered?{' '}
            <button type="button" onClick={() => onTabChange('login')}>
              Sign in
            </button>
          </p>
        </form>
      )}
    </div>
  );
}