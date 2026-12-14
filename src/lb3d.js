/* ---------- Time study & line balancing: 3D line view (uses the helpers in pf3d.js) ---------- */
var L3={on:true,state:null};
try{if(localStorage.getItem("le_lb3d")==="0")L3.on=false}catch(e){}
var L3X={tk:["Takt {t} s","Takt {t} s"],now:["Now: {s}","Đang làm: {s}"],st:["Station {n}","Trạm {n}"],tot:["{t} s","{t} s"]};
function l3L(k,o){var v=L3X[k]||P3X[k],s=v?v[S.lang==="vi"?1:0]:k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function l3Mount(){var area=document.getElementById("lbarea");if(!area||!p3GL())return;var old=document.getElementById("lb3d");if(old)old.remove();
 var w=document.createElement("div");w.id="lb3d";w.className="pf3d"+(L3.on?"":" off");
 w.innerHTML='<div class="pf3dbar"><span class="pf3dt">'+p3L("t3")+'</span><span class="pf3dh">'+p3L("drag")+'</span><button class="pf3dtg" data-l3="tg">'+p3L(L3.on?"hide":"show")+'</button></div><div class="pf3dc" id="lb3dc"><div class="pf3dld">'+p3L("load")+'</div></div>';
 area.parentNode.insertBefore(w,area);var lb=document.querySelector(".pf.lb");if(lb)lb.classList.toggle("has3d",L3.on);
 if(L3.on)p3Load(l3Init)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-l3="tg"]');if(!b)return;L3.on=!L3.on;try{localStorage.setItem("le_lb3d",L3.on?"1":"0")}catch(x){}l3Dispose();l3Mount()});
var L3GAP=3.1,L3K=.062;
function l3X(i,n){return (i-(n-1)/2)*L3GAP}
function l3Init(){var host=document.getElementById("lb3dc");if(!host||!window.THREE||!LB)return;host.innerHTML="";var T=THREE,W=host.clientWidth||800,H=host.clientHeight||380;
 var R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;host.appendChild(R.domElement);
 var sc=new T.Scene();sc.background=new T.Color("#0E3B2E");sc.fog=new T.Fog("#0E3B2E",24,44);var cam=new T.PerspectiveCamera(36,W/H,.1,100);
 sc.add(new T.HemisphereLight("#FFFFFF","#1E4D3E",.9));var sun=new T.DirectionalLight("#ffffff",.9);sun.position.set(-6,14,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);var sh=sun.shadow.camera;sh.left=-14;sh.right=14;sh.top=8;sh.bottom=-8;sc.add(sun);
 var floor=new T.Mesh(new T.PlaneGeometry(80,50),new T.MeshStandardMaterial({color:"#0F4636",roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
 var grid=new T.GridHelper(80,80,"#17614B","#145542");grid.position.y=.002;sc.add(grid);
 /* conveyor in front of the tables */
 var conv=new T.Mesh(new T.BoxGeometry(19,.18,.55),new T.MeshStandardMaterial({color:"#2F3D36",roughness:.6}));conv.position.set(0,.62,1.05);conv.castShadow=conv.receiveShadow=true;sc.add(conv);
 for(var r=-9;r<=9;r+=.6){var rl=new T.Mesh(new T.CylinderGeometry(.07,.07,.56,10),new T.MeshStandardMaterial({color:"#56645D"}));rl.rotation.x=Math.PI/2;rl.position.set(r,.73,1.05);sc.add(rl)}
 /* flashlight product */
 var prod=new T.Group(),bodyM=new T.MeshStandardMaterial({color:"#CFD6D2",metalness:.3,roughness:.4}),b1=new T.Mesh(new T.CylinderGeometry(.13,.13,.62,18),bodyM);b1.rotation.z=Math.PI/2;prod.add(b1);
 var hd=new T.Mesh(new T.CylinderGeometry(.2,.14,.22,18),new T.MeshStandardMaterial({color:"#F2C14E"}));hd.rotation.z=-Math.PI/2;hd.position.x=.4;prod.add(hd);
 var lens=new T.Mesh(new T.CircleGeometry(.17,18),new T.MeshStandardMaterial({color:"#FFF6C8",emissive:"#3a3000"}));lens.rotation.y=Math.PI/2;lens.position.x=.515;prod.add(lens);prod.children.forEach(function(c){c.castShadow=true});prod.position.set(-8,.98,1.05);sc.add(prod);
 /* takt plane (used in balancing) */
 var takt=new T.Mesh(new T.BoxGeometry(17,.025,1.1),new T.MeshBasicMaterial({color:"#FF5A3C",transparent:true,opacity:.38,depthWrite:false}));takt.visible=false;sc.add(takt);
 /* progress bar sprite-like plane for the active step */
 var barBg=new T.Sprite(new T.SpriteMaterial({color:"#06221A",transparent:true,opacity:.9,depthTest:false})),barFg=new T.Sprite(new T.SpriteMaterial({color:"#F2C14E",depthTest:false}));barBg.scale.set(1.9,.16,1);barFg.scale.set(1.8,.1,1);barBg.renderOrder=11;barFg.renderOrder=12;sc.add(barBg);sc.add(barFg);
 L3.state={R:R,scene:sc,cam:cam,host:host,stations:[],labels:{},prod:prod,takt:takt,barBg:barBg,barFg:barFg,blocks:{},n:0,az:0,el:.55,dist:14.6,t:0,last:performance.now()};
 l3Build(LBINIT.length);p3CamFor(L3.state);
 var cv=R.domElement,drag=null;cv.style.touchAction="pan-y";
 cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,az:L3.state.az,el:L3.state.el};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",function(e){var s=L3.state;if(!drag||!s)return;s.az=Math.max(-.75,Math.min(.75,drag.az-(e.clientX-drag.x)*.005));s.el=Math.max(.28,Math.min(1.05,drag.el+(e.clientY-drag.y)*.004));p3CamFor(s)});
 cv.addEventListener("pointerup",function(){drag=null});cv.addEventListener("pointercancel",function(){drag=null});
 L3.ro=new ResizeObserver(function(){var s=L3.state;if(!s)return;var w=s.host.clientWidth,h=s.host.clientHeight;if(!w||!h)return;s.R.setSize(w,h);s.cam.aspect=w/h;s.cam.updateProjectionMatrix();p3CamFor(s)});L3.ro.observe(host);
 L3.raf=requestAnimationFrame(l3Loop)}
function p3CamFor(s){var asp=s.cam.aspect||2.4,d=s.dist*Math.max(.8,2.3/asp)*Math.max(1,(s.n||5)/5.2);s.cam.position.set(Math.sin(s.az)*Math.cos(s.el)*d,Math.sin(s.el)*d,Math.cos(s.az)*Math.cos(s.el)*d);s.cam.lookAt(0,1,.2)}
function l3Build(n){var s=L3.state,sc=s.scene;s.stations.forEach(function(o){sc.remove(o.g)});s.stations=[];Object.keys(s.labels).forEach(function(k){var l=s.labels[k];sc.remove(l);l.material.map.dispose();l.material.dispose()});s.labels={};
 for(var i=0;i<n;i++){var g=new THREE.Group(),x=l3X(i,n),tb=p3Table(0,2.4),pp=p3Person("#7CC6FE");pp.position.set(0,0,-1.15);g.add(tb);g.add(pp);g.position.x=x;sc.add(g);s.stations.push({g:g,p:pp,x:x})}
 s.n=n;p3CamFor(s)}
function l3Lab(key,text,pos,opt){var s=L3.state,sv=P3.state;P3.state=s;var r=p3SetLabel(s.labels,key,text,pos,opt);P3.state=sv;return r}
function l3Dispose(){if(L3.raf)cancelAnimationFrame(L3.raf);L3.raf=null;if(L3.ro){L3.ro.disconnect();L3.ro=null}var s=L3.state;if(s){try{s.R.dispose();s.R.forceContextLoss&&s.R.forceContextLoss()}catch(e){}}L3.state=null}
function l3Loop(){var s=L3.state;if(!s)return;if(!document.body.contains(s.host)||!LB||view!=="games"||GV!=="lb"){l3Dispose();return}
 L3.raf=requestAnimationFrame(l3Loop);var now=performance.now(),dt=Math.min(.05,(now-s.last)/1000);s.last=now;s.t+=dt;
 var wrap=document.getElementById("lb3d"),hide=LB.ph==="cmp";if(wrap){wrap.style.display=hide?"none":"";wrap.parentNode.classList.toggle("has3d",!hide)}if(hide)return;
 var T=THREE,bal=LB.ph==="bal"&&!LB.intro,st=bal?LB.st:LBINIT,n=st.length;if(n!==s.n)l3Build(n);
 /* station labels */
 s.stations.forEach(function(o,i){var L=l3Lab("st"+i,l3L("st",{n:i+1}),new T.Vector3(o.x,2.75,-1.15));if(bal)L.position.set(o.x,.25,1.85);else L.position.set(o.x,2.75,-1.15)});
 var act=-1,prog=0,curName="";
 if(!bal&&LB.ph==="study"&&LB.live){var e=lSim(),C=lCum(),cur=C.findIndex(function(x){return x>e});if(cur>=0&&e>=0){LBINIT.forEach(function(q,si){if(q.indexOf(cur)>=0)act=si});var st0=cur?C[cur-1]:0;prog=Math.max(0,Math.min(1,(e-st0)/LBEL[cur][1]));curName=lV(LBEL[cur][0])}}
 /* people */
 s.stations.forEach(function(o,i){var on=i===act,emp=bal&&!st[i].length;o.p.visible=!emp;var a=on?Math.sin(s.t*14+i)*.55:0;o.p.userData.armL.rotation.x=-.9+a;o.p.userData.armR.rotation.x=-.9-a;o.p.position.y=on?Math.abs(Math.sin(s.t*7))*.04:0;
  o.p.userData.body.material.color.set(on?"#F2C14E":"#7CC6FE")});
 /* product travels to the active station */
 var px=act>=0?s.stations[act].x:(LB.ph==="study"&&LB.live?s.stations[n-1].x+2.2:s.stations[0].x-2.4);s.prod.visible=!bal;s.prod.position.x+=(px-s.prod.position.x)*(1-Math.exp(-dt*6));
 /* active step label + progress bar */
 var showBar=act>=0;s.barBg.visible=s.barFg.visible=showBar;
 if(showBar){var ax=s.stations[act].x,y=3.25;s.barBg.position.set(ax,y,-1.15);s.barFg.scale.x=Math.max(.001,1.8*prog);s.barFg.center.set(0,.5);s.barFg.position.set(ax-.9,y,-1.15);
  l3Lab("now",curName,new T.Vector3(ax,3.62,-1.15),{bg:"rgba(242,193,78,.95)",fg:"#14202B",h:.5}).visible=true}else if(s.labels.now)s.labels.now.visible=false;
 /* yamazumi blocks in balancing */
 var want={};if(bal){var k=lKpi(st);st.forEach(function(q,si){var y=.86,x=s.stations[si].x;q.forEach(function(ei){var h=LBEL[ei][1]*L3K,key="b"+ei,m=s.blocks[key];
   if(!m){m=new T.Mesh(new T.BoxGeometry(.9,1,.9),new T.MeshStandardMaterial({color:LBCOL[ei],roughness:.55}));m.castShadow=true;m.position.set(x,y+h/2,.05);s.scene.add(m);s.blocks[key]=m}
   m.scale.y=Math.max(.01,h-.02);m.position.x+=(x-m.position.x)*(1-Math.exp(-dt*8));m.position.y+=(y+h/2-m.position.y)*(1-Math.exp(-dt*8));m.position.z=.05;want[key]=1;y+=h});
   var over=k.ts[si]>LBT;l3Lab("t"+si,k.ts[si]+" s",new T.Vector3(x,y+.35,.05),{bg:over?"rgba(194,65,12,.95)":"rgba(7,42,32,.86)",h:.42}).visible=!!q.length});
  s.takt.visible=true;s.takt.position.set(0,.86+LBT*L3K,.05);s.takt.scale.x=Math.max(.4,(n*L3GAP)/17);l3Lab("takt",l3L("tk",{t:LBT}),new T.Vector3(s.stations[0].x-1.75,.86+LBT*L3K,.05),{bg:"rgba(194,65,12,.95)",h:.42}).visible=true}
 else{s.takt.visible=false;if(s.labels.takt)s.labels.takt.visible=false;Object.keys(s.labels).forEach(function(k){if(/^t\d/.test(k))s.labels[k].visible=false})}
 Object.keys(s.blocks).forEach(function(k){if(!want[k]){s.scene.remove(s.blocks[k]);s.blocks[k].material.dispose();delete s.blocks[k]}});
 s.R.render(s.scene,s.cam)}
setTimeout(function(){if(typeof lbOpen!=="function"||lbOpen._l3)return;var lo=lbOpen;lbOpen=function(){l3Dispose();var r=lo.apply(this,arguments);l3Mount();return r};lbOpen._l3=1},0);
