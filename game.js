import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

const root=document.querySelector('#game-root');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9db7b0);
scene.fog=new THREE.FogExp2(0x9db7b0,0.009);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,0.1,700);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc8e6dc,0x28372c,1.5));
const sun=new THREE.DirectionalLight(0xffe6c2,3.1);sun.position.set(-70,100,45);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;sun.shadow.bias=-0.0002;scene.add(sun);
const fill=new THREE.DirectionalLight(0x83b9bb,0.75);fill.position.set(60,30,-70);scene.add(fill);

const terrainGeo=new THREE.PlaneGeometry(420,420,150,150);terrainGeo.rotateX(-Math.PI/2);
const pos=terrainGeo.attributes.position, colors=[];
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);let y=(Math.sin(x*.035)*1.6+Math.cos(z*.028)*1.9+Math.sin((x+z)*.018)*2.2);pos.setY(i,y);let n=(Math.sin(x*.13)*Math.cos(z*.11)+1)/2;const c=new THREE.Color().setRGB(.12+n*.08,.20+n*.12,.12+n*.04);colors.push(c.r,c.g,c.b)}
terrainGeo.computeVertexNormals();terrainGeo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
const ground=new THREE.Mesh(terrainGeo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));ground.receiveShadow=true;scene.add(ground);

function mountain(x,z,sx,sy,sz,color){const m=new THREE.Mesh(new THREE.ConeGeometry(1,1,7),new THREE.MeshStandardMaterial({color,roughness:1}));m.position.set(x,sy*.48,z);m.scale.set(sx,sy,sz);m.rotation.y=Math.random()*2;m.castShadow=true;scene.add(m)}
for(let i=0;i<38;i++){const a=i/38*Math.PI*2,r=145+Math.random()*35;mountain(Math.cos(a)*r,-Math.sin(a)*r,12+Math.random()*17,20+Math.random()*34,12+Math.random()*17,0x536e68)}

const bark=new THREE.MeshStandardMaterial({color:0x493d30,roughness:1});
const leaves=[0x294e3c,0x355f46,0x496e4c,0x3a5845].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.94}));
function tree(x,z,scale=1){const g=new THREE.Group();const h=5+Math.random()*3;
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22*scale,.42*scale,h*scale,7),bark);trunk.position.y=h*scale/2;trunk.castShadow=true;g.add(trunk);
 for(let b=0;b<4;b++){const limb=new THREE.Mesh(new THREE.CylinderGeometry(.07*scale,.14*scale,2.2*scale,6),bark);limb.position.set((Math.random()-.5)*1.6*scale,h*scale*.55,0);limb.rotation.z=(Math.random()-.5)*.9;limb.rotation.x=(Math.random()-.5)*.7;g.add(limb)}
 for(let j=0;j<5;j++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry((1.4+Math.random()*.7)*scale,1),leaves[Math.floor(Math.random()*leaves.length)]);f.position.set((Math.random()-.5)*2*scale,h*scale*(.72+Math.random()*.34),(Math.random()-.5)*1.7*scale);f.scale.y=.8+Math.random()*.5;f.castShadow=true;g.add(f)}
 g.position.set(x,0,z);g.rotation.y=Math.random()*6.28;scene.add(g)}
for(let i=0;i<240;i++){let x=(Math.random()-.5)*230,z=(Math.random()-.5)*230;if(Math.hypot(x,z)>13)tree(x,z,.7+Math.random()*.8)}

const rockMat=new THREE.MeshStandardMaterial({color:0x59635a,roughness:1});
for(let i=0;i<115;i++){let x=(Math.random()-.5)*190,z=(Math.random()-.5)*190;if(Math.hypot(x,z)<10)continue;const r=.4+Math.random()*1.7;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(r,1),rockMat);rock.position.set(x,r*.5,z);rock.rotation.set(Math.random(),Math.random(),Math.random());rock.scale.y=.65;rock.castShadow=true;rock.receiveShadow=true;scene.add(rock)}
const glowMat=new THREE.MeshStandardMaterial({color:0x75d8c6,emissive:0x1d9f91,emissiveIntensity:1.8,roughness:.4});
for(let i=0;i<85;i++){let x=(Math.random()-.5)*160,z=(Math.random()-.5)*160;if(Math.hypot(x,z)<9)continue;const stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.06,.55,5),new THREE.MeshStandardMaterial({color:0x3e6956}));stem.position.set(x,.27,z);scene.add(stem);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.16,8,8),glowMat);bulb.position.set(x,.6,z);scene.add(bulb)}

// Verdant Wilds river, crystal growths and ancient signal relay.
const riverCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(-105,1.25,72),new THREE.Vector3(-78,1.15,48),new THREE.Vector3(-52,1.05,30),new THREE.Vector3(-25,1,12),new THREE.Vector3(5,1.05,-8),new THREE.Vector3(32,1.15,-30),new THREE.Vector3(61,1.2,-58),new THREE.Vector3(92,1.25,-88)]);
const river=new THREE.Mesh(new THREE.TubeGeometry(riverCurve,140,1.65,10,false),new THREE.MeshPhysicalMaterial({color:0x287e83,metalness:.22,roughness:.16,transparent:true,opacity:.86,clearcoat:1,clearcoatRoughness:.08}));river.receiveShadow=true;scene.add(river);
const riverStoneMat=new THREE.MeshStandardMaterial({color:0x596d59,roughness:1});
for(let i=0;i<74;i++){const p=riverCurve.getPointAt((i+.5)/74),t=riverCurve.getTangentAt((i+.5)/74);for(const side of [-1,1]){const d=2.2+Math.random()*2.8,r=new THREE.Mesh(new THREE.DodecahedronGeometry(.35+Math.random()*.85,1),riverStoneMat);r.position.set(p.x+t.z*side*d,.2,p.z-t.x*side*d);r.rotation.set(Math.random(),Math.random(),Math.random());r.scale.y=.55;r.castShadow=true;scene.add(r);}}
const crystalMats=[0x5ac7b8,0x8c76d8,0x70a9d6].map(c=>new THREE.MeshStandardMaterial({color:c,metalness:.32,roughness:.22,emissive:c,emissiveIntensity:.32}));
for(let i=0;i<24;i++){const x=(Math.random()-.5)*150,z=(Math.random()-.5)*150;if(Math.hypot(x,z)<16)continue;const group=new THREE.Group(),mat=crystalMats[i%3];for(let j=0;j<3;j++){const h=1.1+Math.random()*2.2,m=new THREE.Mesh(new THREE.OctahedronGeometry(.48+Math.random()*.32),mat);m.position.set((Math.random()-.5)*1.1,h*.45,(Math.random()-.5)*1.1);m.scale.set(.72,h,.72);m.rotation.z=(Math.random()-.5)*.22;m.castShadow=true;group.add(m);}group.position.set(x,0,z);scene.add(group);}
const relay=new THREE.Group(),relayMetal=new THREE.MeshStandardMaterial({color:0x394d4a,metalness:.78,roughness:.3}),relayStone=new THREE.MeshStandardMaterial({color:0x66766c,roughness:.9}),relayGlow=new THREE.MeshStandardMaterial({color:0x8ce8d5,emissive:0x36c9b1,emissiveIntensity:2.4,metalness:.4,roughness:.2});
const relayBase=new THREE.Mesh(new THREE.CylinderGeometry(3.8,4.8,1.4,10),relayStone);relayBase.position.y=.7;relay.add(relayBase);
const relaySpire=new THREE.Mesh(new THREE.CylinderGeometry(.75,1.35,13,8),relayMetal);relaySpire.position.y=7.5;relaySpire.castShadow=true;relay.add(relaySpire);
for(let j=0;j<3;j++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.1-j*.34,.13,8,32),relayMetal);r.position.y=4.4+j*2.5;r.rotation.x=Math.PI/2;relay.add(r);}
const relayCore=new THREE.Mesh(new THREE.OctahedronGeometry(1.35,1),relayGlow);relayCore.position.y=13.8;relay.add(relayCore);const relayLight=new THREE.PointLight(0x5fe0cb,8,28);relayLight.position.y=13.5;relay.add(relayLight);relay.position.set(38,0,-66);scene.add(relay);
for(let i=0;i<7;i++){const h=3+Math.random()*3,p=new THREE.Mesh(new THREE.BoxGeometry(1.4,h,1.4),relayStone),a=i/7*Math.PI*2;p.position.set(38+Math.cos(a)*7,h/2,-66+Math.sin(a)*7);p.rotation.y=a;p.castShadow=true;scene.add(p);}
const pod=new THREE.Group();const podMat=new THREE.MeshStandardMaterial({color:0x9ca9a2,metalness:.72,roughness:.32});
const darkMat=new THREE.MeshStandardMaterial({color:0x182421,metalness:.65,roughness:.35});
const core=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.8,5.5,12),podMat);core.position.y=3;core.castShadow=true;pod.add(core);
const nose=new THREE.Mesh(new THREE.ConeGeometry(2.1,2.2,12),darkMat);nose.position.y=6.8;pod.add(nose);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.25,.16,8,32),new THREE.MeshStandardMaterial({color:0x8ed8c6,emissive:0x267d70,emissiveIntensity:1.6,metalness:.6}));ring.rotation.x=Math.PI/2;ring.position.y=3.8;pod.add(ring);
for(let i=0;i<3;i++){const leg=new THREE.Mesh(new THREE.BoxGeometry(.35,.35,3.4),darkMat);leg.position.set(Math.cos(i*2.094)*2.2,.45,Math.sin(i*2.094)*2.2);leg.rotation.y=-i*2.094;pod.add(leg)}
pod.position.set(0,0,-2);scene.add(pod);
const beacon=new THREE.PointLight(0x5fe0cb,12,24);beacon.position.set(0,5,-2);scene.add(beacon);

const player=new THREE.Group();
const suit=new THREE.MeshStandardMaterial({color:0x303e3b,metalness:.45,roughness:.48});
const accent=new THREE.MeshStandardMaterial({color:0xb7d58a,metalness:.5,roughness:.3,emissive:0x263b1c});
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.9,5,8),suit);torso.position.y=1.35;torso.castShadow=true;player.add(torso);
const helmet=new THREE.Mesh(new THREE.SphereGeometry(.36,16,12),new THREE.MeshStandardMaterial({color:0x172b2c,metalness:.75,roughness:.18}));helmet.position.y=2.2;player.add(helmet);
const visor=new THREE.Mesh(new THREE.SphereGeometry(.27,16,10,0,Math.PI*2,0,Math.PI*.48),new THREE.MeshStandardMaterial({color:0x75c6bd,metalness:.8,roughness:.12,emissive:0x143b39}));visor.position.set(0,2.22,.2);visor.scale.set(1,.7,.6);player.add(visor);
const pack=new THREE.Mesh(new THREE.BoxGeometry(.55,.75,.28),darkMat);pack.position.set(0,1.45,-.48);player.add(pack);
const lamp=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),accent);lamp.position.set(.28,1.65,.35);player.add(lamp);
const limbMat=new THREE.MeshStandardMaterial({color:0x263632,metalness:.25,roughness:.65});
function makeLimb(x,y,len){const pivot=new THREE.Group();pivot.position.set(x,y,0);const mesh=new THREE.Mesh(new THREE.CapsuleGeometry(.14,len*.42,4,7),limbMat);mesh.position.y=-len*.38;mesh.castShadow=true;pivot.add(mesh);player.add(pivot);return pivot}
const armL=makeLimb(-.57,1.72,.78),armR=makeLimb(.57,1.72,.78);
const legL=makeLimb(-.23,.83,.86),legR=makeLimb(.23,.83,.86);
const bootMat=new THREE.MeshStandardMaterial({color:0x151e1c,roughness:.9});
for(const [x,z] of [[-.23,.04],[.23,.04]]){const boot=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.48),bootMat);boot.position.set(x,.13,z+.12);boot.castShadow=true;player.add(boot)}
player.position.set(0,0,8);scene.add(player);

const controls=new PointerLockControls(camera,renderer.domElement);
const isTouchDevice=matchMedia('(pointer: coarse)').matches;
let started=false,paused=false,firstPerson=false;const keys={};let yaw=0,pitch=0;
let touchForward=0,touchSide=0,lookPointer=null,lastLookX=0,lastLookY=0,stickPointer=null,stickCenter=null;let sprintHeld=false,jumpQueued=false,verticalVelocity=0,stamina=100,walkCycle=0;
if(isTouchDevice){
 const touchUI=document.createElement('div');touchUI.id='touch-controls';touchUI.innerHTML='<div id="move-pad"><div id="move-knob"></div></div><div id="look-zone"></div><div id="touch-actions"><button id="touch-jump">JUMP</button><button id="touch-sprint">RUN</button><button id="touch-camera">CAM</button><button id="touch-use">USE</button></div>';document.body.appendChild(touchUI);
 const pad=document.querySelector('#move-pad'),knob=document.querySelector('#move-knob'),look=document.querySelector('#look-zone');
 pad.addEventListener('pointerdown',e=>{stickPointer=e.pointerId;const r=pad.getBoundingClientRect();stickCenter={x:r.left+r.width/2,y:r.top+r.height/2};pad.setPointerCapture(e.pointerId);moveStick(e)});
 pad.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer)moveStick(e)});
 function moveStick(e){if(!stickCenter)return;const dx=e.clientX-stickCenter.x,dy=e.clientY-stickCenter.y,len=Math.hypot(dx,dy),max=42,k=Math.min(1,max/(len||1));touchSide=dx*k/max;touchForward=-dy*k/max;knob.style.transform=`translate(${dx*k}px,${dy*k}px)`;}
 function clearStick(e){if(e.pointerId!==stickPointer)return;stickPointer=null;stickCenter=null;touchForward=touchSide=0;knob.style.transform='translate(0,0)'}
 pad.addEventListener('pointerup',clearStick);pad.addEventListener('pointercancel',clearStick);
 look.addEventListener('pointerdown',e=>{lookPointer=e.pointerId;lastLookX=e.clientX;lastLookY=e.clientY;look.setPointerCapture(e.pointerId)});
 look.addEventListener('pointermove',e=>{if(e.pointerId!==lookPointer)return;yaw-=(e.clientX-lastLookX)*.006;pitch-=(e.clientY-lastLookY)*.004;pitch=Math.max(-1.1,Math.min(1.1,pitch));lastLookX=e.clientX;lastLookY=e.clientY});
 const clearLook=e=>{if(e.pointerId===lookPointer)lookPointer=null};look.addEventListener('pointerup',clearLook);look.addEventListener('pointercancel',clearLook);
 const runButton=document.querySelector('#touch-sprint');runButton.addEventListener('pointerdown',e=>{sprintHeld=true;runButton.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>runButton.addEventListener(ev,()=>sprintHeld=false));
 document.querySelector('#touch-jump').addEventListener('click',()=>{jumpQueued=true});
 document.querySelector('#touch-camera').addEventListener('click',()=>{firstPerson=!firstPerson;cameraLabel.textContent=firstPerson?'FIRST PERSON':'THIRD PERSON';notify('Camera: '+cameraLabel.textContent)});
 document.querySelector('#touch-use').addEventListener('click',()=>{if(player.position.distanceTo(relay.position)<11)notify('ANCIENT RELAY: signal fragment recovered. The signal points deeper into the Verdant Wilds.');else if(player.position.distanceTo(pod.position)<9)notify('LANDING POD: expedition systems online. Follow the river toward the ancient relay.');else notify('Nothing nearby to interact with.')});
}
const title=document.querySelector('#title-screen'),pause=document.querySelector('#pause-screen'),hud=document.querySelector('#hud');
const cameraLabel=document.querySelector('#camera-mode'),coords=document.querySelector('#coords'),toast=document.querySelector('#toast');
function notify(t){toast.textContent=t;clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.textContent='',2300)}
function begin(){started=true;title.classList.add('hidden');pause.classList.add('hidden');hud.classList.remove('hidden');if(!isTouchDevice)controls.lock();else notify('Touch controls ready — use the pad to move and drag the right side to look.')}
document.querySelector('#start-button').onclick=begin;
document.querySelector('#resume-button').onclick=()=>{paused=false;pause.classList.add('hidden');if(!isTouchDevice)controls.lock()};
document.querySelector('#restart-button').onclick=()=>{player.position.set(0,0,8);yaw=0;pitch=0;verticalVelocity=0;paused=false;pause.classList.add('hidden');if(!isTouchDevice)controls.lock();notify('Expedition area restarted')};
controls.addEventListener('lock',()=>{if(started&&!paused)hud.classList.remove('hidden')});
controls.addEventListener('unlock',()=>{if(started&&!paused){paused=true;pause.classList.remove('hidden')}});
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='ShiftLeft'||e.code==='ShiftRight')sprintHeld=true;if(e.code==='Space'&&started)jumpQueued=true;if(e.code==='Escape'&&started&&!paused){paused=true;pause.classList.remove('hidden')}if(e.code==='KeyV'&&started){firstPerson=!firstPerson;cameraLabel.textContent=firstPerson?'FIRST PERSON':'THIRD PERSON';notify('Camera: '+cameraLabel.textContent)}if(e.code==='KeyE'&&started){if(player.position.distanceTo(relay.position)<11)notify('ANCIENT RELAY: signal fragment recovered. The signal points deeper into the Verdant Wilds.');else if(player.position.distanceTo(pod.position)<9)notify('LANDING POD: expedition systems online. Follow the river toward the ancient relay.');else notify('Nothing nearby to interact with.')}});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='ShiftLeft'||e.code==='ShiftRight')sprintHeld=false});
addEventListener('mousemove',e=>{if(!controls.isLocked)return;yaw-=e.movementX*.0022;pitch-=e.movementY*.0018;pitch=Math.max(-1.1,Math.min(1.1,pitch))});
function updateCamera(){if(firstPerson){camera.position.copy(player.position).add(new THREE.Vector3(0,2.12,0));camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0)}else{const offset=new THREE.Vector3(0,4.2,8.5);offset.applyAxisAngle(new THREE.Vector3(0,1,0),yaw);camera.position.copy(player.position).add(offset);camera.lookAt(player.position.x,player.position.y+1.45,player.position.z)}}
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
 if(started&&(controls.isLocked||isTouchDevice)&&!paused){
 const forward=Math.max(-1,Math.min(1,(keys.KeyW?1:0)-(keys.KeyS?1:0)+touchForward)),side=Math.max(-1,Math.min(1,(keys.KeyD?1:0)-(keys.KeyA?1:0)+touchSide));
 const dir=new THREE.Vector3(side,0,-forward),moving=dir.lengthSq()>.01,usingSprint=(sprintHeld||keys.ShiftLeft||keys.ShiftRight)&&moving&&stamina>1;
 const speed=usingSprint?12:7.2;
 if(moving){dir.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),yaw);player.position.addScaledVector(dir,dt*speed);player.rotation.y=Math.atan2(dir.x,dir.z);walkCycle+=dt*(usingSprint?13:8)}
 if(usingSprint)stamina=Math.max(0,stamina-dt*22);else stamina=Math.min(100,stamina+dt*13);
 if(jumpQueued&&player.position.y<=.001)verticalVelocity=7.2;jumpQueued=false;
 verticalVelocity-=18*dt;player.position.y=Math.max(0,player.position.y+verticalVelocity*dt);if(player.position.y===0)verticalVelocity=0;
 const swing=moving?Math.sin(walkCycle)*.58:0;armL.rotation.x=swing;armR.rotation.x=-swing;legL.rotation.x=-swing;legR.rotation.x=swing;
 player.position.x=THREE.MathUtils.clamp(player.position.x,-190,190);player.position.z=THREE.MathUtils.clamp(player.position.z,-190,190);
 const bar=document.querySelector('#stamina-fill');if(bar)bar.style.width=stamina+'%';
}
 updateCamera();coords.textContent=`X ${player.position.x.toFixed(0)} · Z ${player.position.z.toFixed(0)}`;renderer.render(scene,camera)}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});