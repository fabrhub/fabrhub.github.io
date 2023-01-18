import * as THREE from "../3D/modules/three.module.js";
import { OrbitControls } from "../3D/modules/OrbitControls.js";
import {GLTFLoader} from '../3D/modules/GLTFLoader.js';

//camera
const fov = 75;
const aspect = window.innerWidth / window.innerHeight;
const near = 0.001;
const far = 100000;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 15;
camera.position.y = 4;
camera.position.x = 10;

//renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#c')
  });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// scene
const scene = new THREE.Scene();

//lights
/*
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);
*/
const color1 = 0xFF4EFF;
const intensity1 = 1.5;
const directionalLight1 = new THREE.DirectionalLight(color1, intensity1); //point light è  come una lampadina che sprigiona luce in utte le direzioni mentre directional è come un faro direzionato.
directionalLight1.position.set(12, 3.5, 10);
directionalLight1.castShadow = true;
scene.add(directionalLight1);

const color2 = 0x60F25C;
const intensity2 = 1.5;
const directionalLight2 = new THREE.DirectionalLight(color2, intensity2); //point light è  come una lampadina che sprigiona luce in utte le direzioni mentre directional è come un faro direzionato.
directionalLight2.position.set(-12, 3.5, -10);
directionalLight2.castShadow = true;
scene.add(directionalLight2);

const color3 = 0xfff4c9;
const intensity3 = 1.5;
const directionalLight3 = new THREE.DirectionalLight(color3, intensity3); //point light è  come una lampadina che sprigiona luce in utte le direzioni mentre directional è come un faro direzionato.
directionalLight3.position.set(0, 5, 1);
directionalLight3.castShadow = true;
scene.add(directionalLight3);

//controls
const controls = new OrbitControls(camera, renderer.domElement);

//background scene
scene.background = new THREE.Color(0x141414);

//texture loader
//const textureLoader = new THREE.TextureLoader();

//plane
const planeGeometry = new THREE.PlaneGeometry( 300, 300 );
const planematerial = new THREE.MeshPhongMaterial( {color: 0x151515, side: THREE.DoubleSide} );
const plane = new THREE.Mesh( planeGeometry, planematerial );
plane.rotation.x = Math.PI/2;
plane.position.set(-2,-2.6,0);
//shadows
plane.receiveShadow = true;
scene.add( plane );


// gltf model
const loader = new GLTFLoader();
loader.load(
	// resource URL
	'../assets/3Dglb/brimdeepmodel.glb',
	// called when the resource is loaded
	function ( gltf ) {
    
    gltf.scene.scale.set(1, 1, 1);
    gltf.scene.position.set(1.4, -2.5, 2.5);
    //rotation
    gltf.scene.rotation.y = Math.PI;
    //shadows
    gltf.scene.traverse(function (child) {
      if (child.isMesh) {
          child.castShadow = true;
          //child.receiveShadow = true;
      }
    })
    scene.add( gltf.scene );
	},
  // called while loading is progressing
	function ( xhr ) {
		console.log( ( xhr.loaded / xhr.total * 100 ) + '% loaded' );
	},
	// called when loading has errors
	function ( error ) {
		console.log( 'An error happened' + error );
	}
);

//helper
/*
const gridHelper = new THREE.GridHelper(15, 15);
scene.add(gridHelper);
const helperdirectionalLight1 = new THREE.DirectionalLightHelper( directionalLight1, 5 );
scene.add( helperdirectionalLight1 );
const helperdirectionalLight2 = new THREE.DirectionalLightHelper( directionalLight2, 5 );
scene.add( helperdirectionalLight2 );
*/

//responsive page
function resizeRendererToDisplaySize(renderer) {
    const canvas = renderer.domElement;
    const pixelRatio = window.devicePixelRatio;
    const width  = canvas.clientWidth  * pixelRatio | 0;
    const height = canvas.clientHeight * pixelRatio | 0;
    const needResize = canvas.width !== width || canvas.height !== height;
    if (needResize) {
      renderer.setSize(width, height, false);
    }
    return needResize;
  }

// GAME LOOP
//animation loop recursive function - think as a game loop in game development
function animation(time) {
    
    //check if need to resize the canvas
    if (resizeRendererToDisplaySize(renderer)) {
        const canvas = renderer.domElement;
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
      }
  
    controls.update();
    // RENDER THE SCENE
    renderer.render(scene, camera);
    // call requestAnimationFrame again to keep the animation loop going
    requestAnimationFrame(animation);
  }
  // start animation
  requestAnimationFrame(animation);