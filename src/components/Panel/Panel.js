import React from 'react';
import './Panel.css';

const Panel = ({ title, children, isOpen = true, onToggle }) => {
  return (
    <div className={`panel ${isOpen ? 'open' : 'closed'}`}>
      <div className="panel-header" onClick={onToggle}>
        <h3>{title}</h3>
        <span className="panel-toggle">{isOpen ? '▼' : '▶'}</span>
      </div>
      {isOpen && (
        <div className="panel-content">
          {children}
        </div>
      )}
    </div>
  );
};

export default Panel;
