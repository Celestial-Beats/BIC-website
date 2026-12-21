import React from 'react';

const NAV_ITEMS = ['home', 'posts', 'members', 'defy', 'events'];
const LABELS = {
  home: 'Home',
  posts: 'Library',
  members: 'Team',
  defy: 'DeFy',
  events: 'Events',
};
// Small accent emoji per page — kept muted in CSS so they never get loud.
const EMOJI = {
  home: '🏠',
  posts: '📚',
  members: '👥',
  defy: '⚡',
  events: '🎟️',
};

export default function Navbar({ activePage, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="island" id="island">
        <button className="island-logo" onClick={() => onNavigate('home')}>
          BiC
        </button>
        {NAV_ITEMS.map(page => (
          <button
            key={page}
            className={`nav-pill ${activePage === page ? 'active' : ''}`}
            onClick={() => onNavigate(page)}
            aria-label={LABELS[page]}
            aria-current={activePage === page ? 'page' : undefined}
          >
            <span className="nav-emoji" aria-hidden="true">{EMOJI[page]}</span>
            <span className="nav-label">{LABELS[page]}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}