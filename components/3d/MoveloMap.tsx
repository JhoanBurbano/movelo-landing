/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';

export default function MoveloMap() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#001B38');

    const camera = new THREE.PerspectiveCamera(45, 600 / 800, 0.1, 100);
    camera.position.set(0, 30, 0); // Más alto para mayor zoom out
    camera.lookAt(new THREE.Vector3(0, 0, 0));

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(600, 800);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight('#ffffff', 1));
    const dirLight = new THREE.DirectionalLight('#ffffff', 1);
    dirLight.position.set(5, 10, 2);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const gridSize = 25;
    const cellSize = 1;
    const half = (gridSize - 1) / 2;
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(gridSize, gridSize),
      new THREE.MeshStandardMaterial({ color: '#003670', side: THREE.DoubleSide })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.receiveShadow = true;
    scene.add(plane);

    const hubBuildings: THREE.Mesh[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const isRoad = i === 5 || i === 12 || j === 5 || j === 12 || j === 18;
        const isBuilding = !isRoad && Math.random() > 0.3;

        const x = j - half;
        const z = i - half;

        if (isRoad) {
          const road = new THREE.Mesh(
            new THREE.PlaneGeometry(cellSize * 0.95, cellSize * 0.95),
            new THREE.MeshStandardMaterial({ color: '#FFBE00', transparent: true, opacity: 0.3 })
          );
          road.rotation.x = -Math.PI / 2;
          road.position.set(x, 0.01, z);
          scene.add(road);
        } else if (isBuilding) {
          const height = Math.random() * 1.5 + 0.5;
          const building = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, height, 0.8),
            new THREE.MeshStandardMaterial({ color: '#224488', metalness: 0.5, roughness: 0.3 })
          );
          building.position.set(x, height / 2, z);
          building.castShadow = true;
          scene.add(building);

          if (Math.random() > 0.85) {
            hubBuildings.push(building);
          }
        }
      }
    }

    const routes = [
      [
        [-7, 0.1, -5], [-7, 0.1, -3], [-7, 0.1, -3], [-7, 0.1, -3], [-7, 0.1, -3]
      ],
      [
        [0, 0.1, -10], [0, 0.1, -5], [0, 0.1, -3], [0, 0.1, -3], [0, 0.1, -3]
      ],
      [
        [3, 0.1, -7], [1, 0.1, -7], [0, 0.1, -7], [-1, 0.1, -7], [-3, 0.1, -7]
      ]
    ];

    const vehicles: { mesh: THREE.Mesh; trail: THREE.Line; curve: THREE.CatmullRomCurve3; t: number }[] = [];

    routes.forEach((path, index) => {
      const curve = new THREE.CatmullRomCurve3(path.map(p => new THREE.Vector3(...p)));
      const points = curve.getPoints(100);

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineDashedMaterial({
        color: index === 0 ? '#00FFAA' : index === 1 ? '#FF00AA' : '#00A1FF',
        dashSize: 0.3,
        gapSize: 0.2,
      });
      const line = new THREE.Line(geometry, material);
      line.computeLineDistances();
      scene.add(line);

      const trailMaterial = new THREE.LineBasicMaterial({ color: material.color, transparent: true, opacity: 0.4 });
      const trailGeometry = new THREE.BufferGeometry().setFromPoints([points[0]]);
      const trail = new THREE.Line(trailGeometry, trailMaterial);
      scene.add(trail);

      const vehicle = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 16, 16),
        new THREE.MeshStandardMaterial({ color: material.color, emissive: material.color, emissiveIntensity: 0.5 })
      );
      vehicle.position.copy(points[0]);
      scene.add(vehicle);

      vehicles.push({ mesh: vehicle, trail, curve, t: 0 });
    });

    let textMesh: THREE.Mesh;
    const loader = new FontLoader();
    loader.load('/fonts/helvetiker_bold.typeface.json', font => {
      const textGeo = new TextGeometry('MOVELO', {
        font,
        size: 0.6,
        height: 0.05,
      } as any);
      const textMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.5 });
      textMesh = new THREE.Mesh(textGeo, textMat);
      textGeo.center();
      textMesh.position.set(0, 3, 0);
      scene.add(textMesh);
    });

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      vehicles.forEach(vehicle => {
        vehicle.t = (vehicle.t + delta * 0.2) % 1;
        const point = vehicle.curve.getPoint(vehicle.t);
        vehicle.mesh.position.copy(point);

        const trailLength = Math.max(2, Math.floor(vehicle.t * 100));
        const trailPoints = vehicle.curve.getPoints(trailLength);
        if (trailPoints && trailPoints.length > 1) {
          vehicle.trail.geometry.setFromPoints(trailPoints);
        }
      });

      if (textMesh) {
        textMesh.position.y = 3 + Math.sin(elapsed * 2) * 0.2;
        (textMesh.material as any).emissiveIntensity = 0.4 + Math.sin(elapsed * 3) * 0.2;
      }

      hubBuildings.forEach((hub, idx) => {
        hub.scale.y = 1 + 0.1 * Math.sin(elapsed * 2 + idx);
      });

      renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
      camera.aspect = 600 / 800;
      camera.updateProjectionMatrix();
      renderer.setSize(600, 800);
    });

    return () => {
      window.removeEventListener('resize', () => {});
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: '600px', height: '800px', position: 'relative', overflow: 'hidden' }}
    />
  );
}
