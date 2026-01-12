import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

interface IntroPageProps {
  isDark?: boolean;
  onTransition?: () => void;
}

export function IntroPage({ isDark = false, onTransition }: IntroPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const spinSpeedRef = useRef(0);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const loader = new GLTFLoader();
    let vogueModel: THREE.Group | null = null;

    loader.load('/VOGUE.glb', (gltf) => {
      vogueModel = gltf.scene;
      vogueModel.scale.set(1, 1, 1);
      vogueModel.position.set(0, 0, 0);

      vogueModel.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const physicalMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 1.0,
            roughness: 0.02,
            iridescence: 1.0,
            iridescenceIOR: 1.8,
            iridescenceThicknessRange: [100, 400],
          });
          mesh.material = physicalMaterial;
        }
      });

      scene.add(vogueModel);
      setIsLoaded(true);
    }, undefined, (error) => {
      console.error('Model load error:', error);
    });

    const rgbeLoader = new RGBELoader();
    rgbeLoader.load('/hdri.hdr', (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
    });

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Scroll handler for spin effect
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioningRef.current) return;
      e.preventDefault();
      e.stopPropagation();
      
      // Add spin speed based on scroll
      spinSpeedRef.current += e.deltaY * 0.002;
      
      // If spinning fast enough, trigger transition
      if (Math.abs(spinSpeedRef.current) > 0.3) {
        isTransitioningRef.current = true;
        // Continue spinning for a moment then transition
        setTimeout(() => {
          onTransition?.();
        }, 800);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (vogueModel && scene.environment) {
        // Apply spin from scroll
        vogueModel.rotation.y += spinSpeedRef.current;
        
        // Apply mouse influence (reduced when spinning)
        if (Math.abs(spinSpeedRef.current) < 0.1) {
          vogueModel.rotation.y += (mouseX * 0.5 - vogueModel.rotation.y) * 0.02;
          vogueModel.rotation.x += (-mouseY * 0.3 - vogueModel.rotation.x) * 0.05;
        }
        
        // Gradually slow down spin
        spinSpeedRef.current *= 0.98;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('wheel', handleWheel);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onTransition]);

  return (
    <div 
      className={`relative w-full h-full ${isDark ? 'bg-black' : 'bg-white'}`}
      data-testid="intro-page"
    >
      <div ref={containerRef} className="absolute inset-0" />
      
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`text-2xl font-display tracking-[0.3em] ${isDark ? 'text-white' : 'text-black'}`}>
            LOADING...
          </div>
        </div>
      )}
    </div>
  );
}
