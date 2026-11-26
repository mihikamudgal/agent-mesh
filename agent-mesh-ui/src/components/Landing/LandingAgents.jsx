import { Code2, Palette, Settings } from 'lucide-react';

const AGENT_OVERVIEW = [
  {
    id: 'coder',
    name: 'Coder',
    tagline: '"Builds things."',
    description: 'Writes, edits and tests your code.',
    icon: Code2
  },
  {
    id: 'designer',
    name: 'Designer',
    tagline: '"Designs things."',
    description: 'Shapes your architecture, data and APIs.',
    icon: Palette
  },
  {
    id: 'ops',
    name: 'Ops',
    tagline: '"Handles things."',
    description: 'Runs commands, builds and server checks.',
    icon: Settings
  }
];

export default function LandingAgents({ onSelectAgentForTask }) {
  return (
    <section id="ai-agents" className="landing-section" aria-label="AI Agents">
      <div className="section-header-editorial centered">
        <span className="section-eyebrow">AI Agents</span>
        <h2 className="section-heading">Meet your interns.</h2>
      </div>

      <div className="agents-trio-grid">
        {AGENT_OVERVIEW.map((agent) => {
          const IconComponent = agent.icon;
          return (
            <button
              key={agent.id}
              type="button"
              className="agent-editorial-card"
              onClick={onSelectAgentForTask}
            >
              <div className="agent-line-icon" aria-hidden="true">
                <IconComponent size={19} strokeWidth={1.6} />
              </div>
              <h3 className="agent-editorial-name">{agent.name}</h3>
              <p className="agent-editorial-tagline">{agent.tagline}</p>
              <p className="agent-editorial-desc">{agent.description}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
