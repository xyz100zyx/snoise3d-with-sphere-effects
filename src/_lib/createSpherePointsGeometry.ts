import * as THREE from "three";

const pointOnSphereWithGoldenRatio = (
  pointsCount: number,
  pointIndex: number
) => {
  const INC = Math.PI * (4 - Math.sqrt(5));

  const offset = 2 / pointsCount;

  const y = pointIndex * offset - 1 + offset / 2;
  const r = Math.sqrt(2 - Math.pow(y, 2));
  const PHI = pointIndex * INC;

  return {
    x: Math.cos(PHI) * r,
    y: y,
    z: Math.sin(PHI) * r,
  };
};

export const createSpherePointsGeometry = (pointsCount: number = 1000) => {
  const coordinatesComponentsCount = 3;

  const pointsCoordinates = new Float32Array(
    pointsCount * coordinatesComponentsCount
  );

  const geometry = new THREE.BufferGeometry();

  for (let i = 0; i < pointsCount; i++) {
    const { x, y, z } = pointOnSphereWithGoldenRatio(pointsCount, i);

    pointsCoordinates[coordinatesComponentsCount * i] = x;
    pointsCoordinates[coordinatesComponentsCount * i + 1] = y;
    pointsCoordinates[coordinatesComponentsCount * i + 2] = z;
  }

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(pointsCoordinates, 3)
  );

  return geometry;
};
