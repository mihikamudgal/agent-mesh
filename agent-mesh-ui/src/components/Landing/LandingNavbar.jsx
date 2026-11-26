import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import InternsLogo from '../Common/InternsLogo';

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'AI Agents', href: '#ai-agents' }
];

export default function LandingNavbar({
  onOpenLogin,
  onOpenSignup,
  onEnterWorkspace,
  onScrollToTop,
  user
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="landing-navbar" aria-label="Primary">
      <div className="landing-nav-inner">
        {/* Left-most Robot Icon + Desktop Navigation Links */}
        <div className="landing-nav-left-group">
          <button
            type="button"
            className="landing-nav-robot-btn"
            onClick={onScrollToTop}
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <InternsLogo size={40} />
          </button>

          <div className="landing-nav-left">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="landing-nav-link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Top-Right Auth Actions (Desktop) */}
        <div className="landing-nav-right">
          {user ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onEnterWorkspace}
            >
              Open Workspace
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onOpenLogin}
              >
                Log in
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={onOpenSignup}
              >
                Sign up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="landing-mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="landing-mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}

          {user ? (
            <button
              type="button"
              className="btn btn-primary btn-sm mobile-auth-btn"
              onClick={() => {
                setMenuOpen(false);
                onEnterWorkspace?.();
              }}
            >
              Open Workspace
            </button>
          ) : (
            <div className="mobile-auth-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenLogin?.();
                }}
              >
                Log in
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenSignup?.();
                }}
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
