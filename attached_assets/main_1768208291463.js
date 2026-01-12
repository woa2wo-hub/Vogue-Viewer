
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// 1. 장면(Scene) 생성
const scene = new THREE.Scene();

// 2. 카메라(Camera) 설정
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// 3. 렌더러(Renderer) 설정
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

renderer.toneMapping = THREE.ACESFilmicToneMapping; // 블렌더와 가장 유사한 톤
renderer.toneMappingExposure = 1.5; // 전체적인 밝기 (HDR이 너무 눈부시면 이 값을 낮추세요)
renderer.outputColorSpace = THREE.SRGBColorSpace;

// 4. 조명(Light) 추가 - 크롬은 조명이 중요합니다!
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 100);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// 5. GLB 모델 불러오기
const loader = new GLTFLoader();
let vogueModel;

loader.load('./VOGUE.glb', (gltf) => {
    vogueModel = gltf.scene;
    
    // 모델의 크기나 위치 조절
    vogueModel.scale.set(1, 1, 1); 
    vogueModel.position.set(0, 0, 0);
    
    // 크롬 질감 강제 적용 (블렌더 설정이 안 넘어왔을 경우 대비)
  vogueModel.traverse((child) => {
    if (child.isMesh) {
        child.material.color.set(0xffffff); 
        child.material.metalness = 1.0;
        child.material.roughness = 0.02;

        // 무지개 반사광 효과 (Opal/Oil 느낌)
        child.material.iridescence = 1.0; // 효과 강도
        child.material.iridescenceIOR = 1.8; // 굴절률 (색상 변화 폭)
        child.material.iridescenceThicknessRange = [100, 400]; // 색상의 층 두께
        
    }
});
    
    scene.add(vogueModel);
}, undefined, (error) => {
    console.error('모델 로드 중 오류 발생:', error);
});

// 6. 마우스 움직임 감지
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (event) => {
    // 마우스 좌표를 -1 ~ 1 사이로 변환
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// 7. 애니메이션 루프
function animate() {
    requestAnimationFrame(animate);

    if (vogueModel && scene.environment) {
        scene.environment.rotation = mouseX * 0.2;
        // 부드럽게 회전 (마우스 위치로 서서히 이동)
        vogueModel.rotation.y += (mouseX * 0.5 - vogueModel.rotation.y) * 0.05;
        vogueModel.rotation.x += (-mouseY * 0.3 - vogueModel.rotation.x) * 0.05;
    }

    renderer.render(scene, camera);
}

animate();

// 창 크기 조절 대응
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});



// 1. 텍스트 로더 생성
// HDR 환경광 설정
const rgbeLoader = new RGBELoader();
// .hdr 혹은 .exr 파일을 여기에 넣으세요
rgbeLoader.load('./hdri.hdr', function (texture) {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.rotation = Math.PI / 7; // 90도 회전
    
    // 장면(Scene) 전체의 환경광으로 설정
    scene.environment = texture; 
    
    // (선택) 배경도 HDR 이미지로 채우고 싶다면 아래 주석을 해제하세요
    // scene.background = texture; 

    console.log('HDR 환경광 로드 완료!');
});
