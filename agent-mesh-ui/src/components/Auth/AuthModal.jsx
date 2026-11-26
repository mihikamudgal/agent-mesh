import { useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  ArrowRight,
} from 'lucide-react';
import InternsLogo from '../Common/InternsLogo';
import './Auth.css';

const AUTH_URL = 'http://localhost:8080/api/auth';

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'login',
  onLoginSuccess,
}) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setError('');
    setPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const endpoint =
        mode === 'login' ? '/login' : '/signup';

      const response = await fetch(`${AUTH_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.message ||
          'Authentication failed. Please try again.'
        );
      }

      if (!data.token) {
        throw new Error('The server did not return an authentication token.');
      }

      // Remember me controls whether the session survives closing the tab.
      const storage = rememberMe ? localStorage : sessionStorage;
      const otherStorage = rememberMe ? sessionStorage : localStorage;

      otherStorage.removeItem('agentMeshToken');
      otherStorage.removeItem('agentMeshEmail');

      storage.setItem('agentMeshToken', data.token);
      storage.setItem('agentMeshEmail', data.email);

      const userProfile = {
        name: mode === 'signup' && name.trim()
          ? name.trim()
          : data.email.split('@')[0],
        email: data.email,
        role: 'Lead Architect',
        avatar: 'TI',
      };

      onLoginSuccess?.(userProfile);
      onClose();
    } catch (err) {
      setError(
        err.message || 'Could not connect to the server.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="auth-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="auth-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <button
          type="button"
          className="auth-close-btn"
          onClick={onClose}
          title="Close"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="auth-header">
          <div className="auth-logo-badge">
            <InternsLogo size={30} />
          </div>

          <h2 id="auth-modal-title">
            {mode === 'login'
              ? 'Welcome back to the interns.'
              : 'Join the interns.'}
          </h2>

          <p>
            {mode === 'login'
              ? 'Log in to access your AI team and workspace.'
              : 'Sign up to start working with your AI team.'}
          </p>
        </div>

        <div className="auth-mode-tabs">
          <button
            type="button"
            className={`auth-mode-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => handleModeChange('login')}
          >
            Log in
          </button>

          <button
            type="button"
            className={`auth-mode-tab ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => handleModeChange('signup')}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'signup' && (
            <div className="auth-input-group">
              <label htmlFor="auth-name">Full Name</label>
              <div className="auth-input-wrapper">
                <User size={16} className="auth-field-icon" />
                <input
                  id="auth-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="auth-input-group">
            <label htmlFor="auth-email">Work Email</label>
            <div className="auth-input-wrapper">
              <Mail size={16} className="auth-field-icon" />
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <div className="auth-label-row">
              <label htmlFor="auth-password">Password</label>
            </div>

            <div className="auth-input-wrapper">
              <Lock size={16} className="auth-field-icon" />
              <input
                id="auth-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={
                  mode === 'login'
                    ? 'current-password'
                    : 'new-password'
                }
                minLength={mode === 'signup' ? 8 : undefined}
                required
              />
            </div>
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <div className="auth-options-row">
            <label className="remember-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
          </div>

          <button
            type="submit"
            className={`btn btn-primary auth-submit-btn ${isLoading ? 'is-loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading && <span className="btn-spinner" aria-hidden="true" />}
            <span>
              {isLoading
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Log in'
                  : 'Sign up'}
            </span>
            {!isLoading && <ArrowRight size={16} className="btn-arrow" />}
          </button>
        </form>
      </div>
    </div>
  );
}
