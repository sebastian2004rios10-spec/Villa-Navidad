import * as THREE from "../js/three.module.js";
export default function ESC05({x, y, z}) {


// BASTON derecho

var textureCaramelo = new THREE.TextureLoader().load('./assets/baston.jpg');

//Bastón Derecho  Palo recto
var geoPaloDer = new THREE.CylinderGeometry(0.12, 0.12, 1.5, 16);
var matPaloDer = new THREE.MeshLambertMaterial({
     map: textureCaramelo 
    });
var meshPaloDer = new THREE.Mesh(geoPaloDer, matPaloDer);
meshPaloDer.position.set(1.5, 0.75, 2.5);
meshPaloDer.castShadow = true;
//scene.add(meshPaloDer);

// 2. Bastón Derecho - Gancho 
var geoGanchoDer = new THREE.TorusGeometry(0.25, 0.12, 16, 16, Math.PI);
var matGanchoDer = new THREE.MeshLambertMaterial({
     map: textureCaramelo 
    });
var meshGanchoDer = new THREE.Mesh(geoGanchoDer, matGanchoDer);
meshGanchoDer.position.set(1.25, 1.5, 2.5); 
meshGanchoDer.castShadow = true;
//scene.add(meshGanchoDer);


const ESC06 = new THREE.Group();
ESC06.add(meshGanchoDer,meshPaloDer);
ESC06.position.set(x,y,z);

return ESC06;
}
