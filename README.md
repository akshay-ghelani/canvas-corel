# Canvas Creator App

A modern React.js application with Fabric.js for creating and customizing canvas sizes with different units (pixels, inches, centimeters, millimeters).

## Features

- 🎨 **Dynamic Canvas Creation**: Create canvas with custom dimensions
- 📏 **Multiple Units**: Support for pixels (px), inches (inch), centimeters (cm), and millimeters (mm)
- 🔄 **Real-time Size Updates**: Change canvas size after creation
- 🖱️ **Interactive Drawing**: Add rectangles, circles, and text to canvas
- 🎯 **Fabric.js Integration**: Full Fabric.js canvas functionality
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd canvas-creator-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Creating a Canvas
1. Enter the desired width and height in the input fields
2. Select the unit of measurement (px, inch, cm, mm)
3. Click "Create Canvas" to generate the canvas
4. The canvas information will be displayed showing both the original dimensions and pixel equivalents

### Modifying Canvas Size
- After creating a canvas, you can change the dimensions and units
- The canvas will automatically resize to reflect the new dimensions
- All objects on the canvas will be preserved during resizing

### Drawing Tools
Once a canvas is created, you can use the drawing tools:
- **Add Rectangle**: Creates a blue rectangle with purple border
- **Add Circle**: Creates a red circle with darker red border
- **Add Text**: Adds editable text to the canvas
- **Clear Canvas**: Removes all objects from the canvas

### Canvas Interaction
- **Select**: Click on objects to select them
- **Move**: Drag selected objects to move them
- **Resize**: Use the corner handles to resize objects
- **Rotate**: Use the rotation handle to rotate objects
- **Delete**: Press Delete key to remove selected objects

## Unit Conversions

The app uses standard conversion factors:
- **Pixels (px)**: 1:1 ratio
- **Inches (inch)**: 1 inch = 96 pixels
- **Centimeters (cm)**: 1 cm = 37.795 pixels
- **Millimeters (mm)**: 1 mm = 3.7795 pixels

## Technologies Used

- **React.js**: Frontend framework
- **Fabric.js**: Canvas manipulation library
- **CSS3**: Modern styling with gradients and animations
- **HTML5**: Semantic markup

## Project Structure

```
canvas-creator-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Component-specific styles
│   ├── index.js        # Application entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies and scripts
└── README.md          # Project documentation
```

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (not recommended)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Future Enhancements

- [ ] Image upload and manipulation
- [ ] More drawing tools (lines, polygons, etc.)
- [ ] Layer management
- [ ] Export functionality (PNG, JPG, SVG)
- [ ] Undo/Redo functionality
- [ ] Custom color picker
- [ ] Templates and presets
- [ ] Collaboration features
