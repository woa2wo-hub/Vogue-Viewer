import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

interface IntroPageProps {
  isDark?: boolean;
}

export function IntroPage({ isDark = false }: IntroPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Load GLB model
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

    // Load HDR environment
    const rgbeLoader = new RGBELoader();
    rgbeLoader.load('/hdri.hdr', (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
    });

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (vogueModel && scene.environment) {
        vogueModel.rotation.y += (mouseX * 0.5 - vogueModel.rotation.y) * 0.05;
        vogueModel.rotation.x += (-mouseY * 0.3 - vogueModel.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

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
