import * as THREE from "../js/three.module.js";
export default function ESC01({x, y, z}) {

    

// ESFERA DE NIEVE 

// Base 
var geometryBase1 = new THREE.CylinderGeometry(3.5, 3.8, 0.6, 64);
var materialMaderaOscura = new THREE.MeshLambertMaterial({
    color: 0x77181e, 
    roughness: 0.9
});
var meshBase1 = new THREE.Mesh(geometryBase1, materialMaderaOscura);
meshBase1.position.set(0, 0.3, 0);
meshBase1.castShadow = true;
meshBase1.receiveShadow = true;
//scene.add(meshBase1);

// Base Cuerpo Central
var geometryBase2 = new THREE.CylinderGeometry(3.2, 3.5, 1.5, 64);
var meshBase2 = new THREE.Mesh(geometryBase2, materialMaderaOscura);
meshBase2.position.set(0, 1.35, 0);
meshBase2.castShadow = true;
meshBase2.receiveShadow = true;
//scene.add(meshBase2);

//  Anillo
var geometryAnillo = new THREE.TorusGeometry(3.35, 0.15, 16, 64);
var materialDorado = new THREE.MeshLambertMaterial({
    color: 0xD4AF37, 
    roughness: 0.3
});
var meshAnillo = new THREE.Mesh(geometryAnillo, materialDorado);
meshAnillo.position.set(0, 1.35, 0);
meshAnillo.rotation.set(Math.PI / 2, 0, 0);
meshAnillo.castShadow = true;
//scene.add(meshAnillo);

//Base  Superior 
var geometryBase3 = new THREE.CylinderGeometry(3.4, 3.2, 0.5, 64);
var meshBase3 = new THREE.Mesh(geometryBase3, materialMaderaOscura);
meshBase3.position.set(0, 2.3, 0);
meshBase3.castShadow = true;
meshBase3.receiveShadow = true;
//scene.add(meshBase3);

//  Cristal de la esfera
var geometryCristal = new THREE.SphereGeometry(4, 64, 64);
var materialCristal = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide
});

var meshCristal = new THREE.Mesh(geometryCristal, materialCristal);
meshCristal.position.set(0, 5.9, 0);
//scene.add(meshCristal);

//  Botón 
var geometryBoton = new THREE.CylinderGeometry(0.2, 0.3, 0.3, 32);
var meshBoton = new THREE.Mesh(geometryBoton, materialDorado);
meshBoton.position.set(0, 1.35, 3.4); 
meshBoton.rotation.set(Math.PI / 2, 0, 0); 
meshBoton.castShadow = true;
meshBoton.receiveShadow = true;
//scene.add(meshBoton);

// nieve 
var geometrySueloNieve = new THREE.CylinderGeometry(2.7, 1.1, 1.2, 64);
var materialNieve = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    roughness: 0.9
});
var meshSueloNieve = new THREE.Mesh(geometrySueloNieve, materialNieve);
meshSueloNieve.position.set(0, 2.45, 0); 
meshSueloNieve.castShadow = true;
meshSueloNieve.receiveShadow = true;
//scene.add(meshSueloNieve);


const ESC01 = new THREE.Group();
ESC01.add(meshAnillo,meshBase1,meshBase2,meshBase3,meshBoton,meshCristal,meshSueloNieve);
ESC01.position.set(x,y,z);

return ESC01;
}
