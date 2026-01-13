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
  const [isFadingOut, setIsFadingOut] = useState(false);
  const isAnimatingRef = useRef(false);
  const hasTransitionedRef = useRef(false);
  const transitionProgressRef = useRef(0);
  const targetRotationRef = useRef(0);
  const startRotationRef = useRef(0);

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
    
    // Target position (bottom right, matching hero page logo position)
    const targetX = 3.5;
    const targetY = -2.5;
    const targetScale = 1.2;

    loader.load('/VOGUE.glb', (gltf) => {
      vogueModel = gltf.scene;
      vogueModel.scale.set(1.6, 1.6, 1.6);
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
      if (isAnimatingRef.current) return;
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Click handler to trigger transition
    const handleClick = () => {
      if (isAnimatingRef.current || !vogueModel) return;
      isAnimatingRef.current = true;
      transitionProgressRef.current = 0;
      startRotationRef.current = vogueModel.rotation.y;
      targetRotationRef.current = startRotationRef.current + Math.PI * 2; // One full rotation
    };

    container.addEventListener('click', handleClick);

    // Easing function for smooth animation
    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (vogueModel && scene.environment) {
        if (isAnimatingRef.current) {
          // Animate transition
          transitionProgressRef.current += 0.012; // Smooth transition speed
          const progress = Math.min(transitionProgressRef.current, 1);
          const easedProgress = easeInOutCubic(progress);
          
          // Rotate one full turn
          vogueModel.rotation.y = startRotationRef.current + (Math.PI * 2) * easedProgress;
          
          // Move to target position
          vogueModel.position.x = targetX * easedProgress;
          vogueModel.position.y = targetY * easedProgress;
          
          // Scale down
          const scale = 1 - (1 - targetScale) * easedProgress;
          vogueModel.scale.set(scale, scale, scale);
          
          // Start fade out at 70% progress
          if (progress >= 0.7 && !isFadingOut) {
            setIsFadingOut(true);
          }
          
          // Animation complete - transition to page 2 (only once)
          if (progress >= 1 && !hasTransitionedRef.current) {
            hasTransitionedRef.current = true;
            setTimeout(() => {
              onTransition?.();
            }, 300);
          }
        } else {
          // Normal mouse follow behavior
          vogueModel.rotation.y += (mouseX * 0.5 - vogueModel.rotation.y) * 0.05;
          vogueModel.rotation.x += (-mouseY * 0.3 - vogueModel.rotation.x) * 0.05;
        }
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
      container.removeEventListener('click', handleClick);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onTransition, isFadingOut]);

  return (
    <div 
      className={`relative w-full h-full ${isDark ? 'bg-black' : 'bg-white'} cursor-pointer transition-opacity duration-500 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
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
      
      {isLoaded && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-pulse">
          <span className={`text-[0.5rem] tracking-[0.3em] uppercase ${isDark ? 'text-white/60' : 'text-black/60'}`}>
            click
          </span>
        </div>
      )}
    </div>
  );
}
