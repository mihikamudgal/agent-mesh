import LandingNavbar from './LandingNavbar';
import LandingHero from './LandingHero';
import LandingSections from './LandingSections';
import LandingAgents from './LandingAgents';
import LandingFooter from './LandingFooter';
import './Landing.css';

export default function LandingPage({
  onOpenLogin,
  onOpenSignup,
  onStartBuilding,
  user
}) {
  const scrollToTop = () => {
    const container = document.getElementById('landing-scroll-root');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div id="landing-scroll-root" className="landing-root">
      <div className="landing-atmosphere" aria-hidden="true">
        <div className="atmosphere-copper" />
        <div className="atmosphere-silver" />
      </div>

      <LandingNavbar
        onOpenLogin={onOpenLogin}
        onOpenSignup={onOpenSignup}
        onEnterWorkspace={onStartBuilding}
        onScrollToTop={scrollToTop}
        user={user}
      />

      <main className="landing-main-content">
        <LandingHero onStartBuilding={onStartBuilding} />

        <LandingSections />

        <div className="landing-section-divider" aria-hidden="true" />

        <LandingAgents onSelectAgentForTask={onStartBuilding} />
      </main>

      <LandingFooter
        onOpenLogin={onOpenLogin}
        onOpenSignup={onOpenSignup}
        onEnterWorkspace={onStartBuilding}
        user={user}
      />
    </div>
  );
}
