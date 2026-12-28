import React,{useEffect,useMemo,useRef,useState} from "react";
import JSZip from "jszip";
import { Search, Plus, Download, Users, Shirt, ScanFace, Rotate3D, Save, Trash2, ChevronDown, Sparkles, Box, Check, Camera, Layers, RefreshCw } from "lucide-react";
import CharacterScene,{exportGLB} from "./CharacterScene.jsx";
import {starterCharacters,skinTones,hairColors,clothingColors} from "./characters.js";

const clone=x=>JSON.parse(JSON.stringify(x));
const slug=s=>(s||"character").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function App(){
 const [characters,setCharacters]=useState(starterCharacters);
 const [selectedId,setSelectedId]=useState("starter-1");
 const [tab,setTab]=useState("character");
 const [query,setQuery]=useState("");
 const [sceneApi,setSceneApi]=useState(null);
 const [notice,setNotice]=useState("Your character studio is ready.");
 const [saved,setSaved]=useState(false);
 const selected=characters.find(c=>c.id===selectedId)||characters[0];
 const update=(key,value)=>{setCharacters(old=>old.map(c=>c.id===selectedId?{...c,[key]:value}:c));setSaved(false);};
 const filtered=useMemo(()=>characters.filter(c=>(c.name+" "+c.group).toLowerCase().includes(query.toLowerCase())),[characters,query]);
 useEffect(()=>{fetch("/api/characters").then(r=>r.ok?r.json():[]).then(items=>{if(items.length){setCharacters(old=>[...old,...items.filter(x=>!old.some(y=>y.id===x.id))]);}}).catch(()=>{});},[]);
 const save=async()=>{try{const r=await fetch("/api/characters",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(selected)});if(!r.ok)throw new Error();setSaved(true);setNotice(`${selected.name} saved to your local library.`);}catch{setNotice("Could not reach local server. Use Export ZIP to keep a backup.");}};
 const create=()=>{const c={...clone(starterCharacters[0]),id:"custom-"+Date.now(),name:"My New Character",group:"My characters",isStarter:false};setCharacters(x=>[c,...x]);setSelectedId(c.id);setTab("character");setNotice("New character created.");};
 const remove=async()=>{if(selected.isStarter){setNotice("Starter characters cannot be deleted. You can customize and save a copy.");return;}setCharacters(x=>x.filter(c=>c.id!==selectedId));fetch(`/api/characters/${selectedId}`,{method:"DELETE"}).catch(()=>{});setSelectedId("starter-1");};
 const downloadBlob=(blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1200);};
 const makeSVG=(c)=>{const esc=s=>String(s).replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[x]));return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="600" height="800" rx="36" fill="#10182d"/><ellipse cx="300" cy="710" rx="130" ry="24" fill="#26334e"/><g stroke="#241d1a" stroke-width="8" stroke-linejoin="round"><path fill="${c.pants}" d="M220 470h160l-18 205h-48l-14-140-14 140h-48z"/><path fill="${c.shirt}" d="M205 310q95-70 190 0l32 180q-125 50-254 0z"/><path fill="${c.skin}" d="M205 350l-45 140 32 15 65-130M395 350l45 140-32 15-65-130"/><ellipse cx="300" cy="220" rx="110" ry="125" fill="${c.skin}"/><path fill="${c.hair}" d="M190 220q-8-150 110-150 120 0 110 150l-30-70q-80-55-160 0z"/></g><g fill="#201a18"><ellipse cx="260" cy="225" rx="12" ry="17"/><ellipse cx="340" cy="225" rx="12" ry="17"/></g><path d="M270 275q30 28 60 0" fill="none" stroke="#713f35" stroke-width="8" stroke-linecap="round"/><text x="300" y="770" fill="#fff" text-anchor="middle" font-family="Arial" font-size="24">${esc(c.name)}</text></svg>`;};
 const exportSVG=()=>downloadBlob(new Blob([makeSVG(selected)],{type:"image/svg+xml"}),`${slug(selected.name)}.svg`);
 const exportPNG=async()=>{if(!sceneApi)return;sceneApi.renderer.render(sceneApi.scene,sceneApi.camera);const source=sceneApi.renderer.domElement;const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=1024;const ctx=canvas.getContext("2d");ctx.clearRect(0,0,1024,1024);const scale=Math.min(900/source.width,900/source.height);ctx.drawImage(source,(1024-source.width*scale)/2,(1024-source.height*scale)/2,source.width*scale,source.height*scale);canvas.toBlob(b=>downloadBlob(b,`${slug(selected.name)}.png`),"image/png");};
 const exportSprite=async()=>{if(!sceneApi)return;const {renderer,camera,controls}=sceneApi;const old=camera.position.clone(),target=controls.target.clone();const angles=[0,Math.PI/2,Math.PI,Math.PI*1.5];const size=512,canvas=document.createElement("canvas");canvas.width=size*4;canvas.height=size;const ctx=canvas.getContext("2d");for(let i=0;i<4;i++){camera.position.set(Math.sin(angles[i])*6,3,Math.cos(angles[i])*6);camera.lookAt(target);renderer.render(sceneApi.scene,camera);ctx.drawImage(renderer.domElement,i*size,0,size,size);}camera.position.copy(old);controls.update();renderer.render(sceneApi.scene,camera);canvas.toBlob(b=>downloadBlob(b,`${slug(selected.name)}-4-view-spritesheet.png`),"image/png");};
 const exportZIP=async()=>{const zip=new JSZip();zip.file("character.json",JSON.stringify(selected,null,2));zip.file("character.svg",makeSVG(selected));zip.file("README.txt",`Pinoy Character Studio character pack\nName: ${selected.name}\nEdit this character in Pinoy Character Studio.\nThe SVG is a simplified vector reference sheet. The 3D model can be exported from the studio as GLB.`);const content=await zip.generateAsync({type:"blob"});downloadBlob(content,`${slug(selected.name)}-character-pack.zip`);};
 const exportAll=async()=>{await exportZIP();setNotice("Character ZIP pack downloaded. Export PNG, SVG, spritesheet and GLB individually from the export panel.");};
 const field=(label,key,opts)=> <label className="field"><span>{label}</span>{opts?<select value={selected[key]} onChange={e=>update(key,e.target.value)}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>:<input value={selected[key]??""} onChange={e=>update(key,e.target.value)} />}</label>;
 const swatches=(label,key,colors)=><div className="swatch-block"><div className="swatch-label">{label}</div><div className="swatches">{colors.map(color=><button key={color} className={`swatch ${selected[key]===color?"active":""}`} style={{background:color}} title={color} onClick={()=>update(key,color)}/>)}</div></div>;
 return <div className="app-shell">
  <aside className="sidebar"><div className="brand"><div className="brand-icon">✦</div><div><b>Pinoy Character</b><span>STUDIO <i>V1.0</i></span></div></div>
   <button className="primary wide" onClick={create}><Plus size={17}/> Create character</button>
   <div className="side-label">WORKSPACE</div><div className="nav-item active"><Users size={17}/> Character library <span>{characters.length}</span></div><div className="nav-item"><Layers size={17}/> Model sheets</div><div className="nav-item"><Box size={17}/> 3D workspace</div><div className="nav-item"><Download size={17}/> Exports</div>
   <div className="sidebar-bottom"><div className="avatar-stack"><span>👨🏻</span><span>👩🏽</span><span>👵🏼</span></div><b>Made for Filipino creators</b><small>Build a cast. Tell your story.</small></div>
  </aside>
  <main className="main">
   <header className="topbar"><div><div className="eyebrow">CREATOR WORKSPACE / CHARACTER LIBRARY</div><h1>Character Studio</h1></div><div className="top-actions"><span className="status"><i/> Local project</span><button className="outline" onClick={save}><Save size={16}/>{saved?"Saved":"Save character"}</button><button className="primary" onClick={exportAll}><Download size={16}/> Export pack</button></div></header>
   <div className="content-grid">
    <section className="library panel"><div className="panel-head"><div><h2>Character library</h2><p>{characters.length} characters · Original Filipino-inspired cast</p></div><button className="icon-btn" onClick={create}><Plus size={18}/></button></div>
     <div className="search"><Search size={16}/><input placeholder="Search characters..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
     <div className="group-chips"><span>All characters</span><span>Family</span><span>Friends</span></div>
     <div className="character-list">{filtered.map(c=><button key={c.id} className={`character-row ${selectedId===c.id?"chosen":""}`} onClick={()=>setSelectedId(c.id)}><div className="mini-avatar" style={{background:`linear-gradient(145deg,${c.skin},#29344d)`}}><span>●</span></div><div className="char-info"><b>{c.name}</b><small>{c.group} · {c.height} cm</small></div><span className="row-dot"/></button>)}</div>
     <div className="library-footer"><span>Starter cast</span><span className="green">● Ready to customize</span></div>
    </section>
    <section className="editor-column">
     <div className="preview-panel panel"><div className="preview-top"><div><div className="eyebrow">LIVE 3D PREVIEW</div><h2>{selected.name}</h2><p>{selected.group} <span>·</span> {selected.height} cm</p></div><div className="preview-tools"><span className="pill"><Rotate3D size={14}/> Drag to rotate</span><button className="icon-btn" title="Reset view" onClick={()=>{if(sceneApi){sceneApi.camera.position.set(4,3.2,6);sceneApi.controls.target.set(0,1.5,0);}}}><RefreshCw size={16}/></button></div></div>
      <div className="scene-wrap"><div className="scene-glow"/><CharacterScene character={selected} onReady={setSceneApi}/><div className="scene-caption"><span>360° VIEWPORT</span><span>ORBIT · ZOOM · PAN</span></div></div>
      <div className="angle-row">{["Front","3/4","Side","Back"].map((v,i)=><button key={v} onClick={()=>{if(sceneApi){const a=[0,Math.PI/4,Math.PI/2,Math.PI][i];sceneApi.camera.position.set(Math.sin(a)*6,3,Math.cos(a)*6);sceneApi.controls.target.set(0,1.5,0);}}}><span className="angle-dot">{["◉","◌","◐","◎"][i]}</span>{v}</button>)}</div>
     </div>
     <div className="custom-panel panel"><div className="tabs">{[["character","Character",ScanFace],["outfit","Outfit",Shirt],["hair","Hair",Sparkles],["accessories","Details",Layers]].map(([id,label,Icon])=><button key={id} className={tab===id?"selected":""} onClick={()=>setTab(id)}><Icon size={15}/>{label}</button>)}</div>
      {tab==="character"&&<div className="custom-grid">{field("Character name","name")}{field("Character group","group",["Main family","Siblings","Grandparents","Extended family","Friends","Cousins","Neighbors","School friends","Creators","My characters"])}{field("Gender presentation","gender",["Male","Female","Androgynous"])}<label className="field"><span>Height · cm</span><input type="number" min="80" max="220" value={selected.height} onChange={e=>update("height",Number(e.target.value))}/></label>{swatches("Skin tone","skin",skinTones)}</div>}
      {tab==="outfit"&&<div className="custom-grid">{field("Top / clothing","outfit",["black tee","white tee","yellow tee","blue polo","green hoodie","cream polo","pink dress","floral dress","green blouse","long sleeve"])}{field("Bottom clothing","bottoms",["black pants","blue jeans","shorts","cargo pants","slacks","long skirt","leggings","wide pants"])}{swatches("Top color","shirt",clothingColors)}{swatches("Bottom color","pants",["#252b38","#315b8d","#594b3f","#242424","#77716b","#d7b88e"])}</div>}
      {tab==="hair"&&<div className="custom-grid">{field("Hair style","hairStyle",["short","bob","long","curly"])}{swatches("Hair color","hair",hairColors)}</div>}
      {tab==="accessories"&&<div className="custom-grid">{field("Accessory","accessory",["none","glasses"])}<div className="info-note">More accessories, facial expressions and poses are planned for the next release. Your selected character settings are saved in the character JSON.</div></div>}
     </div>
    </section>
    <aside className="right-column">
     <div className="panel export-panel"><div className="panel-head"><div><h2>Export center</h2><p>Take your character anywhere</p></div><Download size={18}/></div>
      <button className="export-option" onClick={exportPNG}><span className="export-icon pink"><Camera size={17}/></span><span><b>PNG image</b><small>Transparent background</small></span><Download size={15}/></button>
      <button className="export-option" onClick={exportSVG}><span className="export-icon purple"><Layers size={17}/></span><span><b>SVG model sheet</b><small>Editable vector reference</small></span><Download size={15}/></button>
      <button className="export-option" onClick={exportSprite}><span className="export-icon blue"><Rotate3D size={17}/></span><span><b>4-view spritesheet</b><small>Front, right, back, left</small></span><Download size={15}/></button>
      <button className="export-option" onClick={exportZIP}><span className="export-icon gold"><Box size={17}/></span><span><b>ZIP character pack</b><small>JSON + SVG + guide</small></span><Download size={15}/></button>
      <button className="export-option" onClick={()=>exportGLB(sceneApi,slug(selected.name)).then(()=>setNotice("GLB model exported.")).catch(e=>setNotice(e.message))}><span className="export-icon green-bg"><Box size={17}/></span><span><b>3D model · GLB</b><small>Three.js model export</small></span><Download size={15}/></button>
      <div className="export-note"><Check size={15}/> Exports are generated locally in your browser.</div>
     </div>
     <div className="panel properties"><div className="panel-head"><div><h2>Character details</h2><p>Current character profile</p></div><ScanFace size={18}/></div><div className="prop-line"><span>Character ID</span><b>{selected.id.slice(0,18)}</b></div><div className="prop-line"><span>Height</span><b>{selected.height} cm</b></div><div className="prop-line"><span>Type</span><b>3D stylized</b></div><div className="prop-line"><span>Asset status</span><b className="green">● Editable</b></div><button className="danger-btn" onClick={remove}><Trash2 size={15}/> Delete custom character</button></div>
     <div className="tip-card"><Sparkles size={18}/><b>Creator tip</b><p>Save a character before changing outfits. Export a ZIP pack to keep a portable copy of the design settings.</p></div>
    </aside>
   </div>
   <footer className="footer"><span>PINoy CHARACTER STUDIO · V1.0.0</span><span>{notice}</span><span>Built for original stories</span></footer>
  </main>
 </div>
}
export default App;