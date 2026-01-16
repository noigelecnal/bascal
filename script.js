// Scene setup
console.log('Script.js loaded, THREE available:', typeof THREE !== 'undefined');
if (typeof THREE === 'undefined') {
  console.error('THREE.js library not loaded!');
  document.body.innerHTML = '<h1 style="color:red;">ERROR: Three.js library failed to load</h1>';
} else {
  console.log('THREE.js version:', THREE.REVISION);
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
console.log('Scene created with background:', scene.background.getHexString());

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(-40, 30,  70);
camera.lookAt(0, 2, 0);
console.log('Camera position:', camera.position);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowShadowMap;
renderer.setClearColor(0x87ceeb, 1);
const canvas = renderer.domElement;
console.log('Canvas element:', canvas);
console.log('Canvas size:', canvas.width, 'x', canvas.height);
console.log('Window size:', window.innerWidth, 'x', window.innerHeight);
document.body.appendChild(renderer.domElement);
console.log('Renderer appended. Body children:', document.body.children.length);
console.log('Canvas in DOM:', document.body.contains(canvas));

// Lights
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(20, 20, 20);
light.castShadow = true;
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

// Sea with wave geometry
const seaGeometry = new THREE.PlaneGeometry(500, 500);
const seaMaterial = new THREE.MeshPhongMaterial({
  color: 0x4a90e2,
  side: THREE.DoubleSide,
  shininess: 30
});
const sea = new THREE.Mesh(seaGeometry, seaMaterial);
sea.rotation.x = -Math.PI / 2;
sea.receiveShadow = true;
sea.castShadow = false;
scene.add(sea);
console.log('Sea mesh added. Scene children count:', scene.children.length);
console.log('Sea geometry vertices:', seaGeometry.attributes.position.count);

// Shoreline with simple color
const shoreGeometry = new THREE.BoxGeometry(500, 1, 500);
const shoreMaterial = new THREE.MeshPhongMaterial({ 
  color: 0xc2a878,
  shininess: 20,
  side: THREE.DoubleSide
});
const shore = new THREE.Mesh(shoreGeometry, shoreMaterial);
shore.position.z = -252;
shore.castShadow = false;
shore.receiveShadow = false;
scene.add(shore);

// Lifeguard (red cylinder)
const guardGeometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32);
const guardMaterial = new THREE.MeshPhongMaterial({ color: 0xff6b6b, shininess: 100 });
const lifeguard = new THREE.Mesh(guardGeometry, guardMaterial);
lifeguard.position.set(-10, 1, -2.5);
lifeguard.castShadow = true;
lifeguard.receiveShadow = true;
scene.add(lifeguard);

// Lifeguard speed indicator (simple yellow plane)
const guardSignGeometry = new THREE.PlaneGeometry(1.2, 1.2);
const guardSignMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00, emissive: 0xffff00 });
const guardSign = new THREE.Mesh(guardSignGeometry, guardSignMaterial);
guardSign.position.set(0.8, 2.5, 0);
guardSign.rotation.y = Math.PI / 4;
lifeguard.add(guardSign);

// Boat (yellow/orange) - rotated 90 degrees
const boatGeometry = new THREE.BoxGeometry(5, 1.1,15);
const boatMaterial = new THREE.MeshPhongMaterial({ color: 0xffb800, shininess: 80 });
const boat = new THREE.Mesh(boatGeometry, boatMaterial);
boat.position.set(0, 0, 5);
boat.rotation.z = Math.PI /1;
boat.castShadow = true;
boat.receiveShadow = true;
scene.add(boat);

// Boat speed indicator (simple red plane)
const boatSignGeometry = new THREE.PlaneGeometry(1.2, 1.2);
const boatSignMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, emissive: 0xff0000 });
const boatSign = new THREE.Mesh(boatSignGeometry, boatSignMaterial);
boatSign.position.set(0.8, 1.5, 0.5);
boatSign.rotation.y = -Math.PI / 4;
boat.add(boatSign);

// Cartesian plane with grid
const axisLength = 50;
const gridSize = 2.5;
const axesGroup = new THREE.Group();

// Grid on XZ plane (ground level)
const gridGeometry = new THREE.BufferGeometry();
const gridPoints = [];

// Vertical lines (along Z-axis)
for (let x = -axisLength; x <= axisLength; x += gridSize) {
  gridPoints.push(new THREE.Vector3(x, 0, -axisLength));
  gridPoints.push(new THREE.Vector3(x, 0, axisLength));
}

// Horizontal lines (along X-axis)
for (let z = -axisLength; z <= axisLength; z += gridSize) {
  gridPoints.push(new THREE.Vector3(-axisLength, 0, z));
  gridPoints.push(new THREE.Vector3(axisLength, 0, z));
}

gridGeometry.setFromPoints(gridPoints);
const gridMaterial = new THREE.LineBasicMaterial({ color: 0xcccccc, linewidth: 1 });
const grid = new THREE.LineSegments(gridGeometry, gridMaterial);
axesGroup.add(grid);

// X-axis (red)
const xAxisGeometry = new THREE.BufferGeometry().setFromPoints([
  new THREE.Vector3(-axisLength, 0, 0),
  new THREE.Vector3(axisLength, 0, 0)
]);
const xAxisMaterial = new THREE.LineBasicMaterial({ color: 0xff0000, linewidth: 4 });
const xAxis = new THREE.Line(xAxisGeometry, xAxisMaterial);
axesGroup.add(xAxis);

// Y-axis (green)
const yAxisGeometry = new THREE.BufferGeometry().setFromPoints([
  new THREE.Vector3(0, -axisLength, 0),
  new THREE.Vector3(0, axisLength, 0)
]);
const yAxisMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00, linewidth: 4 });
const yAxis = new THREE.Line(yAxisGeometry, yAxisMaterial);
axesGroup.add(yAxis);

// Z-axis (blue)
const zAxisGeometry = new THREE.BufferGeometry().setFromPoints([
  new THREE.Vector3(0, 0, -axisLength),
  new THREE.Vector3(0, 0, axisLength)
]);
const zAxisMaterial = new THREE.LineBasicMaterial({ color: 0x0000ff, linewidth: 4 });
const zAxis = new THREE.Line(zAxisGeometry, zAxisMaterial);
axesGroup.add(zAxis);

// Add axis labels
const xLabel = new THREE.Sprite(new THREE.SpriteMaterial({ map: createTextTexture('X', '#ff0000') }));
xLabel.position.set(axisLength + 5, 2, 0);
xLabel.scale.set(4, 4, 1);
axesGroup.add(xLabel);

const yLabel = new THREE.Sprite(new THREE.SpriteMaterial({ map: createTextTexture('Y', '#00ff00') }));
yLabel.position.set(0, axisLength + 5, 0);
yLabel.scale.set(4, 4, 1);
axesGroup.add(yLabel);

const zLabel = new THREE.Sprite(new THREE.SpriteMaterial({ map: createTextTexture('Z', '#0000ff') }));
zLabel.position.set(0, 2, axisLength + 5);
zLabel.scale.set(4, 4, 1);
axesGroup.add(zLabel);

scene.add(axesGroup);

// Helper function to create text texture for labels
function createTextTexture(text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.font = 'bold 40px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 32, 32);
  return new THREE.CanvasTexture(canvas);
}

// Line of sight
const lineMaterial = new THREE.LineBasicMaterial({ color: 0xff0000, linewidth: 2 });
const lineGeometry = new THREE.BufferGeometry();
const line = new THREE.Line(lineGeometry, lineMaterial);
scene.add(line);

// Animation variables
let boatSpeed = 5; // m/s
let guardSpeed = 2; // m/s
let deltaTime = 0;
let lastTime = Date.now();
let distance = 0;
let isPlaying = false;
let elapsedTime = 0;



// Initial positions
const boatInitialPos = { x: 0, y: 0.5, z: 5 };
const guardInitialPos = { x: -10, y: 1, z: -2.5 };

function animate() {
  requestAnimationFrame(animate);

  if (isPlaying) {
    // Calculate delta time in seconds
    const currentTime = Date.now();
    deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    // Calculate distance between lifeguard and boat
    const dx = boat.position.x - lifeguard.position.x;
    const dy = boat.position.y - lifeguard.position.y;
    const dz = boat.position.z - lifeguard.position.z;
    const currentDistance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    // Boat moves away from shore (z-direction) at 5 m/s
    boat.position.z += boatSpeed * deltaTime;

    // Lifeguard runs along shore (x-direction) at 2 m/s
    lifeguard.position.x += guardSpeed * deltaTime;
  }

  // Calculate distance between lifeguard and boat
  const dx = boat.position.x - lifeguard.position.x;
  const dy = boat.position.y - lifeguard.position.y;
  const dz = boat.position.z - lifeguard.position.z;
  distance = Math.sqrt(dx * dx + dy * dy + dz * dz);



  // Update line of sight
  const points = [];
  points.push(lifeguard.position.clone());
  points.push(boat.position.clone());
  line.geometry.setFromPoints(points);

  // Display distance in info panel
  document.getElementById('distance').textContent = distance.toFixed(2);

  // Update speed label positions (convert 3D to screen 2D)
  updateSpeedLabelPosition(lifeguard, 'lifeguardSpeedLabel');
  updateSpeedLabelPosition(boat, 'boatSpeedLabel');
  
  // Update distance label position (at midpoint of line of sight)
  updateDistanceLabelPosition();

  renderer.render(scene, camera);
}

// Helper function to convert 3D position to screen position
function updateSpeedLabelPosition(object, elementId) {
  const vector = new THREE.Vector3();
  vector.setFromMatrixPosition(object.matrixWorld);
  vector.project(camera);
  
  const element = document.getElementById(elementId);
  const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
  const y = (vector.y * -0.5 + 0.5) * window.innerHeight;
  
  element.style.left = (x - 70) + 'px';
  element.style.top = (y - 120) + 'px';
}

// Update distance label at midpoint of line of sight
function updateDistanceLabelPosition() {
  const midpoint = new THREE.Vector3();
  midpoint.addVectors(lifeguard.position, boat.position);
  midpoint.multiplyScalar(0.5);
  
  const vector = new THREE.Vector3().copy(midpoint);
  vector.project(camera);
  
  const element = document.getElementById('distanceLabel');
  const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
  const y = (vector.y * -0.5 + 0.5) * window.innerHeight;
  
  element.style.left = (x - 50) + 'px';
  element.style.top = (y - 20) + 'px';
  element.querySelector('#distanceValue').textContent = distance.toFixed(2) + ' m';
}

// Draw distance graph


animate();
console.log('Animation started');
console.log('Scene background color:', scene.background.getHexString());
console.log('Renderer clear color:', renderer.getClearColor().getHexString());

// Log render calls (first 5 only)
let renderCount = 0;
const originalRender = renderer.render.bind(renderer);
renderer.render = function(...args) {
  if (renderCount++ < 5) {
    console.log('Render call #' + renderCount, 'Scene children:', scene.children.length);
  }
  if (renderCount === 1) {
    console.log('First render complete - if you see a white page, the canvas might be hidden');
  }
  return originalRender(...args);
};

// Button controls
document.getElementById('pausePlayBtn').addEventListener('click', function() {
  isPlaying = !isPlaying;
  this.textContent = isPlaying ? 'Pause' : 'Play';
  if (isPlaying) {
    lastTime = Date.now();
  }
});

document.getElementById('restartBtn').addEventListener('click', function() {
  boat.position.set(boatInitialPos.x, boatInitialPos.y, boatInitialPos.z);
  lifeguard.position.set(guardInitialPos.x, guardInitialPos.y, guardInitialPos.z);
  isPlaying = false;
  document.getElementById('pausePlayBtn').textContent = 'Play';
  distance = 0;
  elapsedTime = 0;
  document.getElementById('distance').textContent = '0.00';
});

// Resize handling
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Math modal functionality
const mathModal = document.getElementById('mathModal');
const mathBtn = document.getElementById('mathBtn');
const closeBtn = document.querySelector('.close');

mathBtn.addEventListener('click', function() {
  mathModal.style.display = 'block';
});

closeBtn.addEventListener('click', function() {
  mathModal.style.display = 'none';
});

window.addEventListener('click', function(event) {
  if (event.target === mathModal) {
    mathModal.style.display = 'none';
  }
});

// Render KaTeX formulas when modal opens
mathBtn.addEventListener('click', function() {
  setTimeout(() => {
    document.querySelectorAll('.equation').forEach((element) => {
      const text = element.textContent.trim();
      if (text.startsWith('$$') && text.endsWith('$$')) {
        const formula = text.slice(2, -2);
        katex.render(formula, element, { displayMode: true, throwOnError: false });
      }
    });
    document.querySelectorAll('.katex-inline').forEach((element) => {
      const text = element.textContent.trim();
      if (text.startsWith('$$') && text.endsWith('$$')) {
        const formula = text.slice(2, -2);
        katex.render(formula, element, { displayMode: false, throwOnError: false });
      }
    });
  }, 100);
});
