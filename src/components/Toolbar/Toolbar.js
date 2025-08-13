import React from 'react';
import './Toolbar.css';

const Toolbar = ({ onToolSelect, selectedTool, onAddShape, onClearCanvas }) => {
  const tools = [
    { id: 'select', name: 'Select', icon: '👆' },
    { id: 'rectangle', name: 'Rectangle', icon: '⬜' },
    { id: 'circle', name: 'Circle', icon: '⭕' },
    { id: 'text', name: 'Text', icon: 'T' },
    { id: 'line', name: 'Line', icon: '➖' },
    { id: 'polygon', name: 'Polygon', icon: '🔷' }
  ];

  const handleToolClick = (toolId) => {
    onToolSelect(toolId);
    
    // Auto-add shape for shape tools
    if (['rectangle', 'circle', 'text', 'line', 'polygon'].includes(toolId)) {
      onAddShape(toolId);
    }
  };

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h3>Tools</h3>
        <div className="tools-grid">
          {tools.map((tool) => (
            <button
              key={tool.id}
              className={`tool-btn ${selectedTool === tool.id ? 'active' : ''}`}
              onClick={() => handleToolClick(tool.id)}
              title={tool.name}
            >
              <span className="tool-icon">{tool.icon}</span>
              <span className="tool-name">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="toolbar-section">
        <h3>Actions</h3>
        <div className="action-buttons">
          <button className="action-btn clear-btn" onClick={onClearCanvas}>
            🗑️ Clear Canvas
          </button>
          <button className="action-btn export-btn">
            💾 Export
          </button>
          <button className="action-btn undo-btn">
            ↩️ Undo
          </button>
          <button className="action-btn redo-btn">
            ↪️ Redo
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h3>Properties</h3>
        <div className="property-group">
          <label>Fill Color</label>
          <input type="color" defaultValue="#667eea" className="color-picker" />
        </div>
        <div className="property-group">
          <label>Stroke Color</label>
          <input type="color" defaultValue="#764ba2" className="color-picker" />
        </div>
        <div className="property-group">
          <label>Stroke Width</label>
          <input type="range" min="0" max="20" defaultValue="2" className="slider" />
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
