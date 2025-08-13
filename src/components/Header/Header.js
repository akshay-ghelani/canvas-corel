import React, { useState } from 'react';
import './Header.css';

const Header = ({ onCreateCanvas, canvasInfo }) => {
  const [canvasSize, setCanvasSize] = useState({
    width: 800,
    height: 600,
    unit: 'px'
  });

  const handleInputChange = (field, value) => {
    setCanvasSize(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCreateCanvas = () => {
    if (canvasSize.width > 0 && canvasSize.height > 0) {
      onCreateCanvas(canvasSize);
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🎨</span>
          <span className="logo-text">Canvas Creator</span>
        </div>
      </div>

      <div className="header-center">
        <div className="canvas-controls">
          <div className="control-group">
            <label>Width</label>
            <input
              type="number"
              value={canvasSize.width}
              onChange={(e) => handleInputChange('width', parseFloat(e.target.value) || 0)}
              min="1"
              step="0.1"
              className="size-input"
            />
          </div>

          <div className="control-group">
            <label>Height</label>
            <input
              type="number"
              value={canvasSize.height}
              onChange={(e) => handleInputChange('height', parseFloat(e.target.value) || 0)}
              min="1"
              step="0.1"
              className="size-input"
            />
          </div>

          <div className="control-group">
            <label>Unit</label>
            <select
              value={canvasSize.unit}
              onChange={(e) => handleInputChange('unit', e.target.value)}
              className="unit-select"
            >
              <option value="px">px</option>
              <option value="inch">inch</option>
              <option value="cm">cm</option>
              <option value="mm">mm</option>
            </select>
          </div>

          <button 
            className="create-btn"
            onClick={handleCreateCanvas}
            disabled={canvasSize.width <= 0 || canvasSize.height <= 0}
          >
            Create Canvas
          </button>
        </div>
      </div>

      <div className="header-right">
        {canvasInfo && (
          <div className="canvas-info">
            <span className="info-label">Canvas:</span>
            <span className="info-value">
              {canvasInfo.width} × {canvasInfo.height} {canvasInfo.unit}
            </span>
            <span className="info-pixels">
              ({canvasInfo.widthPx} × {canvasInfo.heightPx} px)
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
