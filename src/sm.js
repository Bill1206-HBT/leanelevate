/* ---------- SMED: Cut the changeover (game) ---------- */
var SM=null;
var SMIC='<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="7.5"/><path d="M14 10v4l2.6 1.6"/><path d="M12 3.5h4"/><path d="M3 9l3.5-3.5M2.5 5.5l2 2"/></svg>';
var SMSEQ=["old","sep","short","new","cmp"],SMK=0.4,SMRUN={old:6,new:14},SMMAX=20;
var SMPOS={shelf:160,tool:286,cart:300,mach:455,idle:395};
var SMEL=[
 {n:["Search for the wrench","Tìm cờ lê"],t:4,loc:"tool",k:"ext",c:"#7CC6FE",w:["Tools can be ready before the stop: keep the wrench on a shadow board next to the machine.","Dụng cụ có thể chuẩn bị sẵn khi máy còn chạy: để cờ lê trên bảng bóng cạnh máy."]},
 {n:["Fetch fixture B","Đi lấy đồ gá B"],t:4,loc:"shelf",k:"ext",c:"#A8B8FF",w:["Fixture B can be brought to the machine while it is still running.","Đồ gá B có thể mang đến cạnh máy khi máy còn chạy."]},
 {n:["Unscrew fixture A","Tháo ốc, gỡ đồ gá A"],t:4,loc:"mach",k:"int",c:"#F2C14E",w:["Fixture A can only come off when the machine has stopped.","Chỉ gỡ được đồ gá A khi máy đã dừng."]},
 {n:["Fit fixture B, tighten bolts","Lắp đồ gá B, vặn ốc"],t:5,loc:"mach",k:"int",c:"#E8C39E",w:["Fixture B can only go on when the machine has stopped.","Chỉ lắp được đồ gá B khi máy đã dừng."]},
 {n:["Put fixture A away","Cất đồ gá A về kệ"],t:3,loc:"shelf",k:"ext",c:"#B6E388",w:["Fixture A can go back to the shelf after the machine runs again.","Có thể cất đồ gá A sau khi máy đã chạy lại."]}];
var SMNEW=[
 {n:["Bring fixture B to the cart by the machine","Mang đồ gá B ra xe đẩy cạnh máy"],t:4,loc:"shelf",c:"#A8B8FF"},
 {n:["Flip the lever: swap fixture A for B","Gạt cần: đổi đồ gá A sang B"],t:1,loc:"mach",c:"#91ED51"},
 {n:["Put fixture A back on the shelf","Cất đồ gá A về kệ"],t:3,loc:"shelf",c:"#B6E388"}];
var SMIDEA=[
 {id:"lever",e:"🎚️",n:["Locating pins + one-touch lever clamp","Chốt định vị + kẹp gạt một chạm"],d:["The fixture slides onto pins, one flip of a lever locks it. No bolts.","Đồ gá trượt vào chốt, gạt cần một cái là khóa. Không còn ốc."],ok:true},
 {id:"gun",e:"🔧",n:["Electric screwdriver","Súng bắt vít điện"],d:["Undo and tighten the bolts faster with a power tool.","Tháo và vặn ốc nhanh hơn bằng dụng cụ điện."],m:["Faster (9 → 5 s), but you still undo and tighten 4 bolts. Can the bolts go completely?","Nhanh hơn (9 → 5 s) nhưng vẫn còn tháo, vặn 4 ốc. Có cách nào bỏ hẳn ốc không?"]},
 {id:"fast",e:"🏃",n:["Tell the operator to hurry","Nhắc công nhân làm nhanh hơn"],d:["Set a target and push people to work faster.","Đặt chỉ tiêu, thúc người làm nhanh hơn."],m:["The method is the same, so the time does not drop for good. It only adds stress and mistakes.","Phương pháp không đổi thì thời gian không giảm bền vững, chỉ thêm áp lực và sai sót."]},
 {id:"help",e:"👥",n:["Add a helper","Thêm một người phụ"],d:["Two people undo and fit the bolts together.","Hai người cùng tháo, lắp ốc."],m:["The stop drops to about 5 s, but every changeover costs an extra person. SMED changes the method, it does not add people.","Dừng máy còn khoảng 5 s nhưng mỗi lần đổi mẫu tốn thêm 1 người. SMED thay đổi phương pháp, không thêm người."]}];
var SMX={
introH:["Cut the changeover","Cắt giảm thời gian đổi mẫu"],
introP:["A press must switch from product A to product B. Today the changeover stops the machine for 20 seconds. Take the changeover apart, prepare outside the stop and watch it drop from 20 seconds to one.","Máy ép cần đổi từ sản phẩm A sang sản phẩm B. Hiện mỗi lần đổi mẫu, máy phải dừng 20 giây. Hãy tách quy trình đổi mẫu ra từng việc, chuẩn bị trước khi máy dừng và xem thời gian dừng giảm từ 20 giây xuống 1 giây."],
f1:["Old way","Kiểu cũ"],f2:["Separate","Tách việc"],f3:["Shorten","Rút ngắn"],f4:["After SMED","Sau SMED"],f5:["Before vs after","Trước và sau"],
start:["Start","Bắt đầu"],go:["Start","Bắt đầu"],cont:["Continue","Tiếp tục"],demo:["Watch how to play","Xem hướng dẫn"],demoStop:["Stop demo","Dừng xem"],demoEnd:["That's it! Press Start to play.","Vậy đó! Bấm Bắt đầu để chơi."],
stepN:["Step {n}","Bước {n}"],back:["← Previous part","← Phần trước"],retry:["Replay part","Chơi lại phần"],submit:["Submit","Nộp bài"],newg:["New game","Chơi mới"],noBack:["This is the first part","Đây là phần đầu tiên"],seeRes:["Your result is shown below.","Kết quả hiện bên dưới."],resT:["Result","Kết quả"],again:["Play again","Chơi lại"],
hO:["Part 1 · The old changeover","Phần 1 · Đổi mẫu kiểu cũ"],hS:["Part 2 · Separate internal and external work","Phần 2 · Tách việc trong và việc ngoài"],hR:["Part 3 · Shorten the internal work","Phần 3 · Rút ngắn việc trong"],hN:["Part 4 · Changeover after SMED","Phần 4 · Đổi mẫu sau SMED"],hC:["Before vs after SMED","Trước và sau SMED"],
whyO:["Measure first: how long does today's changeover stop the machine, and what is it made of?","Muốn rút ngắn thì phải đo trước: lần đổi mẫu hiện nay làm máy dừng bao lâu, gồm những việc gì?"],
whyS:["SMED steps 1–2: separate internal work (needs the machine stopped) from external work (can be done while it runs).","SMED bước 1–2: tách việc trong (bắt buộc máy dừng) khỏi việc ngoài (làm được khi máy đang chạy)."],
whyR:["SMED step 3: shorten the internal work by changing the method.","SMED bước 3: rút ngắn việc trong bằng cách thay đổi phương pháp."],
whyN:["Run the new changeover: prepare before, swap with one touch, tidy up after.","Chạy thử cách đổi mẫu mới: chuẩn bị trước, đổi bằng một chạm, dọn dẹp sau."],
stopT:["Machine stopped","Thời gian dừng máy"],stopL:["Stopped","Dừng máy"],runA:["Running order A · {s} s left","Máy đang chạy đơn A · còn {s} s"],stopped:["Machine STOPPED · output lost","Máy DỪNG · đang mất sản lượng"],runB:["Running order B again","Máy đã chạy lại đơn B"],
scrA:["Order A · {n} left","Đơn A · còn {n}"],scrS:["CHANGEOVER","ĐANG ĐỔI MẪU"],scrB:["Order B · {n}","Đơn B · {n}"],
lShelf:["Fixture rack","Kệ đồ gá"],lTool:["Tool drawer","Tủ dụng cụ"],lShadow:["Shadow board","Bảng bóng"],lCart:["Cart","Xe đẩy"],lMach:["Press","Máy ép"],
runBtn:["Run order B","Chạy đơn B"],acts:["Changeover work","Các việc đổi mẫu"],tRun:["while running","khi máy chạy"],tStop:["stop {s} s","dừng {s} s"],
mWait:["Old way: wait until the machine has stopped, then start the changeover.","Cách cũ: chờ máy dừng hẳn rồi mới bắt đầu đổi mẫu."],mOrder:["Do the work in the order of the list.","Làm theo thứ tự trong danh sách."],mRunOld:["Old way: finish all 5 jobs, then restart.","Cách cũ: làm xong cả 5 việc rồi mới chạy lại."],
mRun:["The machine is running. Swap the fixture only when it has stopped.","Máy đang chạy. Chỉ đổi đồ gá khi máy đã dừng."],mNoB:["Fixture B is not by the machine yet. Bring it first.","Chưa có đồ gá B cạnh máy. Mang ra trước đã."],mOnA:["Fixture A is still on the machine.","Đồ gá A vẫn đang trên máy."],mBusy:["Busy with another job. Wait until it is done.","Đang làm việc khác. Chờ xong đã."],mDone:["This job is done.","Việc này đã xong."],mNeedB:["Fixture B is not fitted yet.","Đồ gá B chưa được lắp."],mStillA:["The machine is still running order A.","Máy vẫn đang chạy đơn A."],mRunning:["The machine is already running.","Máy đang chạy rồi."],
inT:["⏹ While stopped","⏹ Khi máy dừng"],exT:["▶ While running","▶ Khi máy chạy"],zA:["▶ Running (order A)","▶ Máy chạy (đơn A)"],zS:["⏹ Stopped {s} s","⏹ Máy dừng {s} s"],zB:["▶ Running (order B)","▶ Máy chạy (đơn B)"],
sepWrong:["{n} job(s) are not right yet. Read the red notes.","Còn {n} việc chưa đúng. Đọc ghi chú màu đỏ."],sepNow:["Machine stop now","Dừng máy hiện tại"],sepWas:["Before","Trước"],
rQ:["The internal work left is 9 s: undo 4 bolts, then tighten 4 bolts. Which idea shortens it best?","Việc trong còn 9 s: tháo 4 ốc rồi vặn 4 ốc. Chọn cách rút ngắn tốt nhất."],
rOk:["No more bolts: the swap is one flip of a lever, 9 s → 1 s.","Bỏ hẳn ốc: đổi đồ gá chỉ còn một lần gạt cần, 9 s → 1 s."],tries:["Correct on try {n}.","Đúng ở lần thử thứ {n}."],
oRes:["Measured","Đã đo xong"],oResT:["The machine stopped {s} s for one changeover.","Máy dừng {s} s cho một lần đổi mẫu."],oNote:["Which of these jobs really need the machine stopped? Part 2 finds out.","Trong các việc này, việc nào thật sự cần máy dừng? Phần 2 sẽ tìm ra."],
sOk:["Stop time 20 s → 9 s without any new equipment, just by doing work at the right time.","Dừng máy 20 s → 9 s mà chưa cần đầu tư gì, chỉ bằng cách làm việc đúng lúc."],
c_prep:["fixture B ready before the stop","đồ gá B sẵn sàng trước khi máy dừng"],c_stop:["machine stopped 2 s or less","dừng máy ≤ 2 s"],c_after:["fixture A put away after the restart","cất đồ gá A sau khi máy chạy lại"],
missing:["Still missing:","Còn thiếu:"],keep:["Keep going, you'll do better next time!","Cố lên, lần tới sẽ tốt hơn!"],notyet:["Not yet","Chưa đạt"],almost:["Almost","Gần đạt"],
praise:[["Excellent!","Xuất sắc!"],["Great job!","Rất tốt!"],["Well done!","Làm tốt lắm!"]],
nResT:["Machine stopped {s} s (was 20 s).","Máy dừng {s} s (trước là 20 s)."],
r3:["Excellent! From 20 seconds to one.","Xuất sắc! Từ 20 giây xuống 1 giây."],r2:["Good. The stop is much shorter, but there is still waste in it.","Tốt. Thời gian dừng đã giảm nhiều, nhưng vẫn còn lãng phí."],r1:["Keep going! Do the external work while the machine runs.","Cố lên! Hãy làm việc ngoài khi máy còn chạy."],
cBef:["Before","Trước"],cSep:["Separated","Tách việc"],cOne:["One-touch","Một chạm"],cAft:["After SMED","Sau SMED"],cGoal:["Goal","Mục tiêu"],
cmpT:["Machine stop per changeover","Thời gian dừng máy mỗi lần đổi mẫu"],
k_stop:["Machine stop","Dừng máy"],k_lost:["Parts lost per changeover (1 part / 2 s)","Sản phẩm mất mỗi lần đổi (2 s/sp)"],k_int:["Jobs done while stopped","Số việc làm khi máy dừng"],k_tool:["Tools needed","Cần dụng cụ"],yes:["Yes (wrench)","Có (cờ lê)"],no:["No","Không"],
les:["What you practised","Bạn vừa thực hành gì"],l1:["Internal work needs the machine stopped; external work can be done while it runs.","Việc trong cần máy dừng; việc ngoài làm được khi máy chạy."],l2:["Move external work out of the stop: prepare tools and fixtures before, tidy up after.","Đưa việc ngoài ra khỏi thời gian dừng: chuẩn bị dụng cụ, đồ gá trước, dọn sau."],l3:["Shorten internal work by changing the method (pins, clamps, no bolts), not by hurrying people.","Rút ngắn việc trong bằng cách đổi phương pháp (chốt, kẹp, bỏ ốc), không phải bằng cách thúc người."],l4:["Fast changeovers make small batches affordable, so flow gets smoother.","Đổi mẫu nhanh thì làm lô nhỏ vẫn có lợi, dòng chảy mượt hơn."],
d_o1:["Old way: everyone waits for the machine to stop…","Cách cũ: mọi người chờ máy dừng…"],d_o2:["…then does every job while the stop clock runs","…rồi làm từng việc trong lúc đồng hồ dừng máy chạy"],
d_s1:["Which jobs can be done while the machine runs?","Việc nào làm được khi máy còn chạy?"],d_s2:["The stop shrinks as jobs move out","Thời gian dừng giảm khi đưa việc ra ngoài"],
d_n1:["Bring fixture B while order A is still running","Mang đồ gá B ra khi máy còn chạy đơn A"],d_n2:["Machine stops: flip the lever, 1 second","Máy dừng: gạt cần, 1 giây"],d_n3:["Restart at once, then put fixture A away","Chạy lại ngay, rồi mới cất đồ gá A"]
};
var SMSTEPS={
old:[["The press is finishing the last parts of order A. In the old way, everyone waits until it stops.","Máy ép đang làm những sản phẩm cuối của đơn A. Theo cách cũ, mọi người chờ máy dừng hẳn rồi mới làm."],["When it stops, press the jobs in the list one by one. The stop clock runs while you work.","Khi máy dừng, bấm lần lượt từng việc trong danh sách. Đồng hồ dừng máy chạy trong lúc bạn làm."],["After all 5 jobs, press ▶ Run order B. Note the total stop time.","Làm xong cả 5 việc thì bấm ▶ Chạy đơn B. Ghi nhận tổng thời gian dừng."]],
sep:[["These are the 5 jobs of the changeover you just did. Right now they are all done while the machine is stopped.","Đây là 5 việc của lần đổi mẫu vừa rồi. Hiện tất cả đều làm khi máy dừng."],["For each job choose ⏹ While stopped (internal) or ▶ While running (external).","Với mỗi việc, chọn ⏹ Khi máy dừng (việc trong) hoặc ▶ Khi máy chạy (việc ngoài)."],["Watch the timeline change. Press Submit to check.","Xem thanh thời gian thay đổi. Xong bấm Nộp bài để kiểm tra."]],
new:[["Order A runs for 14 more seconds. Use this time to prepare: bring fixture B to the cart by the machine.","Máy chạy đơn A thêm 14 s. Tận dụng lúc này để chuẩn bị: mang đồ gá B ra xe đẩy cạnh máy."],["When the machine stops, flip the lever, then press ▶ Run order B straight away.","Khi máy dừng, gạt cần đổi đồ gá rồi bấm ▶ Chạy đơn B ngay."],["Put fixture A away after the restart. Goal: machine stop of 2 s or less.","Cất đồ gá A sau khi máy chạy lại. Mục tiêu: dừng máy ≤ 2 s."]]};
function smV(a){return a[S.lang==="vi"?1:0]}
function smL(k,o){var v=SMX[k],s=v?smV(v):k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function smF(x){return (Math.round(x*10)/10).toFixed(1)}
function smNew(){SM={si:0,ph:"old",intro:true,live:false,res:null,runs:{},g:null,kind:SMEL.map(function(){return "int"}),wrong:[],sTries:0,rTries:0,bad:[],ideas:shuffle(SMIDEA.map(function(x){return x.id}))}}
function smOpen(){var st=document.getElementById("gstage");if(!st)return;if(!SM)smNew();
 st.innerHTML='<div class="pf lb sm"><div class="pftop"><div class="pfst" id="smst"></div><div class="pfclk" id="smclk"></div></div><div class="card pfcard" id="smcard"></div><div class="pfctl" id="smctl"></div><div class="lbarea smarea" id="smarea"></div><div class="pfmsg" id="smmsg"></div></div>';smDraw()}
function smStop(){if(SM&&SM.tm){clearInterval(SM.tm);SM.tm=null}}
function smDraw(){if(!document.getElementById("smcard"))return;smTop();smCard();smCtl();smArea()}
function smTop(){document.getElementById("smst").innerHTML=["f1","f2","f3","f4","f5"].map(function(k,i){return '<span class="'+(SM.intro?'':i===SM.si?'on':i<SM.si?'dn':'')+'">'+(i+1)+' · '+smL(k)+'</span>'}).join("");smClock()}
function smClock(){var c=document.getElementById("smclk");if(!c)return;var g=SM.g;if(g&&(SM.ph==="old"||SM.ph==="new")&&SM.live){c.innerHTML='<span>'+smL("stopL")+'</span><b class="'+(g.stop>2.05?'lbbad':'')+'">'+smF(g.stop)+' s</b>'}else if(SM.ph==="sep"&&SM.live){c.innerHTML='<span>'+smL("stopL")+'</span><b>'+smSepStop()+' s</b>'}else c.innerHTML=""}
function smSteps(p){return '<ol class="g5steps">'+SMSTEPS[p].map(function(x,i){return '<li><b>'+smL("stepN",{n:i+1})+'</b><span>'+smV(x)+'</span></li>'}).join("")+'</ol>'}
function smCard(){var c=document.getElementById("smcard"),p=SM.ph,h="",btn="";
 if(SM.intro){c.innerHTML='<div><h3>'+smL("introH")+'</h3><p>'+smL("introP")+'</p><div class="g5flow">'+["f1","f2","f3","f4","f5"].map(function(k,i){return '<span class="'+(i===4?'r aft':'s')+'">'+(i+1)+' · '+smL(k)+'</span>'}).join('<i>→</i>')+'</div></div><div class="g5btns"><button class="btn g5go" data-sm="begin">'+LBPLAY+smL("start")+'</button></div>';return}
 if(p==="cmp"){c.innerHTML=smCmp();return}
 var H={old:"hO",sep:"hS",short:"hR",new:"hN"}[p],W={old:"whyO",sep:"whyS",short:"whyR",new:"whyN"}[p];h='<h3>'+smL(H)+'</h3><p class="g5why">'+smL(W)+'</p>';
 if(SM.res)h+='<p class="sup">'+smL("seeRes")+'</p>';
 else if(p==="short"){}
 else if(!SM.live){h+=smSteps(p);btn='<div class="g5btns"><button class="btn g5go" data-sm="go">'+LBPLAY+smL("go")+'</button><button class="btn ghost g5demo" data-sm="demo">'+LBDEMO+smL("demo")+'</button></div>'}
 else h+='<p class="sup">'+smV(SMSTEPS[p][1])+'</p>';
 c.innerHTML='<div>'+h+'</div>'+btn}
function smCtl(){var c=document.getElementById("smctl");if(SM.intro||SM.demo){c.innerHTML="";return}var B=function(a,l,cl){return '<button class="btn '+(cl||'ghost')+' sm" data-sm="'+a+'">'+l+'</button>'};
 c.innerHTML=B("back",smL("back"))+(SM.ph!=="cmp"?B("retry",smL("retry")):'')+'<span class="g5sp"></span>'+(SM.live&&(SM.ph==="sep"||SM.ph==="new")?B("submit",smL("submit"),"g5sub"):'')+B("newg",smL("newg"))}
function smMsg(t){var m=document.getElementById("smmsg");if(!m)return;m.textContent=t;m.classList.add("on");clearTimeout(SM.mt);SM.mt=setTimeout(function(){m.classList.remove("on")},Math.max(2200,t.length*45))}
/* ---- scene ---- */
function smFix(){var g=SM.g,d=g?g.done:{},A="mach",B="shelfB";
 if(g&&SM.ph==="old"){A=d[4]?"shelfA":d[2]?"cart2":"mach";B=d[3]?"mach":d[1]?"cart":"shelfB"}
 else if(g&&SM.ph==="new"){A=d[2]?"shelfA":d[1]?"cart2":"mach";B=d[1]?"mach":d[0]?"cart":"shelfB"}
 return {A:A,B:B}}
var SMFP={shelfA:[72,64],shelfB:[72,110],cart:[322,126],cart2:[322,100],mach:[497,122]};
function smFx(id,col){return '<g class="smfx" id="smf'+id+'"><rect width="46" height="24" rx="5" fill="'+col+'" stroke="#0C110C" stroke-opacity=".35"/><circle cx="9" cy="12" r="3" fill="#0C110C" opacity=".35"/><circle cx="37" cy="12" r="3" fill="#0C110C" opacity=".35"/><text x="23" y="17" text-anchor="middle" font-size="14" font-weight="800" fill="#14202B">'+id+'</text></g>'}
function smScene(){var old=SM.ph==="old"||SM.intro,s='<svg class="smscene" viewBox="0 0 1000 232" role="img" aria-label="changeover layout">';
 s+='<rect x="0" y="196" width="1000" height="36" fill="#1b281a"/>';
 /* shelf */
 s+='<rect x="52" y="40" width="6" height="156" fill="#6d573c"/><rect x="132" y="40" width="6" height="156" fill="#6d573c"/><rect x="52" y="88" width="86" height="6" fill="#8a6f4e"/><rect x="52" y="134" width="86" height="6" fill="#8a6f4e"/><rect x="52" y="180" width="86" height="6" fill="#8a6f4e"/>';
 /* tool area */
 if(old)s+='<rect x="192" y="96" width="78" height="100" rx="6" fill="#4a5a48"/><rect x="198" y="104" width="66" height="26" rx="4" fill="#3a4838"/><rect x="198" y="136" width="66" height="26" rx="4" fill="#3a4838"/><rect x="198" y="168" width="66" height="22" rx="4" fill="#3a4838"/><path d="M200 98l20-14M228 96l14-18M246 100l18-10M214 94l-6-16" stroke="#A9B8A2" stroke-width="4" stroke-linecap="round"/><text x="231" y="80" text-anchor="middle" font-size="22" fill="#FF8A73">?</text>';
 else s+='<rect x="192" y="60" width="78" height="96" rx="6" fill="#e8e2cf"/><rect x="226" y="156" width="10" height="40" fill="#6d573c"/><path d="M210 76l30 30M214 120h34M252 76v34" stroke="#2f3d2f" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 5" opacity=".7"/><path d="M210 76l30 30" stroke="#5f7d9a" stroke-width="5" stroke-linecap="round"/>';
 /* cart */
 s+='<rect x="312" y="150" width="68" height="8" rx="2" fill="#8fa0a8"/><rect x="314" y="158" width="4" height="26" fill="#6b7a80"/><rect x="374" y="158" width="4" height="26" fill="#6b7a80"/><rect x="312" y="176" width="68" height="5" fill="#6b7a80"/><circle cx="320" cy="190" r="6" fill="#2f3d2f" stroke="#8fa0a8"/><circle cx="372" cy="190" r="6" fill="#2f3d2f" stroke="#8fa0a8"/>';
 /* machine */
 s+='<rect x="430" y="146" width="186" height="50" rx="6" fill="#56707f"/><rect x="590" y="40" width="26" height="110" rx="4" fill="#4b6372"/><rect x="460" y="40" width="156" height="30" rx="6" fill="#4b6372"/><rect x="508" y="70" width="24" height="48" rx="3" fill="#8fa0a8"/><rect x="490" y="144" width="60" height="4" fill="#2f3d2f"/>';
 s+='<rect x="436" y="6" width="170" height="28" rx="6" fill="#0C110C" stroke="#4b6372"/><text id="smscr" x="521" y="25" text-anchor="middle" font-size="15" font-weight="800" fill="#91ED51"></text>';
 s+='<rect x="632" y="70" width="4" height="76" fill="#4b6372"/><circle id="smlt" cx="634" cy="64" r="10" fill="#91ED51"/>';
 if(!old)s+='<rect x="476" y="112" width="12" height="34" rx="3" fill="#91ED51"/><circle cx="482" cy="110" r="7" fill="#91ED51"/>';
 /* conveyor */
 s+='<rect x="650" y="170" width="340" height="12" rx="6" fill="#2f3d2f"/><g id="smconv" class="stop">';for(var i=0;i<5;i++)s+='<rect class="smpr" x="'+(656+i*68)+'" y="152" width="30" height="18" rx="4" fill="#7CC6FE"/>';s+='</g>';
 /* fixtures */
 var f=smFix();s+=smFx("A","#7CC6FE").replace('<g class="smfx" id="smfA"','<g class="smfx" id="smfA" style="transform:translate('+SMFP[f.A][0]+'px,'+SMFP[f.A][1]+'px)"');
 s+=smFx("B","#F2C14E").replace('<g class="smfx" id="smfB"','<g class="smfx" id="smfB" style="transform:translate('+SMFP[f.B][0]+'px,'+SMFP[f.B][1]+'px)"');
 /* worker */
 s+='<g id="smwk" style="transform:translateX('+SMPOS.idle+'px)"><circle cx="0" cy="112" r="13" fill="#e9c9a4"/><path d="M-14 108a14 13 0 0 1 28 0z" fill="#F2C14E"/><rect x="-16" y="128" width="32" height="42" rx="11" fill="#7CC6FE" class="smbody"/><g class="smarm"><rect x="-23" y="134" width="8" height="30" rx="4" fill="#5fa6dc"/></g><g class="smarm r"><rect x="15" y="134" width="8" height="30" rx="4" fill="#5fa6dc"/></g><rect x="-12" y="168" width="10" height="28" rx="3" fill="#33475a"/><rect x="2" y="168" width="10" height="28" rx="3" fill="#33475a"/></g>';
 [[95,"lShelf"],[231,old?"lTool":"lShadow"],[346,"lCart"],[523,"lMach"]].forEach(function(x){s+='<text x="'+x[0]+'" y="222" text-anchor="middle" font-size="14" font-weight="700" fill="#A9B8A2">'+smL(x[1])+'</text>'});
 return s+'</svg>'}
/* ---- live run (old / new) ---- */
function smEls(){return SM.ph==="new"?SMNEW:SMEL}
function smG(){return {mach:"A",runLeft:SMRUN[SM.ph],stop:0,done:{},stopT:{},when:{},cur:null,bT:0,endT:0,loc:"idle",wait:0}}
function smNext(){var E=smEls();for(var i=0;i<E.length;i++)if(!SM.g.done[i])return i;return -1}
function smLiveView(){var E=smEls(),h='<div class="smlive"><div class="smclk"><span>'+smL("stopT")+'</span><b id="smstop">0.0 s</b><div class="smsbar" id="smsbar"></div><div class="smstate" id="smstate"></div></div><div class="smacts"><span class="smh">'+smL("acts")+'</span>';
 E.forEach(function(e,i){h+='<button class="smact" id="sma'+i+'" data-sma="'+i+'"><span class="smn" style="background:'+e.c+'">'+(i+1)+'</span><span class="smnm">'+smV(e.n)+'</span><em id="smtg'+i+'"></em><b>'+e.t+' s</b><i id="smpg'+i+'"></i></button>'});
 return h+'<button class="btn smrun" id="smrunb" data-sma="run">'+LBPLAY+smL("runBtn")+'</button></div></div>'}
function smCan(i){var g=SM.g,E=smEls();if(i==="run"){if(g.mach==="A")return "mStillA";if(g.mach==="B")return "mRunning";if(SM.ph==="old"){if(smNext()>=0)return "mRunOld"}else{if(!g.done[1])return "mNeedB"}if(g.cur)return "mBusy";return ""}
 if(g.done[i])return "mDone";if(g.cur)return "mBusy";
 if(SM.ph==="old"){if(g.mach!=="stop")return g.mach==="A"?"mWait":"mDone";if(i!==smNext())return "mOrder";return ""}
 if(i===1){if(g.mach!=="stop")return g.mach==="A"?"mRun":"mDone";if(!g.done[0])return "mNoB"}
 if(i===2&&!g.done[1])return "mOnA";return ""}
function smAct(i){if(!SM.live||!SM.g)return;var why=smCan(i);if(why){smMsg(smL(why));return}var g=SM.g;
 if(i==="run"){g.mach="B";g.wait=0;smUpd();return}
 var E=smEls();g.cur={i:i,left:E[i].t};g.when[i]=g.mach;g.stopT[i]=0;g.loc=E[i].loc;g.wait=0;smUpd()}
function smTick(){if(!SM||!document.getElementById("smarea")){smStop();return}var g=SM.g;if(!g||!SM.live)return;var now=performance.now(),dt=Math.min(.3,(now-(SM.lt||now))/1000)/SMK;SM.lt=now;
 var dStop=0;if(g.mach==="A"){g.runLeft-=dt;if(g.runLeft<=0){dStop=-g.runLeft;g.runLeft=0;g.mach="stop"}}else if(g.mach==="stop")dStop=dt;else g.bT+=dt;
 if(g.cur){var c=g.cur,use=Math.min(dt,c.left),sp=Math.min(use,dStop);c.left-=use;g.stop+=sp;g.stopT[c.i]+=sp;if(c.left<=1e-6){g.done[c.i]=1;g.cur=null;g.wait=0}}
 if(SM.demo)smDemoTick(dt);
 var E=smEls(),fin=SM.ph==="old"?smNext()<0:!!g.done[2];
 if(g.mach==="B"&&(fin||g.bT>12)&&!g.cur){g.endT+=dt;if(g.endT>1.2){smEndRun();return}}
 smUpd()}
function smUpd(){var g=SM.g;if(!g)return;var E=smEls(),$=function(id){return document.getElementById(id)};smClock();
 var sb=$("smstop");if(sb){sb.textContent=smF(g.stop)+' s';sb.className=g.stop>2.05&&SM.ph==="new"?"bad":""}
 var bar=$("smsbar");if(bar)bar.innerHTML=E.map(function(e,i){var t=g.stopT[i]||0;return t>0?'<i style="width:'+(t/SMMAX*100)+'%;background:'+e.c+'"></i>':''}).join("");
 var st=$("smstate");if(st){st.className="smstate "+(g.mach==="stop"?"stop":"run");st.textContent=g.mach==="A"?smL("runA",{s:Math.ceil(g.runLeft)}):g.mach==="stop"?smL("stopped"):smL("runB")}
 var sc=$("smscr");if(sc){sc.textContent=g.mach==="A"?smL("scrA",{n:Math.ceil(g.runLeft/2)}):g.mach==="stop"?smL("scrS"):smL("scrB",{n:Math.floor(g.bT/2)});sc.setAttribute("fill",g.mach==="stop"?"#FF8A73":"#91ED51")}
 var lt=$("smlt");if(lt){lt.setAttribute("fill",g.mach==="stop"?"#FF5A3C":"#91ED51");lt.classList.toggle("blink",g.mach==="stop")}
 var cv=$("smconv");if(cv){cv.classList.toggle("stop",g.mach==="stop");Array.prototype.forEach.call(cv.children,function(r){r.setAttribute("fill",g.mach==="B"?"#F2C14E":"#7CC6FE")})}
 var wk=$("smwk");if(wk){wk.style.transform="translateX("+SMPOS[g.loc]+"px)";wk.classList.toggle("busy",!!g.cur)}
 var f=smFix();["A","B"].forEach(function(k){var el=$("smf"+k);if(el)el.style.transform="translate("+SMFP[f[k]][0]+"px,"+SMFP[f[k]][1]+"px)"});
 E.forEach(function(e,i){var b=$("sma"+i);if(!b)return;var cur=g.cur&&g.cur.i===i,done=!!g.done[i],lock=!done&&!cur&&!!smCan(i);b.className="smact"+(done?" done":"")+(cur?" cur":"")+(lock?" lock":"");
  var pg=$("smpg"+i);if(pg)pg.style.width=(cur?(1-g.cur.left/e.t)*100:0)+"%";var tg=$("smtg"+i);if(tg){if(done||cur){var s=g.stopT[i]||0;tg.className=s>.05?"s":"r";tg.textContent=s>.05?smL("tStop",{s:smF(s)}):smL("tRun")}else{tg.className="";tg.textContent=""}}});
 var rb=$("smrunb");if(rb)rb.classList.toggle("off",!!smCan("run"))}
function smStars(n){return '<span class="g5rs">'+[1,2,3].map(function(i){return '<i class="'+(i<=n?'on':'')+'">★</i>'}).join("")+'</span>'}
function smCrit(g){return [["c_prep",!!g.done[0]&&!(g.stopT[0]>.05)],["c_stop",g.stop<=2.05],["c_after",!!g.done[2]&&g.when[2]==="B"]]}
function smEndRun(){smStop();var g=SM.g;SM.live=false;
 if(SM.demo){var c=document.getElementById("smcapt");if(c)c.textContent=smL("demoEnd");SM.dT.push(setTimeout(function(){smDemo(true)},1600));return}
 var pr=Math.floor(Math.random()*3);
 if(SM.ph==="old"){var segs=SMEL.map(function(e,i){return [e.n,g.stopT[i]||0,e.c]});SM.runs.old={stop:g.stop,segs:segs};
  SM.res=function(){return '<div class="g5rate mid"><b>'+smL("oRes")+'</b><span>'+smL("oResT",{s:smF(g.stop)})+'</span></div>'+smHBar(segs)+'<p class="g5ins g5nx">'+smL("oNote")+'</p>'}}
 else{var crit=smCrit(g),n=crit.filter(function(c){return c[1]}).length,stars=Math.max(1,n),cls=n===3?"ok":n===2?"mid":"low";
  var segs2=SMNEW.map(function(e,i){return [e.n,g.stopT[i]||0,e.c]}).filter(function(x){return x[1]>.05});SM.runs.new={stop:g.stop,segs:segs2,stars:stars,crit:crit,nInt:segs2.length};
  var d=gmData();if(d.best.sm==null||g.stop*10<d.best.sm){d.best.sm=Math.round(g.stop*10);save()}
  SM.res=function(){return '<div class="g5rate '+cls+'">'+smStars(stars)+'<b>'+(n===3?smV(SMX.praise[pr]):n===2?smL("almost"):smL("notyet"))+'</b><span>'+smL("nResT",{s:smF(g.stop)})+'</span></div>'+smChart([{l:"cBef",segs:SMEL.map(function(e){return [e.n,e.t,e.c]})},{l:"cAft",segs:segs2}],true)+'<ul class="g5crit">'+crit.map(function(c){return '<li class="'+(c[1]?'y':'n')+'">'+(c[1]?'✓':'✗')+' '+smL(c[0])+'</li>'}).join("")+'</ul>'+(n<3?'<p class="g5ins g5tip">'+smL("missing")+' '+crit.filter(function(c){return !c[1]}).map(function(c){return smL(c[0])}).join(", ")+'. '+smL("keep")+'</p>':'')}}
 smDraw()}
function smHBar(segs){var tot=segs.reduce(function(a,x){return a+x[1]},0);return '<div class="smhb">'+segs.filter(function(x){return x[1]>.05}).map(function(x){return '<div style="flex:'+x[1]+';background:'+x[2]+'"><span>'+smV(x[0])+'</span><b>'+smF(x[1])+' s</b></div>'}).join("")+'</div>'}
/* ---- chart (stacked bars, like a Yamazumi of the stop) ---- */
function smN(t){return Math.abs(t-Math.round(t))<.05?String(Math.round(t)):smF(t)}
function smChart(cols,small){var H=small?200:250,h='<div class="smchw'+(small?' sm':'')+'"><div class="smch" style="height:'+(H+84)+'px">',prev=null;
 cols.forEach(function(c){var segs=c.segs.filter(function(x){return x[1]>.05||c.segs.length===1}),tot=segs.reduce(function(a,x){return a+x[1]},0),dl=prev!=null&&prev-tot>.05?'<em>−'+smN(prev-tot)+' s</em>':'';
  var f=!c.q&&segs.length>1?'<small>= '+segs.map(function(x){return smN(x[1])}).join(' + ')+'</small>':'',thin=segs.filter(function(x){return x[1]/SMMAX*H<24});
  h+='<div class="smcol"><div class="smtot">'+dl+'<b>'+(c.q?'?':smN(tot)+' s')+'</b>'+f+'</div>'+(c.q?'':thin.map(function(x){return '<div class="smthin"><i style="background:'+x[2]+'"></i>'+smV(x[0])+'</div>'}).join(""))+'<div class="smbar2'+(c.q?' q':'')+'">';
  segs.slice().reverse().forEach(function(x){var px=x[1]/SMMAX*H,t=px<24;h+='<div class="smsg'+(t?' thin':'')+'" style="height:'+Math.max(px,5)+'px;background:'+x[2]+'">'+(c.q||t?'':'<span>'+smV(x[0])+'</span><b>'+smN(x[1])+' s</b>')+'</div>'});
  h+='</div><div class="smlab">'+smL(c.l)+'</div></div>';prev=tot});
 return h+'</div></div>'}
/* ---- part 2: separate ---- */
function smSepStop(){return SMEL.reduce(function(a,e,i){return a+(SM.kind[i]==="int"?e.t:0)},0)}
function smGantt(){var fi=SM.kind.indexOf("int");if(fi<0)fi=SMEL.length;var A=[],I=[],Bz=[];SMEL.forEach(function(e,i){if(SM.kind[i]==="int")I.push(i);else if(i<fi)A.push(i);else Bz.push(i)});
 var z=function(list,cls,lab){var t=list.reduce(function(a,i){return a+SMEL[i].t},0);return '<div class="smz '+cls+'" style="flex:'+(t||.6)+'"><div class="smzs">'+list.map(function(i){return '<div style="flex:'+SMEL[i].t+';background:'+SMEL[i].c+'" title="'+esc(smV(SMEL[i].n))+'">'+(i+1)+'</div>'}).join("")+'</div><span>'+lab+'</span></div>'};
 return '<div class="smgt">'+z(A,"run",smL("zA"))+z(I,"stp",smL("zS",{s:smSepStop()}))+z(Bz,"run",smL("zB"))+'</div>'}
function smSepView(){var ed=SM.live&&!SM.res&&!SM.demo,now=smSepStop();
 var h=smScene()+'<div class="g5kpi"><div><b>20 s</b><span>'+smL("sepWas")+'</span></div><div><b class="'+(now<20?'lbok':'')+'">'+now+' s</b><span>'+smL("sepNow")+'</span></div></div><div class="smsep">';
 SMEL.forEach(function(e,i){var k=SM.kind[i],w=SM.wrong.indexOf(i)>=0;h+='<div class="smcard'+(w?' wrong':'')+'"><span class="smn" style="background:'+e.c+'">'+(i+1)+'</span><b>'+smV(e.n)+'</b><span class="smt">'+e.t+' s</span><div class="smtg"><button class="int'+(k==="int"?' on':'')+'" data-smk="'+i+':int"'+(ed?'':' disabled')+'>'+smL("inT")+'</button><button class="ext'+(k==="ext"?' on':'')+'" data-smk="'+i+':ext"'+(ed?'':' disabled')+'>'+smL("exT")+'</button></div>'+(w?'<p class="smwhy">'+smV(e.w)+'</p>':'')+'</div>'});
 return h+'</div>'+smGantt()}
function smSet(i,k){if(SM.ph!=="sep"||!SM.live||SM.res)return;SM.kind[i]=k;SM.wrong=SM.wrong.filter(function(x){return x!==i});smClock();smArea()}
function smSepCheck(){SM.sTries++;var w=[];SMEL.forEach(function(e,i){if(SM.kind[i]!==e.k)w.push(i)});SM.wrong=w;
 if(w.length){smMsg(smL("sepWrong",{n:w.length}));smArea();return}
 var n=SM.sTries,stars=n===1?3:n===2?2:1,cls=["","low","mid","ok"][stars],pr=Math.floor(Math.random()*3);SM.live=false;SM.runs.sep={tries:n,stars:stars};
 SM.res=function(){return '<div class="g5rate '+cls+'">'+smStars(stars)+'<b>'+(stars===3?smV(SMX.praise[pr]):smL("tries",{n:n}))+'</b><span>'+smL("sOk")+'</span></div>'+smChart([{l:"cBef",segs:SMEL.map(function(e){return [e.n,e.t,e.c]})},{l:"cSep",segs:SMEL.filter(function(e){return e.k==="int"}).map(function(e){return [e.n,e.t,e.c]})}],true)+'<ul class="g5crit">'+SMEL.map(function(e,i){return '<li class="y">'+(e.k==="int"?'⏹':'▶')+' '+(i+1)+'. '+smV(e.n)+': '+smV(e.w)+'</li>'}).join("")+'</ul>'};smDraw()}
/* ---- part 3: shorten ---- */
function smShortView(){var it=SMEL.filter(function(e){return e.k==="int"}).map(function(e){return [e.n,e.t,e.c]});
 return smScene()+'<div class="smq"><div class="smqc">'+smChart([{l:"cSep",segs:it},{l:"cGoal",segs:[[["?","?"],1,"#91ED51"]],q:true}],true)+'</div><div class="smqi"><h4>'+smL("rQ")+'</h4><div class="smideas">'+SM.ideas.map(function(id){var x=SMIDEA.filter(function(y){return y.id===id})[0],bad=SM.bad.indexOf(id)>=0;return '<button class="smidea'+(bad?' bad':'')+'" data-smi="'+id+'"'+(bad||SM.res?' disabled':'')+'><span class="sme">'+x.e+'</span><span><b>'+smV(x.n)+'</b><small>'+smV(x.d)+'</small>'+(bad?'<small class="smwhy">'+smV(x.m)+'</small>':'')+'</span></button>'}).join("")+'</div></div></div>'}
function smIdea(id){if(SM.ph!=="short"||SM.res)return;var x=SMIDEA.filter(function(y){return y.id===id})[0];if(!x)return;SM.rTries++;
 if(!x.ok){SM.bad.push(id);smMsg(smV(x.m));smArea();return}
 var n=SM.rTries,stars=n===1?3:n===2?2:1,cls=["","low","mid","ok"][stars],pr=Math.floor(Math.random()*3);SM.runs.short={tries:n,stars:stars};
 SM.res=function(){return '<div class="g5rate '+cls+'">'+smStars(stars)+'<b>'+(stars===3?smV(SMX.praise[pr]):smL("tries",{n:n}))+'</b><span>'+smL("rOk")+'</span></div>'+smChart([{l:"cBef",segs:SMEL.map(function(e){return [e.n,e.t,e.c]})},{l:"cSep",segs:SMEL.filter(function(e){return e.k==="int"}).map(function(e){return [e.n,e.t,e.c]})},{l:"cOne",segs:[[SMNEW[1].n,1,SMNEW[1].c]]}],true)};smDraw()}
/* ---- area / flow ---- */
function smArea(){var a=document.getElementById("smarea");if(!a)return;var p=SM.ph,h="";
 if(SM.intro)h=smScene()+smChart([{l:"cBef",segs:SMEL.map(function(e){return [e.n,e.t,e.c]})},{l:"cGoal",segs:[[SMNEW[1].n,1,SMNEW[1].c]]}],true);
 else if(p==="old"||p==="new")h=smScene()+smLiveView();else if(p==="sep")h=smSepView();else if(p==="short")h=smShortView();
 a.className="lbarea smarea"+(SM.res?" hasres":"");a.innerHTML=h;
 if((p==="old"||p==="new")&&!SM.intro){if(!SM.g)SM.g=smG();smUpd()}
 if(SM.res){var o=document.createElement("div");o.className="g5rov pfrov";o.innerHTML='<div class="g5rbox"><span class="g5rt">'+smL("resT")+' · '+smL({old:"hO",sep:"hS",short:"hR",new:"hN"}[p])+'</span>'+SM.res()+'<div class="row"><button class="btn" data-sm="next">'+smL("cont")+' →</button><button class="btn ghost" data-sm="retry">'+smL("retry")+'</button>'+(SM.si>0?'<button class="btn ghost" data-sm="back">'+smL("back")+'</button>':'')+'</div></div>';a.appendChild(o)}}
function smGo(){if(SM.live||SM.res)return;SM.live=true;if(SM.ph==="old"||SM.ph==="new"){SM.g=smG();SM.lt=performance.now();smStop();SM.tm=setInterval(smTick,50)}var a=document.getElementById("smarea");if(a&&a.getBoundingClientRect().top>window.innerHeight*.5&&a.scrollIntoView)a.scrollIntoView({behavior:"smooth",block:"start"});smDraw()}
function smReset(){smDemo(true);smStop();SM.live=false;SM.res=null;SM.g=null;delete SM.runs[SM.ph];if(SM.ph==="sep"){SM.kind=SMEL.map(function(){return "int"});SM.wrong=[];SM.sTries=0}if(SM.ph==="short"){SM.bad=[];SM.rTries=0;SM.ideas=shuffle(SMIDEA.map(function(x){return x.id}))}}
function smNextPh(){if(SM.live)return;SM.si=Math.min(4,SM.si+1);SM.ph=SMSEQ[SM.si];SM.res=null;smReset();smDraw()}
function smBack(){smDemo(true);if(SM.si===0){if(SM.res){smReset();smDraw()}else smMsg(smL("noBack"));return}SM.si--;SM.ph=SMSEQ[SM.si];smReset();smDraw()}
function smSubmit(){if(!SM.live)return;if(SM.ph==="sep")smSepCheck();else if(SM.ph==="new"){if(SM.g&&SM.g.cur)return smMsg(smL("mBusy"));smEndRun()}}
function smCmp(){var nw=SM.runs.new;if(!nw)return '<div><h3>'+smL("hC")+'</h3></div>';var n=nw.stars,row=function(k,v0,v1,g){return '<tr><td>'+smL(k)+'</td><td>'+v0+'</td><td class="g5arr">→</td><td class="'+(g?"g5up":"")+'">'+v1+(g?' ✓':'')+'</td></tr>'};
 var ph=[["f1",SM.runs.old?{stars:0,ok:1}:null],["f2",SM.runs.sep],["f3",SM.runs.short],["f4",nw]],sep=SMEL.filter(function(e){return e.k==="int"}).map(function(e){return [e.n,e.t,e.c]});
 return '<div class="pfcmp"><div class="g5stars g5res">'+[1,2,3].map(function(i){return '<span class="'+(i<=n?'on':'')+'"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg></span>'}).join("")+'</div><h3>'+smL("r"+n)+'</h3>'+
 '<h4>'+smL("cmpT")+'</h4>'+smChart([{l:"cBef",segs:SMEL.map(function(e){return [e.n,e.t,e.c]})},{l:"cSep",segs:sep},{l:"cAft",segs:nw.segs.length?nw.segs:[[SMNEW[1].n,0,SMNEW[1].c]]}])+
 '<table class="g5ct"><tbody>'+row("k_stop","20.0 s",smF(nw.stop)+' s',nw.stop<20)+row("k_lost",10,Math.ceil(nw.stop/2-1e-6),nw.stop<20)+row("k_int",5,nw.nInt,nw.nInt<5)+row("k_tool",smL("yes"),smL("no"),true)+'</tbody></table>'+
 '<div class="g5mini">'+ph.map(function(x){return '<span>'+smL(x[0])+' <b>'+(x[1]?(x[1].stars?'★'.repeat(x[1].stars):'✓'):'—')+'</b></span>'}).join("")+'</div>'+
 '<h4>'+smL("les")+'</h4><ul class="g5les">'+["l1","l2","l3","l4"].map(function(k,i){return '<li><b>'+(i+1)+'</b><span>'+smL(k)+'</span></li>'}).join("")+'</ul>'+
 '<div class="row"><button class="btn" data-sm="newg">'+smL("again")+'</button><button class="btn ghost" data-sm="back">'+smL("back")+'</button><button class="btn ghost" data-gv="">'+U("gm_back")+'</button></div></div>'}
/* ---- demo ---- */
function smCap(k){var c=document.getElementById("smcapt");if(c)c.textContent=smL(k)}
function smDemoTick(dt){var g=SM.g;if(g.cur)return;g.wait+=dt;
 if(SM.ph==="old"){smCap(g.mach==="A"?"d_o1":"d_o2");if(g.mach!=="stop"||g.wait<1.2)return;var i=smNext();smAct(i>=0?i:"run");return}
 if(!g.done[0]){smCap("d_n1");if(g.wait>1)smAct(0);return}
 if(g.mach==="A")return;if(g.mach==="stop"){smCap("d_n2");if(g.wait<1)return;if(!g.done[1])smAct(1);else smAct("run");return}
 smCap("d_n3");if(!g.done[2]&&g.wait>1)smAct(2)}
function smDemo(stop){if(stop){if(!SM||!SM.demo)return;SM.demo=false;(SM.dT||[]).forEach(clearTimeout);var c=document.querySelector(".smcap");if(c)c.remove();smStop();SM.live=false;SM.res=null;SM.g=null;if(SM.ph==="sep"){SM.kind=SMEL.map(function(){return "int"});SM.wrong=[]}smDraw();return}
 if(!SM||SM.live||SM.res||SM.intro||SM.ph==="short"||SM.ph==="cmp")return;SM.demo=true;SM.dT=[];var cap=document.createElement("div");cap.className="g5cap pfcap smcap";cap.innerHTML='<span id="smcapt"></span><button class="btn ghost sm" data-sm="demostop">'+smL("demoStop")+'</button>';document.querySelector(".pf.lb.sm").appendChild(cap);smGo();
 if(SM.ph==="sep"){var say=function(k,t){SM.dT.push(setTimeout(function(){smCap(k)},t))},act=function(i,t){SM.dT.push(setTimeout(function(){if(SM&&SM.demo){SM.kind[i]="ext";smClock();smArea()}},t))};
  say("d_s1",200);act(0,1600);act(1,2800);say("d_s2",3400);act(4,4200);say("demoEnd",6000);SM.dT.push(setTimeout(function(){smDemo(true)},8000))}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-sm],[data-sma],[data-smk],[data-smi]");if(!b||view!=="games"||GV!=="sm"||!SM)return;
 if(SM.demo&&b.dataset.sm!=="demostop")return;
 if(b.dataset.sma!=null){var v=b.dataset.sma;smAct(v==="run"?"run":+v);return}
 if(b.dataset.smk){var p=b.dataset.smk.split(":");smSet(+p[0],p[1]);return}
 if(b.dataset.smi){smIdea(b.dataset.smi);return}
 var a=b.dataset.sm;if(a==="begin"){SM.intro=false;smDraw()}else if(a==="go")smGo();else if(a==="demo")smDemo();else if(a==="demostop")smDemo(true);else if(a==="next")smNextPh();else if(a==="retry"){smReset();smDraw()}else if(a==="back")smBack();else if(a==="submit")smSubmit();else if(a==="newg"){smDemo(true);smStop();smNew();SM.intro=false;smOpen()}});
