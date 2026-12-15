"use client";

import { RefObject, useEffect, useRef } from "react";
import * as THREE from "three";

interface Extinguisher3DProps {
  isSprayed: boolean;
  heroRef: RefObject<HTMLElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  headlineRef: RefObject<HTMLDivElement | null>;
}

function createPowderTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.45, "rgba(241, 245, 249, 0.85)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function Extinguisher3D({
  isSprayed,
  heroRef,
  stageRef,
  headlineRef,
}: Extinguisher3DProps) {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const isSprayedRef = useRef(isSprayed);

  useEffect(() => {
    isSprayedRef.current = isSprayed;
  }, [isSprayed]);

  useEffect(() => {
    const heroEl = heroRef.current;
    const stageEl = stageRef.current;
    const hostEl = canvasHostRef.current;
    if (!heroEl || !stageEl || !hostEl) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    const camZ = 7.2;
    camera.position.set(0, 0, camZ);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    hostEl.innerHTML = "";
    hostEl.appendChild(renderer.domElement);

    // Studio Lighting matching reference look
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(4.5, 6, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    fillLight.position.set(-5, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xef4444, 0.6);
    rimLight.position.set(-3, -2, -4);
    scene.add(rimLight);

    // Extinguisher matching reference image (smooth coral-red tank, charcoal base, brass collar, brushed silver valve/handles, right-side curved hose)
    const extinguisherGroup = new THREE.Group();
    scene.add(extinguisherGroup);

    const redBodyMat = new THREE.MeshStandardMaterial({
      color: 0xf03d2a,
      metalness: 0.14,
      roughness: 0.24,
    });
    const baseRubberMat = new THREE.MeshStandardMaterial({
      color: 0x374151,
      metalness: 0.12,
      roughness: 0.65,
    });
    const hoseMat = new THREE.MeshStandardMaterial({
      color: 0x2a2f3a,
      metalness: 0.08,
      roughness: 0.72,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.78,
      roughness: 0.26,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.75,
      roughness: 0.24,
    });

    // 1. Body cylinder + smooth dome (no white band)
    const bodyGeo = new THREE.CylinderGeometry(0.66, 0.66, 1.65, 40);
    const bodyMesh = new THREE.Mesh(bodyGeo, redBodyMat);
    bodyMesh.position.y = -0.1;
    extinguisherGroup.add(bodyMesh);

    const domeGeo = new THREE.SphereGeometry(
      0.66,
      40,
      20,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2
    );
    const domeMesh = new THREE.Mesh(domeGeo, redBodyMat);
    domeMesh.position.y = 0.725;
    extinguisherGroup.add(domeMesh);

    // 2. Charcoal Base Boot
    const baseBootGeo = new THREE.CylinderGeometry(0.68, 0.71, 0.2, 40);
    const baseBoot = new THREE.Mesh(baseBootGeo, baseRubberMat);
    baseBoot.position.y = -0.96;
    extinguisherGroup.add(baseBoot);

    // 3. Brass Collar
    const collarGeo = new THREE.CylinderGeometry(0.18, 0.21, 0.22, 24);
    const collarMesh = new THREE.Mesh(collarGeo, brassMat);
    collarMesh.position.y = 1.42;
    extinguisherGroup.add(collarMesh);

    // 4. Brushed Silver Valve Block
    const valveGeo = new THREE.BoxGeometry(0.32, 0.28, 0.24);
    const valveMesh = new THREE.Mesh(valveGeo, silverMat);
    valveMesh.position.y = 1.64;
    extinguisherGroup.add(valveMesh);

    // 5. Dual Silver Handles extending left (matching reference silhouette)
    const lowerHandleGeo = new THREE.BoxGeometry(0.56, 0.065, 0.09);
    const lowerHandle = new THREE.Mesh(lowerHandleGeo, silverMat);
    lowerHandle.position.set(-0.26, 1.6, 0);
    lowerHandle.rotation.z = 0.14;
    extinguisherGroup.add(lowerHandle);

    const upperLeverPivot = new THREE.Group();
    upperLeverPivot.position.set(-0.04, 1.76, 0);
    const upperLeverGeo = new THREE.BoxGeometry(0.6, 0.065, 0.09);
    const upperLever = new THREE.Mesh(upperLeverGeo, silverMat);
    upperLever.position.set(-0.24, 0.08, 0);
    upperLever.rotation.z = -0.26;
    upperLeverPivot.add(upperLever);
    extinguisherGroup.add(upperLeverPivot);

    // 6. Hose & Nozzle extending right from valve block (matching reference)
    const hosePivot = new THREE.Group();
    hosePivot.position.set(0.15, 1.65, 0);
    extinguisherGroup.add(hosePivot);

    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.42, 0.02, 0.04),
      new THREE.Vector3(0.66, -0.45, 0.08),
      new THREE.Vector3(0.7, -1.18, 0.06),
    ]);
    const hoseGeo = new THREE.TubeGeometry(hoseCurve, 32, 0.06, 14, false);
    const hoseMesh = new THREE.Mesh(hoseGeo, hoseMat);
    hosePivot.add(hoseMesh);

    const nozzleTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.1, 0.22, 18),
      hoseMat
    );
    nozzleTip.position.set(0.7, -1.24, 0.06);
    hosePivot.add(nozzleTip);

    // 7. Continuous Full-Hero White Powder Spray Particles
    const particleCount = 280;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const lifetimes = new Float32Array(particleCount);

    let nozzleWorld = new THREE.Vector3(1.5, 0, 0.3);
    let sprayDirWorld = new THREE.Vector3(-1, 0.15, 0);
    let heroWorldW = 10;
    let heroWorldH = 6;

    function syncStagePlacement() {
      if (!heroEl || !stageEl) return;
      const heroRect = heroEl.getBoundingClientRect();
      const stageRect = stageEl.getBoundingClientRect();
      const w = Math.max(heroRect.width, 300);
      const h = Math.max(heroRect.height, 360);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const visH = 2 * camZ * Math.tan((36 * Math.PI) / 360);
      const visW = visH * (w / h);
      heroWorldW = visW;
      heroWorldH = visH;

      const stageCenterX = stageRect.left + stageRect.width / 2;
      const stageCenterY = stageRect.top + stageRect.height / 2;
      const heroCenterX = heroRect.left + heroRect.width / 2;
      const heroCenterY = heroRect.top + heroRect.height / 2;

      const nx = (stageCenterX - heroCenterX) / w;
      const ny = -(stageCenterY - heroCenterY) / h;

      extinguisherGroup.position.set(nx * visW, ny * visH - 0.18, 0);

      const scaleFactor = Math.min(1, Math.max(0.68, (stageRect.height / 360) * 0.96));
      extinguisherGroup.scale.setScalar(scaleFactor);

      // Compute spray direction from extinguisher toward headline center
      const headEl = headlineRef.current;
      if (headEl) {
        const headRect = headEl.getBoundingClientRect();
        const headCenterX = headRect.left + headRect.width * 0.45;
        const headCenterY = headRect.top + headRect.height * 0.5;
        const hnx = (headCenterX - heroCenterX) / w;
        const hny = -(headCenterY - heroCenterY) / h;
        const targetVec = new THREE.Vector3(hnx * visW, hny * visH, 0.2);
        sprayDirWorld = targetVec.sub(extinguisherGroup.position).normalize();
      } else {
        sprayDirWorld = new THREE.Vector3(-1, 0.1, 0).normalize();
      }
    }

    function resetParticle(i: number, initialSeed = false) {
      positions[i * 3] = nozzleWorld.x + (Math.random() - 0.5) * 0.14;
      positions[i * 3 + 1] = nozzleWorld.y + (Math.random() - 0.5) * 0.14;
      positions[i * 3 + 2] = nozzleWorld.z + (Math.random() - 0.5) * 0.14;

      const speed = 4.2 + Math.random() * Math.max(3.5, heroWorldW * 0.65);
      const spread = 1.65;
      velocities[i * 3] =
        sprayDirWorld.x * speed + (Math.random() - 0.5) * spread;
      velocities[i * 3 + 1] =
        sprayDirWorld.y * speed + (Math.random() - 0.5) * (spread * 0.95);
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 1.4;

      lifetimes[i] = initialSeed ? Math.random() : 0;
      if (initialSeed) {
        const advance = lifetimes[i] * 0.9;
        positions[i * 3] += velocities[i * 3] * advance;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * advance;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * advance;
      }
    }

    syncStagePlacement();
    for (let i = 0; i < particleCount; i++) {
      resetParticle(i, true);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const powderTex = createPowderTexture();
    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: powderTex,
      size: Math.max(0.75, heroWorldH * 0.16),
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const powderPoints = new THREE.Points(particleGeo, particleMat);
    scene.add(powderPoints);

    let animId = 0;
    let lastTime = performance.now();
    let sprayBlend = 0;
    let wasSpraying = false;

    function animate(now: number) {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const spraying = isSprayedRef.current;
      if (spraying && !wasSpraying) {
        syncStagePlacement();
        nozzleTip.getWorldPosition(nozzleWorld);
        for (let i = 0; i < particleCount; i++) {
          resetParticle(i, false);
          lifetimes[i] = Math.random() * 0.35;
        }
      }
      wasSpraying = spraying;

      const targetBlend = spraying ? 1 : 0;
      sprayBlend += (targetBlend - sprayBlend) * Math.min(1, dt * 6.5);

      if (spraying) {
        // Turn extinguisher so the right-side hose faces toward the headline on the left
        const aimYaw = Math.PI * 0.86;
        extinguisherGroup.rotation.y +=
          (aimYaw - extinguisherGroup.rotation.y) * Math.min(1, dt * 6);
      } else {
        extinguisherGroup.rotation.y += dt * 0.48;
        if (extinguisherGroup.rotation.y > Math.PI * 2) {
          extinguisherGroup.rotation.y -= Math.PI * 2;
        }
      }

      // Lift hose slightly outward & press squeeze handle
      hosePivot.rotation.z = 1.05 * sprayBlend;
      upperLever.rotation.z = -0.26 + 0.22 * sprayBlend;

      nozzleTip.getWorldPosition(nozzleWorld);
      particleMat.opacity = spraying
        ? Math.min(0.88, sprayBlend * 0.95)
        : Math.max(0, sprayBlend * 0.55);

      if (sprayBlend > 0.06) {
        const posAttr = particleGeo.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          lifetimes[i] += dt * 0.85;
          if (lifetimes[i] >= 1) {
            if (spraying) {
              resetParticle(i, false);
            }
          } else {
            positions[i * 3] += velocities[i * 3] * dt;
            positions[i * 3 + 1] += velocities[i * 3 + 1] * dt;
            positions[i * 3 + 2] += velocities[i * 3 + 2] * dt;
          }
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    }

    animId = requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver(() => {
      syncStagePlacement();
    });
    resizeObserver.observe(heroEl);
    resizeObserver.observe(stageEl);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      particleGeo.dispose();
      particleMat.dispose();
      powderTex.dispose();
      bodyGeo.dispose();
      domeGeo.dispose();
      baseBootGeo.dispose();
      collarGeo.dispose();
      valveGeo.dispose();
      lowerHandleGeo.dispose();
      upperLeverGeo.dispose();
      hoseGeo.dispose();
      nozzleTip.geometry.dispose();
      redBodyMat.dispose();
      baseRubberMat.dispose();
      hoseMat.dispose();
      brassMat.dispose();
      silverMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === hostEl) {
        hostEl.removeChild(renderer.domElement);
      }
    };
  }, [heroRef, stageRef, headlineRef]);

  return (
    <div
      ref={canvasHostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
