/* ---------- Cut the changeover (SMED): 3D press cell (uses the helpers in pf3d.js) ---------- */
var M3={on:true,state:null};
try{if(localStorage.getItem("le_sm3d")==="0")M3.on=false}catch(e){}
var M3X={
 shelf:["Fixture rack","Kệ đồ gá"],tool:["Tool drawer","Tủ dụng cụ"],shadow:["Shadow board","Bảng bóng"],cart:["Cart","Xe đẩy"],press:["Press","Máy ép"],
 runA:["▶ Running order A","▶ Đang chạy đơn A"],stop:["⏹ STOPPED {s} s","⏹ DỪNG {s} s"],runB:["▶ Running order B","▶ Đang chạy đơn B"],
 lost:["Stopped {s} s","Đã dừng {s} s"]
};
function m3L(k,o){var v=M3X[k]||P3X[k],s=v?v[S.lang==="vi"?1:0]:k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
/* x positions on the floor (left → right) */
var M3P={shelf:-7.4,tool:-4.5,cart:-1.7,mach:2.1,idle:.2};
/* fixture resting spots [x,y,z] */
var M3F={shelfA:[-7.4,1.72,-.15],shelfB:[-7.4,1.02,-.15],cart:[-2.05,1.12,.15],cart2:[-1.35,1.12,.15],mach:[2.1,1.42,.25]};
/* jobs that carry a fixture: [from, to, fixture]; others happen in place */
var M3C={old:{1:["shelf","cart","B"],2:["mach","cart","A"],3:["cart","mach","B"],4:["cart","shelf","A"]},new:{0:["shelf","cart","B"],2:["cart","shelf","A"]}};
function m3Show(){return !!SM&&(SM.intro||SM.ph==="old"||SM.ph==="new")}
function m3Mount(){var area=document.getElementById("smarea");if(!area||!p3GL())return;var old=document.getElementById("sm3d");if(old)old.remove();
 var w=document.createElement("div");w.id="sm3d";w.className="pf3d"+(M3.on?"":" off");
 w.innerHTML='<div class="pf3dbar"><span class="pf3dt">'+p3L("t3")+'</span><span class="pf3dh">'+p3L("drag")+'</span><button class="pf3dtg" data-m3="tg">'+p3L(M3.on?"hide":"show")+'</button></div><div class="pf3dc" id="sm3dc"><div class="pf3dld">'+p3L("load")+'</div></div>';
 area.parentNode.insertBefore(w,area);var r=document.querySelector(".pf.lb.sm");if(r)r.classList.toggle("has3d",M3.on&&m3Show());w.style.display=m3Show()?"":"none";
 if(M3.on)p3Load(m3Init)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-m3="tg"]');if(!b)return;M3.on=!M3.on;try{localStorage.setItem("le_sm3d",M3.on?"1":"0")}catch(x){}m3Dispose();m3Mount()});
function m3Mat(c,o){o=o||{};o.color=c;if(o.roughness==null)o.roughness=.65;return new THREE.MeshStandardMaterial(o)}
function m3Box(w,h,d,c,x,y,z,par,o){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m3Mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par.add(m);return m}
function m3Fixture(id,col){var g=new THREE.Group(),T=THREE;m3Box(.62,.24,.62,col,0,0,0,g,{roughness:.45,metalness:.15});
 var bolts=[];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){var b=new T.Mesh(new T.CylinderGeometry(.045,.045,.16,8),m3Mat("#3A4640",{metalness:.6,roughness:.35}));b.position.set(s[0]*.22,.16,s[1]*.22);g.add(b);bolts.push(b)});
 var c=document.createElement("canvas");c.width=c.height=64;var x=c.getContext("2d");x.fillStyle=col;x.fillRect(0,0,64,64);x.fillStyle="#14202B";x.font="800 44px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(id,32,35);
 var face=new T.Mesh(new T.PlaneGeometry(.4,.2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));face.position.set(0,0,.312);g.add(face);
 g.userData.bolts=bolts;return g}
function m3Init(){var host=document.getElementById("sm3dc");if(!host||!window.THREE||!SM)return;host.innerHTML="";var T=THREE,W=host.clientWidth||800,H=host.clientHeight||380;
 var R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;host.appendChild(R.domElement);
 var sc=new T.Scene();sc.background=new T.Color("#0E3B2E");sc.fog=new T.Fog("#0E3B2E",26,46);var cam=new T.PerspectiveCamera(36,W/H,.1,100);
 sc.add(new T.HemisphereLight("#FFFFFF","#1E4D3E",.9));var sun=new T.DirectionalLight("#ffffff",.9);sun.position.set(-6,14,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);var sh=sun.shadow.camera;sh.left=-14;sh.right=14;sh.top=8;sh.bottom=-8;sc.add(sun);
 var floor=new T.Mesh(new T.PlaneGeometry(80,50),m3Mat("#0F4636",{roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
 var grid=new T.GridHelper(80,80,"#17614B","#145542");grid.position.y=.002;sc.add(grid);
 /* yellow walkway lines */
 [-1.45,1.75].forEach(function(z){var l=new T.Mesh(new T.PlaneGeometry(14,.07),new T.MeshBasicMaterial({color:"#F2C14E"}));l.rotation.x=-Math.PI/2;l.position.set(-1.8,.004,z);sc.add(l)});
 /* fixture rack */
 var rack=new T.Group();[-.55,.55].forEach(function(x){m3Box(.08,2.1,.08,"#6D573C",x,1.05,-.5,rack);m3Box(.08,2.1,.08,"#6D573C",x,1.05,.2,rack)});
 [.86,1.56,2.1].forEach(function(y){m3Box(1.2,.06,.8,"#8A6F4E",0,y,-.15,rack)});rack.position.x=M3P.shelf;sc.add(rack);
 /* old: tool drawer with scattered tools */
 var drawer=new T.Group();m3Box(1.1,1.2,.8,"#4A5A48",0,.6,-.2,drawer);[.35,.75].forEach(function(y){m3Box(.94,.3,.04,"#3A4838",0,y,.22,drawer)});
 [[-.3,.3],[.1,-.5],[.35,.9]].forEach(function(p){var t=m3Box(.5,.06,.08,"#A9B8A2",p[0],1.24,-.2,drawer,{metalness:.5});t.rotation.y=p[1]});drawer.position.x=M3P.tool;sc.add(drawer);
 /* new: shadow board */
 var board=new T.Group();m3Box(1.3,1.1,.08,"#E8E2CF",0,1.45,-.4,board);m3Box(.1,.9,.1,"#6D573C",0,.45,-.4,board);
 var wr=m3Box(.62,.07,.04,"#5F7D9A",0,1.62,-.33,board,{metalness:.4});wr.rotation.z=.7;var sil=new T.Mesh(new T.PlaneGeometry(.66,.11),new T.MeshBasicMaterial({color:"#2F3D2F"}));sil.position.set(0,1.62,-.355);sil.rotation.z=.7;board.add(sil);
 board.position.x=M3P.tool;board.userData.wr=wr;sc.add(board);
 /* cart */
 var cart=new T.Group();m3Box(1.5,.07,.8,"#8FA0A8",0,.97,.15,cart,{metalness:.4});m3Box(1.5,.05,.8,"#6B7A80",0,.35,.15,cart);
 [[-.7,-.22],[.7,-.22],[-.7,.52],[.7,.52]].forEach(function(p){m3Box(.05,.7,.05,"#6B7A80",p[0],.65,p[1],cart);var wh=new T.Mesh(new T.CylinderGeometry(.11,.11,.07,14),m3Mat("#22302A"));wh.rotation.x=Math.PI/2;wh.position.set(p[0],.11,p[1]);cart.add(wh)});
 cart.position.x=M3P.cart;sc.add(cart);
 /* press */
 var press=new T.Group(),pc="#56707F";m3Box(2.6,1.2,1.4,pc,0,.6,.1,press);m3Box(.5,3.1,1.2,"#4B6372",1.05,1.55,.1,press);m3Box(2.6,.5,1.3,"#4B6372",0,3.05,.1,press);
 m3Box(1.1,.08,1.1,"#2F3D36",0,1.24,.25,press);
 var ram=m3Box(.7,.9,.7,"#8FA0A8",0,2.35,.25,press,{metalness:.5,roughness:.35});
 /* lever (new) */
 var lev=new T.Group();m3Box(.12,.12,.12,"#2F3D36",0,0,0,lev);var arm=m3Box(.07,.7,.07,"#91ED51",0,.35,0,lev);var knob=new T.Mesh(new T.SphereGeometry(.1,14,10),m3Mat("#91ED51"));knob.position.y=.72;lev.add(knob);lev.position.set(-1.05,1.3,.75);press.add(lev);
 /* stack light */
 var pole=m3Box(.06,1.3,.06,"#4B6372",1.05,3.6,-.35,press);var lt=new T.Mesh(new T.CylinderGeometry(.13,.13,.26,14),new T.MeshStandardMaterial({color:"#91ED51",emissive:"#91ED51",emissiveIntensity:.8}));lt.position.set(1.05,4.3,-.35);press.add(lt);
 press.position.x=M3P.mach;sc.add(press);
 /* conveyor out of the press */
 var conv=m3Box(6.5,.14,.8,"#2F3D36",M3P.mach+4.6,.75,.25,sc,{roughness:.6});
 var prods=[];for(var i=0;i<7;i++){var p=m3Box(.42,.22,.42,"#7CC6FE",0,.93,.25,sc,{roughness:.5});prods.push(p)}
 /* fixtures + worker */
 var fA=m3Fixture("A","#7CC6FE"),fB=m3Fixture("B","#F2C14E");sc.add(fA);sc.add(fB);fA.position.set.apply(fA.position,M3F.mach);fB.position.set.apply(fB.position,M3F.shelfB);
 var wk=p3Person("#7CC6FE");wk.position.set(M3P.idle,0,1.05);sc.add(wk);
 var wrench=m3Box(.42,.06,.06,"#A9B8A2",0,0,0,sc,{metalness:.5});wrench.visible=false;
 var barBg=new T.Sprite(new T.SpriteMaterial({color:"#06221A",transparent:true,opacity:.9,depthTest:false})),barFg=new T.Sprite(new T.SpriteMaterial({color:"#F2C14E",depthTest:false}));barBg.scale.set(1.9,.16,1);barFg.scale.set(1.8,.1,1);barFg.center.set(0,.5);barBg.renderOrder=11;barFg.renderOrder=12;sc.add(barBg);sc.add(barFg);
 M3.state={R:R,scene:sc,cam:cam,host:host,labels:{},drawer:drawer,board:board,ram:ram,lev:lev,arm:arm,lt:lt,prods:prods,fA:fA,fB:fB,wk:wk,wrench:wrench,barBg:barBg,barFg:barFg,az:0,el:.5,dist:12.2,t:0,last:performance.now(),belt:0,wx:M3P.idle,flip:0};
 m3Cam();
 var cv=R.domElement,drag=null;cv.style.touchAction="pan-y";
 cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,az:M3.state.az,el:M3.state.el};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",function(e){var s=M3.state;if(!drag||!s)return;s.az=Math.max(-.8,Math.min(.8,drag.az-(e.clientX-drag.x)*.005));s.el=Math.max(.25,Math.min(1.05,drag.el+(e.clientY-drag.y)*.004));m3Cam()});
 cv.addEventListener("pointerup",function(){drag=null});cv.addEventListener("pointercancel",function(){drag=null});
 M3.ro=new ResizeObserver(function(){var s=M3.state;if(!s)return;var w=s.host.clientWidth,h=s.host.clientHeight;if(!w||!h)return;s.R.setSize(w,h);s.cam.aspect=w/h;s.cam.updateProjectionMatrix();m3Cam()});M3.ro.observe(host);
 M3.raf=requestAnimationFrame(m3Loop)}
function m3Cam(){var s=M3.state;if(!s)return;var asp=s.cam.aspect||2.4,d=s.dist*Math.max(1,2.3/asp);s.cam.position.set(Math.sin(s.az)*Math.cos(s.el)*d+.4,Math.sin(s.el)*d,Math.cos(s.az)*Math.cos(s.el)*d);s.cam.lookAt(.4,1.55,0)}
function m3Dispose(){if(M3.raf)cancelAnimationFrame(M3.raf);M3.raf=null;if(M3.ro){M3.ro.disconnect();M3.ro=null}var s=M3.state;if(s){try{s.R.dispose();s.R.forceContextLoss&&s.R.forceContextLoss()}catch(e){}}M3.state=null}
function m3Lab(key,text,pos,opt){var s=M3.state,sv=P3.state;P3.state=s;var r=p3SetLabel(s.labels,key,text,pos,opt);P3.state=sv;r.position.copy(pos);r.visible=true;return r}
function m3Ease(a,b,k){return a+(b-a)*k}
function m3Loop(){var s=M3.state;if(!s)return;if(!document.body.contains(s.host)||!SM||view!=="games"||GV!=="sm"){m3Dispose();return}
 M3.raf=requestAnimationFrame(m3Loop);var now=performance.now(),dt=Math.min(.05,(now-s.last)/1000);s.last=now;s.t+=dt;
 var wrap=document.getElementById("sm3d"),show=m3Show();if(wrap){wrap.style.display=show?"":"none";wrap.parentNode.classList.toggle("has3d",show)}if(!show)return;
 var T=THREE,k=1-Math.exp(-dt*7),isNew=SM.ph==="new"&&!SM.intro,g=SM.intro?null:SM.g,mode=isNew?"new":"old",E=smEls();
 s.drawer.visible=!isNew;s.board.visible=isNew;s.lev.visible=isNew;
 /* machine state */
 var mach=g?g.mach:"A",running=mach!=="stop";
 s.lt.material.color.set(running?"#91ED51":"#FF5A3C");s.lt.material.emissive.set(running?"#91ED51":"#FF5A3C");s.lt.material.emissiveIntensity=running?.8:.5+.5*Math.abs(Math.sin(s.t*5));
 s.ram.position.y=running?2.35-.42*Math.max(0,Math.sin(s.t*5)):m3Ease(s.ram.position.y,2.55,k);
 if(running)s.belt+=dt*1.1;var pc=mach==="B"?"#F2C14E":"#7CC6FE";
 s.prods.forEach(function(p,i){var u=((s.belt*.6+i/7)%1);p.position.x=M3P.mach+1.6+u*6;if(running)p.material.color.set(u<.12?pc:p.material.color.getStyle())});
 /* fixtures: resting spots from the game state, carried while a job is under way */
 var f=smFix(),cur=g&&g.cur,carry=cur&&M3C[mode][cur.i],prog=cur?Math.max(0,Math.min(1,1-cur.left/E[cur.i].t)):0;
 if(g!==s.g){s.g=g;s.wT=M3P.idle}var tgt={A:M3F[f.A].slice(),B:M3F[f.B].slice()},wx=s.wT,inHand=null;if(cur&&!carry)wx=s.wT=M3P[E[cur.i].loc];
 if(carry){var x0=M3P[carry[0]],x1=M3P[carry[1]];s.wT=x1;if(prog<.3)wx=x0;else{wx=m3Ease(x0,x1,Math.min(1,(prog-.3)/.6));inHand=carry[2]}}
 s.wx=m3Ease(s.wx,wx,1-Math.exp(-dt*9));var moving=Math.abs(wx-s.wx)>.05;s.wk.position.x=s.wx;s.wk.position.y=moving?Math.abs(Math.sin(s.t*12))*.06:0;
 s.wk.rotation.y=moving?(wx>s.wx?Math.PI/2:-Math.PI/2)*.6:0;
 if(inHand)tgt[inHand]=[s.wx,1.35,1.55];
 /* the one-touch swap: both fixtures slide at once */
 if(isNew&&cur&&cur.i===1){tgt.A=[m3Ease(M3F.mach[0],M3F.cart2[0],prog),M3F.mach[1]+.3*Math.sin(prog*Math.PI),.25];tgt.B=[m3Ease(M3F.cart[0],M3F.mach[0],prog),M3F.mach[1]+.3*Math.sin(prog*Math.PI),.25];s.flip=prog}
 else s.flip=m3Ease(s.flip,g&&g.done[1]&&isNew?1:0,k);
 s.arm.parent.rotation.z=-.9*s.flip+.45;
 ["A","B"].forEach(function(id){var o=id==="A"?s.fA:s.fB,t=tgt[id],kk=inHand===id||(isNew&&cur&&cur.i===1)?1:k;o.position.x=m3Ease(o.position.x,t[0],kk);o.position.y=m3Ease(o.position.y,t[1],kk);o.position.z=m3Ease(o.position.z,t[2],kk);
  var onMach=Math.abs(o.position.x-M3F.mach[0])<.2;o.userData.bolts.forEach(function(b,bi){b.visible=!isNew&&onMach;b.position.y=.16})});
 /* bolts spin/rise while unscrewing (old job 2) or tightening (old job 3) */
 var arms=0;
 if(cur&&!isNew&&(cur.i===2||cur.i===3)){var fx=cur.i===2?s.fA:s.fB;fx.userData.bolts.forEach(function(b,bi){b.visible=true;b.rotation.y=s.t*18;b.position.y=.16+(cur.i===2?prog:1-prog)*.18})}
 if(cur)arms=Math.sin(s.t*14)*.6;
 s.wk.userData.armL.rotation.x=cur?-1.1+arms:0;s.wk.userData.armR.rotation.x=cur?-1.1-arms:0;s.wk.userData.body.material.color.set(cur?"#F2C14E":"#7CC6FE");
 /* wrench: searched in the drawer, then carried */
 var hasW=!isNew&&g&&(g.done[0]||(cur&&cur.i===0&&prog>.7));s.wrench.visible=!!hasW&&!(g&&g.done[3]&&!cur);if(s.wrench.visible){s.wrench.position.set(s.wx+.42,1.05,1.3);s.wrench.rotation.z=.4}
 /* labels */
 [["shelf","shelf"],["tool",isNew?"shadow":"tool"],["cart","cart"],["mach","press"]].forEach(function(x){m3Lab("n"+x[0],m3L(x[1]),new T.Vector3(M3P[x[0]],.25,2.15),{h:.42})});
 var stopS=g?smF(g.stop):"0.0",st=mach==="A"?m3L("runA"):mach==="stop"?m3L("stop",{s:stopS}):m3L("runB");
 m3Lab("state",st,new T.Vector3(M3P.mach,4.05,.2),{bg:mach==="stop"?"rgba(194,65,12,.95)":"rgba(7,42,32,.9)",h:.55});
 if(mach==="B"&&g)m3Lab("lost",m3L("lost",{s:stopS}),new T.Vector3(M3P.mach,3.6,.2),{bg:g.stop>2.05?"rgba(194,65,12,.9)":"rgba(95,227,169,.95)",fg:g.stop>2.05?"#fff":"#06221A",h:.42});else if(s.labels.lost)s.labels.lost.visible=false;
 var showBar=!!cur;s.barBg.visible=s.barFg.visible=showBar;
 if(showBar){var y=2.75;s.barBg.position.set(s.wx,y,1.05);s.barFg.scale.x=Math.max(.001,1.8*prog);s.barFg.position.set(s.wx-.9,y,1.05);
  m3Lab("now",smV(E[cur.i].n),new T.Vector3(s.wx,3.12,1.05),{bg:"rgba(242,193,78,.95)",fg:"#14202B",h:.46})}else if(s.labels.now)s.labels.now.visible=false;
 s.R.render(s.scene,s.cam)}
setTimeout(function(){if(typeof smOpen!=="function"||smOpen._m3)return;var so=smOpen;smOpen=function(){m3Dispose();var r=so.apply(this,arguments);m3Mount();return r};smOpen._m3=1},0);

/* ---------- play layout: bring the whole game into view when a run starts ---------- */
function gFit(root){if(!root)return;var nav=document.querySelector("nav"),nh=nav?nav.getBoundingClientRect().height:0,r=root.getBoundingClientRect();
 if(r.top<nh||r.bottom>window.innerHeight+2)window.scrollTo({top:Math.max(0,window.scrollY+r.top-nh-8),behavior:"smooth"})}
/* when a new part opens, bring the game frame up under the menu */
setTimeout(function(){[["smNextPh",".pf.lb.sm"],["smBack",".pf.lb.sm"],["lNext",".pf.lb"],["lBack",".pf.lb"],["pNext",".pf"],["pBack",".pf"]].forEach(function(x){var f=window[x[0]];if(typeof f!=="function"||f._gf)return;var w=function(){var r=f.apply(this,arguments);setTimeout(function(){gFit(document.querySelector(x[1]))},60);return r};w._gf=1;window[x[0]]=w})},0);
