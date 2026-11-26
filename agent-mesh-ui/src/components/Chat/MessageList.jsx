import { useRef, useEffect } from 'react';
import Message from './Message';
import MeshOrb from './MeshOrb';
import ChatInput from './ChatInput';
import InternsLogo from '../Common/InternsLogo';
import { Globe, Shield, Layers, Terminal } from 'lucide-react';

export default function MessageList({
  messages,
  loading,
  onSendMessage,
  agents,
  selectedAgentId,
  onSelectAgent,
  onOpenFileInWorkspace,
  onAttachClick,
  onOpenSettings
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current && messages.length > 0) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const quickPrompts = [
    { label: "Create REST API", icon: Globe, text: "Create a secure REST API in Spring Boot for user profile management." },
    { label: "Fix Authentication", icon: Shield, text: "Fix CORS issue and configure JWT authentication for Vite localhost:5173." },
    { label: "System Design", icon: Layers, text: "Design database schema and relationship diagrams for task orchestration." },
    { label: "Run Tests & Diff", icon: Terminal, text: "Run project tests with Maven Wrapper and show the git diff." }
  ];

  if (messages.length === 0) {
    return (
      <div className="chat-empty-state">
        {/* Subtle Ambient Centerpiece */}
        <MeshOrb />

        {/* Hero Title */}
        <div className="hero-text-block">
          <h1 className="hero-headline">Ready to Create Something New?</h1>
          <p className="hero-subline">
            A team of AI agents orchestrating code, architecture, and operations.
          </p>
        </div>

        {/* Suggestion Chips */}
        <div className="quick-prompts-row">
          {quickPrompts.map((p, idx) => {
            const IconComponent = p.icon;
            return (
              <button
                key={idx}
                type="button"
                className="quick-chip-btn"
                onClick={() => onSendMessage(p.text)}
              >
                <span className="chip-icon" aria-hidden="true">
                  <IconComponent size={14} strokeWidth={1.75} />
                </span>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* Floating Input Centerpiece */}
        <ChatInput
          onSendMessage={onSendMessage}
          loading={loading}
          agents={agents}
          selectedAgentId={selectedAgentId}
          onSelectAgent={onSelectAgent}
          onAttachClick={onAttachClick}
          onOpenSettings={onOpenSettings}
        />
      </div>
    );
  }

  // Active chat state
  return (
    <div className="chat-messages-container">
      <div className="messages-scroll-area">
        {messages.map((msg, index) => (
          <Message
            key={msg.id || index}
            message={msg}
            onOpenFileInWorkspace={onOpenFileInWorkspace}
          />
        ))}

        {loading && (
          <div className="message-row ai-row loading-row">
            <div className="agent-avatar-circle pulsing">
              <InternsLogo size={18} />
            </div>
            <div className="message-body">
              <div className="thinking-indicator">
                <span className="thinking-text">the interns. are executing tools &amp; synthesizing...</span>
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Floating Input at bottom of active conversation */}
      <ChatInput
        onSendMessage={onSendMessage}
        loading={loading}
        agents={agents}
        selectedAgentId={selectedAgentId}
        onSelectAgent={onSelectAgent}
        onAttachClick={onAttachClick}
        onOpenSettings={onOpenSettings}
      />
    </div>
  );
}
