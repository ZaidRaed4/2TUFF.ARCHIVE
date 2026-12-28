import * as THREE from 'three'

export function plasticMaterial({ color, opacity, edgeOpacity, roughness }, side) {
  const material = new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    clearcoat: 0.5,
    clearcoatRoughness: 0.3,
    transparent: true,
    opacity,
    depthWrite: false,
    side,
  })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.edgeOpacity = { value: edgeOpacity }
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float edgeOpacity;')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        float facing = abs(dot(normalize(vViewPosition), normal));
        diffuseColor.a = mix(diffuseColor.a, edgeOpacity, pow(1.0 - facing, 2.0));`,
      )
  }
  return material
}

export const lineMaterial = (color, opacity) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.5, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide })
