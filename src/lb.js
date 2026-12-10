/* ---------- Time study & line balancing (game) ---------- */
var LB=null;
var LBIC='<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="10" width="4" height="11" rx="1"/><path d="M2 9h20" stroke-dasharray="2 2"/></svg>';
var LBSEQ=["study","takt","bal","cmp"],LBK=0.25,LBT=30,LBMIN=4,LBMAX=40;
var LBEL=[[["Pick housing","Lấy vỏ"],6],[["Fit spring","Lắp lò xo"],8],[["Fit circuit board","Lắp bo mạch"],12],[["Solder wires","Hàn dây"],14],[["Test circuit","Kiểm tra mạch"],9],[["Fit switch","Lắp công tắc"],11],[["Insert battery","Lắp pin"],5],[["Screw cap","Vặn nắp"],7],[["Fit lens","Lắp kính"],9],[["Light test","Thử sáng"],10],[["Apply label","Dán nhãn"],6],[["Pack","Đóng hộp"],5]];
var LBINIT=[[0,1],[2,3,4],[5],[6,7,8],[9,10,11]];
var LBCOL=["#7CC6FE","#C38BFF","#F2C14E","#FF8A73","#91ED51","#F7A8C8","#8FE3D9","#E8C39E","#A8B8FF","#FFD27A","#B6E388","#FFB0A3"];
var LBX={
introH:["Time study & line balancing","Bấm giờ & Cân bằng chuyền"],
introP:["A flashlight line has 5 stations and one operator at each. The customer needs 900 flashlights per shift. First you time every work step live, then work out the takt time, then move work steps between stations until every station works below the takt.","Dây chuyền lắp đèn pin có 5 trạm, mỗi trạm một người. Khách cần 900 đèn mỗi ca. Đầu tiên bạn bấm giờ từng thao tác ngay trên chuyền, sau đó tính takt time, rồi chuyển thao tác giữa các trạm cho đến khi mọi trạm làm dưới takt."],
f1:["Time study","Bấm giờ"],f2:["Takt time","Tính takt"],f3:["Balance","Cân bằng"],f4:["Before vs after","Trước và sau"],
start:["Start","Bắt đầu"],go:["Start","Bắt đầu"],cont:["Continue","Tiếp tục"],demo:["Watch how to play","Xem hướng dẫn"],demoStop:["Stop demo","Dừng xem"],demoEnd:["That's it! Press Start to play.","Vậy đó! Bấm Bắt đầu để chơi."],
stepN:["Step {n}","Bước {n}"],back:["← Previous part","← Phần trước"],retry:["Replay part","Chơi lại phần"],submit:["Submit","Nộp bài"],newg:["New game","Chơi mới"],noBack:["This is the first part","Đây là phần đầu tiên"],seeRes:["Your result is shown below.","Kết quả hiện bên dưới."],resT:["Result","Kết quả"],
hS:["Part 1 · Time study","Phần 1 · Bấm giờ"],hT:["Part 2 · Takt time","Phần 2 · Tính takt time"],hB:["Part 3 · Line balancing","Phần 3 · Cân bằng chuyền"],hC:["Before vs after balancing","Trước và sau khi cân bằng"],
whyS:["You can only balance a line you have measured. Time each work step as it happens.","Muốn cân bằng thì phải đo trước. Bấm giờ từng thao tác ngay khi nó diễn ra."],
whyT:["Takt time is the pace the customer needs: available time ÷ customer demand.","Takt time là nhịp mà khách hàng cần: thời gian làm việc ÷ nhu cầu khách hàng."],
whyB:["Move work so that every station is at or below takt, with as few operators as possible.","Chuyển công việc để mọi trạm bằng hoặc thấp hơn takt, với ít người nhất có thể."],
lap:["Record","Ghi"],edge:["There is no station on that side.","Không có trạm nào ở phía đó."],stTot:["Measured","Tổng đo"],since:["since last record","từ lần ghi trước"],freed:["{n} operator freed for improvement work","{n} người được giải phóng để làm cải tiến"],lapKey:["Key: Space = Record","Phím: Space = Ghi"],now:["Now","Đang làm"],st:["Station {n}","Trạm {n}"],sw:["Stopwatch","Đồng hồ bấm giờ"],you:["You","Bạn đo"],std:["Actual","Thực tế"],el:["Work step","Thao tác"],
sAccH:["{a} of 12 steps timed Perfect or Good.","{a}/12 thao tác được bấm Hoàn hảo hoặc Tốt."],sTip:["Watch the green zone at the end of each bar and press as the bar reaches it.","Canh vùng xanh ở cuối mỗi thanh và bấm đúng lúc thanh chạm tới."],sNote:["For balancing we use the standard time: the average of many cycles.","Khi cân bằng, ta dùng thời gian chuẩn: trung bình của nhiều chu kỳ đo."],
tData:["Available time per shift: 7.5 hours = 27,000 s. Customer demand: 900 flashlights per shift.","Thời gian làm việc mỗi ca: 7,5 giờ = 27.000 s. Nhu cầu khách: 900 đèn mỗi ca."],tQ:["What is the takt time?","Takt time là bao nhiêu?"],tWrong:["Not quite. Takt = available time ÷ demand = 27,000 ÷ 900.","Chưa đúng. Takt = thời gian làm việc ÷ nhu cầu = 27.000 ÷ 900."],
tOk:["Takt time = 27,000 s ÷ 900 = 30 s. One flashlight must leave the line every 30 seconds.","Takt time = 27.000 s ÷ 900 = 30 s. Cứ 30 giây phải có một đèn rời chuyền."],tTries:["Correct on try {n}.","Đúng ở lần thử thứ {n}."],
takt:["Takt {t} s","Takt {t} s"],total:["Total","Tổng"],over:["over takt","vượt takt"],empty:["Empty station","Trạm trống"],rem:["Remove station","Bỏ trạm"],add:["+ Add station","+ Thêm trạm"],
order:["Work steps must stay in order: only the first or last step of a station can move to the next station.","Thao tác phải giữ đúng thứ tự: chỉ chuyển được thao tác đầu hoặc cuối của trạm sang trạm bên cạnh."],
k_ops:["Operators","Số người"],k_bn:["Slowest station","Trạm chậm nhất"],k_out:["Output per hour","Sản lượng mỗi giờ"],k_eff:["Balance efficiency","Hiệu suất cân bằng"],k_over:["Stations over takt","Trạm vượt takt"],k_need:["Needed per hour","Khách cần mỗi giờ"],
c_takt:["every station at or below takt","mọi trạm ≤ takt"],c_ops:["only 4 operators (the minimum)","chỉ 4 người (tối thiểu)"],c_bal:["fastest and slowest within 8 s","trạm nhanh nhất và chậm nhất chênh ≤ 8 s"],
missing:["Still missing:","Còn thiếu:"],keep:["Keep going, you'll do better next time!","Cố lên, lần tới sẽ tốt hơn!"],notyet:["Not yet","Chưa đạt"],almost:["Almost","Gần đạt"],
praise:[["Excellent!","Xuất sắc!"],["Great job!","Rất tốt!"],["Well done!","Làm tốt lắm!"]],
liveOk:["All stations at or below takt!","Mọi trạm đã ≤ takt!"],
bef:["BEFORE","TRƯỚC"],aft:["AFTER","SAU"],cmpT:["Your line, before and after balancing","Chuyền của bạn, trước và sau khi cân bằng"],
les:["What you practised","Bạn vừa thực hành gì"],l1:["Measure first: balancing on guesses moves the wrong work.","Đo trước đã: cân bằng theo cảm tính sẽ chuyển sai việc."],l2:["Takt time comes from the customer, not from the machine.","Takt time đến từ khách hàng, không đến từ máy móc."],l3:["The slowest station sets the output of the whole line.","Trạm chậm nhất quyết định sản lượng của cả chuyền."],l4:["Balance the work, then free up the extra operator for improvement work.","Cân bằng công việc, rồi đưa người dư sang làm cải tiến."],
r3:["Excellent! A balanced line that meets takt.","Xuất sắc! Chuyền cân bằng và đáp ứng takt."],r2:["Good. The line works, but could be tighter.","Tốt. Chuyền đã chạy được, nhưng còn có thể gọn hơn."],r1:["Keep going! Some stations still cannot keep up.","Cố lên! Vẫn còn trạm không theo kịp."],
src:["Steps: S1–S5 hold 12 work steps for one flashlight.","Gồm 12 thao tác lắp một đèn pin, chia cho các trạm."],
d1:["Watch the bar fill…","Xem thanh chạy…"],d2:["…press Record as the step ends","…bấm Ghi khi thao tác kết thúc"],d3:["Station 2 is over takt (red line)","Trạm 2 vượt takt (đường đỏ)"],d4:["Move its first step to Station 1 with ◀","Chuyển thao tác đầu của nó sang Trạm 1 bằng ◀"],d5:["Empty a station, then remove it","Làm trống một trạm rồi bỏ trạm đó"],
again:["Play again","Chơi lại"],
j_perfect:["Perfect!","Hoàn hảo!"],j_good:["Good","Tốt"],j_bad:["Bad","Lệch"],j_miss:["Missed","Lỡ nhịp"],j_early:["Too early","Bấm sớm quá"],
j_late:["late","trễ"],j_soon:["early","sớm"],jRes:["Result","Đánh giá"],
cd:["Get ready…","Chuẩn bị…"],
tally:["Perfect {p} · Good {g} · Bad {b} · Missed {m}","Hoàn hảo {p} · Tốt {g} · Lệch {b} · Lỡ nhịp {m}"],ct:["Cycle time: {t} s","Cycle time: {t} s"]
};
var LBSTEPS={
study:[["The line runs one cycle, station by station. The step being worked on fills up as a yellow bar.","Chuyền chạy một chu kỳ, lần lượt từng trạm. Thao tác đang làm hiện thành thanh vàng chạy dần."],["Press Record (Space) the moment the bar reaches the green zone at its end: that is when the step finishes and the next one starts.","Bấm Ghi (phím Space) đúng lúc thanh chạm vùng xanh ở cuối: đó là lúc thao tác kết thúc và thao tác kế tiếp bắt đầu."],["Every press is rated Perfect, Good or Bad. Wait too long and the step counts as Missed. 12 steps in total.","Mỗi lần bấm được chấm Hoàn hảo, Tốt hoặc Lệch. Chờ quá lâu thì tính là Lỡ nhịp. Tổng cộng 12 thao tác."]],
takt:[["Read the shift time and the customer demand.","Đọc thời gian làm việc mỗi ca và nhu cầu của khách."],["Takt time = available time ÷ demand.","Takt time = thời gian làm việc ÷ nhu cầu."],["Pick the right answer.","Chọn đáp án đúng."]],
bal:[["The chart (Yamazumi) stacks the work steps of each station. The red dashed line is the takt: 30 s.","Biểu đồ Yamazumi xếp chồng các thao tác của từng trạm. Đường đỏ nét đứt là takt: 30 s."],["Use ◀ ▶ on a step to move it to the station next door. Only the first or last step of a station can move, so the order stays right.","Bấm ◀ ▶ trên thao tác để chuyển sang trạm bên cạnh. Chỉ chuyển được thao tác đầu hoặc cuối của trạm để giữ đúng thứ tự."],["Goal: every station ≤ 30 s with as few operators as possible. Empty a station to remove it. Press Submit when done.","Mục tiêu: mọi trạm ≤ 30 s với ít người nhất. Làm trống một trạm thì có thể bỏ trạm đó. Xong bấm Nộp bài."]]};
var LBJ={perfect:.8,good:1.8,bad:3.2};
function lJudge(err){var a=Math.abs(err);return a<=LBJ.perfect?"perfect":a<=LBJ.good?"good":"bad"}
function lPop(k,err){var p=document.getElementById("lbpop"),ar=document.getElementById("lbarea");if(!p||!ar)return;
 p.className="lbpop";void p.offsetWidth;p.innerHTML='<b>'+lL("j_"+k)+'</b>'+(err!=null&&k!=="miss"&&k!=="early"?'<small>'+(Math.abs(err)<.05?'±0.0 s':(err>0?'+':'−')+Math.abs(err).toFixed(1)+' s '+lL(err>0?"j_late":"j_soon"))+'</small>':'');
 p.style.top=(ar.offsetTop+Math.min(ar.offsetHeight*.42,260))+"px";p.className="lbpop on k-"+k;
 LB.flash={k:k,until:performance.now()+260}}
function lV(a){return a[S.lang==="vi"?1:0]}
function lL(k,o){var v=LBX[k],s=v?lV(v):k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function lNew(){LB={si:0,ph:"study",intro:true,live:false,res:null,runs:{},st:JSON.parse(JSON.stringify(LBINIT)),laps:[],jud:[],tTries:0}}
function lbOpen(){var st=document.getElementById("gstage");if(!st)return;if(!LB)lNew();
 st.innerHTML='<div class="pf lb"><div class="pftop"><div class="pfst" id="lbst"></div><div class="pfclk" id="lbclk"></div></div><div class="card pfcard" id="lbcard"></div><div class="pfctl" id="lbctl"></div><div class="lbarea" id="lbarea"></div><div class="pfmsg" id="lbmsg"></div><div class="lbpop" id="lbpop" aria-live="polite"></div></div>';lDraw()}
function lStop(){if(LB&&LB.tm){clearInterval(LB.tm);LB.tm=null}}
function lDraw(){if(!document.getElementById("lbcard"))return;lTop();lCard();lCtl();lArea()}
function lTop(){var a=document.getElementById("lbst");a.innerHTML=["f1","f2","f3","f4"].map(function(k,i){return '<span class="'+(LB.intro?'':i===LB.si?'on':i<LB.si?'dn':'')+'">'+(i+1)+' · '+lL(k)+'</span>'}).join("");lClock()}
function lClock(){var c=document.getElementById("lbclk");if(!c)return;if(LB.ph==="study"&&LB.live){c.innerHTML='<span>'+lL("sw")+'</span><b>'+lSim().toFixed(1)+' s</b>'}else if(LB.ph==="bal"&&!LB.intro){var k=lKpi(LB.st);c.innerHTML='<span>'+lL("k_bn")+'</span><b class="'+(k.max>LBT?'lbbad':'lbok')+'">'+k.max+' s</b><span>'+lL("takt",{t:LBT})+'</span>'}else c.innerHTML=""}
function lSteps(p){return '<ol class="g5steps">'+LBSTEPS[p].map(function(x,i){return '<li><b>'+lL("stepN",{n:i+1})+'</b><span>'+lV(x)+'</span></li>'}).join("")+'</ol>'}
var LBPLAY='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5l12 7.5-12 7.5z"/></svg>',LBDEMO='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>';
function lCard(){var c=document.getElementById("lbcard"),p=LB.ph,h="",btn="";
 if(LB.intro){c.innerHTML='<div><h3>'+lL("introH")+'</h3><p>'+lL("introP")+'</p><div class="g5flow">'+["f1","f2","f3","f4"].map(function(k,i){return '<span class="'+(i===3?'r aft':'s')+'">'+(i+1)+' · '+lL(k)+'</span>'}).join('<i>→</i>')+'</div></div><div class="g5btns"><button class="btn g5go" data-lb="begin">'+LBPLAY+lL("start")+'</button></div>';return}
 if(p==="cmp"){c.innerHTML=lCmp();return}
 var H={study:"hS",takt:"hT",bal:"hB"}[p],W={study:"whyS",takt:"whyT",bal:"whyB"}[p];h='<h3>'+lL(H)+'</h3><p class="g5why">'+lL(W)+'</p>';
 if(LB.res)h+='<p class="sup">'+lL("seeRes")+'</p>';
 else if(p==="takt"){}
 else if(!LB.live){h+=lSteps(p)+(p==="study"?'<div class="lbleg"><span class="k-perfect">'+lL("j_perfect")+'</span><span class="k-good">'+lL("j_good")+'</span><span class="k-bad">'+lL("j_bad")+'</span><span class="k-miss">'+lL("j_miss")+'</span></div>':'');btn='<div class="g5btns"><button class="btn g5go" data-lb="go">'+LBPLAY+lL("go")+'</button><button class="btn ghost g5demo" data-lb="demo">'+LBDEMO+lL("demo")+'</button></div>'}
 else h+='<p class="sup">'+(p==="study"?lL("lapKey"):lV(LBSTEPS.bal[1]))+'</p>';
 c.innerHTML='<div>'+h+'</div>'+btn}
function lCtl(){var c=document.getElementById("lbctl");if(LB.intro||LB.demo){c.innerHTML="";return}var B=function(a,l,cl){return '<button class="btn '+(cl||'ghost')+' sm" data-lb="'+a+'">'+l+'</button>'};
 c.innerHTML=B("back",lL("back"))+(LB.ph!=="cmp"?B("retry",lL("retry")):'')+'<span class="g5sp"></span>'+(LB.live?B("submit",lL("submit"),"g5sub"):'')+B("newg",lL("newg"))}
function lMsg(t){var m=document.getElementById("lbmsg");if(!m)return;m.textContent=t;m.classList.add("on");clearTimeout(LB.mt);LB.mt=setTimeout(function(){m.classList.remove("on")},2200)}
/* scene */
function lScene(act,n,small){n=n||5;var W=1000,xs=[],s='<svg class="lbscene'+(small?' sm':'')+'" viewBox="0 0 1000 150" role="img" aria-label="line layout">';for(var i=0;i<n;i++)xs.push((i+.5)*W/n);
 s+='<rect x="8" y="110" width="984" height="16" rx="8" fill="#2f3d2f"/>';for(var r=28;r<990;r+=38)s+='<circle cx="'+r+'" cy="118" r="4" fill="#526352"/>';
 xs.forEach(function(x,i){var on=act===i;s+='<g class="lbp'+(on?' on':'')+'"><circle cx="'+x+'" cy="26" r="12" fill="#e9c9a4"/><path d="M'+(x-13)+' 22a13 12 0 0 1 26 0z" fill="#F2C14E"/><rect x="'+(x-15)+'" y="40" width="30" height="36" rx="11" fill="'+(on?'#F2C14E':'#7CC6FE')+'"/>'+
  '<g class="lbarm"><rect x="'+(x-22)+'" y="48" width="8" height="30" rx="4" fill="'+(on?'#d9a83a':'#5fa6dc')+'"/></g><g class="lbarm r"><rect x="'+(x+14)+'" y="48" width="8" height="30" rx="4" fill="'+(on?'#d9a83a':'#5fa6dc')+'"/></g>'+
  '<rect x="'+(x-62)+'" y="80" width="124" height="10" rx="3" fill="#8a6f4e"/><rect x="'+(x-56)+'" y="90" width="6" height="20" fill="#6d573c"/><rect x="'+(x+50)+'" y="90" width="6" height="20" fill="#6d573c"/>'+
  '<text x="'+x+'" y="144" text-anchor="middle" font-size="15" font-weight="700" fill="'+(on?'#F2C14E':'#A9B8A2')+'">'+lL("st",{n:i+1})+'</text></g>'});
 if(act!=null&&act>=0){var px=xs[act];s+='<g class="lbprod" style="transform:translateX('+(px-22)+'px)"><rect x="0" y="66" width="34" height="12" rx="3" fill="#cfd6d2"/><rect x="32" y="63" width="12" height="18" rx="3" fill="#F2C14E"/><circle cx="46" cy="72" r="3" fill="#fff6c8"/></g>'}
 return s+'</svg>'}
/* study */
function lCum(){var c=[],s=0;LBINIT.forEach(function(st){st.forEach(function(e){s+=LBEL[e][1];c.push(s)})});return c}
function lSim(){return LB.t0?(performance.now()-LB.t0)/1000/LBK:0}
function lStudyView(){var e=lSim(),C=lCum(),cur=LB.live?C.findIndex(function(x){return x>e}):-1,curSt=-1;LBINIT.forEach(function(st,si){if(st.indexOf(cur)>=0)curSt=si});
 var since=LB.live?((performance.now()-(LB.lastLap||LB.t0))/1000/LBK):0,h=lScene(curSt>=0?curSt:(LB.live?4:0))+'<div class="lbline">';
 LBINIT.forEach(function(st,si){var act=si===curSt,tot=0,any=false;h+='<div class="lbst'+(act?' on':'')+'"><div class="lbsth"><b>'+lL("st",{n:si+1})+'</b>'+(act?'<span class="lbsw2">⏱ '+since.toFixed(1)+' s</span>':'')+'</div>';
  st.forEach(function(ei){var start=ei?C[ei-1]:0,p=LB.live?Math.max(0,Math.min(1,(e-start)/LBEL[ei][1])):0,done=LB.live&&e>=C[ei],r=LB.laps[ei];if(r!=null){tot+=r;any=true}
   var jd=LB.jud[ei],zw=Math.min(45,LBJ.perfect*2/LBEL[ei][1]*100);
   h+='<div class="lbel'+(ei===cur?' cur':'')+(done?' done':'')+(jd?' j-'+jd:'')+'"><span>'+lV(LBEL[ei][0])+'</span><b>'+(jd==="miss"?lL("j_miss"):r!=null?r.toFixed(1)+' s':'—')+(jd&&jd!=="miss"?' <em class="lbjd">'+lL("j_"+jd).replace("!","")+'</em>':'')+'</b><i style="width:'+(p*100)+'%"></i>'+(ei===cur&&jd==null?'<u class="lbz" style="width:'+zw+'%"></u>':'')+'</div>'});
  h+='<div class="lbtot">'+lL("stTot")+': <b>'+(any?tot.toFixed(1)+' s':'—')+'</b></div></div>'});
 var fl=LB.flash&&performance.now()<LB.flash.until?' hit k-'+LB.flash.k:'';
 if(LB.live&&e<0)h+='<div class="lbcd"><span>'+lL("cd")+'</span><b>'+Math.ceil(-e*LBK)+'</b></div>';
 h+='</div><div class="lbswb"><button class="btn lblap'+fl+'" data-lba="lap" '+(LB.live&&!LB.demo&&e>=0?'':'disabled')+'>⏱ '+lL("lap")+' <small>(Space)</small></button></div>';return h}
function lLap(){if(LB.ph!=="study"||!LB.live)return;var i=LB.laps.length;if(i>=12)return;var e=lSim();if(e<0)return;var C=lCum(),err=e-C[i];
 if(err<-LBJ.bad){lPop("early");lArea();return}
 var now=performance.now(),prev=LB.lastLap||LB.t0,k=lJudge(err);LB.laps.push((now-prev)/1000/LBK);LB.jud.push(k);LB.lastLap=now;lPop(k,err);lArea()}
function lMiss(i){var C=lCum();LB.laps.push(null);LB.jud.push("miss");LB.lastLap=LB.t0+C[i]*LBK*1000;lPop("miss")}
function lTick(){if(!LB||!document.getElementById("lbarea")){lStop();return}if(LB.ph!=="study"||!LB.live)return;var e=lSim(),C=lCum();
 if(LB.demo){var i=LB.laps.length;if(i<3&&e>=C[i]+.15)lLap();if(i>=3&&!LB.dEnd){LB.dEnd=1;var c=document.getElementById("lbcapt");if(c)c.textContent=lL("demoEnd");setTimeout(function(){lDemo(true)},1600)}var c2=document.getElementById("lbcapt");if(c2&&i<3)c2.textContent=lL(e<C[i]-.8?"d1":"d2")}
 var n=LB.laps.length;if(!LB.demo&&n<12&&e>C[n]+LBJ.bad)lMiss(n);
 if(LB.laps.length>=12&&!LB.endAt)LB.endAt=e+1.6;if((LB.endAt&&e>=LB.endAt)||e>=C[11]+LBJ.bad+1.5){LB.endAt=0;lEndStudy();return}lClock();lArea()}
function lEndStudy(){lStop();LB.live=false;var ok=0,T={perfect:0,good:0,bad:0,miss:0},rows=LBEL.map(function(el,i){var r=LB.laps[i],a=el[1],j=LB.jud[i]||"miss",good=j==="perfect"||j==="good";T[j]++;if(good)ok++;return {n:el[0],r:r,a:a,g:good,j:j}});
 var stars=ok>=10?3:ok>=7?2:1,cls=["","low","mid","ok"][stars],pr=Math.floor(Math.random()*3);LB.runs.study={ok:ok,stars:stars};
 LB.res=function(){return '<div class="g5rate '+cls+'"><span class="g5rs">'+[1,2,3].map(function(i){return '<i class="'+(i<=stars?'on':'')+'">★</i>'}).join("")+'</span><b>'+(stars===3?lV(LBX.praise[pr]):stars===2?lL("almost"):lL("notyet"))+'</b><span>'+lL("sAccH",{a:ok})+'</span><span class="lbtally">'+lL("tally",{p:T.perfect,g:T.good,b:T.bad,m:T.miss})+'</span></div><table class="g5ct lbtab"><thead><tr><th>'+lL("el")+'</th><th>'+lL("you")+'</th><th>'+lL("std")+'</th><th>'+lL("jRes")+'</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td>'+lV(r.n)+'</td><td>'+(r.r!=null?r.r.toFixed(1)+' s':'—')+'</td><td>'+r.a+' s</td><td><span class="lbjt k-'+r.j+'">'+lL("j_"+r.j).replace("!","")+'</span></td></tr>'}).join("")+'</tbody></table>'+(stars<3?'<p class="g5ins g5tip">'+lL("sTip")+'</p>':'')+'<p class="g5ins g5nx">'+lL("sNote")+'</p>'};lDraw()}
/* takt */
function lTaktView(){var opts=[["45","45 s"],["30","30 s"],["33","33 s"],["0.03","0,03 s"]];return '<div class="card lbtakt"><p><b>'+lL("tData")+'</b></p><h4>'+lL("tQ")+'</h4><div class="lbopts">'+opts.map(function(o){return '<button class="btn ghost lbopt" data-lbt="'+o[0]+'">'+o[1]+'</button>'}).join("")+'</div></div>'}
function lTakt(v){if(LB.ph!=="takt"||LB.res)return;LB.tTries++;if(v!=="30"){lMsg(lL("tWrong"));var b=document.querySelector('[data-lbt="'+v+'"]');if(b){b.classList.add("bad");b.disabled=true}return}
 var n=LB.tTries,stars=n===1?3:n===2?2:1,cls=["","low","mid","ok"][stars],pr=Math.floor(Math.random()*3);LB.runs.takt={tries:n,stars:stars};
 LB.res=function(){return '<div class="g5rate '+cls+'"><span class="g5rs">'+[1,2,3].map(function(i){return '<i class="'+(i<=stars?'on':'')+'">★</i>'}).join("")+'</span><b>'+(stars===3?lV(LBX.praise[pr]):lL("tTries",{n:n}))+'</b><span>'+lL("tOk")+'</span></div><div class="g5kpi"><div><b>30 s</b><span>Takt</span></div><div><b>120</b><span>'+lL("k_need")+'</span></div></div>'};lDraw()}
/* balance */
function lKpi(st){var ts=st.map(function(s){return s.reduce(function(a,e){return a+LBEL[e][1]},0)}),busy=ts.filter(function(t,i){return st[i].length}),n=busy.length,tot=ts.reduce(function(a,b){return a+b},0),max=Math.max.apply(null,ts),min=Math.min.apply(null,busy.length?busy:[0]);
 return {ts:ts,n:n,tot:tot,max:max,min:min,over:ts.filter(function(t){return t>LBT}).length,eff:Math.round(tot/(n*LBT)*100),out:Math.floor(3600/max)}}
function lCrit(st){var k=lKpi(st);return [["c_takt",k.over===0],["c_ops",k.n<=LBMIN&&st.length<=LBMIN],["c_bal",k.max-k.min<=8&&k.over===0]]}
function lYama(st,edit,small){var k=lKpi(st),h='<div class="lbyz'+(small?' sm':'')+'"><div class="lbaxis"><span style="bottom:'+(LBT/LBMAX*100)+'%">'+LBT+' s</span></div><div class="lbtakt-line" style="bottom:'+(LBT/LBMAX*100)+'%"><em>'+lL("takt",{t:LBT})+'</em></div><div class="lbbars">';
 st.forEach(function(s,si){var t=k.ts[si];h+='<div class="lbcol"><div class="lbbar'+(t>LBT?' over':'')+(!s.length?' empty':'')+'">';
  s.slice().reverse().forEach(function(e){var i=s.indexOf(e),first=i===0,last=i===s.length-1,hp=LBEL[e][1]/LBMAX*100;
   var okL=first&&si>0,okR=last&&si<st.length-1,whyL=first?"e":"o",whyR=last?"e":"o";
   h+='<div class="lbblk" style="height:'+hp+'%;background:'+LBCOL[e]+'">'+(edit?'<button class="lbmv l'+(okL?'':' off')+'" data-lbm="'+(okL?'L':'N')+'" data-why="'+whyL+'" data-s="'+si+'" aria-label="◀">◀</button>':'')+'<span class="lbn">'+(small?'<b>'+LBEL[e][1]+'</b>':'<b>'+lV(LBEL[e][0])+'</b><small>'+lL("ct",{t:LBEL[e][1]})+'</small>')+'</span>'+(edit?'<button class="lbmv r'+(okR?'':' off')+'" data-lbm="'+(okR?'R':'N')+'" data-why="'+whyR+'" data-s="'+si+'" aria-label="▶">▶</button>':'')+'</div>'});
  if(!s.length)h+='<div class="lbemp">'+lL("empty")+(edit?'<button class="btn ghost sm" data-lbm="X" data-s="'+si+'">'+lL("rem")+'</button>':'')+'</div>';
  h+='</div><div class="lbcl"><svg class="lbme" viewBox="0 0 20 22"><circle cx="10" cy="5" r="4" fill="#e9c9a4"/><path d="M6 4a4 4 0 0 1 8 0z" fill="#F2C14E"/><rect x="5" y="10" width="10" height="11" rx="4" fill="'+(s.length?(t>LBT?'#FF8A73':'#7CC6FE'):'#5d6b62')+'"/></svg><b>'+lL("st",{n:si+1})+'</b><span class="'+(t>LBT?'lbbad':'')+'">'+(small?'':lL("total")+': ')+t+' s</span></div></div>'});
 return h+'</div></div>'}
function lKpiHtml(st){var k=lKpi(st);return '<div class="g5kpi"><div><b>'+k.n+'</b><span>'+lL("k_ops")+'</span></div><div><b class="'+(k.max>LBT?'lbbad':'')+'">'+k.max+' s</b><span>'+lL("k_bn")+'</span></div><div><b>'+k.out+'</b><span>'+lL("k_out")+' ('+lL("k_need")+': 120)</span></div><div><b>'+k.eff+'%</b><span>'+lL("k_eff")+'</span></div><div><b class="'+(k.over?'lbbad':'')+'">'+k.over+'</b><span>'+lL("k_over")+'</span></div></div>'}
function lBalView(){var ed=LB.live&&!LB.res;return lScene(-1,LB.st.length,true)+lKpiHtml(LB.st)+lYama(LB.st,ed)+(ed?'<div class="lbadd"><button class="btn ghost sm" data-lbm="A">'+lL("add")+'</button></div>':'')+'<ul class="g5crit">'+lCrit(LB.st).map(function(c){return '<li class="'+(c[1]?'y':'n')+'">'+(c[1]?'✓':'✗')+' '+lL(c[0])+'</li>'}).join("")+'</ul>'}
function lMove(m,si){if(LB.ph!=="bal"||!LB.live)return;var st=LB.st;
 if(m==="L"){if(si<1||!st[si].length)return;st[si-1].push(st[si].shift())}
 else if(m==="R"){if(si>=st.length-1||!st[si].length)return;st[si+1].unshift(st[si].pop())}
 else if(m==="X"){if(st[si].length||st.length<=1)return;st.splice(si,1)}
 else if(m==="A"){st.push([])}
 LB.moves=(LB.moves||0)+1;var k=lKpi(st);if(k.over===0&&m!=="A"&&m!=="X")lMsg(lL("liveOk"));lClock();lArea()}
function lEndBal(){LB.live=false;var crit=lCrit(LB.st),n=crit.filter(function(c){return c[1]}).length,stars=Math.max(1,n),cls=n===3?"ok":n===2?"mid":"low",pr=Math.floor(Math.random()*3);LB.runs.bal={st:JSON.parse(JSON.stringify(LB.st)),stars:stars,crit:crit};
 if(n===3){var d=gmData();d.best.lb=(d.best.lb||0)+1;save()}
 LB.res=function(){return '<div class="g5rate '+cls+'"><span class="g5rs">'+[1,2,3].map(function(i){return '<i class="'+(i<=stars?'on':'')+'">★</i>'}).join("")+'</span><b>'+(n===3?lV(LBX.praise[pr]):n===2?lL("almost"):lL("notyet"))+'</b><span>'+lL("r"+stars)+'</span></div>'+lKpiHtml(LB.st)+'<ul class="g5crit">'+crit.map(function(c){return '<li class="'+(c[1]?'y':'n')+'">'+(c[1]?'✓':'✗')+' '+lL(c[0])+'</li>'}).join("")+'</ul>'+(n<3?'<p class="g5ins g5tip">'+lL("missing")+' '+crit.filter(function(c){return !c[1]}).map(function(c){return lL(c[0])}).join(", ")+'. '+lL("keep")+'</p>':'')};lDraw()}
function lArea(){var a=document.getElementById("lbarea");if(!a)return;var p=LB.ph,h="";
 if(LB.intro)h=lScene(0)+lYama(LBINIT,false);else if(p==="study")h=lStudyView();else if(p==="takt")h=lTaktView();else if(p==="bal")h=lBalView();
 a.className="lbarea"+(LB.res?" hasres":"");a.innerHTML=h;
 if(LB.res){var o=document.createElement("div");o.className="g5rov pfrov";o.innerHTML='<div class="g5rbox"><span class="g5rt">'+lL("resT")+' · '+lL({study:"hS",takt:"hT",bal:"hB"}[p])+'</span>'+LB.res()+'<div class="row"><button class="btn" data-lb="next">'+lL("cont")+' →</button><button class="btn ghost" data-lb="retry">'+lL("retry")+'</button>'+(LB.si>0?'<button class="btn ghost" data-lb="back">'+lL("back")+'</button>':'')+'</div></div>';a.appendChild(o)}}
function lGo(){if(LB.live||LB.res)return;LB.live=true;if(LB.ph==="study"){LB.laps=[];LB.jud=[];LB.endAt=0;LB.lastLap=0;LB.t0=performance.now()+(LB.demo?600:3000);lStop();LB.tm=setInterval(lTick,80)}var a=document.getElementById("lbarea");if(a&&a.getBoundingClientRect().bottom>window.innerHeight&&a.scrollIntoView)a.scrollIntoView({behavior:"smooth",block:"center"});lDraw()}
function lReset(){lDemo(true);lStop();LB.live=false;LB.res=null;delete LB.runs[LB.ph];if(LB.ph==="study"){LB.laps=[];LB.jud=[];LB.t0=0}if(LB.ph==="takt")LB.tTries=0;if(LB.ph==="bal"){LB.st=JSON.parse(JSON.stringify(LBINIT));LB.moves=0}}
function lNext(){if(LB.live)return;LB.si=Math.min(3,LB.si+1);LB.ph=LBSEQ[LB.si];LB.res=null;lReset();lDraw()}
function lBack(){lDemo(true);if(LB.si===0){if(LB.res){lReset();lDraw()}else lMsg(lL("noBack"));return}LB.si--;LB.ph=LBSEQ[LB.si];lReset();lDraw()}
function lSubmit(){if(!LB.live)return;if(LB.ph==="study")lEndStudy();else if(LB.ph==="bal")lEndBal()}
function lCmp(){var b=LB.runs.bal;if(!b)return '<div><h3>'+lL("hC")+'</h3></div>';var k0=lKpi(LBINIT),k1=lKpi(b.st),n=b.stars,dd=gmData();
 var row=function(k,v0,v1,better,suf){var g=better==="down"?v1<v0:v1>v0;suf=suf||"";return '<tr><td>'+lL(k)+'</td><td>'+v0+suf+'</td><td class="g5arr">→</td><td class="'+(g?"g5up":v1===v0?"":"g5dn")+'">'+v1+suf+(g?' ✓':'')+'</td></tr>'};
 var ph=[["f1",LB.runs.study],["f2",LB.runs.takt],["f3",b]];
 return '<div class="pfcmp"><div class="g5stars g5res">'+[1,2,3].map(function(i){return '<span class="'+(i<=n?'on':'')+'"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg></span>'}).join("")+'</div><h3>'+lL("r"+n)+'</h3>'+
 '<h4>'+lL("cmpT")+'</h4><div class="lbcmp"><div><span class="g5pilltag bef">'+lL("bef")+'</span>'+lYama(LBINIT,false,true)+'</div><div><span class="g5pilltag aft">'+lL("aft")+'</span>'+lYama(b.st,false,true)+'</div></div>'+
 (k0.n>k1.n?'<p class="g5ins g5nx">👷 '+lL("freed",{n:k0.n-k1.n})+'</p>':'')+'<table class="g5ct"><tbody>'+row("k_ops",k0.n,k1.n,"down")+row("k_bn",k0.max,k1.max,"down"," s")+row("k_out",k0.out,k1.out,"up")+row("k_eff",k0.eff,k1.eff,"up","%")+row("k_over",k0.over,k1.over,"down")+'</tbody></table>'+
 '<div class="g5mini">'+ph.map(function(x){return '<span>'+lL(x[0])+' <b>'+(x[1]?'★'.repeat(x[1].stars):'—')+'</b></span>'}).join("")+'</div>'+
 '<h4>'+lL("les")+'</h4><ul class="g5les">'+["l1","l2","l3","l4"].map(function(k,i){return '<li><b>'+(i+1)+'</b><span>'+lL(k)+'</span></li>'}).join("")+'</ul>'+
 '<div class="row"><button class="btn" data-lb="newg">'+lL("again")+'</button><button class="btn ghost" data-lb="back">'+lL("back")+'</button><button class="btn ghost" data-gv="">'+U("gm_back")+'</button></div></div>'}
function lDemo(stop){if(stop){if(!LB||!LB.demo)return;LB.demo=false;LB.dEnd=0;(LB.dT||[]).forEach(clearTimeout);var c=document.querySelector(".lbcap");if(c)c.remove();lStop();LB.live=false;LB.res=null;if(LB.ph==="study"){LB.laps=[];LB.jud=[];LB.t0=0}if(LB.ph==="bal")LB.st=JSON.parse(JSON.stringify(LBINIT));lDraw();return}
 if(!LB||LB.live||LB.res||LB.intro)return;LB.demo=true;LB.dT=[];var cap=document.createElement("div");cap.className="g5cap pfcap lbcap";cap.innerHTML='<span id="lbcapt"></span><button class="btn ghost sm" data-lb="demostop">'+lL("demoStop")+'</button>';document.querySelector(".lb").appendChild(cap);lGo();
 if(LB.ph==="bal"){var say=function(k,t){LB.dT.push(setTimeout(function(){var c=document.getElementById("lbcapt");if(c)c.textContent=lL(k)},t))},act=function(f,t){LB.dT.push(setTimeout(function(){if(LB&&LB.demo)f()},t))};
  say("d3",300);say("d4",2400);act(function(){lMove("L",1)},3800);say("demoEnd",5600);act(function(){lDemo(true)},7600)}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lb],[data-lbm],[data-lbt]");if(!b||view!=="games"||GV!=="lb"||!LB)return;
 if(LB.demo&&b.dataset.lb!=="demostop")return;
 if(b.dataset.lbm){if(b.dataset.lbm==="N"){lMsg(lL(b.dataset.why==="e"?"edge":"order"));return}lMove(b.dataset.lbm,+b.dataset.s);return}if(b.dataset.lbt){lTakt(b.dataset.lbt);return}
 var a=b.dataset.lb;if(a==="begin"){LB.intro=false;lDraw()}else if(a==="go")lGo();else if(a==="demo")lDemo();else if(a==="demostop")lDemo(true);else if(a==="next")lNext();else if(a==="retry"){lReset();lDraw()}else if(a==="back")lBack();else if(a==="submit")lSubmit();else if(a==="newg"){lDemo(true);lStop();lNew();LB.intro=false;lbOpen()}});
document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest("[data-lba]");if(!b||view!=="games"||GV!=="lb"||!LB||LB.demo||b.disabled)return;e.preventDefault();lLap()});
document.addEventListener("keydown",function(e){if(view!=="games"||GV!=="lb"||!LB||LB.ph!=="study"||!LB.live||LB.demo)return;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key===" "){e.preventDefault();lLap()}});
