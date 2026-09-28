import * as THREE from 'three';

export class FloatingTechCubes3D {
  constructor(containerId = 'bg-3d-canvas') {
    this.canvas = document.getElementById(containerId);
    if (!this.canvas) return;

    this.init();
    this.createFloatingShapes();
    this.addEvents();

    this.isTabActive = !document.hidden;
    this.isRendering = false;

    document.addEventListener('visibilitychange', () => {
      this.isTabActive = !document.hidden;
      if (this.isTabActive && !this.isRendering) {
        this.animate();
      }
    });

    this.animate();
  }

  init() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 25;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.shapes = [];
    this.clock = new THREE.Clock();
    this.mouse = { x: 0, y: 0 };
  }

  createFloatingShapes() {
    const geometries = [
      new THREE.IcosahedronGeometry(1.4, 0),
      new THREE.TorusGeometry(1.2, 0.4, 12, 24),
      new THREE.OctahedronGeometry(1.3, 0),
      new THREE.DodecahedronGeometry(1.2, 0),
      new THREE.TetrahedronGeometry(1.5, 0)
    ];

    const materials = [
      new THREE.MeshBasicMaterial({ color: 0x0F766E, wireframe: true, transparent: true, opacity: 0.38 }),
      new THREE.MeshBasicMaterial({ color: 0x0D9488, wireframe: true, transparent: true, opacity: 0.38 }),
      new THREE.MeshBasicMaterial({ color: 0x14B8A6, wireframe: true, transparent: true, opacity: 0.32 }),
      new THREE.MeshBasicMaterial({ color: 0x5EEAD4, wireframe: true, transparent: true, opacity: 0.35 })
    ];

    const count = 14;
    for (let i = 0; i < count; i++) {
      const geo = geometries[Math.floor(Math.random() * geometries.length)];
      const mat = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geo, mat);

      mesh.position.x = (Math.random() - 0.5) * 35;
      mesh.position.y = (Math.random() - 0.5) * 45;
      mesh.position.z = (Math.random() - 0.5) * 15 - 5;

      mesh.rotation.x = Math.random() * Math.PI;
      mesh.rotation.y = Math.random() * Math.PI;

      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.015,
        rotSpeedY: (Math.random() - 0.5) * 0.015,
        floatSpeed: Math.random() * 0.5 + 0.5,
        initialY: mesh.position.y
      };

      this.scene.add(mesh);
      this.shapes.push(mesh);
    }
  }

  addEvents() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      this.mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('resize', () => {
      if (!this.canvas) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  animate() {
    if (!this.isTabActive) {
      this.isRendering = false;
      return;
    }
    this.isRendering = true;
    requestAnimationFrame(() => this.animate());

    const elapsedTime = this.clock.getElapsedTime();

    this.shapes.forEach((shape, index) => {
      shape.rotation.x += shape.userData.rotSpeedX;
      shape.rotation.y += shape.userData.rotSpeedY;

      shape.position.y = shape.userData.initialY + Math.sin(elapsedTime * shape.userData.floatSpeed + index) * 1.2;
      shape.position.x += (this.mouse.x * 0.5 - shape.position.x * 0.01) * 0.02;
    });

    this.renderer.render(this.scene, this.camera);
  }
}
