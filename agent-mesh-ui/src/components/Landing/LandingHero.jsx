import { ArrowRight } from 'lucide-react';

export default function LandingHero({ onStartBuilding }) {
  return (
    <header className="landing-hero-section">
      <h1 className="hero-brand-wordmark">the interns.</h1>
      <p className="hero-eyebrow-tagline">YOUR PERSONAL AI WORKFORCE</p>

      <div className="hero-divider" aria-hidden="true" />

      <h2 className="hero-big-title">
        You assign. <em>They figure it out.</em>
      </h2>

      <p className="hero-description">
        A team of AI agents that works behind the scenes to get things done.
      </p>

      <button type="button" className="btn btn-primary" onClick={onStartBuilding}>
        <span>Start Building</span>
        <ArrowRight size={16} strokeWidth={2} className="btn-arrow" />
      </button>
    </header>
  );
}
