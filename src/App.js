import React, { useState, useRef, useEffect } from 'react';
import { fabric } from 'fabric';
import { Header, Toolbar, Canvas, Panel } from './components';
import './App.css';

function App() {
  const [canvasSize, setCanvasSize] = useState(null);
  const [canvas, setCanvas] = useState(null);
  const [canvasInfo, setCanvasInfo] = useState(null);
  const [selectedTool, setSelectedTool] = useState('select');
  const [panels, setPanels] = useState({
    layers: true,
    properties: true,
    history: false
  });

  // Unit conversion factors (to pixels)
  const unitFactors = {
    px: 1,
    inch: 96,
    cm: 37.795,
    mm: 3.7795
  };

  const handleCreateCanvas = (size) => {
    setCanvasSize(size);
    const factor = unitFactors[size.unit];
    const widthInPixels = size.width * factor;
    const heightInPixels = size.height * factor;

    setCanvasInfo({
      width: size.width,
      height: size.height,
      unit: size.unit,
      widthPx: Math.round(widthInPixels),
      heightPx: Math.round(heightInPixels)
    });
  };

  const handleCanvasReady = (fabricCanvas) => {
    setCanvas(fabricCanvas);

    // -------------------------------
    // ZOOM FEATURE
    // -------------------------------
    let zoom = 1;
    const MIN_ZOOM = 0.2;
    const MAX_ZOOM = 5;

    // Scroll zoom
    fabricCanvas.on('mouse:wheel', (opt) => {
      const delta = opt.e.deltaY;
      zoom *= 0.999 ** delta;
      zoom = Math.min(Math.max(zoom, MIN_ZOOM), MAX_ZOOM);
      fabricCanvas.zoomToPoint({ x: opt.e.offsetX, y: opt.e.offsetY }, zoom);
      opt.e.preventDefault();
      opt.e.stopPropagation();
    });

    // Keyboard zoom
    const handleKeyZoom = (e) => {
      if (e.ctrlKey && (e.key === '+' || e.key === '=')) {
        e.preventDefault();
        zoom = Math.min(zoom + 0.1, MAX_ZOOM);
        fabricCanvas.setZoom(zoom);
      }
      if (e.ctrlKey && (e.key === '-' || e.key === '_')) {
        e.preventDefault();
        zoom = Math.max(zoom - 0.1, MIN_ZOOM);
        fabricCanvas.setZoom(zoom);
      }
    };

    window.addEventListener('keydown', handleKeyZoom);

    // Cleanup on unmount
    fabricCanvas.on('canvas:dispose', () => {
      window.removeEventListener('keydown', handleKeyZoom);
    });
  };

  const handleToolSelect = (toolId) => {
    setSelectedTool(toolId);
  };

  const handleAddShape = (shapeType) => {
    if (!canvas) return;

    let shape;
    const fillColor = '#667eea';
    const strokeColor = '#764ba2';

    switch (shapeType) {
      case 'rectangle':
        shape = new fabric.Rect({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: fillColor,
          stroke: strokeColor,
          strokeWidth: 2
        });
        break;
      case 'circle':
        shape = new fabric.Circle({
          left: 200,
          top: 100,
          radius: 50,
          fill: fillColor,
          stroke: strokeColor,
          strokeWidth: 2
        });
        break;
      case 'text':
        shape = new fabric.Text('New Text', {
          left: 150,
          top: 200,
          fontSize: 20,
          fill: '#333',
          fontFamily: 'Arial'
        });
        break;
      case 'line':
        shape = new fabric.Line([50, 50, 200, 200], {
          stroke: strokeColor,
          strokeWidth: 3
        });
        break;
      case 'polygon':
        shape = new fabric.Polygon([
          { x: 0, y: -50 },
          { x: 50, y: 0 },
          { x: 0, y: 50 },
          { x: -50, y: 0 }
        ], {
          left: 150,
          top: 150,
          fill: fillColor,
          stroke: strokeColor,
          strokeWidth: 2
        });
        break;
      default:
        return;
    }

    canvas.add(shape);
    canvas.setActiveObject(shape);
    canvas.renderAll();
  };

  const handleClearCanvas = () => {
    if (canvas) {
      canvas.clear();
      canvas.backgroundColor = '#ffffff';
      canvas.renderAll();
    }
  };

  const handlePanelToggle = (panelName) => {
    setPanels(prev => ({
      ...prev,
      [panelName]: !prev[panelName]
    }));
  };

  const handleExport = () => {
    if (canvas) {
      const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1
      });
      const link = document.createElement('a');
      link.download = 'canvas-export.png';
      link.href = dataURL;
      link.click();
    }
  };

  return (
    <div className="app">
      <Header onCreateCanvas={handleCreateCanvas} canvasInfo={canvasInfo} />

      <div className="main-workspace">
        <Toolbar
          onToolSelect={handleToolSelect}
          selectedTool={selectedTool}
          onAddShape={handleAddShape}
          onClearCanvas={handleClearCanvas}
        />

        <div className="canvas-area">
          {!canvasSize ? (
            <div className="canvas-placeholder">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
                <path d="M7 7h10v2H7zm0 4h10v2H7zm0 4h7v2H7z"/>
              </svg>
              <p>Create a canvas to get started</p>
            </div>
          ) : (
            <Canvas canvasSize={canvasSize} onCanvasReady={handleCanvasReady} />
          )}
        </div>

        <div className="side-panel">
          <Panel
            title="Layers"
            isOpen={panels.layers}
            onToggle={() => handlePanelToggle('layers')}
          >
            <div className="layers-list">
              <div className="layer-item">
                <span className="layer-name">Background</span>
                <span className="layer-type">Canvas</span>
              </div>
              {canvas && canvas.getObjects().map((obj, index) => (
                <div key={index} className="layer-item">
                  <span className="layer-name">{obj.type || 'Object'}</span>
                  <span className="layer-type">{obj.type}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Properties"
            isOpen={panels.properties}
            onToggle={() => handlePanelToggle('properties')}
          >
            <div className="property-group">
              <label>Background Color</label>
              <input
                type="color"
                defaultValue="#ffffff"
                onChange={(e) => {
                  if (canvas) {
                    canvas.backgroundColor = e.target.value;
                    canvas.renderAll();
                  }
                }}
              />
            </div>
            <div className="property-group">
              <label>Canvas Opacity</label>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="100"
                onChange={(e) => {
                  if (canvas) {
                    canvas.setOpacity(e.target.value / 100);
                    canvas.renderAll();
                  }
                }}
              />
            </div>
            <button className="btn primary" onClick={handleExport}>
              Export as PNG
            </button>
          </Panel>

          <Panel
            title="History"
            isOpen={panels.history}
            onToggle={() => handlePanelToggle('history')}
          >
            <div className="history-list">
              <div className="history-item">
                <span className="history-action">Canvas Created</span>
                <span className="history-time">Just now</span>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

export default App;