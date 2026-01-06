precision mediump float;

uniform float uTime;
varying vec3 vColor;
varying vec3 vNormal;

void main() {

    float noise = snoise(position * 20. + uTime / 2.0);

    vec3 newPosition = position * (noise + 0.5);

    vec4 modelViewPosition = modelViewMatrix * vec4(newPosition, 1.0);

    vColor = hsv2rgb(vec3(noise * 0.1 + 0.03, 0.8, 0.8));
    vNormal = normal;

    gl_Position = projectionMatrix * modelViewPosition;
}