import InternsLogo from '../Common/InternsLogo';

export default function LandingFooter({
  onOpenLogin,
  onOpenSignup,
  onEnterWorkspace,
  user
}) {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="landing-footer-wrapper">
      <div className="landing-footer-inner">
        <div className="footer-brand">
          <InternsLogo size={16} />
          <span>the interns.</span>
        </div>

        <div className="footer-links">
          <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
            Features
          </a>
          <a href="#how-it-works" onClick={(e) => scrollToSection(e, '#how-it-works')}>
            How It Works
          </a>
          <a href="#ai-agents" onClick={(e) => scrollToSection(e, '#ai-agents')}>
            AI Agents
          </a>

          {user ? (
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="footer-action-link"
            >
              Open Workspace
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onOpenLogin}
                className="footer-action-link"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={onOpenSignup}
                className="footer-action-link"
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
