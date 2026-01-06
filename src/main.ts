import "./style.css";
import * as THREE from "three";
import vertexShader from "./vertex.glsl?raw";
import fragmentShader from "./fragment.glsl?raw";
import particlesVertexShader from "./particles-vertex.glsl?raw";
import particlesFragmentShader from "./particles-fragment.glsl?raw";
import simplexNoiseShader from "./_lib/simplex-noise-3d.glsl?raw";
import hsv2rgbShader from "./_lib/hsv2rgb.glsl?raw";
import makeLightShader from "./_lib/makeLight.glsl?raw";
import { concatShaders } from "./_lib/conctatShaders";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { createSpherePointsGeometry } from "./_lib/createSpherePointsGeometry";

document.addEventListener("DOMContentLoaded", async () => {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 2.4;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  const sphereGeometry = new THREE.SphereGeometry(1, 462, 462);
  const sphereMaterial = new THREE.ShaderMaterial({
    vertexShader: concatShaders([
      simplexNoiseShader,
      hsv2rgbShader,
      vertexShader,
    ]),
    fragmentShader: concatShaders([makeLightShader, fragmentShader]),
    uniforms: {
      uTime: { value: 0 },
    },
  });

  const mesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
  mesh.position.z = 0;
  mesh.position.x = 0;
  mesh.position.y = 0;
  scene.add(mesh);

  const particlesGeometry = createSpherePointsGeometry(10_000);
  const particlesMaterial = new THREE.ShaderMaterial({
    vertexShader: particlesVertexShader,
    fragmentShader: particlesFragmentShader,
    uniforms: {
      uTime: { value: 0 },
    },
  });
  const particlesSphereMesh = new THREE.Points(
    particlesGeometry,
    particlesMaterial
  );
  particlesSphereMesh.position.set(0, 0, 0);

  scene.add(particlesSphereMesh);

  const orbitControls = new OrbitControls(camera, renderer.domElement);

  function animate() {
    requestAnimationFrame(animate);

    sphereMaterial.uniforms.uTime.value += 0.01;
    particlesMaterial.uniforms.uTime.value += 0.04;

    orbitControls.update();

    renderer.render(scene, camera);
  }

  animate();
});
