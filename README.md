# 3D Car Color Configurator

A beginner-friendly 3D car visualization tool built with Three.js. Rotate the view and customize your car's color in real-time!

![3D Car Color Configurator](https://img.shields.io/badge/Three.js-r128-blue) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

---

## Overview

This project demonstrates how to create an interactive 3D car model using basic geometric shapes in Three.js. Users can rotate the camera view and change the car's color using a clean, modern UI.

### Features

- 3D car model built from simple shapes (boxes, cylinders)
- Interactive camera controls (rotate, pan, zoom)
- Real-time color customization
- Quick color presets
- Smooth animations
- Shadow and lighting effects
- Fully responsive design

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| **Three.js** (r128) | 3D rendering engine |
| **HTML5** | Page structure |
| **CSS3** | Styling and layout |
| **JavaScript (ES6+)** | Application logic |
| **OrbitControls** | Camera manipulation |

---

## Project Structure

```
color-car/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and layout
├── app.js              # Three.js 3D logic
└── README.md           # This file
```

---

## How the 3D Car is Constructed

The car is built using basic geometric shapes combined into a single 3D object:

| Component | Shape | Description |
|-----------|-------|-------------|
| **Main Body** | BoxGeometry (4×0.8×2) | Lower part of the car |
| **Roof/Cab** | BoxGeometry (2.2×0.7×1.8) | Upper passenger area |
| **Windshield** | BoxGeometry (rotated) | Front window |
| **Rear Window** | BoxGeometry (rotated) | Back window |
| **Headlights** | CylinderGeometry | Front lights (emissive) |
| **Tail Lights** | BoxGeometry | Red rear lights |
| **Wheels** | CylinderGeometry (4x) | Four wheels with rims |

All parts are added to a `THREE.Group` called `carMesh` for unified manipulation.

---

## How the Color Changing Works

The color customization system works through these steps:

1. **User selects a color** via the color picker or preset buttons

2. **Event listener triggers** `updateCarColor(hexColor)` function

3. **Hex color is converted** to a THREE.Color object:
   ```javascript
   const threeColor = new THREE.Color(hexColor);
   ```

4. **Material is updated** on the car body parts:
   ```javascript
   carBody.material.color.copy(threeColor);
   carBody.roof.material.color.copy(threeColor);
   ```

5. **Three.js re-renders** the scene automatically on the next animation frame

The color change is instant because Three.js materials update their properties immediately.

---

## How to Run Locally

### Option 1: Direct File Open (Recommended for Testing)

1. Download/clone this project
2. Simply open `index.html` in your web browser
3. That's it! The app works directly

**Note:** Some browsers may block local file access due to CORS policies. If the canvas appears blank, use Option 2.

### Option 2: Using a Local Server

If you have Python installed:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

Or use Node.js with `npx`:

```bash
npx serve
```

Or use VS Code's **Live Server** extension.

---

## How to Use

### Camera Controls

| Action | Controls |
|--------|----------|
| Rotate View | Left Click + Drag |
| Pan View | Right Click + Drag |
| Zoom In/Out | Mouse Scroll Wheel |

### Color Customization

1. **Color Picker:** Click the color input to open the full color palette
2. **Quick Presets:** Click any colored circle for instant color change
3. **Real-time Update:** Changes apply immediately to the 3D model

---

## Code Highlights

### Three.js Setup (app.js)

```javascript
// Scene creation
scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f0f23);

// Camera setup
camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
camera.position.set(5, 4, 7);

// Renderer with shadows
renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.shadowMap.enabled = true;
```

### Car Body Creation

```javascript
const bodyGeometry = new THREE.BoxGeometry(4, 0.8, 2);
const bodyMaterial = new THREE.MeshStandardMaterial({
    color: carColor,
    roughness: 0.2,
    metalness: 0.6
});
carBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
```

### Color Update Logic

```javascript
function updateCarColor(hexColor) {
    const threeColor = new THREE.Color(hexColor);
    carBody.material.color.copy(threeColor);
    carBody.roof.material.color.copy(threeColor);
}
```

---

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires WebGL support (available in all modern browsers).

---

## Future Enhancements (Ideas)

- [ ] Add car model selector (sedan, SUV, truck)
- [ ] Wheel customization (size, color)
- [ ] Environment selector (day/night, different scenes)
- [ ] Export colored car as image
- [ ] Add more realistic car model
- [ ] Background music toggle
- [ ] Multiple car comparison view

---

## License

This project is open source and available for educational purposes.

---

## Credits

Built with [Three.js](https://threejs.org/) - A powerful 3D library for the web.

---

**Enjoy customizing your 3D car! 🚗**
