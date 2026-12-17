/* ---------- Games hub: two sections + dashboard showcase ---------- */
var GSIM=["gw","s5","pf","lb","sm"];
function gIcon(id,k){return id==="gw"?GWIC:id==="s5"?S5IC:id==="pf"?PFIC:id==="lb"?LBIC:id==="sm"?SMIC:ic(k,30)}
function gSimList(d){return [["gw","gw_t","gw_d","gs_m_gw",d.best.gw!=null?d.best.gw+' '+U("gb_score").toLowerCase():''],["s5","g5_t","g5_d","gs_m_s5",d.best.s5!=null?(d.best.s5/10).toFixed(1)+' s':''],["pf","pf_t","pf_d","gs_m_pf",d.best.pf!=null?(d.best.pf/10).toFixed(1)+' s':''],["lb","lb_t","lb_d","gs_m_lb",''],["sm","sm_t","sm_d","gs_m_sm",d.best.sm!=null?(d.best.sm/10).toFixed(1)+' s':'']]}
function gMemList(d){return [["blast","gb_t","gb_d","",d.best["blast:"+GMTOP]!=null?d.best["blast:"+GMTOP]+' '+U("gb_score").toLowerCase():'',"rocket"],["match","gm_t","gm_d","",d.best["match:"+GMTOP]!=null?(d.best["match:"+GMTOP]/10).toFixed(1)+' s':'',"pair"],["cards","gf_t","gf_d","",gPool(GMTOP).filter(function(x){return d.fk[x.id]}).length+' / '+gPool(GMTOP).length+' '+U("gf_known"),"cards"]]}
var GART={
s5:function(){var s='',i,ms=[[22,22,-18],[64,54,24],[40,74,8],[96,16,-30],[110,66,14],[14,58,30],[80,36,-8],[128,32,20]];ms.forEach(function(m,j){s+='<g transform="translate('+m[0]+','+m[1]+') rotate('+m[2]+')"><rect width="24" height="24" rx="5" fill="'+(j%3?'#7CC6FE':'#F2C14E')+'" opacity=".9"/><text x="12" y="17" text-anchor="middle" font-size="12" font-weight="800" fill="#14202B">'+(j*5%12+1)+'</text></g>'});
 s+='<path d="M158 60h22" stroke="#91ED51" stroke-width="3" stroke-linecap="round"/><path d="M176 52l9 8-9 8" fill="none" stroke="#91ED51" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
 for(i=0;i<8;i++)s+='<rect x="'+(200+(i%4)*28)+'" y="'+(30+Math.floor(i/4)*32)+'" width="24" height="24" rx="5" fill="#91ED51"/><text x="'+(212+(i%4)*28)+'" y="'+(47+Math.floor(i/4)*32)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#14202B">'+(i+1)+'</text>';
 return s+'<text x="80" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#FF8A73">'+(S.lang==="vi"?"TRƯỚC":"BEFORE")+'</text><text x="252" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#91ED51">'+(S.lang==="vi"?"SAU 5S":"AFTER 5S")+'</text>'},
pf:function(){var s='<rect x="10" y="76" width="300" height="10" rx="5" fill="#2f3d2f"/>',x;
 [50,160,270].forEach(function(cx,i){s+='<circle cx="'+cx+'" cy="44" r="10" fill="#e9c9a4"/><path d="M'+(cx-11)+' 41a11 10 0 0 1 22 0z" fill="#F2C14E"/><rect x="'+(cx-13)+'" y="56" width="26" height="22" rx="8" fill="#7CC6FE"/>'});
 for(x=0;x<6;x++)s+='<rect x="'+(86+(x%3)*10)+'" y="'+(52-Math.floor(x/3)*10)+'" width="9" height="9" rx="2" fill="#F2C14E"/>';
 s+='<rect x="205" y="60" width="11" height="11" rx="2" fill="#fff"/><circle cx="208" cy="63" r="1.4" fill="#14202B"/><circle cx="213" cy="68" r="1.4" fill="#14202B"/>';
 return s+'<text x="100" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#FF8A73">'+(S.lang==="vi"?"LÔ 10":"BATCH 10")+'</text><text x="215" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#91ED51">'+(S.lang==="vi"?"DÒNG CHẢY 1":"FLOW 1")+'</text>'},
lb:function(){var s='',h=[[14,20],[26,9,12],[11],[21],[16,5]],c=["#7CC6FE","#C38BFF","#F2C14E","#FF8A73","#91ED51","#F7A8C8"],k=0;
 h.forEach(function(col,i){var y=100,x=40+i*52;col.forEach(function(v){var hh=v*2;y-=hh;s+='<rect x="'+x+'" y="'+y+'" width="36" height="'+(hh-2)+'" rx="3" fill="'+c[k++%6]+'"/>'});});
 return s+'<path d="M28 40h270" stroke="#FF5A3C" stroke-width="2" stroke-dasharray="6 4"/><text x="300" y="36" text-anchor="end" font-size="11" font-weight="700" fill="#FF8A73">Takt 30 s</text><rect x="28" y="100" width="270" height="1.5" fill="#526352"/>'},
sm:function(){var s='',seg=[[4,"#7CC6FE"],[4,"#A8B8FF"],[4,"#F2C14E"],[5,"#E8C39E"],[3,"#B6E388"]],y=104;
 seg.forEach(function(x){var hh=x[0]*4;y-=hh;s+='<rect x="60" y="'+y+'" width="56" height="'+(hh-2)+'" rx="3" fill="'+x[1]+'"/>'});
 s+='<text x="88" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="#ECF3E6">20 s</text><path d="M134 62h60" stroke="#91ED51" stroke-width="3" stroke-linecap="round"/><path d="M190 54l9 8-9 8" fill="none" stroke="#91ED51" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
 return s+'<rect x="214" y="98" width="56" height="4" rx="2" fill="#91ED51"/><text x="242" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="#91ED51">1 s</text><rect x="40" y="104" width="250" height="1.5" fill="#526352"/>'}};
GART.blast=function(){return '<circle cx="70" cy="40" r="16" fill="#5d6b62"/><circle cx="64" cy="35" r="4" fill="#45524a"/><circle cx="150" cy="26" r="12" fill="#5d6b62"/><circle cx="236" cy="44" r="18" fill="#5d6b62"/><circle cx="242" cy="38" r="4" fill="#45524a"/><path d="M160 100l0-26" stroke="#F2C14E" stroke-width="3" stroke-dasharray="4 4"/><path d="M160 64c-8 8-10 22-8 34h16c2-12 0-26-8-34z" fill="#91ED51"/><circle cx="160" cy="82" r="4" fill="#14202B"/><path d="M152 98l-6 8M168 98l6 8" stroke="#F2C14E" stroke-width="3" stroke-linecap="round"/>'};
GART.match=function(){var s='',L=[["5S",30],["Takt",62],["SMED",94]],R=[94,30,62];L.forEach(function(x,i){s+='<rect x="40" y="'+(x[1]-14)+'" width="80" height="26" rx="6" fill="#7CC6FE"/><text x="80" y="'+(x[1]+4)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#14202B">'+x[0]+'</text><rect x="200" y="'+(R[i]-14)+'" width="80" height="26" rx="6" fill="#ECF3E6" opacity=".85"/><rect x="210" y="'+(R[i]-5)+'" width="56" height="4" rx="2" fill="#5d6b62"/><rect x="210" y="'+(R[i]+3)+'" width="40" height="4" rx="2" fill="#5d6b62"/><path d="M120 '+x[1]+'L200 '+R[i]+'" stroke="#91ED51" stroke-width="2.5"/>'});return s};
GART.cards=function(){return '<rect x="118" y="26" width="110" height="74" rx="10" fill="#45524a" transform="rotate(8 173 63)"/><rect x="104" y="22" width="110" height="74" rx="10" fill="#5d6b62" transform="rotate(-4 159 59)"/><rect x="100" y="20" width="110" height="74" rx="10" fill="#ECF3E6"/><text x="155" y="54" text-anchor="middle" font-size="16" font-weight="800" fill="#14202B">Kaizen</text><rect x="124" y="66" width="62" height="5" rx="2.5" fill="#91ED51"/>'};
function gArt(id){return '<svg class="gart" viewBox="0 0 320 120" aria-hidden="true">'+GART[id]()+'</svg>'}
function gTile(x,sim,attr){var id=x[0];return '<button class="card gcard gtile" '+(attr||'data-gv')+'="'+id+'"><div class="gartw">'+gArt(id)+'<span class="gsimk'+(sim?'':' k')+'">'+U(sim?"gs_simk":"gs_memk")+'</span></div><div class="gsb"><div class="gsh"><span class="gic mini">'+gIcon(id,x[5])+'</span><h3>'+U(x[1])+'</h3></div><p>'+U(x[2])+'</p><span class="gfoot"><span class="sup">'+(x[3]?U(x[3]):'')+(x[4]?(x[3]?' · ':'')+(id==="cards"?'':U("gm_best")+': ')+x[4]:'')+'</span><span class="lnk">'+U("gm_play")+' →</span></span></div></button>'}
function renderGames(){stopBlast();var d=gmData(),sim=GSIM.indexOf(GV)>=0;
 var h='<div class="pagehead"><h1>'+U("gm_h")+'</h1><p>'+U("gm_i")+'</p></div>';
 if(!GV){h+='<section class="gsec"><div class="gsech"><span class="gnum">1</span><div><h2>'+U("gs_sim")+'</h2><p>'+U("gs_simd")+'</p></div></div><div class="ggrid g3 gsimg">'+gSimList(d).map(function(x){return gTile(x,true)}).join("")+'</div></section>'+
  '<section class="gsec"><div class="gsech"><span class="gnum">2</span><div><h2>'+U("gs_mem")+'</h2><p>'+U("gs_memd")+'</p></div></div>'+topicChips()+'<div class="ggrid">'+gMemList(d).map(function(x){return gTile(x,false)}).join("")+'</div></section>';main.innerHTML=h;return}
 h+=(sim?'':topicChips())+'<div class="gbar"><button class="btn ghost sm" data-gv="">← '+U("gm_back")+'</button><b>'+U(GV==="gw"?"gw_t":GV==="sm"?"sm_t":GV==="lb"?"lb_t":GV==="pf"?"pf_t":GV==="s5"?"g5_t":GV==="blast"?"gb_t":GV==="match"?"gm_t":"gf_t")+'</b></div><div id="gstage"></div>';
 main.innerHTML=h;if(GV==="gw")gwOpen();else if(GV==="sm")smOpen();else if(GV==="lb")lbOpen();else if(GV==="pf")pfOpen();else if(GV==="s5")s5Open();else if(GV==="blast")blastIntro();else if(GV==="match")startMatch();else startCards()}
function dashGames(){var p=document.querySelector("#main ol.path");if(!p)return;var d=gmData(),L=gSimList(d).filter(function(x){return x[0]!=="lb"}).slice(0,3);
 p.insertAdjacentHTML("afterend",'<div class="sec2" id="dgames"><div><span class="eyebrow2"><i></i>'+U("hg_k")+'</span><h2>'+U("hg_t")+'</h2><p>'+U("hg_d")+'</p></div><button class="morel" data-go="games">'+U("hg_all")+' →</button></div><div class="ggrid g3 dgrid">'+L.map(function(x){return gTile(x,true,"data-dgv")}).join("")+'</div>')}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-dgv]");if(!b||view!=="dashboard")return;e.stopPropagation();GV=b.dataset.dgv||null;GDECK=null;go("games")},true);
UI.gs_mem=B("Lean knowledge games","Ôn tập kiến thức Lean");UI.gs_memk=B("Knowledge","Kiến thức");UI.gs_memd=B("Quick rounds on the concepts, tools and principles from the modules. Pick a topic, then a game.","Ôn nhanh khái niệm, công cụ và nguyên tắc Lean trong các module. Chọn chủ đề rồi chọn trò chơi.");
UI.gs_sim=B("Lean simulations","Mô phỏng thực hành Lean");
UI.gb_d=B("Read the definition, then shoot the asteroid with the right Lean concept before it reaches your ship.","Đọc định nghĩa, rồi bắn thiên thạch mang đúng khái niệm Lean trước khi nó chạm tàu của bạn.");
UI.gm_d=B("Match each Lean concept or tool with what it means, as fast as you can. A wrong pair adds one second.","Ghép mỗi khái niệm, công cụ Lean với ý nghĩa của nó nhanh nhất có thể. Ghép sai bị cộng một giây.");
UI.gf_d=B("Flip each card, recall what the concept means, then sort it into “Got it” or “Still learning”.","Lật từng thẻ, nhớ lại ý nghĩa khái niệm, rồi xếp vào “Đã nhớ” hoặc “Đang học”.");
UI.hg_k=B("Learn by playing","Học mà chơi");UI.hg_t=B("Hands-on Lean games","Game thực hành Lean");UI.hg_d=B("Step onto a virtual shop floor, do the work yourself and see your own before and after. 5–10 minutes each.","Vào xưởng ảo, tự tay làm và thấy ngay kết quả trước – sau của chính bạn. Mỗi game 5–10 phút.");UI.hg_all=B("See all games","Xem tất cả game");
UI.gm_i=B("Learn Lean by doing. Simulations put you on the shop floor; knowledge games help the concepts stick.","Học Lean bằng cách làm. Phần mô phỏng đưa bạn vào xưởng; phần ôn tập giúp bạn nắm chắc khái niệm.");
UI.gm_all=B("All topics","Tất cả chủ đề");
/* ---- glossary: English term on top, Vietnamese meaning below; abbreviations spelled out ---- */
(function(){var V={
"Lean":"Sản xuất tinh gọn","Waste (Muda)":"Lãng phí","Mura":"Sự không đồng đều","Muri":"Sự quá tải",
"DOWNTIME":"8 loại lãng phí: Defects, Overproduction, Waiting, Non-utilized talent, Transportation, Inventory, Motion, Extra processing",
"Gemba":"Hiện trường","Genchi Genbutsu":"Đến tận nơi, xem tận mắt","Kaizen":"Cải tiến liên tục",
"5S":"Sàng lọc, Sắp xếp, Sạch sẽ, Săn sóc, Sẵn sàng","JES":"Job Element Sheet (bảng hướng dẫn thao tác)",
"Standardized Work Chart":"Sơ đồ công việc tiêu chuẩn",
"OFI / NCR":"Opportunity for Improvement / Nonconformance Report (cơ hội cải tiến / báo cáo không phù hợp)",
"Takt time":"Nhịp sản xuất","Cycle time":"Thời gian chu kỳ","Lead time":"Thời gian đáp ứng",
"PCE":"Process Cycle Efficiency (hiệu suất chu trình)","ECRS":"Eliminate, Combine, Rearrange, Simplify (loại bỏ, kết hợp, sắp xếp lại, đơn giản hóa)",
"Jidoka":"Tự động hóa có yếu tố con người","Andon":"Tín hiệu báo bất thường","Poka-Yoke":"Chống sai lỗi",
"5W2H":"What, Why, Where, When, Who, How, How much (7 câu hỏi phân tích vấn đề)",
"Fishbone (6M)":"Biểu đồ xương cá (6M: Con người, Máy móc, Phương pháp, Nguyên vật liệu, Đo lường, Môi trường)",
"5 Whys":"Hỏi “Tại sao” 5 lần","PDCA":"Plan – Do – Check – Act (Lập kế hoạch – Thực hiện – Kiểm tra – Hành động)",
"8D":"Eight Disciplines (8 bước giải quyết vấn đề)","A3":"Báo cáo giải quyết vấn đề trên một trang giấy A3",
"SMART goal":"Mục tiêu SMART (cụ thể, đo được, khả thi, liên quan, có thời hạn)","Just-in-Time (JIT)":"Đúng thời điểm",
"Kanban":"Thẻ tín hiệu của hệ thống kéo","SMED":"Single-Minute Exchange of Die (đổi khuôn dưới 10 phút)",
"TPM":"Total Productive Maintenance (bảo trì năng suất toàn diện)","OEE":"Overall Equipment Effectiveness (hiệu suất thiết bị tổng thể)",
"MTBF":"Mean Time Between Failures (thời gian trung bình giữa hai lần hỏng)","MTTR":"Mean Time To Repair (thời gian sửa chữa trung bình)"};
 GL.forEach(function(g){if(V[g[0]])g[1]=V[g[0]]})})();
function glHtml(q){q=(q||"").toLowerCase();var r=GL.filter(function(g){return !q||(g[0]+" "+g[1]+" "+g[2]+" "+g[3]).toLowerCase().indexOf(q)>=0});
 return r.length?r.map(function(g){var mid=GMOD[g[0]],m=mid&&modById(mid);return '<div class="gt"><div><b>'+esc(g[0])+'</b>'+(g[1]&&g[1]!==g[0]?'<div class="sup">'+esc(g[1])+'</div>':'')+'</div><div><p style="margin:0 0 4px">'+esc(S.lang==="vi"?g[3]:g[2])+'</p>'+(glWhere(g)||(m?'<button class="go" data-open="'+m.id+'">'+U("v3_learn")+' M'+m.n+' · '+esc(T(m.t))+ic("arrow",14)+'</button>':''))+'</div></div>'}).join(""):'<p class="mute">'+U("gl_n")+'</p>'}
/* ---- site footer (brand · learn · more · connect) ---- */
UI.ft_tag=B("Learn Lean through bilingual lessons, interactive tools, hands-on simulations and real case studies.","Học Lean qua bài học song ngữ, công cụ tương tác, game mô phỏng thực hành và case study thực tế.");
UI.ft_learn=B("Learn","Học");UI.ft_more=B("More","Khám phá");UI.ft_conn=B("Connect","Kết nối");UI.ft_final=B("Final assessment","Bài kiểm tra cuối khóa");UI.ft_by=B("Built by Lê Cao Bình (Bill)","Thực hiện bởi Lê Cao Bình (Bill)");
var LIIC='<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.55h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6v4.98h-4z"/></svg>',
 MLIC='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>';
function footHtml(){var L=function(v,k){return '<li><button data-go="'+v+'">'+U(k)+'</button></li>'};
 return '<footer class="sfoot"><div class="sfg"><div class="sfb"><div class="sfl"><span class="logo">'+ic("loop",20)+'</span><span>'+U("brand")+'</span></div><p>'+U("ft_tag")+'</p></div>'+
 '<div><h4>'+U("ft_learn")+'</h4><ul>'+L("modules","mods")+L("games","p_games")+L("glossary","p_gl")+L("tools","p_tl")+'</ul></div>'+
 '<div><h4>'+U("ft_more")+'</h4><ul>'+L("library","p_lib")+L("news","p_news")+'<li><button data-open="m9">'+U("ft_final")+'</button></li></ul></div>'+
 '<div><h4>'+U("ft_conn")+'</h4><ul><li><a href="https://www.linkedin.com/in/lcbinh/" target="_blank" rel="noopener noreferrer"><i>'+LIIC+'</i>LinkedIn</a></li><li><a href="mailto:caobinh1206@gmail.com"><i>'+MLIC+'</i>caobinh1206@gmail.com</a></li></ul></div></div>'+
 '<div class="sfbot"><span>© 2026 '+U("h2_foot")+'</span><span>'+U("ft_by")+'</span></div></footer>'}
