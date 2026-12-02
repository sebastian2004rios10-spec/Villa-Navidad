import * as THREE from "../js/three.module.js";
export default function ESC06({x, y, z}) {


// BASTONES izq

var textureCaramelo = new THREE.TextureLoader().load('./assets/baston.jpg');

//  Bastón Izquierdo  Palo recto
var geoPaloIzq = new THREE.CylinderGeometry(0.12, 0.12, 1.5, 16);
var matPaloIzq = new THREE.MeshLambertMaterial({ 
    map: textureCaramelo
 });
var meshPaloIzq = new THREE.Mesh(geoPaloIzq, matPaloIzq);
meshPaloIzq.position.set(-1.5, 0.75, 2.5);
meshPaloIzq.castShadow = true;
//scene.add(meshPaloIzq);

// 1. Bastón Izquierdo Gancho 
var geoGanchoIzq = new THREE.TorusGeometry(0.25, 0.12, 16, 16, Math.PI);
var matGanchoIzq = new THREE.MeshLambertMaterial({ 
    map: textureCaramelo
 });
var meshGanchoIzq = new THREE.Mesh(geoGanchoIzq, matGanchoIzq);
meshGanchoIzq.position.set(-1.25, 1.5, 2.5); 
meshGanchoIzq.castShadow = true;
//scene.add(meshGanchoIzq);


const ESC06 = new THREE.Group();
ESC06.add(meshGanchoIzq,meshPaloIzq);
ESC06.position.set(x,y,z);

return ESC06;
}
