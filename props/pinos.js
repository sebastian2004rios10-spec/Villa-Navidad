import * as THREE from "../js/three.module.js";
export default function ESC02({x, y, z}) {

    

// PINO 1 

// Tronco Pino 1
var geoTronco1 = new THREE.CylinderGeometry(0.3, 0.5, 1.5, 12);
var matTronco1 = new THREE.MeshLambertMaterial({ color: 0x5D4037, roughness: 0.9 });
var meshTronco1 = new THREE.Mesh(geoTronco1, matTronco1);
meshTronco1.position.set(0, 0.75, -2);
meshTronco1.castShadow = true;
meshTronco1.receiveShadow = true;
//scene.add(meshTronco1);

// Capa 1 Base (Verde oscuro)
var geoP1C1 = new THREE.ConeGeometry(2.0, 2.5, 16);
var matP1C1 = new THREE.MeshLambertMaterial({ color: 0x2E7D32, roughness: 0.9 });
var meshP1C1 = new THREE.Mesh(geoP1C1, matP1C1);
meshP1C1.position.set(0, 1.8, -2);
meshP1C1.castShadow = true;
//scene.add(meshP1C1);

// Capa 2 (Verde medio)
var geoP1C2 = new THREE.ConeGeometry(1.7, 2.2, 16);
var matP1C2 = new THREE.MeshLambertMaterial({ color: 0x4CAF50, roughness: 0.9 });
var meshP1C2 = new THREE.Mesh(geoP1C2, matP1C2);
meshP1C2.position.set(0, 2.8, -2);
meshP1C2.castShadow = true;
//scene.add(meshP1C2);

// Capa 3 (Verde claro)
var geoP1C3 = new THREE.ConeGeometry(1.4, 2.0, 16);
var matP1C3 = new THREE.MeshLambertMaterial({ color: 0x81C784, roughness: 0.8 });
var meshP1C3 = new THREE.Mesh(geoP1C3, matP1C3);
meshP1C3.position.set(0, 3.8, -2);
meshP1C3.castShadow = true;
//scene.add(meshP1C3);

// Capa 4 (Verde muy claro / blanco verdoso)
var geoP1C4 = new THREE.ConeGeometry(1.1, 1.8, 16);
var matP1C4 = new THREE.MeshLambertMaterial({ color: 0xC8E6C9, roughness: 0.8 });
var meshP1C4 = new THREE.Mesh(geoP1C4, matP1C4);
meshP1C4.position.set(0, 4.7, -2);
meshP1C4.castShadow = true;
//scene.add(meshP1C4);

// Capa 5 (Tope - Nieve pura blanca)
var geoP1C5 = new THREE.ConeGeometry(0.8, 1.6, 16);
var matP1C5 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF, roughness: 0.8 });
var meshP1C5 = new THREE.Mesh(geoP1C5, matP1C5);
meshP1C5.position.set(0, 5.5, -2);
meshP1C5.castShadow = true;
//scene.add(meshP1C5);


// PINO 2 

// Tronco Pino 2
var geoTronco2 = new THREE.CylinderGeometry(0.25, 0.4, 1.2, 12);
var matTronco2 = new THREE.MeshLambertMaterial({ color: 0x5D4037, roughness: 0.9 });
var meshTronco2 = new THREE.Mesh(geoTronco2, matTronco2);
meshTronco2.position.set(-2.5, 0.6, -1);
meshTronco2.castShadow = true;
meshTronco2.receiveShadow = true;
//scene.add(meshTronco2);

// Capa 1
var geoP2C1 = new THREE.ConeGeometry(1.6, 2.0, 16);
var matP2C1 = new THREE.MeshLambertMaterial({ color: 0x2E7D32, roughness: 0.9 });
var meshP2C1 = new THREE.Mesh(geoP2C1, matP2C1);
meshP2C1.position.set(-2.5, 1.4, -1);
meshP2C1.castShadow = true;
//scene.add(meshP2C1);

// Capa 2
var geoP2C2 = new THREE.ConeGeometry(1.3, 1.8, 16);
var matP2C2 = new THREE.MeshLambertMaterial({ color: 0x4CAF50, roughness: 0.9 });
var meshP2C2 = new THREE.Mesh(geoP2C2, matP2C2);
meshP2C2.position.set(-2.5, 2.2, -1);
meshP2C2.castShadow = true;
//scene.add(meshP2C2);

// Capa 3
var geoP2C3 = new THREE.ConeGeometry(1.0, 1.6, 16);
var matP2C3 = new THREE.MeshLambertMaterial({ color: 0x81C784, roughness: 0.8 });
var meshP2C3 = new THREE.Mesh(geoP2C3, matP2C3);
meshP2C3.position.set(-2.5, 3.0, -1);
meshP2C3.castShadow = true;
//scene.add(meshP2C3);

// Capa 4
var geoP2C4 = new THREE.ConeGeometry(0.8, 1.4, 16);
var matP2C4 = new THREE.MeshLambertMaterial({ color: 0xC8E6C9, roughness: 0.8 });
var meshP2C4 = new THREE.Mesh(geoP2C4, matP2C4);
meshP2C4.position.set(-2.5, 3.7, -1);
meshP2C4.castShadow = true;
//scene.add(meshP2C4);

// Capa 5
var geoP2C5 = new THREE.ConeGeometry(0.5, 1.2, 16);
var matP2C5 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF, roughness: 0.8 });
var meshP2C5 = new THREE.Mesh(geoP2C5, matP2C5);
meshP2C5.position.set(-2.5, 4.3, -1);
meshP2C5.castShadow = true;
//scene.add(meshP2C5);


// PINO 3 

// Tronco Pino 3
var geoTronco3 = new THREE.CylinderGeometry(0.2, 0.35, 1.0, 12);
var matTronco3 = new THREE.MeshLambertMaterial({ color: 0x5D4037, roughness: 0.9 });
var meshTronco3 = new THREE.Mesh(geoTronco3, matTronco3);
meshTronco3.position.set(2.5, 0.5, 0);
meshTronco3.castShadow = true;
meshTronco3.receiveShadow = true;
//scene.add(meshTronco3);

// Capa 1
var geoP3C1 = new THREE.ConeGeometry(1.2, 1.5, 16);
var matP3C1 = new THREE.MeshLambertMaterial({ color: 0x2E7D32, roughness: 0.9 });
var meshP3C1 = new THREE.Mesh(geoP3C1, matP3C1);
meshP3C1.position.set(2.5, 1.1, 0);
meshP3C1.castShadow = true;
//scene.add(meshP3C1);

// Capa 2
var geoP3C2 = new THREE.ConeGeometry(1.0, 1.3, 16);
var matP3C2 = new THREE.MeshLambertMaterial({ color: 0x4CAF50, roughness: 0.9 });
var meshP3C2 = new THREE.Mesh(geoP3C2, matP3C2);
meshP3C2.position.set(2.5, 1.7, 0);
meshP3C2.castShadow = true;
//scene.add(meshP3C2);

// Capa 3
var geoP3C3 = new THREE.ConeGeometry(0.8, 1.1, 16);
var matP3C3 = new THREE.MeshLambertMaterial({ color: 0x81C784, roughness: 0.8 });
var meshP3C3 = new THREE.Mesh(geoP3C3, matP3C3);
meshP3C3.position.set(2.5, 2.3, 0);
meshP3C3.castShadow = true;
//scene.add(meshP3C3);

// Capa 4
var geoP3C4 = new THREE.ConeGeometry(0.6, 0.9, 16);
var matP3C4 = new THREE.MeshLambertMaterial({ color: 0xC8E6C9, roughness: 0.8 });
var meshP3C4 = new THREE.Mesh(geoP3C4, matP3C4);
meshP3C4.position.set(2.5, 2.8, 0);
meshP3C4.castShadow = true;
//scene.add(meshP3C4);

// Capa 5
var geoP3C5 = new THREE.ConeGeometry(0.4, 0.8, 16);
var matP3C5 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF, roughness: 0.8 });
var meshP3C5 = new THREE.Mesh(geoP3C5, matP3C5);
meshP3C5.position.set(2.5, 3.2, 0);
meshP3C5.castShadow = true;
//scene.add(meshP3C5);
const ESC02 = new THREE.Group();
ESC02.add(meshP1C1,meshP1C2,meshP1C3,meshP1C4,meshP1C5,meshP2C1,meshP2C2,
    meshP2C3,meshP2C4,meshP2C5,meshP3C1,meshP3C2,meshP3C3,meshP3C4,meshP3C5,
    meshTronco1,meshTronco2,meshTronco3);
ESC02.position.set(x,y,z);

return ESC02;
}
