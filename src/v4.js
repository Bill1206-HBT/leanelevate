/* ================= LeanElevate · V4 home ================= */
var V4X={eb:["Learn · Practice · Improve","Học · Thực hành · Cải tiến"],tag:["Your progress","Tiến độ của bạn"],
 n1:["learning modules","module học"],n2:["bilingual lessons","bài học song ngữ"],n3:["hands-on & knowledge games","game thực hành & ôn tập"],n4:["Lean tools","công cụ Lean"],n5:["real case studies","case study thực tế"],
 s1:["modules","module"],s2:["lessons","bài"],s3:["simulations","mô phỏng"],s4:["tools","công cụ"],prog:["Your progress","Tiến độ của bạn"]};
function v4L(k){return V4X[k][S.lang==="vi"?1:0]}
function v4Dash(){var hero=document.querySelector("#main .hero2");if(!hero)return;
 var pt=progTotals(),c=nextMod(),st=status(c),pc=Math.round(pt.r/Math.max(1,pt.t)*100),prog=hero.querySelector(".hprog"),nt=typeof TOOLS!=="undefined"?TOOLS.length:0,nc=(NEWS||[]).filter(function(n){return n.kind!=="news"}).length;
 var sec=document.createElement("section");sec.className="v4hero v4band";
 sec.innerHTML='<div class="v4in"><div><span class="v4eb">'+v4L("eb")+'</span><h1>Lean<em>Elevate</em></h1><span class="v4slo">Elevate <b>Skills.</b> Elevate <b>Performance.</b></span><p class="lead">'+U("h2_p")+'</p>'+
  '<div class="row"><button class="btn pri" data-open="'+c.id+'">'+LBPLAY+(st==="new"?U("goS"):U("cont"))+': M'+(c.n<10?"0":"")+c.n+' '+esc(T(c.t))+'</button><button class="btn ghost" data-go="games">'+V3IC.pad+v3L("play")+'</button></div>'+
  '<div class="v4stats"><span><b>'+MODS.length+'</b>'+v4L("s1")+'</span><span><b>'+pt.t+'</b>'+v4L("s2")+'</span><span><b>4</b>'+v4L("s3")+'</span><span><b>'+nt+'</b>'+v4L("s4")+'</span></div></div>'+
  '<div class="v4vis"><span class="v4tag">Elevate Skills. Elevate Performance.</span>'+v3Scene()+'<div class="v4vbar">'+v3Ring(pc)+'<div><b>'+v4L("tag")+'</b><span>'+pt.r+' / '+pt.t+' '+v3L("ringS")+'</span></div><button class="btn go" data-scroll="path">'+U("h2_path")+' →</button></div></div></div>';
 hero.replaceWith(sec);
 if(prog){var pc2=document.createElement("div");pc2.className="card v4prog";pc2.innerHTML='<span class="t">'+v4L("prog")+'</span>';pc2.appendChild(prog);sec.after(pc2)}
}
