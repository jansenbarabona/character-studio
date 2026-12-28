import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

function mat(color, roughness=.82) { return new THREE.MeshStandardMaterial({ color, roughness }); }
function sphere(parent, name, pos, scale, material, seg=32) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1,seg,24),material);
  mesh.name=name; mesh.position.set(...pos); mesh.scale.set(...scale); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
function capsule(parent,name,pos,radius,length,material) {
  const mesh=new THREE.Mesh(new THREE.CapsuleGeometry(radius,length,6,12),material);
  mesh.name=name; mesh.position.set(...pos); mesh.castShadow=true; parent.add(mesh); return mesh;
}
export function buildCharacter(c) {
  const g=new THREE.Group(); g.name=c.name || "Pinoy Character";
  const skin=mat(c.skin), hair=mat(c.hair), shirt=mat(c.shirt), pants=mat(c.pants), shoe=mat("#f1eee8"), dark=mat("#201a18");
  const h=(c.height||165)/165;
  sphere(g,"Head",[0,2.55*h,0],[.47,.55,.42],skin);
  sphere(g,"Hair cap",[0,2.91*h,-.035],[.49,.27,.44],hair);
  if(c.hairStyle==="long" || c.hairStyle==="bob"){
    sphere(g,"Hair back",[0,2.53*h,-.27],[.48,.59,.23],hair);
    if(c.hairStyle==="long") capsule(g,"Long hair",[0,1.92*h,-.27],.18,.65,hair);
  } else if(c.hairStyle==="curly"){
    for(let i=0;i<7;i++) sphere(g,`Curl ${i}`,[-.35+(i%4)*.22,2.91*h+(i%2)*.07,.05],[.15,.16,.15],hair,16);
  }
  sphere(g,"Ear L",[-.46,2.55*h,0],[.09,.14,.08],skin,16); sphere(g,"Ear R",[.46,2.55*h,0],[.09,.14,.08],skin,16);
  for(const x of [-.18,.18]){
    sphere(g,"Eye",[x,2.62*h,.382],[.055,.075,.035],dark,16);
    sphere(g,"Eye shine",[x-.012,2.65*h,.412],[.018,.02,.012],mat("#ffffff"),12);
  }
  sphere(g,"Nose",[0,2.48*h,.415],[.055,.07,.05],skin,16);
  const smile=new THREE.Mesh(new THREE.TorusGeometry(.105,.018,8,24,Math.PI),mat("#713f35"));
  smile.name="Smile"; smile.position.set(0,2.36*h,.397); smile.rotation.z=Math.PI; g.add(smile);
  capsule(g,"Neck",[0,1.98*h,0],.13,.18,skin);
  sphere(g,"Torso",[0,1.62*h,0],[.48,.56,.28],shirt);
  sphere(g,"Shirt detail",[0,1.68*h,.273],[.09,.08,.018],mat("#f4eee5"),16);
  for(const x of [-.58,.58]){
    capsule(g,"Arm",[x,1.62*h,0],.13,.48,shirt).rotation.z=x<0?-.18:.18;
    sphere(g,"Hand",[x*1.03,1.27*h,.01],[.14,.15,.14],skin,16);
  }
  for(const x of [-.23,.23]){
    capsule(g,"Leg",[x,.75*h,0],.16,.65,pants);
    sphere(g,"Shoe",[x,.25*h,.1],[.22,.13,.34],shoe);
    sphere(g,"Sole",[x,.17*h,.11],[.23,.035,.34],dark,16);
  }
  if(c.accessory==="glasses"){
    for(const x of [-.18,.18]){
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.105,.018,8,24),mat("#30251e"));
      ring.position.set(x,2.61*h,.405); g.add(ring);
    }
    const bridge=new THREE.Mesh(new THREE.BoxGeometry(.12,.025,.025),mat("#30251e")); bridge.position.set(0,2.61*h,.42); g.add(bridge);
  }
  g.userData.character=c;
  return g;
}
export default function CharacterScene({character,onReady}) {
  const mount=useRef(null), api=useRef({});
  useEffect(()=>{
    const host=mount.current; if(!host) return;
    const scene=new THREE.Scene(); scene.background=null;
    const camera=new THREE.PerspectiveCamera(35,1,.1,100); camera.position.set(4,3.2,6);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)); renderer.shadowMap.enabled=true;
    renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.setClearColor(0x000000,0);
    host.appendChild(renderer.domElement);
    const controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true; controls.target.set(0,1.5,0); controls.minDistance=3; controls.maxDistance=12;
    scene.add(new THREE.HemisphereLight(0xffffff,0x4a526c,2));
    const key=new THREE.DirectionalLight(0xffffff,2.4); key.position.set(4,7,5); key.castShadow=true; scene.add(key);
    const fill=new THREE.DirectionalLight(0x8eaaff,1.1); fill.position.set(-5,3,-4); scene.add(fill);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(2.2,64),mat("#222b42")); floor.rotation.x=-Math.PI/2; floor.position.y=.02; floor.receiveShadow=true; scene.add(floor);
    const grid=new THREE.GridHelper(5,20,0x44506b,0x283149); grid.position.y=.025; scene.add(grid);
    let model=null;
    function resize(){ const w=host.clientWidth||600,h=host.clientHeight||600; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); }
    const ro=new ResizeObserver(resize); ro.observe(host); resize();
    let frame; const animate=()=>{frame=requestAnimationFrame(animate); controls.update(); renderer.render(scene,camera);}; animate();
    api.current={scene,camera,renderer,controls,replace:(c)=>{if(model)scene.remove(model); model=buildCharacter(c); scene.add(model); return model;},getModel:()=>model};
    api.current.replace(character);
    onReady?.(api.current);
    return ()=>{cancelAnimationFrame(frame);ro.disconnect();controls.dispose();renderer.dispose();host.removeChild(renderer.domElement);};
  },[]);
  useEffect(()=>{api.current.replace?.(character);},[character]);
  return <div className="scene-host" ref={mount}/>;
}
export function exportGLB(api, name="pinoy-character") {
  return new Promise((resolve,reject)=>{
    if(!api?.getModel?.()) return reject(new Error("No character is loaded."));
    const exporter=new GLTFExporter();
    exporter.parse(api.getModel(), result=>{
      const blob=new Blob([result],{type:"model/gltf-binary"});
      const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=`${name}.glb`; a.click(); URL.revokeObjectURL(url); resolve();
    },reject,{binary:true});
  });
}