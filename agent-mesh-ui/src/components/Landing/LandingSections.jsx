const FEATURES = [
  {
    title: 'Plan first',
    description: 'Architecture, database design and API contracts.'
  },
  {
    title: 'Write and test',
    description: 'Code changes checked with automated tests.'
  },
  {
    title: 'Run with ease',
    description: 'Shell commands, builds and command output.'
  },
  {
    title: 'See every change',
    description: 'Inspect project files and review diffs in the workspace.'
  }
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Assign',
    description: 'Describe what you need.'
  },
  {
    step: '02',
    title: 'Collaborate',
    description: 'The interns split the work and get started.'
  },
  {
    step: '03',
    title: 'Review',
    description: 'Check the results and request changes.'
  }
];

export default function LandingSections() {
  return (
    <>
      <div className="landing-section-divider" aria-hidden="true" />

      {/* Features */}
      <section id="features" className="landing-section">
        <div className="section-header-editorial centered">
          <span className="section-eyebrow">Features</span>
          <h2 className="section-heading">Less juggling. More shipping.</h2>
        </div>

        <div className="features-grid">
          {FEATURES.map((item) => (
            <div key={item.title} className="feature-editorial-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="landing-section-divider" aria-hidden="true" />

      {/* How It Works */}
      <section id="how-it-works" className="landing-section">
        <div className="section-header-editorial centered">
          <span className="section-eyebrow">How It Works</span>
          <h2 className="section-heading">Brief them once.</h2>
        </div>

        <div className="steps-grid">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="step-editorial-card">
              <span className="step-number">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
