import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Scene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Check WebGL availability
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = currentMount.clientWidth || window.innerWidth;
    const height = currentMount.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Ambient & Point Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    // Electric Lime light
    const limeLight = new THREE.PointLight(0xccff00, 4, 20);
    limeLight.position.set(4, 3, 3);
    scene.add(limeLight);

    // Violet light
    const violetLight = new THREE.PointLight(0x8b5cf6, 4, 20);
    violetLight.position.set(-4, -3, 2);
    scene.add(violetLight);

    // Central Object Group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Central 3D Icosahedron Orb with Wireframe Overlay
    const orbGeometry = new THREE.IcosahedronGeometry(1.4, 2);
    const orbMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x121218,
      roughness: 0.2,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.5,
      transparent: true,
      opacity: 0.75,
      reflectivity: 0.9,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });
    const mainOrb = new THREE.Mesh(orbGeometry, orbMaterial);
    group.add(mainOrb);

    // Glowing Wireframe Cage
    const wireframeGeo = new THREE.IcosahedronGeometry(1.42, 2);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xccff00,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeo, wireframeMat);
    group.add(wireframeMesh);

    // 2. Floating Glass Panels / UI Cards in 3D
    const panelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x222233,
      metalness: 0.2,
      roughness: 0.1,
      transmission: 0.85,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
    });

    // Panel 1: Top-Right Floating Card
    const panelGeo1 = new THREE.PlaneGeometry(1.5, 0.9);
    const panel1 = new THREE.Mesh(panelGeo1, panelMaterial);
    panel1.position.set(2.4, 1.2, 0.5);
    panel1.rotation.set(-0.2, -0.4, 0.1);
    group.add(panel1);

    // Panel 2: Bottom-Left Floating Card
    const panelGeo2 = new THREE.PlaneGeometry(1.2, 0.75);
    const panel2 = new THREE.Mesh(panelGeo2, panelMaterial);
    panel2.position.set(-2.5, -1.1, -0.2);
    panel2.rotation.set(0.3, 0.5, -0.15);
    group.add(panel2);

    // Panel 3: Small Accent Chip
    const panelGeo3 = new THREE.BoxGeometry(0.5, 0.5, 0.08);
    const accentChipMat = new THREE.MeshStandardMaterial({
      color: 0xccff00,
      emissive: 0xccff00,
      emissiveIntensity: 0.4,
      roughness: 0.3,
    });
    const chip = new THREE.Mesh(panelGeo3, accentChipMat);
    chip.position.set(-1.8, 1.6, 0.8);
    chip.rotation.set(0.5, 0.2, 0.4);
    group.add(chip);

    // 3. Floating Particles Orbiting
    const particleCount = 45;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.2 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xccff00,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    // Mouse Tracking for Parallax
    let targetX = 0;
    let targetY = 0;
    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;

    const handleMouseMove = (event: MouseEvent) => {
      targetX = (event.clientX - windowHalfX) * 0.0006;
      targetY = (event.clientY - windowHalfY) * 0.0006;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Window Resize Handler
    const handleResize = () => {
      if (!currentMount) return;
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth idle rotation
      mainOrb.rotation.y = elapsedTime * 0.2;
      mainOrb.rotation.x = elapsedTime * 0.15;
      wireframeMesh.rotation.y = -elapsedTime * 0.18;
      wireframeMesh.rotation.z = elapsedTime * 0.12;

      // Floating gentle oscillation
      panel1.position.y = 1.2 + Math.sin(elapsedTime * 1.2) * 0.1;
      panel1.rotation.y = -0.4 + Math.sin(elapsedTime * 0.8) * 0.05;

      panel2.position.y = -1.1 + Math.cos(elapsedTime * 1.0) * 0.1;
      chip.rotation.x = elapsedTime * 0.8;
      chip.rotation.y = elapsedTime * 0.6;

      particles.rotation.y = elapsedTime * 0.05;

      // Smooth mouse parallax lerp
      group.rotation.y += (targetX - group.rotation.y) * 0.05;
      group.rotation.x += (-targetY - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      orbGeometry.dispose();
      orbMaterial.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      panelGeo1.dispose();
      panelGeo2.dispose();
      panelGeo3.dispose();
      panelMaterial.dispose();
      accentChipMat.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-[400px] sm:h-[500px] lg:h-[560px] relative pointer-events-none"
      aria-hidden="true"
    />
  );
};
