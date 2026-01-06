varying vec3 vColor;
varying vec3 vNormal;

void main() {

    gl_FragColor = vec4(vColor, 1.0);

    vec3 topColor = vec3(1.0, 1.0, 0.547);
    vec3 bottomColor = vec3(0.562, 0.275, 0.111);

    vec3 lightDirection = vec3(0.0, -1.0, -1.0);

    vec3 light = makeLight(vec3(0.0), vNormal, lightDirection);
    vec3 mixedColor = mix(topColor, bottomColor, light);


    gl_FragColor = vec4(mixedColor * vColor, 1.0);
}