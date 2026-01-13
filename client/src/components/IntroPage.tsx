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
  const [loadingProgress, setLoadingProgress] = useState(0);
  const hasTransitionedRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);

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
      startTimeRef.current = Date.now();
    }, undefined, (error) => {
      console.error('Model load error:', error);
    });

    const rgbeLoader = new RGBELoader();
    rgbeLoader.load('/hdri.hdr', (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
    });

    const easeInOutQuint = (t: number) => {
      return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
    };

    const ROTATION_DURATION = 4000;
    const TOTAL_DURATION = 9000;

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (vogueModel && scene.environment && startTimeRef.current) {
        const elapsed = Date.now() - startTimeRef.current;
        
        const rotationCycle = (elapsed % ROTATION_DURATION) / ROTATION_DURATION;
        const easedRotation = easeInOutQuint(rotationCycle);
        vogueModel.rotation.y = easedRotation * Math.PI * 2;
        
        const progress = Math.min(elapsed / TOTAL_DURATION, 1);
        setLoadingProgress(progress * 100);
        
        if (progress >= 0.95 && !isFadingOut) {
          setIsFadingOut(true);
        }
        
        if (elapsed >= TOTAL_DURATION && !hasTransitionedRef.current) {
          hasTransitionedRef.current = true;
          onTransition?.();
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
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onTransition, isFadingOut]);

  return (
    <div 
      className={`relative w-full h-full ${isDark ? 'bg-black' : 'bg-white'} transition-opacity duration-700 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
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
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48">
          <div className={`h-[1px] w-full ${isDark ? 'bg-white/20' : 'bg-black/20'}`}>
            <div 
              className={`h-full ${isDark ? 'bg-white' : 'bg-black'} transition-all duration-100 ease-linear`}
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
