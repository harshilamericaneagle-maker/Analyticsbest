"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type PaymentEvolutionHighwaySceneProps = {
  progressRef: React.RefObject<number>;
};

export function PaymentEvolutionHighwayScene({ progressRef }: PaymentEvolutionHighwaySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8fafc, 0.03);

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
    camera.position.set(0, 5.5, 11);
    camera.lookAt(0, 1, -5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xf8fafc, 1);
    container.appendChild(renderer.domElement);

    const highwayGroup = new THREE.Group();
    scene.add(highwayGroup);

    const roadGeo = new THREE.PlaneGeometry(12, 160);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0.05 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.z = -60;
    highwayGroup.add(road);

    const createRail = (xPos: number, color: number) => {
      const railGeo = new THREE.BoxGeometry(0.08, 0.08, 160);
      const railMat = new THREE.MeshBasicMaterial({ color });
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(xPos, 0.04, -60);
      return rail;
    };
    highwayGroup.add(createRail(-6, 0x7c3aed), createRail(6, 0xc084fc));

    const dashes: THREE.Mesh[] = [];
    const dashGeo = new THREE.PlaneGeometry(0.12, 2.5);
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xd1d5db });

    for (let i = 0; i < 40; i++) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.01, -i * 4.5);
      highwayGroup.add(dash);
      dashes.push(dash);
    }

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const dirLight = new THREE.DirectionalLight(0xfff5ff, 0.8);
    dirLight.position.set(4, 12, 6);
    scene.add(dirLight);

    let currentScroll = 0;
    const clock = new THREE.Clock();
    let frameId = 0;

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };

    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const targetScroll = progressRef.current ?? 0;

      currentScroll += (targetScroll - currentScroll) * 0.07;
      highwayGroup.position.z = currentScroll * 95;

      dashes.forEach((dash) => {
        const worldZ = dash.position.z + highwayGroup.position.z;
        if (worldZ > 12) dash.position.z -= 160;
      });

      const time = clock.getElapsedTime();
      camera.position.y = 5.5 + Math.sin(time * 1.2) * 0.1;
      camera.position.x = Math.cos(time * 0.6) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      roadGeo.dispose();
      roadMat.dispose();
      dashGeo.dispose();
      dashMat.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [progressRef]);

  return <div ref={containerRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}
