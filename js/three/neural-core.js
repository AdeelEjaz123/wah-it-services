import * as THREE from 'three';

export class NeuralCore3D {
  constructor(canvasId = 'hero-3d-canvas') {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.init();
    this.createNeuralMesh();
    this.createOuterParticles();
    this.createCentralCore();
    this.addEvents();

    this.isVisible = true;
    this.isTabActive = !document.hidden;
    this.isRendering = false;

    // Observe canvas visibility to save CPU/GPU when scrolled away
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && this.isTabActive && !this.isRendering) {
            this.animate();
          }
        });
      }, { threshold: 0.05 });
      this.observer.observe(this.canvas);
    }

    // Pause when user switches browser tab
    document.addEventListener('visibilitychange', () => {
      this.isTabActive = !document.hidden;
      if (this.isVisible && this.isTabActive && !this.isRendering) {
        this.animate();
      }
    });

    this.animate();
  }

  init() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      60,
      this.canvas.clientWidth / this.canvas.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 18;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.clock = new THREE.Clock();
  }

  createNeuralMesh() {
    const nodeCount = 120;
    this.nodesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const scales = new Float32Array(nodeCount);

    const radius = 6.5;
    this.nodePositionsOriginal = [];

    const color1 = new THREE.Color(0x0F766E); // Dark Teal
    const color2 = new THREE.Color(0x0D9488); // Teal
    const color3 = new THREE.Color(0x5EEAD4); // Mint highlight

    for (let i = 0; i < nodeCount; i++) {
      // Sphere random distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = radius * (0.8 + Math.random() * 0.4);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      this.nodePositionsOriginal.push(new THREE.Vector3(x, y, z));

      // Mix colors
      const mixRatio = Math.random();
      const mixedColor = mixRatio < 0.5 ? color1.clone().lerp(color2, mixRatio * 2) : color2.clone().lerp(color3, (mixRatio - 0.5) * 2);

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      scales[i] = Math.random() * 0.4 + 0.2;
    }

    this.nodesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.nodesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom Canvas Texture for glowing circular particles
    const particleTexture = this.createParticleTexture();

    const nodesMaterial = new THREE.PointsMaterial({
      size: 0.7,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.neuralNodes = new THREE.Points(this.nodesGeometry, nodesMaterial);
    this.scene.add(this.neuralNodes);

    // Create Connection Lines
    this.linesGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(nodeCount * nodeCount * 3);
    const lineColors = new Float32Array(nodeCount * nodeCount * 3);

    this.linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    this.linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });

    this.neuralLines = new THREE.LineSegments(this.linesGeometry, linesMaterial);
    this.scene.add(this.neuralLines);
  }

  createOuterParticles() {
    const count = 600;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 35;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.15,
      color: 0xccfbf1,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });

    this.ambientParticles = new THREE.Points(geometry, material);
    this.scene.add(this.ambientParticles);
  }

  createCentralCore() {
    const geometry = new THREE.IcosahedronGeometry(3.5, 2);
    const material = new THREE.MeshBasicMaterial({
      color: 0x0F766E,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });

    this.coreMesh = new THREE.Mesh(geometry, material);
    this.scene.add(this.coreMesh);

    // Inner glowing sphere
    const innerGeo = new THREE.IcosahedronGeometry(2.2, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x0D9488,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });
    this.innerCoreMesh = new THREE.Mesh(innerGeo, innerMat);
    this.scene.add(this.innerCoreMesh);
  }

  createParticleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.3, 'rgba(190, 18, 60, 0.85)');
    gradient.addColorStop(0.7, 'rgba(136, 19, 55, 0.35)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  addEvents() {
    window.addEventListener('mousemove', (e) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      this.mouse.targetX = (e.clientX - windowHalfX) * 0.0015;
      this.mouse.targetY = (e.clientY - windowHalfY) * 0.0015;
    });

    window.addEventListener('resize', () => {
      if (!this.canvas) return;
      this.camera.aspect = this.canvas.clientWidth / this.canvas.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    });
  }

  updateConnections() {
    const positions = this.nodesGeometry.attributes.position.array;
    const linePositions = this.linesGeometry.attributes.position.array;
    const lineColors = this.linesGeometry.attributes.color.array;

    let lineIndex = 0;
    const maxDistance = 3.8;
    const nodeCount = positions.length / 3;

    const colorA = new THREE.Color(0x0D9488); // Teal
    const colorB = new THREE.Color(0x0F766E); // Dark Teal

    for (let i = 0; i < nodeCount; i++) {
      const x1 = positions[i * 3];
      const y1 = positions[i * 3 + 1];
      const z1 = positions[i * 3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const x2 = positions[j * 3];
        const y2 = positions[j * 3 + 1];
        const z2 = positions[j * 3 + 2];

        const dist = Math.sqrt(
          (x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2
        );

        if (dist < maxDistance) {
          const alpha = 1.0 - dist / maxDistance;

          linePositions[lineIndex * 3] = x1;
          linePositions[lineIndex * 3 + 1] = y1;
          linePositions[lineIndex * 3 + 2] = z1;

          linePositions[lineIndex * 3 + 3] = x2;
          linePositions[lineIndex * 3 + 4] = y2;
          linePositions[lineIndex * 3 + 5] = z2;

          const mixed = colorA.clone().lerp(colorB, alpha);

          lineColors[lineIndex * 3] = mixed.r * alpha;
          lineColors[lineIndex * 3 + 1] = mixed.g * alpha;
          lineColors[lineIndex * 3 + 2] = mixed.b * alpha;

          lineColors[lineIndex * 3 + 3] = mixed.r * alpha;
          lineColors[lineIndex * 3 + 4] = mixed.g * alpha;
          lineColors[lineIndex * 3 + 5] = mixed.b * alpha;

          lineIndex += 2;
        }
      }
    }

    this.linesGeometry.setDrawRange(0, lineIndex);
    this.linesGeometry.attributes.position.needsUpdate = true;
    this.linesGeometry.attributes.color.needsUpdate = true;
  }

  animate() {
    if (!this.isVisible || !this.isTabActive) {
      this.isRendering = false;
      return;
    }
    this.isRendering = true;
    requestAnimationFrame(() => this.animate());

    const elapsedTime = this.clock.getElapsedTime();

    // Smooth lerp mouse camera reaction
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // Rotate meshes
    if (this.neuralNodes) {
      this.neuralNodes.rotation.y = elapsedTime * 0.08 + this.mouse.x;
      this.neuralNodes.rotation.x = elapsedTime * 0.05 + this.mouse.y;
    }

    if (this.neuralLines) {
      this.neuralLines.rotation.y = this.neuralNodes.rotation.y;
      this.neuralLines.rotation.x = this.neuralNodes.rotation.x;
    }

    if (this.coreMesh) {
      this.coreMesh.rotation.y = -elapsedTime * 0.12;
      this.coreMesh.rotation.z = elapsedTime * 0.08;
    }

    if (this.innerCoreMesh) {
      this.innerCoreMesh.rotation.y = elapsedTime * 0.2;
      this.innerCoreMesh.rotation.x = -elapsedTime * 0.15;
    }

    if (this.ambientParticles) {
      this.ambientParticles.rotation.y = elapsedTime * 0.02;
    }

    // Dynamic wave pulsating nodes
    const positions = this.nodesGeometry.attributes.position.array;
    for (let i = 0; i < this.nodePositionsOriginal.length; i++) {
      const orig = this.nodePositionsOriginal[i];
      const wave = Math.sin(elapsedTime * 2.0 + i) * 0.25;

      positions[i * 3] = orig.x + orig.x * wave * 0.05;
      positions[i * 3 + 1] = orig.y + orig.y * wave * 0.05;
      positions[i * 3 + 2] = orig.z + orig.z * wave * 0.05;
    }
    this.nodesGeometry.attributes.position.needsUpdate = true;

    this.updateConnections();

    this.renderer.render(this.scene, this.camera);
  }
}
