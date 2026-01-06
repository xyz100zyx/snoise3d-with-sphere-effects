uniform float uTime;
varying vec2 vUv;

void main(){
    vUv = uv;

    vec3 customPosition = position;

    customPosition.y += 0.1 * (sin(customPosition.y * 5.0 + uTime) * 0.5 + 0.5);
    customPosition.z += 0.05 * (sin(customPosition.y * 10.0 + uTime) * 0.5 + 0.5);

    vec4 modelViewPosition = modelViewMatrix * vec4(customPosition, 1.);

    gl_PointSize = 3. * (1. / -modelViewPosition.z);
    gl_Position = projectionMatrix * modelViewPosition;
}