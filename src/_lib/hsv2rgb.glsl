vec3 hsv2rgb(vec3 c){

    vec4 k = vec4(1.0, 2.0 / 3., 1./3., 3.);
    vec3 p = abs(fract(c.xxx + k.xyz) * 6. - k.www);

    return c.z * mix(k.xxx, clamp(p - k.xxx, 0.0, 1.0), c.y);

}