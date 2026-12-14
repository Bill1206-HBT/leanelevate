/* ---------- Batch or Flow: 3D shop-floor view (Three.js, loaded on demand) ---------- */
var P3={on:true,state:null,loading:false};
try{if(localStorage.getItem("le_pf3d")==="0")P3.on=false}catch(e){}
var P3X={
 t3:["3D view","Góc nhìn 3D"],hide:["Hide 3D","Ẩn 3D"],show:["Show 3D view","Hiện góc nhìn 3D"],
 drag:["Drag to turn the view","Kéo để xoay góc nhìn"],load:["Loading the 3D shop floor…","Đang tải xưởng 3D…"],
 raw:["Raw material","Nguyên liệu"],s1:["Station 1","Trạm 1"],s2:["Station 2 · You","Trạm 2 · Bạn"],s3:["Station 3","Trạm 3"],cust:["Customer","Khách hàng"],
 wip:["Waiting: {n}","Đang chờ: {n}"],idle:["Waiting for work","Đang chờ việc"],rep:["Repairing","Đang sửa máy"],scrap:["Scrap","Phế phẩm"]
};
function p3L(k,o){var v=P3X[k],s=v?v[S.lang==="vi"?1:0]:k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function p3GL(){try{var c=document.createElement("canvas");return !!(window.WebGLRenderingContext&&(c.getContext("webgl")||c.getContext("experimental-webgl")))}catch(e){return false}}
function p3Load(cb){if(window.THREE){cb();return}if(P3.loading){P3.cbs.push(cb);return}P3.loading=true;P3.cbs=[cb];
 var s=document.createElement("script");s.src="vendor/three.min.js";s.async=true;
 s.onload=function(){P3.loading=false;P3.cbs.forEach(function(f){try{f()}catch(e){console.error(e)}})};
 s.onerror=function(){P3.loading=false;P3.failed=true;var w=document.getElementById("pf3d");if(w)w.remove()};
 document.head.appendChild(s)}

/* mount the panel above the 2D line */
function p3Mount(){var line=document.getElementById("pfline");if(!line||!p3GL())return;var old=document.getElementById("pf3d");if(old)old.remove();
 var w=document.createElement("div");w.id="pf3d";w.className="pf3d"+(P3.on?"":" off");
 w.innerHTML='<div class="pf3dbar"><span class="pf3dt">'+p3L("t3")+'</span><span class="pf3dh">'+p3L("drag")+'</span><button class="pf3dtg" data-p3="tg">'+p3L(P3.on?"hide":"show")+'</button></div><div class="pf3dc" id="pf3dc"><div class="pf3dld">'+p3L("load")+'</div></div>';
 line.parentNode.insertBefore(w,line);var rt=line.closest(".pf");if(rt)rt.classList.toggle("has3d",P3.on);
 if(P3.on)p3Load(p3Init)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-p3="tg"]');if(!b)return;P3.on=!P3.on;try{localStorage.setItem("le_pf3d",P3.on?"1":"0")}catch(x){}
 p3Dispose();p3Mount()});

/* ---------- scene ---------- */
var P3POS={raw:-9.2,s1:-6,s1o:-4.75,q12:-2.9,s2:0,s2o:1.25,q23:3,s3:6,s3o:7.25,cust:9.6};
function p3Tex(face){var c=document.createElement("canvas");c.width=c.height=128;var g=c.getContext("2d");g.fillStyle="#FBFDFC";g.fillRect(0,0,128,128);
 g.strokeStyle="#C9D6D0";g.lineWidth=6;g.strokeRect(3,3,122,122);var P={1:[[64,64]],2:[[34,34],[94,94]],3:[[34,34],[64,64],[94,94]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[34,30],[94,30],[34,64],[94,64],[34,98],[94,98]]}[face];
 g.fillStyle=face===6?"#C2410C":"#0E3B2E";P.forEach(function(p){g.beginPath();g.arc(p[0],p[1],12,0,Math.PI*2);g.fill()});
 var t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function p3Label(text,opt){opt=opt||{};var c=document.createElement("canvas"),g=c.getContext("2d"),f=(opt.size||34)+"px 'Public Sans','Lexend',system-ui,sans-serif";g.font="700 "+f;var w=Math.ceil(g.measureText(text).width)+40;c.width=w;c.height=64;g.font="700 "+f;
 var r=16;g.fillStyle=opt.bg||"rgba(7,42,32,.86)";g.beginPath();g.moveTo(r,0);g.lineTo(w-r,0);g.quadraticCurveTo(w,0,w,r);g.lineTo(w,64-r);g.quadraticCurveTo(w,64,w-r,64);g.lineTo(r,64);g.quadraticCurveTo(0,64,0,64-r);g.lineTo(0,r);g.quadraticCurveTo(0,0,r,0);g.fill();
 g.fillStyle=opt.fg||"#fff";g.textAlign="center";g.textBaseline="middle";g.fillText(text,w/2,34);
 var t=new THREE.CanvasTexture(c),m=new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}),s=new THREE.Sprite(m);var h=opt.h||.55;s.scale.set(h*w/64,h,1);s.renderOrder=10;s.userData.text=text;return s}
function p3SetLabel(holder,key,text,pos,opt){var s=holder[key];if(s&&s.userData.text===text)return s;if(s){P3.state.scene.remove(s);s.material.map.dispose();s.material.dispose()}s=p3Label(text,opt);s.position.copy(pos);P3.state.scene.add(s);holder[key]=s;return s}
function p3Person(color,isYou){var g=new THREE.Group(),M=function(c){return new THREE.MeshStandardMaterial({color:c,roughness:.7})};
 var body=new THREE.Mesh(new THREE.CylinderGeometry(.32,.38,1.05,16),M(color));body.position.y=.95;body.castShadow=true;g.add(body);
 var head=new THREE.Mesh(new THREE.SphereGeometry(.26,20,16),M("#E9C9A4"));head.position.y=1.72;head.castShadow=true;g.add(head);
 var hat=new THREE.Mesh(new THREE.SphereGeometry(.28,20,10,0,Math.PI*2,0,Math.PI/2),M(isYou?"#5FE3A9":"#F2C14E"));hat.position.y=1.76;g.add(hat);
 var armM=M(color),aL=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.7,10),armM),aR=aL.clone();
 var pL=new THREE.Group(),pR=new THREE.Group();pL.position.set(-.38,1.35,0);pR.position.set(.38,1.35,0);aL.position.y=-.32;aR.position.y=-.32;pL.add(aL);pR.add(aR);g.add(pL);g.add(pR);
 g.userData={armL:pL,armR:pR,body:body};return g}
function p3Table(x,w,col){var g=new THREE.Group(),top=new THREE.Mesh(new THREE.BoxGeometry(w,.12,1.5),new THREE.MeshStandardMaterial({color:col||"#8A6F4E",roughness:.8}));top.position.y=.8;top.castShadow=top.receiveShadow=true;g.add(top);
 var legM=new THREE.MeshStandardMaterial({color:"#5E4A33"});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){var l=new THREE.Mesh(new THREE.BoxGeometry(.1,.8,.1),legM);l.position.set(s[0]*(w/2-.12),.4,s[1]*.6);l.castShadow=true;g.add(l)});g.position.x=x;return g}
function p3Pallet(x,z,w,d){var m=new THREE.Mesh(new THREE.BoxGeometry(w||1.7,.16,d||1.5),new THREE.MeshStandardMaterial({color:"#B48A5A",roughness:.9}));m.position.set(x,.08,z||0);m.receiveShadow=m.castShadow=true;return m}
function p3Init(){var host=document.getElementById("pf3dc");if(!host||!window.THREE||!PF)return;host.innerHTML="";
 var T=THREE,W=host.clientWidth||800,H=host.clientHeight||360;
 var R=new T.WebGLRenderer({antialias:true,alpha:false});R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 host.appendChild(R.domElement);
 var sc=new T.Scene();sc.background=new T.Color("#0E3B2E");sc.fog=new T.Fog("#0E3B2E",24,44);
 var cam=new T.PerspectiveCamera(36,W/H,.1,100);
 sc.add(new T.HemisphereLight("#FFFFFF","#1E4D3E",.9));var sun=new T.DirectionalLight("#ffffff",.9);sun.position.set(-6,14,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 var sh=sun.shadow.camera;sh.left=-14;sh.right=14;sh.top=8;sh.bottom=-8;sh.near=1;sh.far=40;sc.add(sun);
 var floor=new T.Mesh(new T.PlaneGeometry(80,50),new T.MeshStandardMaterial({color:"#0F4636",roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
 var grid=new T.GridHelper(80,80,"#17614B","#145542");grid.position.y=.002;sc.add(grid);
 var lane=new T.Mesh(new T.PlaneGeometry(22,.12),new T.MeshBasicMaterial({color:"#F2C14E"}));lane.rotation.x=-Math.PI/2;lane.position.set(0,.004,1.35);sc.add(lane);
 var P=P3POS;
 sc.add(p3Pallet(P.raw,0,1.9,1.7));sc.add(p3Pallet(P.q12,0));sc.add(p3Pallet(P.q23,0));sc.add(p3Pallet(P.cust,0,1.9,1.7));
 var scrapBin=new T.Mesh(new T.BoxGeometry(1,.5,.8),new T.MeshStandardMaterial({color:"#7A2E1E",roughness:.8}));scrapBin.position.set(P.s2,.25,2.4);scrapBin.castShadow=true;sc.add(scrapBin);
 [P.s1,P.s2,P.s3].forEach(function(x,i){sc.add(p3Table(x+.6,2.6,i===1?"#7C6A4C":"#8A6F4E"))});
 var people=[p3Person("#7CC6FE"),p3Person("#2E9C6E",true),p3Person("#7CC6FE")];[P.s1,P.s2,P.s3].forEach(function(x,i){people[i].position.set(x,0,-1.15);sc.add(people[i])});
 var ring=new T.Mesh(new T.RingGeometry(.62,.78,40),new T.MeshBasicMaterial({color:"#5FE3A9",transparent:true,opacity:.85,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(P.s2,.01,-1.15);sc.add(ring);
 var pole=new T.Mesh(new T.CylinderGeometry(.04,.04,1.6,8),new T.MeshStandardMaterial({color:"#9AA9A2"}));pole.position.set(P.s1+1.7,1.6,-.4);sc.add(pole);
 var lamp=new T.Mesh(new T.SphereGeometry(.16,16,12),new T.MeshStandardMaterial({color:"#3C1C16",emissive:"#000000"}));lamp.position.set(P.s1+1.7,2.45,-.4);sc.add(lamp);
 var truck=new T.Group(),tb=new T.Mesh(new T.BoxGeometry(1.9,1.1,1.5),new T.MeshStandardMaterial({color:"#E8EFEB",roughness:.6}));tb.position.set(0,1.1,-1.7);tb.castShadow=true;truck.add(tb);
 var cab=new T.Mesh(new T.BoxGeometry(.8,.8,1.4),new T.MeshStandardMaterial({color:"#078B64"}));cab.position.set(1.35,.95,-1.7);cab.castShadow=true;truck.add(cab);
 [-.6,.6,1.35].forEach(function(x){var wh=new T.Mesh(new T.CylinderGeometry(.24,.24,1.5,16),new T.MeshStandardMaterial({color:"#1B1F1D"}));wh.rotation.x=Math.PI/2;wh.position.set(x,.3,-1.7);truck.add(wh)});
 truck.position.x=P.cust;sc.add(truck);
 var tex={};[1,2,3,4,5,6].forEach(function(f){tex[f]=p3Tex(f)});
 var labels={},Lp=function(x,y,z){return new T.Vector3(x,y,z)};
 P3.state={R:R,scene:sc,cam:cam,host:host,people:people,ring:ring,lamp:lamp,tex:tex,dice:{},labels:labels,round:null,az:0,el:.6,dist:14.6,t:0,last:performance.now(),geo:new T.BoxGeometry(.4,.4,.4)};
 p3SetLabel(labels,"raw",p3L("raw"),Lp(P.raw,2.2,0));p3SetLabel(labels,"s1",p3L("s1"),Lp(P.s1,2.75,-1.15));p3SetLabel(labels,"s2",p3L("s2"),Lp(P.s2,2.75,-1.15),{bg:"rgba(7,139,100,.92)"});p3SetLabel(labels,"s3",p3L("s3"),Lp(P.s3,2.75,-1.15));p3SetLabel(labels,"cust",p3L("cust"),Lp(P.cust,2.6,-1.7));
 p3Cam();
 /* drag to orbit (limited) */
 var cv=R.domElement,drag=null;cv.style.touchAction="pan-y";
 cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,az:P3.state.az,el:P3.state.el};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",function(e){if(!drag||!P3.state)return;var s=P3.state;s.az=Math.max(-.75,Math.min(.75,drag.az-(e.clientX-drag.x)*.005));s.el=Math.max(.28,Math.min(1.05,drag.el+(e.clientY-drag.y)*.004));p3Cam()});
 cv.addEventListener("pointerup",function(){drag=null});cv.addEventListener("pointercancel",function(){drag=null});
 P3.ro=new ResizeObserver(function(){var s=P3.state;if(!s)return;var w=s.host.clientWidth,h=s.host.clientHeight;if(!w||!h)return;s.R.setSize(w,h);s.cam.aspect=w/h;s.cam.updateProjectionMatrix();p3Cam()});P3.ro.observe(host);
 P3.raf=requestAnimationFrame(p3Loop)}
function p3Cam(){var s=P3.state;if(!s)return;var asp=s.cam.aspect||2.4,d=s.dist*Math.max(.8,2.3/asp);s.cam.position.set(Math.sin(s.az)*Math.cos(s.el)*d,Math.sin(s.el)*d,Math.cos(s.az)*Math.cos(s.el)*d);s.cam.lookAt(0,.7,.2)}
function p3Dispose(){if(P3.raf)cancelAnimationFrame(P3.raf);P3.raf=null;if(P3.ro){P3.ro.disconnect();P3.ro=null}var s=P3.state;if(s){try{s.R.dispose();s.R.forceContextLoss&&s.R.forceContextLoss()}catch(e){}}P3.state=null}

/* where each die should be, from the game state */
function p3Slot(base,k,cols){cols=cols||3;var c=k%cols,r=Math.floor(k/cols)%3,l=Math.floor(k/(cols*3));return [base[0]+(c-(cols-1)/2)*.47,base[1]+.2+l*.41,base[2]+(r-1)*.47]}
function p3Targets(Rd){var P=P3POS,T={},put=function(ids,base,cols){ids.forEach(function(id,k){T[id]=p3Slot(base,k,cols)})};
 put(Rd.raw,[P.raw,.16,0],4);
 if(Rd.s1.cur!=null)T[Rd.s1.cur]=[P.s1+.1,.86+.2,-.2];put(Rd.s1.out,[P.s1o,.86,0]);
 put(Rd.q12,[P.q12,.16,0]);
 if(Rd.p.cur!=null)T[Rd.p.cur]=[P.s2+.1,.86+.2,-.2];put(Rd.p.out,[P.s2o,.86,0]);
 put(Rd.q23,[P.q23,.16,0]);
 if(Rd.s3.cur!=null)T[Rd.s3.cur]=[P.s3+.1,.86+.2,-.2];put(Rd.s3.out,[P.s3o,.86,0]);
 put(Rd.cust,[P.cust,.16,.1],4);put(Rd.scrap,[P.s2,.5,2.4],3);return T}
function p3Loop(){var s=P3.state;if(!s){return}if(!document.body.contains(s.host)||!PF||view!=="games"||GV!=="pf"){p3Dispose();return}
 P3.raf=requestAnimationFrame(p3Loop);var now=performance.now(),dt=Math.min(.05,(now-s.last)/1000);s.last=now;s.t+=dt;
 var wrap=document.getElementById("pf3d");if(wrap)wrap.style.display=PF.ph==="cmp"?"none":"";if(PF.ph==="cmp")return;
 var Rd=PF.r,T=THREE;
 if(s.round!==Rd){Object.keys(s.dice).forEach(function(id){s.scene.remove(s.dice[id]);s.dice[id].material.forEach(function(m){m.dispose()})});s.dice={};s.round=Rd}
 var tg=p3Targets(Rd);
 Rd.dice.forEach(function(d){var m=s.dice[d.id],t=tg[d.id];if(!t){if(m)m.visible=false;return}
  if(!m){m=new T.Mesh(s.geo,[1,2,3,4,5,6].map(function(){return new T.MeshStandardMaterial({color:"#fff",roughness:.45})}));m.castShadow=true;m.position.set(t[0],t[1],t[2]);m.userData.face=0;s.scene.add(m);s.dice[d.id]=m}
  m.visible=true;if(m.userData.face!==d.face){m.material.forEach(function(mt,i){mt.map=s.tex[i===2?d.face:[1,2,3,4,5,6][(d.face+i)%6]];mt.needsUpdate=true});m.userData.face=d.face}
  var k=1-Math.exp(-dt*7),dx=t[0]-m.position.x,dz=t[2]-m.position.z,dist=Math.sqrt(dx*dx+dz*dz);
  m.position.x+=dx*k;m.position.z+=dz*k;var lift=Math.min(.9,dist*.25);m.position.y+=(t[1]+lift-m.position.y)*Math.min(1,k*1.6);
  m.rotation.y+=(0-m.rotation.y)*k});
 /* people: arms move when working */
 var busy=[Rd.s1.cur!=null&&!(Rd.repair>0),Rd.p.busy>0,Rd.s3.cur!=null];
 s.people.forEach(function(p,i){var a=busy[i]&&PF.live?Math.sin(s.t*14+i)*.55:0;p.userData.armL.rotation.x=-.9+a;p.userData.armR.rotation.x=-.9-a;p.position.y=busy[i]&&PF.live?Math.abs(Math.sin(s.t*7))*.04:0});
 var idle=PF.live&&!(Rd.p.busy>0)&&!Rd.q12.length&&Rd.cust.length<PFN;
 s.ring.material.color.set(idle?"#FF8A73":"#5FE3A9");s.ring.material.opacity=idle?.55+.4*Math.abs(Math.sin(s.t*4)):.85;
 s.lamp.material.emissive.set(Rd.repair>0&&Math.sin(s.t*12)>0?"#FF3B1F":"#000000");s.lamp.material.color.set(Rd.repair>0?"#FF6A4D":"#3C1C16");
 var P=P3POS,V=function(x,y,z){return new T.Vector3(x,y,z)};
 var w12=Rd.s1.out.length+Rd.q12.length,w23=Rd.p.out.length+Rd.q23.length;
 p3SetLabel(s.labels,"w12",p3L("wip",{n:Rd.q12.length}),V(P.q12,1.75,.2),{bg:Rd.q12.length>3?"rgba(194,65,12,.9)":"rgba(7,42,32,.86)",h:.46});
 p3SetLabel(s.labels,"w23",p3L("wip",{n:Rd.q23.length}),V(P.q23,1.75,.2),{bg:Rd.q23.length>3?"rgba(194,65,12,.9)":"rgba(7,42,32,.86)",h:.46});
 p3SetLabel(s.labels,"st2",idle?p3L("idle"):Rd.repair>0?p3L("rep"):"",V(P.s2,3.35,-1.15),{bg:"rgba(194,65,12,.92)",h:.46}).visible=idle;
 p3SetLabel(s.labels,"rep",p3L("rep"),V(P.s1,3.35,-1.15),{bg:"rgba(194,65,12,.92)",h:.46}).visible=Rd.repair>0;
 p3SetLabel(s.labels,"cnt",Rd.cust.length+" / "+PFN,V(P.cust,1.55,1.1),{h:.46});
 if(Rd.scrap.length)p3SetLabel(s.labels,"scr",p3L("scrap")+": "+Rd.scrap.length,V(P.s2,1.25,2.4),{bg:"rgba(122,46,30,.92)",h:.4});
 s.R.render(s.scene,s.cam)}

/* hook into the game */
setTimeout(function(){if(typeof pOpen!=="function"||pOpen._p3)return;var po=pOpen;pOpen=function(){p3Dispose();var r=po.apply(this,arguments);p3Mount();return r};pOpen._p3=1;if(typeof pfOpen!=="undefined")pfOpen=pOpen},0);
