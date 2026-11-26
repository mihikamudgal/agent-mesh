import NewChat from './NewChat';
import ChatHistory from './ChatHistory';
import AgentList from './AgentList';
import InternsLogo from '../Common/InternsLogo';
import { FolderGit2, Settings } from 'lucide-react';

export default function Sidebar({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  agents,
  activeAgentId,
  onSelectAgent,
  activeView,
  onViewChange,
  onOpenSettings,
  onGoToLanding
}) {
  return (
    <aside className="mesh-sidebar">
      {/* Brand Header */}
      <div className="sidebar-brand">
        <div
          className="brand-logo"
          onClick={onGoToLanding}
          style={{ cursor: 'pointer' }}
          title="Back to Landing Page"
        >
          <div className="brand-hex">
            <InternsLogo size={22} />
          </div>
          <div className="brand-text">
            <h2>the interns.</h2>
          </div>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="sidebar-newchat-container">
        <NewChat onNewChat={onNewChat} />
      </div>

      {/* Scrollable Navigation */}
      <div className="sidebar-scrollable">
        {/* RECENT CHATS */}
        <ChatHistory
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={onSelectChat}
          onDeleteChat={onDeleteChat}
        />

        <div className="sidebar-divider" />

        {/* AGENTS LIST */}
        <AgentList
          agents={agents}
          activeAgentId={activeAgentId}
          onSelectAgent={onSelectAgent}
        />

        <div className="sidebar-divider" />

        {/* WORKSPACE & SETTINGS NAVIGATION */}
        <div className="sidebar-nav-section">
          <button
            type="button"
            className={"sidebar-nav-btn " + (activeView === 'workspace' ? 'active' : '')}
            onClick={() => onViewChange('workspace')}
          >
            <FolderGit2 size={16} />
            <span>Workspace</span>
            <span className="badge-count">Files &amp; Diff</span>
          </button>

          <button
            type="button"
            className="sidebar-nav-btn"
            onClick={onOpenSettings}
          >
            <Settings size={16} />
            <span>Settings</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
