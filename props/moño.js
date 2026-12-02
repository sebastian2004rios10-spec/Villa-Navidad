import * as THREE from "../js/three.module.js";
export default function ESC04({x, y, z}) {


// MOÑO DECORATIVO (Rojo)

// 1. Centro del moño (Nudo)
var geoCentroMono = new THREE.SphereGeometry(0.10, 16, 16);
var matCentroMono = new THREE.MeshLambertMaterial({ 
    color: 0xD32F2F, 
    roughness: 0.5 });
var meshCentroMono = new THREE.Mesh(geoCentroMono, matCentroMono);
meshCentroMono.position.set(0, 1.8, 1.85); 
meshCentroMono.castShadow = true;
//scene.add(meshCentroMono);

// 2. Oreja Izquierda (Cono apuntando al centro)
var geoOrejaIzqMono = new THREE.ConeGeometry(0.2, 0.4, 16);
var matOrejaIzqMono = new THREE.MeshLambertMaterial({ 
    color: 0xD32F2F, 
    roughness: 0.5 });
var meshOrejaIzqMono = new THREE.Mesh(geoOrejaIzqMono, matOrejaIzqMono);
meshOrejaIzqMono.position.set(-0.25, 1.8, 1.85);
meshOrejaIzqMono.rotation.set(0, 0, -Math.PI / 2); 
meshOrejaIzqMono.castShadow = true;
//scene.add(meshOrejaIzqMono);

// 3. Oreja Derecha (Cono apuntando al centro)
var geoOrejaDerMono = new THREE.ConeGeometry(0.2, 0.4, 16);
var matOrejaDerMono = new THREE.MeshLambertMaterial({ 
    color: 0xD32F2F, 
    roughness: 0.5 });
var meshOrejaDerMono = new THREE.Mesh(geoOrejaDerMono, matOrejaDerMono);
meshOrejaDerMono.position.set(0.25, 1.8, 1.85);
meshOrejaDerMono.rotation.set(0, 0, Math.PI / 2); 
meshOrejaDerMono.castShadow = true;
//scene.add(meshOrejaDerMono);

// 4. Cinta Izquierda (Colgando)
var geoCintaIzqMono = new THREE.BoxGeometry(0.1, 0.5, 0.05);
var matCintaIzqMono = new THREE.MeshLambertMaterial({ 
    color: 0xD32F2F, 
    roughness: 0.5 });
var meshCintaIzqMono = new THREE.Mesh(geoCintaIzqMono, matCintaIzqMono);
meshCintaIzqMono.position.set(-0.15, 1.5, 1.82);
meshCintaIzqMono.rotation.set(0, 0, -Math.PI / 8); 
meshCintaIzqMono.castShadow = true;
//scene.add(meshCintaIzqMono);

// 5. Cinta Derecha (Colgando)
var geoCintaDerMono = new THREE.BoxGeometry(0.1, 0.5, 0.05);
var matCintaDerMono = new THREE.MeshLambertMaterial({ 
    color: 0xD32F2F, 
    roughness: 0.5 });
var meshCintaDerMono = new THREE.Mesh(geoCintaDerMono, matCintaDerMono);
meshCintaDerMono.position.set(0.15, 1.5, 1.82);
meshCintaDerMono.rotation.set(0, 0, Math.PI / 8); 
meshCintaDerMono.castShadow = true;
//scene.add(meshCintaDerMono);


const ESC04 = new THREE.Group();
ESC04.add(meshCentroMono,meshCintaDerMono,meshCintaIzqMono,meshOrejaDerMono,meshOrejaIzqMono);
ESC04.position.set(x,y,z);

return ESC04;
}
