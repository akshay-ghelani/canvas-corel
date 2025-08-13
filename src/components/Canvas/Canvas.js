import React, { useRef, useEffect } from 'react';
import { fabric } from 'fabric';
import './Canvas.css';

const Canvas = ({ canvasSize, onCanvasReady }) => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);

  // Unit conversion factors (to pixels)
  const unitFactors = {
    px: 1,
    inch: 96, // 1 inch = 96 pixels
    cm: 37.795, // 1 cm = 37.795 pixels
    mm: 3.7795 // 1 mm = 3.7795 pixels
  };

  useEffect(() => {
    if (canvasSize && canvasRef.current) {
      const factor = unitFactors[canvasSize.unit];
      const widthInPixels = canvasSize.width * factor;
      const heightInPixels = canvasSize.height * factor;

      // Dispose of existing canvas if it exists
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
      }

      // Create new Fabric.js canvas
      const fabricCanvas = new fabric.Canvas(canvasRef.current, {
        width: widthInPixels,
        height: heightInPixels,
        backgroundColor: '#ffffff',
        selection: true,
        preserveObjectStacking: true,
        selectionColor: 'rgba(0, 123, 255, 0.3)',
        selectionBorderColor: '#007bff',
        selectionLineWidth: 1
      });

      fabricCanvasRef.current = fabricCanvas;

      // Add some default objects to demonstrate functionality
      const rect = new fabric.Rect({
        left: 100,
        top: 100,
        width: 100,
        height: 100,
        fill: '#667eea',
        stroke: '#764ba2',
        strokeWidth: 2
      });

      const circle = new fabric.Circle({
        left: 250,
        top: 150,
        radius: 50,
        fill: '#ff6b6b',
        stroke: '#ee5a52',
        strokeWidth: 2
      });

      const text = new fabric.Text('Hello Fabric.js!', {
        left: 150,
        top: 300,
        fontSize: 24,
        fill: '#333',
        fontFamily: 'Arial'
      });

      fabricCanvas.add(rect, circle, text);
      fabricCanvas.renderAll();

      // Notify parent component that canvas is ready
      if (onCanvasReady) {
        onCanvasReady(fabricCanvas);
      }
    }
  }, [canvasSize, onCanvasReady]);

  const updateCanvasSize = (newSize) => {
    if (fabricCanvasRef.current && newSize) {
      const factor = unitFactors[newSize.unit];
      const widthInPixels = newSize.width * factor;
      const heightInPixels = newSize.height * factor;

      fabricCanvasRef.current.setDimensions({
        width: widthInPixels,
        height: heightInPixels
      });

      fabricCanvasRef.current.renderAll();
    }
  };

  // Expose canvas methods to parent
  useEffect(() => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.updateSize = updateCanvasSize;
    }
  }, [fabricCanvasRef.current]);

  return (
    <div className="canvas-container">
      <div className="canvas-wrapper">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

export default Canvas;
