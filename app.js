/**
 * ========================================
 * 3D Car Color Configurator
 * Built with Three.js
 * ========================================
 */

// ========================================
// GLOBAL VARIABLES
// ========================================
let scene, camera, renderer, controls;
let carBody, carMesh; // carBody = main colored part, carMesh = whole car group
let animationId;

// ========================================
// INITIALIZATION
// ========================================

/**
 * Initialize the Three.js scene
 * Sets up scene, camera, renderer, lighting, and creates the 3D car
 */
function init() {
    // Get the canvas container
    const container = document.getElementById('canvas-container');

    // 1. CREATE SCENE
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f0f23);
    scene.fog = new THREE.Fog(0x0f0f23, 10, 50);

    // 2. CREATE CAMERA
    camera = new THREE.PerspectiveCamera(
        60, // Field of view
        container.clientWidth / container.clientHeight, // Aspect ratio
        0.1, // Near clipping plane
        1000 // Far clipping plane
    );
    camera.position.set(5, 4, 7); // Position camera

    // 3. CREATE RENDERER
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true; // Enable shadows
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. ADD LIGHTING
    setupLighting();

    // 5. CREATE GROUND/ENVIRONMENT
    createGround();

    // 6. CREATE 3D CAR
    createCar();

    // 7. SETUP ORBIT CONTROLS
    setupControls();

    // 8. SETUP COLOR PICKER EVENT LISTENERS
    setupColorPicker();

    // 9. HANDLE WINDOW RESIZE
    window.addEventListener('resize', onWindowResize);

    // 10. START ANIMATION LOOP
    animate();
}

// ========================================
// LIGHTING SETUP
// ========================================

/**
 * Configure all scene lighting
 * Includes ambient light and directional lights for depth
 */
function setupLighting() {
    // Ambient light - provides overall illumination
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Main directional light (sun-like)
    const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
    mainLight.position.set(10, 20, 10);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 50;
    mainLight.shadow.camera.left = -20;
    mainLight.shadow.camera.right = 20;
    mainLight.shadow.camera.top = 20;
    mainLight.shadow.camera.bottom = -20;
    scene.add(mainLight);

    // Fill light - softens shadows
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-10, 10, -10);
    scene.add(fillLight);

    // Hemisphere light - provides sky/ground color variation
    const hemiLight = new THREE.HemisphereLight(0x87ceeb, 0x444444, 0.3);
    scene.add(hemiLight);
}

// ========================================
// GROUND CREATION
// ========================================

/**
 * Create the ground/environment
 * Adds a grid floor and a solid ground plane
 */
function createGround() {
    // Grid helper for visual reference
    const gridHelper = new THREE.GridHelper(30, 30, 0x444444, 0x222222);
    scene.add(gridHelper);

    // Solid ground plane
    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.8,
        metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2; // Rotate to be horizontal
    ground.position.y = -0.01; // Slightly below grid
    ground.receiveShadow = true;
    scene.add(ground);
}

// ========================================
// CAR CREATION
// ========================================

/**
 * Create the 3D car using simple geometric shapes
 * Car consists of: body, roof, wheels, windows, headlights
 */
function createCar() {
    // Create a group to hold all car parts
    carMesh = new THREE.Group();

    // Initial car color
    const carColor = 0xe63946;

    // =====================
    // MAIN BODY (lower part)
    // =====================
    const bodyGeometry = new THREE.BoxGeometry(4, 0.8, 2);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: carColor,
        roughness: 0.2,
        metalness: 0.6
    });
    carBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    carBody.position.y = 0.6;
    carBody.castShadow = true;
    carBody.receiveShadow = true;
    carMesh.add(carBody);

    // =====================
    // ROOF / CAB (upper part)
    // =====================
    const roofGeometry = new THREE.BoxGeometry(2.2, 0.7, 1.8);
    const roofMaterial = new THREE.MeshStandardMaterial({
        color: carColor,
        roughness: 0.2,
        metalness: 0.6
    });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.set(-0.3, 1.35, 0);
    roof.castShadow = true;
    roof.receiveShadow = true;
    carMesh.add(roof);

    // Store reference for color updates
    carBody.roof = roof;

    // =====================
    // WINDSHIELD (front window)
    // =====================
    const windshieldGeometry = new THREE.BoxGeometry(0.1, 0.6, 1.6);
    const glassMaterial = new THREE.MeshStandardMaterial({
        color: 0x87ceeb,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.6
    });
    const windshield = new THREE.Mesh(windshieldGeometry, glassMaterial);
    windshield.position.set(0.75, 1.25, 0);
    windshield.rotation.z = -0.3;
    carMesh.add(windshield);

    // =====================
    // REAR WINDOW
    // =====================
    const rearWindowGeometry = new THREE.BoxGeometry(0.1, 0.5, 1.6);
    const rearWindow = new THREE.Mesh(rearWindowGeometry, glassMaterial);
    rearWindow.position.set(-1.35, 1.2, 0);
    rearWindow.rotation.z = 0.3;
    carMesh.add(rearWindow);

    // =====================
    // HEADLIGHTS
    // =====================
    const headlightGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.1, 16);
    const headlightMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffcc,
        emissive: 0xffffcc,
        emissiveIntensity: 0.5
    });

    // Left headlight
    const leftHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    leftHeadlight.rotation.x = Math.PI / 2;
    leftHeadlight.position.set(2, 0.6, 0.6);
    carMesh.add(leftHeadlight);

    // Right headlight
    const rightHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    rightHeadlight.rotation.x = Math.PI / 2;
    rightHeadlight.position.set(2, 0.6, -0.6);
    carMesh.add(rightHeadlight);

    // =====================
    // TAIL LIGHTS
    // =====================
    const taillightMaterial = new THREE.MeshStandardMaterial({
        color: 0xff0000,
        emissive: 0xff0000,
        emissiveIntensity: 0.3
    });

    // Left taillight
    const leftTaillight = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.2, 0.3),
        taillightMaterial
    );
    leftTaillight.position.set(-2, 0.6, 0.7);
    carMesh.add(leftTaillight);

    // Right taillight
    const rightTaillight = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.2, 0.3),
        taillightMaterial
    );
    rightTaillight.position.set(-2, 0.6, -0.7);
    carMesh.add(rightTaillight);

    // =====================
    // WHEELS
    // =====================
    const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 24);
    const wheelMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        roughness: 0.7
    });

    // Wheel positions
    const wheelPositions = [
        { x: 1.2, z: 1.1 },   // Front left
        { x: 1.2, z: -1.1 },  // Front right
        { x: -1.2, z: 1.1 },  // Rear left
        { x: -1.2, z: -1.1 }  // Rear right
    ];

    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.rotation.x = Math.PI / 2; // Rotate to be horizontal
        wheel.position.set(pos.x, 0.4, pos.z);
        wheel.castShadow = true;
        carMesh.add(wheel);

        // Add wheel rim (silver center)
        const rimGeometry = new THREE.CylinderGeometry(0.25, 0.25, 0.31, 16);
        const rimMaterial = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            roughness: 0.3,
            metalness: 0.8
        });
        const rim = new THREE.Mesh(rimGeometry, rimMaterial);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(pos.x, 0.4, pos.z);
        carMesh.add(rim);
    });

    // =====================
    // ADD CAR TO SCENE
    // =====================
    scene.add(carMesh);
}

// ========================================
// CONTROLS SETUP
// ========================================

/**
 * Setup OrbitControls for camera manipulation
 * Allows user to rotate, pan, and zoom the view
 */
function setupControls() {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // Smooth camera movement
    controls.dampingFactor = 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI / 2 - 0.1; // Prevent going below ground
}

// ========================================
// COLOR PICKER SETUP
// ========================================

/**
 * Setup color picker event listeners
 * Handles both the color input and preset buttons
 */
function setupColorPicker() {
    const colorPicker = document.getElementById('color-picker');
    const colorValue = document.getElementById('color-value');
    const presetButtons = document.querySelectorAll('.preset-btn');

    // Handle color picker change
    colorPicker.addEventListener('input', (event) => {
        const newColor = event.target.value;
        updateCarColor(newColor);
        colorValue.textContent = newColor;
    });

    // Handle preset color buttons
    presetButtons.forEach(button => {
        button.addEventListener('click', () => {
            const presetColor = button.getAttribute('data-color');
            colorPicker.value = presetColor;
            updateCarColor(presetColor);
            colorValue.textContent = presetColor;
        });
    });
}

/**
 * Update the car's color
 * @param {string} hexColor - Hex color value (e.g., "#ff0000")
 */
function updateCarColor(hexColor) {
    // Convert hex to Three.js color
    const threeColor = new THREE.Color(hexColor);

    // Update body color
    carBody.material.color.copy(threeColor);

    // Update roof color (stored as reference)
    if (carBody.roof) {
        carBody.roof.material.color.copy(threeColor);
    }
}

// ========================================
// WINDOW RESIZE HANDLER
// ========================================

/**
 * Handle window resize events
 * Updates camera aspect ratio and renderer size
 */
function onWindowResize() {
    const container = document.getElementById('canvas-container');
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Update camera
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // Update renderer
    renderer.setSize(width, height);
}

// ========================================
// ANIMATION LOOP
// ========================================

/**
 * Main animation loop
 * Rotates the car slowly and renders each frame
 */
function animate() {
    animationId = requestAnimationFrame(animate);

    // Slow rotation for visual interest (bonus feature)
    if (carMesh) {
        carMesh.rotation.y += 0.002;
    }

    // Update controls
    controls.update();

    // Render the scene
    renderer.render(scene, camera);
}

// ========================================
// START APPLICATION
// ========================================

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
