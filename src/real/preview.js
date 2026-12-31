// 첫 조명이 계산되면 같은 메시와 카메라에 평균 색을 입혀 그린다.
// 반사와 정밀 재질이 준비될 때까지 선택·이동으로 생기는 새 메시에도 적용한다.
import * as THREE from 'three';
import { LIFT, YARN } from './kit.js';

export function preview(scene, renderer, camera, carpet, previews) {
  const originals = [];
  scene.traverseVisible((mesh) => {
    if (!mesh.geometry?.attributes.bake) return;
    const mat = mesh.material;
    originals.push([mesh, mat]);
    if (!previews.has(mat)) previews.set(mat, new THREE.ShaderMaterial({
      transparent: mat.transparent,
      uniforms: { emissive: { value: mat.emissive }, alpha: { value: 1 }, lift: LIFT, tint: { value: new THREE.Color().fromArray(mat.userData.tint) } },
      vertexShader: `
        attribute vec4 bake, tone;
        uniform vec3 tint, emissive;
        uniform float lift;
        varying vec3 light;
        void main() {
          vec4 b = max(bake, 0.);
          float contact = 1. - .42 * pow(1. - clamp(b.a, 0., 1.), 2.);
          light = emissive + tint * tone.rgb * tone.rgb * ((b.rgb + lift * exp(-3. * b.g)) * contact / 3.14159 + .025);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        varying vec3 light;
        uniform float alpha;
        void main() {
          gl_FragColor = vec4(light, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    mesh.material = previews.get(mat);
    const u = mesh.material.uniforms;
    u.alpha.value = mat.opacity;
    if (mat === carpet) {
      const { x, y, z } = YARN.dark.value, light = YARN.light.value;
      u.tint.value.setRGB(((x + light.x) / 2) ** 2.2, ((y + light.y) / 2) ** 2.2, ((z + light.z) / 2) ** 2.2);
    }
  });
  try { renderer.render(scene, camera); }
  finally { for (const [mesh, mat] of originals) mesh.material = mat; }
}
