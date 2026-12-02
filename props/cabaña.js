import * as THREE from "../js/three.module.js";
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function ESC03({x, y, z}) {

    
// BASE DE LA CASA 
var textureBaseCabaña = new THREE.TextureLoader().load('./assets/casa.jpg');

// Pared Frontal
var geoParedFrontalCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedFrontalCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedFrontalCabaña = new THREE.Mesh(geoParedFrontalCabaña, matParedFrontalCabaña);
meshParedFrontalCabaña.position.set(0, 1.25, 1.75);
meshParedFrontalCabaña.castShadow = true;
meshParedFrontalCabaña.receiveShadow = true;
//scene.add(meshParedFrontalCabaña);

// Pared Trasera
var geoParedTraseraCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedTraseraCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedTraseraCabaña = new THREE.Mesh(geoParedTraseraCabaña, matParedTraseraCabaña);
meshParedTraseraCabaña.position.set(0, 1.25, -1.75);
meshParedTraseraCabaña.rotation.set(0, Math.PI, 0);
meshParedTraseraCabaña.castShadow = true;
meshParedTraseraCabaña.receiveShadow = true;
//scene.add(meshParedTraseraCabaña);

// Pared Izquierda
var geoParedIzqCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedIzqCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedIzqCabaña = new THREE.Mesh(geoParedIzqCabaña, matParedIzqCabaña);
meshParedIzqCabaña.position.set(-1.75, 1.25, 0);
meshParedIzqCabaña.rotation.set(0, -Math.PI / 2, 0);
meshParedIzqCabaña.castShadow = true;
meshParedIzqCabaña.receiveShadow = true;
//scene.add(meshParedIzqCabaña);

// Pared Derecha
var geoParedDerCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedDerCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedDerCabaña = new THREE.Mesh(geoParedDerCabaña, matParedDerCabaña);
meshParedDerCabaña.position.set(1.75, 1.25, 0);
meshParedDerCabaña.rotation.set(0, Math.PI / 2, 0);
meshParedDerCabaña.castShadow = true;
meshParedDerCabaña.receiveShadow = true;
//scene.add(meshParedDerCabaña);

// TRIÁNGULO DE LA FACHADA 
var geoTrianguloCabaña = new THREE.BoxGeometry(2.5, 2.5, 3.48); 
var matTrianguloCabaña = new THREE.MeshLambertMaterial({ 
    map: textureBaseCabaña });
var meshTrianguloCabaña = new THREE.Mesh(geoTrianguloCabaña, matTrianguloCabaña);
meshTrianguloCabaña.position.set(0, 2.5, 0); 
meshTrianguloCabaña.rotation.set(0, 0, Math.PI / 4); 
meshTrianguloCabaña.castShadow = true;
meshTrianguloCabaña.receiveShadow = true;
//scene.add(meshTrianguloCabaña);

// TECHO A DOS AGUAS
var geoPanelTecho = new THREE.BoxGeometry(2.8, 0.2, 4.0); 

// Panel Izquierdo
var matTechoIzq = new THREE.MeshLambertMaterial({ 
    color: 0xFFFFFF, 
    roughness: 0.9 });
var meshTechoIzq = new THREE.Mesh(geoPanelTecho, matTechoIzq);
meshTechoIzq.position.set(-0.95, 3.45, 0); 
meshTechoIzq.rotation.set(0, 0, Math.PI / 4); 
meshTechoIzq.castShadow = true;
//scene.add(meshTechoIzq);

// Panel Derecho
var matTechoDer = new THREE.MeshLambertMaterial({ 
    color: 0xFFFFFF, 
    roughness: 0.9 });
var meshTechoDer = new THREE.Mesh(geoPanelTecho, matTechoDer);
meshTechoDer.position.set(0.95, 3.45, 0); 
meshTechoDer.rotation.set(0, 0, -Math.PI / 4); 
meshTechoDer.castShadow = true;
//scene.add(meshTechoDer);

// PUERTA 
var geoPuertaCabaña = new RoundedBoxGeometry(1.0, 1.6, 0.2, 4, 0.1);
var matPuertaCabaña = new THREE.MeshLambertMaterial({ 
    color: 0x795548,
     roughness: 0.9 });
var meshPuertaCabaña = new THREE.Mesh(geoPuertaCabaña, matPuertaCabaña);
meshPuertaCabaña.position.set(0, 0.8, 1.75); 
meshPuertaCabaña.castShadow = true;
//scene.add(meshPuertaCabaña);

var geoPerillaCabaña = new THREE.SphereGeometry(0.12, 16, 16);
var matPerillaCabaña = new THREE.MeshLambertMaterial({ 
    color: 0xFFD700, 
    roughness: 0.3 });
var meshPerillaCabaña = new THREE.Mesh(geoPerillaCabaña, matPerillaCabaña);
meshPerillaCabaña.position.set(0.35, 0.8, 1.85); 
//scene.add(meshPerillaCabaña);

// VENTANAS
var geoMarcoVentanaC = new RoundedBoxGeometry(0.9, 1.1, 0.15, 4, 0.1);
var geoVentanaC = new RoundedBoxGeometry(0.7, 0.9, 0.2, 4, 0.1);

// Ventana Izquierda
var matMarcoVIzqC = new THREE.MeshLambertMaterial({ 
    color: 0xFFFFFF, 
    roughness: 0.5 });
var meshMarcoVIzqC = new THREE.Mesh(geoMarcoVentanaC, matMarcoVIzqC);
meshMarcoVIzqC.position.set(-1.0, 1.4, 1.75);
//scene.add(meshMarcoVIzqC);

var matVentanaIzqC = new THREE.MeshLambertMaterial({ 
    color: 0xFFE082, 
    roughness: 0.2 });
var meshVentanaIzqC = new THREE.Mesh(geoVentanaC, matVentanaIzqC);
meshVentanaIzqC.position.set(-1.0, 1.4, 1.78);
//scene.add(meshVentanaIzqC);

// Ventana Derecha
var matMarcoVDerC = new THREE.MeshLambertMaterial({ 
    color: 0xFFFFFF, 
    roughness: 0.5 });
var meshMarcoVDerC = new THREE.Mesh(geoMarcoVentanaC, matMarcoVDerC);
meshMarcoVDerC.position.set(1.0, 1.4, 1.75);
//scene.add(meshMarcoVDerC);

var matVentanaDerC = new THREE.MeshLambertMaterial({ 
    color: 0xFFE082, 
    roughness: 0.2 });
var meshVentanaDerC = new THREE.Mesh(geoVentanaC, matVentanaDerC);
meshVentanaDerC.position.set(1.0, 1.4, 1.78);
//scene.add(meshVentanaDerC);

// CHIMENEA 
var geoChimeneaCabaña = new THREE.CylinderGeometry(0.3, 0.3, 2, 16);
var matChimeneaCabaña = new THREE.MeshLambertMaterial({ 
    color: 0xB0BEC5, 
    roughness: 0.9 });
var meshChimeneaCabaña = new THREE.Mesh(geoChimeneaCabaña, matChimeneaCabaña);
meshChimeneaCabaña.position.set(-1.5, 3.5, -1); 
meshChimeneaCabaña.castShadow = true;
//scene.add(meshChimeneaCabaña);

// HUMO 
// Humo 1 (Abajo)
var geoHumo1 = new THREE.SphereGeometry(0.3, 16, 16);
var matHumo1 = new THREE.MeshLambertMaterial({ 
    color: 0xE0E0E0, 
    transparent: true, 
    opacity: 0.8 });
var meshHumo1 = new THREE.Mesh(geoHumo1, matHumo1);
meshHumo1.position.set(-1.5, 4.7, -1);
//scene.add(meshHumo1);

// Humo 2 (Medio)
var geoHumo2 = new THREE.SphereGeometry(0.4, 16, 16);
var matHumo2 = new THREE.MeshLambertMaterial({ 
    color: 0xE0E0E0, 
    transparent: true, opacity: 0.6 });
var meshHumo2 = new THREE.Mesh(geoHumo2, matHumo2);
meshHumo2.position.set(-1.4, 5.2, -0.8);
//scene.add(meshHumo2);

// Humo 3 (Arriba)
var geoHumo3 = new THREE.SphereGeometry(0.5, 16, 16);
var matHumo3 = new THREE.MeshLambertMaterial({ 
    color: 0xE0E0E0, 
    transparent: true, opacity: 0.4 });
var meshHumo3 = new THREE.Mesh(geoHumo3, matHumo3);
meshHumo3.position.set(-1.6, 5.9, -0.9);
//scene.add(meshHumo3);


const ESC03 = new THREE.Group();
ESC03.add(meshParedDerCabaña,meshParedFrontalCabaña,matParedIzqCabaña,matParedTraseraCabaña,meshChimeneaCabaña,meshHumo1,meshHumo2,
    meshHumo3,meshMarcoVDerC,meshMarcoVIzqC,meshPerillaCabaña,
    meshPuertaCabaña,meshTechoDer,meshTechoDer,meshTechoIzq,
    meshTrianguloCabaña,meshVentanaDerC,meshVentanaIzqC);
ESC03.position.set(x,y,z);

return ESC03;
}
