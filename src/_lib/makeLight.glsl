vec3 makeLight(vec3 initialLight, vec3 normal, vec3 lightDirection){
    vec3 light = vec3(0.);

    vec3 normalizedLightDirection = normalize(lightDirection);

    light += dot(normalizedLightDirection, normal);

    return light + initialLight;
}   