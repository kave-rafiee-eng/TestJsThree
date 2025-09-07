
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// ایجاد صحنه
const scene = new THREE.Scene();

// ایجاد دوربین
const camera = new THREE.PerspectiveCamera(
  90, window.innerWidth / window.innerHeight, 0.1, 1000
);

// ایجاد رندر
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ساخت یک مکعب سبز
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00ffff });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// موقعیت دوربین
camera.position.set(5,5,5);

// --- OrbitControls ---

const controls = new OrbitControls( camera, renderer.domElement );
controls.enableDamping = true; // حرکت نرم و طبیعی
controls.dampingFactor = 0.05;
controls.screenSpacePanning = false;
controls.maxDistance = 50;    // حداکثر فاصله زوم
controls.minDistance = 2;     // حداقل فاصله زوم

// حلقه انیمیشن
function animate() {
    requestAnimationFrame(animate);

    // چرخش مکعب
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    //controls.update();
    renderer.render(scene, camera);
}
animate();

// برای تغییر سایز صفحه
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
