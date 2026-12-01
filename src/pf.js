/* ---------- Batch vs One-piece flow (game) ---------- */
var PF=null;
var PFIC='<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="8" width="8" height="8" rx="2"/><rect x="14" y="8" width="8" height="8" rx="2"/><circle cx="6" cy="12" r="1" fill="currentColor"/><circle cx="16.5" cy="10.5" r="1" fill="currentColor"/><circle cx="19.5" cy="13.5" r="1" fill="currentColor"/><path d="M11 12h2" stroke-linecap="round"/></svg>';
var PFSEQ=["batch","flow","cmp"],PFN=10,PFBOT=0.9,PFP=0.3;
var PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
var PFX={
introH:["Dice factory: batch or flow?","Xưởng xúc xắc: Lô hay Dòng chảy?"],
introP:["Based on the classic dice game. The customer orders 10 products. Each die passes 3 stations: Station 1 turns it to <span class=pfdn>1</span>, Station 2 (you) turns it to <span class=pfdn>2</span>, Station 3 turns it to <span class=pfdn>3</span>, then it goes to the customer. You play the same order twice: first in batches of 10, then in one-piece flow, and compare.","Mô phỏng theo trò chơi xúc xắc kinh điển. Khách đặt 10 sản phẩm. Mỗi viên xúc xắc đi qua 3 trạm: Trạm 1 xoay thành <span class=pfdn>1</span>, Trạm 2 (bạn) xoay thành <span class=pfdn>2</span>, Trạm 3 xoay thành <span class=pfdn>3</span>, rồi giao khách. Bạn chơi cùng một đơn hàng hai lần: lần đầu theo lô 10, lần sau dòng chảy 1 chiếc, rồi so sánh."],
src:["Based on the dice game in the video “One Piece Flow V Batch Production | GAME” (Lean Made Simple).","Dựa trên trò chơi xúc xắc trong video “One Piece Flow V Batch Production | GAME” (Lean Made Simple)."],
start:["Start","Bắt đầu"],go:["Start","Bắt đầu"],cont:["Continue","Tiếp tục"],demo:["Watch how to play","Xem hướng dẫn"],demoStop:["Stop demo","Dừng xem"],
tagB:["BATCH OF 10","SẢN XUẤT THEO LÔ"],tagF:["ONE-PIECE FLOW","DÒNG CHẢY 1 CHIẾC"],
hB:["Round 1 · Batch production (10 per batch)","Lượt 1 · Sản xuất theo lô (10 chiếc/lô)"],hF:["Round 2 · One-piece flow","Lượt 2 · Dòng chảy 1 chiếc"],hC:["Batch vs one-piece flow","Lô và dòng chảy 1 chiếc"],
whyB:["Measure how long the customer waits when the whole batch moves together.","Đo xem khách phải chờ bao lâu khi cả lô đi cùng nhau."],whyF:["Same order, but each piece moves on as soon as it is done.","Cùng đơn hàng, nhưng mỗi chiếc đi tiếp ngay khi làm xong."],
stepN:["Step {n}","Bước {n}"],
raw:["Raw material","Kho nguyên liệu"],s1:["Station 1 · machine","Trạm 1 · máy"],s2:["Station 2 · YOU","Trạm 2 · BẠN"],s3:["Station 3 · machine","Trạm 3 · máy"],cust:["Customer","Khách hàng"],scrapL:["Scrap","Phế phẩm"],
mk:["makes","làm ra"],inL:["Waiting for you","Chờ bạn làm"],outL:["Done, waiting to move","Xong, chờ chuyển"],q:["Queue","Hàng chờ"],
work:["Do it","Làm"],andon:["Report defect","Báo lỗi"],keys:["Keys: Space = Do it, X = Report defect","Phím: Space = Làm, X = Báo lỗi"],front:["Next piece","Chiếc tiếp theo"],nothing:["Nothing to do: waiting…","Chưa có hàng: đang chờ…"],
caught:["Defect caught! Station 1 stops to fix the machine.","Bắt được lỗi! Trạm 1 dừng lại để sửa máy."],caughtLate:["Defect scrapped. But the batch was already made, so the fault repeated on many pieces.","Đã loại hàng lỗi. Nhưng cả lô đã làm xong nên lỗi đã lặp lại ở nhiều chiếc."],
falseA:["That piece was fine: false alarm (+1 s).","Chiếc này tốt: báo nhầm (+1 s)."],passBad:["A defective piece went on down the line!","Một chiếc lỗi đã bị chuyển đi tiếp!"],repairing:["Fixing machine…","Đang sửa máy…"],
time:["time","thời gian"],got:["Customer has","Khách đã nhận"],firstL:["first product","chiếc đầu tiên"],
submit:["Submit","Nộp bài"],retry:["Replay round","Chơi lại lượt"],back:["← Previous step","← Bước trước"],newg:["New game","Chơi mới"],noBack:["This is the first step","Đây là bước đầu tiên"],seeRes:["Your result is shown below.","Kết quả hiện bên dưới."],resT:["Result","Kết quả"],
k_first:["First product to customer","Khách nhận chiếc đầu tiên"],k_total:["Whole order done","Hoàn thành cả đơn"],k_wip:["Max pieces waiting between stations","Hàng chờ tối đa giữa các trạm"],k_idle:["Your waiting time","Thời gian bạn phải chờ"],k_bad:["Defective pieces","Sản phẩm lỗi"],k_ship:["Defects reaching the customer","Lỗi đến tay khách"],k_good:["Good pieces delivered","Hàng tốt giao khách"],
baseH:["Batch round recorded","Đã ghi nhận lượt theo lô"],baseM:["The customer waited {f} s for the first product. The whole order took {t} s.","Khách chờ {f} s mới nhận chiếc đầu tiên. Cả đơn xong sau {t} s."],
insB1:["The defect was found only after the whole batch was made: {b} defective pieces, which all had to be remade as a second batch.","Lỗi chỉ được phát hiện khi cả lô đã làm xong: {b} chiếc hỏng, và tất cả phải làm lại thành một lô nữa."],insB2:["At the busiest moment {w} pieces sat waiting between stations, and you waited {i} s with nothing to do.","Lúc đông nhất có {w} chiếc nằm chờ giữa các trạm, và bạn đã phải ngồi chờ {i} s."],
nextF:["Next: play the same order in one-piece flow.","Tiếp theo: chơi lại cùng đơn hàng theo dòng chảy 1 chiếc."],
flowM:["The first product reached the customer after {f} s (batch: {fb} s).","Khách nhận chiếc đầu tiên sau {f} s (theo lô: {fb} s)."],
c_ship:["no defect reached the customer","không lỗi nào đến tay khách"],c_early:["defect stopped early (at most 2 bad pieces)","dừng lỗi sớm (tối đa 2 chiếc hỏng)"],c_false:["no false alarm","không báo nhầm"],
missing:["Still missing:","Còn thiếu:"],keep:["Keep going, you'll do better next time!","Cố lên, lần tới sẽ tốt hơn!"],notyet:["Not yet","Chưa đạt"],almost:["Almost","Gần đạt"],
praise:[["Excellent!","Xuất sắc!"],["Great job!","Rất tốt!"],["Well done!","Làm tốt lắm!"]],
cmpT:["Same order, two ways of working","Cùng đơn hàng, hai cách làm"],tl:["When each product reached the customer","Thời điểm từng sản phẩm đến tay khách"],
les:["What you saw","Bạn vừa thấy gì"],
l1:["The customer gets the first product much sooner.","Khách nhận sản phẩm đầu tiên sớm hơn nhiều."],l2:["Fewer pieces wait between stations, so work areas can be smaller.","Ít hàng chờ giữa các trạm nên khu vực làm việc nhỏ gọn hơn."],l3:["A defect is caught on the first piece, not after the whole batch.","Lỗi được phát hiện ngay chiếc đầu tiên, không phải sau cả lô."],l4:["It doesn't have to be exactly one: the smaller the batch, the better.","Không nhất thiết đúng 1 chiếc: lô càng nhỏ càng tốt."],
r3:["Excellent! You ran a true one-piece flow.","Xuất sắc! Bạn đã chạy đúng dòng chảy 1 chiếc."],r2:["Good. A little more care with defects.","Tốt. Cần để ý lỗi kỹ hơn một chút."],r1:["Keep going! Watch for the wrong face and stop the line early.","Cố lên! Để ý mặt sai và dừng chuyền sớm."],
again:["Play again","Chơi lại"],best:["Best one-piece flow time","Kỷ lục dòng chảy 1 chiếc"],
d1:["Pieces arrive here: this one shows <span class=pfdn>1</span>","Hàng đến đây: chiếc này mặt <span class=pfdn>1</span>"],d2:["Correct face: press Do it","Đúng mặt: bấm Làm"],d3:["Wrong face (not <span class=pfdn>1</span>)? Press Report defect","Sai mặt (không phải <span class=pfdn>1</span>)? Bấm Báo lỗi"],d4:["Watch the customer side fill up","Xem khách nhận hàng dần"],demoEnd:["That's it! Press Start to play.","Vậy đó! Bấm Bắt đầu để chơi."]
};
var PFSTEPS={
batch:[["You are Station 2. Station 1 (machine) turns each die to <span class=pfdn>1</span>, you turn it to <span class=pfdn>2</span>, Station 3 turns it to <span class=pfdn>3</span>, then it goes to the customer.","Bạn là Trạm 2. Trạm 1 (máy) xoay xúc xắc thành <span class=pfdn>1</span>, bạn xoay thành <span class=pfdn>2</span>, Trạm 3 xoay thành <span class=pfdn>3</span>, rồi giao khách."],["This round is a BATCH of 10: each station finishes all 10 before passing them on together.","Lượt này sản xuất THEO LÔ 10: mỗi trạm làm xong cả 10 chiếc mới chuyển một lần sang trạm sau."],["When the batch arrives, press Do it (Space) for each piece. A piece that is not <span class=pfdn>1</span> is defective: press Report defect (X). Scrapped pieces are remade by Station 1.","Khi lô đến, bấm Làm (phím Space) cho từng chiếc. Chiếc nào không phải mặt <span class=pfdn>1</span> là hàng lỗi: bấm Báo lỗi (phím X). Chiếc bị loại sẽ được Trạm 1 làm lại."]],
flow:[["Same line, same 10 pieces. This time it is ONE-PIECE FLOW: every piece moves on as soon as it is done.","Cùng dây chuyền, cùng 10 chiếc. Lần này là DÒNG CHẢY 1 CHIẾC: làm xong chiếc nào chuyển ngay chiếc đó."],["Press Do it for each piece as it arrives. If nothing is there, wait for the next one.","Bấm Làm cho từng chiếc vừa tới. Chưa có chiếc nào thì chờ."],["See a defective piece? Report it at once: Station 1 stops to fix the machine and the next pieces come out right.","Thấy chiếc lỗi thì Báo lỗi ngay: Trạm 1 dừng để sửa máy và các chiếc sau sẽ tốt."]]};
function pV(a){return a[S.lang==="vi"?1:0]}
function pL(k,o){var v=PFX[k],s=v?pV(v):k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function pDie(d,cls){var f=d.face;return '<span class="pfd f'+f+(cls?' '+cls:'')+'">'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<i'+(PIPS[f].indexOf(i)>=0?' class="on"':'')+'></i>'}).join('')+'</span>'}
function pRound(mode){var dice=[];for(var i=0;i<PFN;i++)dice.push({id:i,face:5,bad:false});
 return {mode:mode,dice:dice,raw:dice.map(function(d){return d.id}),s1:{cur:null,rem:0,out:[]},q12:[],p:{busy:0,cur:null,out:[]},q23:[],s3:{cur:null,rem:0,out:[]},cust:[],scrap:[],t:0,drift:false,driftAt:2+Math.floor(Math.random()*3),made:0,repair:0,first:null,deliv:[],maxWip:0,idle:0,falseA:0,caught:0,done:false}}
function pNew(){PF={si:0,ph:"batch",runs:{},r:pRound("batch"),live:false,res:null,intro:true}}
function pOpen(){var st=document.getElementById("gstage");if(!st)return;if(!PF)pNew();
 st.innerHTML='<div class="pf"><div class="pftop"><div class="pfst" id="pfst"></div><div class="pfclk" id="pfclk"></div></div><div class="card pfcard" id="pfcard"></div><div class="pfctl" id="pfctl"></div><div class="pfline" id="pfline"></div><div class="pfmsg" id="pfmsg"></div></div>';pDraw()}
var pfOpen=pOpen;
function pStop(){if(PF&&PF.tm){clearInterval(PF.tm);PF.tm=null}}
function pDraw(){if(!document.getElementById("pfcard"))return;pTop();pCard();pCtl();pLine()}
function pTop(){var a=document.getElementById("pfst");if(!a)return;a.innerHTML=[["batch",pL("tagB")],["flow",pL("tagF")],["cmp",pL("hC")]].map(function(x,i){return '<span class="'+(PF.intro?'':i===PF.si?'on':i<PF.si?'dn':'')+'">'+(i+1)+' · '+x[1]+'</span>'}).join("");pClock()}
function pClock(){var c=document.getElementById("pfclk");if(!c)return;if(PF.intro||PF.ph==="cmp"){c.innerHTML="";return}var R=PF.r;
 c.innerHTML='<span>'+pL("got")+'</span><b class="pfgot">'+R.cust.length+'/'+PFN+'</b><span>'+pL("time")+'</span><b>'+R.t.toFixed(1)+'</b>'}
function pSteps(p){return '<ol class="g5steps">'+PFSTEPS[p].map(function(x,i){return '<li><b>'+pL("stepN",{n:i+1})+'</b><span>'+pV(x)+'</span></li>'}).join("")+'</ol>'}
var PFPLAY='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5l12 7.5-12 7.5z"/></svg>',PFDEMO='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>';
function pCard(){var c=document.getElementById("pfcard"),p=PF.ph,h="",btn="";
 if(PF.intro){c.innerHTML='<div><h3>'+pL("introH")+'</h3><p>'+pL("introP")+'</p><div class="g5flow"><span class="r bef">1 · '+pL("tagB")+'</span><i>→</i><span class="r aft">2 · '+pL("tagF")+'</span><i>→</i><span class="s">3 · '+pL("hC")+'</span></div><p class="sup">'+pL("src")+'</p></div><div class="g5btns"><button class="btn g5go" data-pf="begin">'+PFPLAY+pL("start")+'</button></div>';return}
 if(p==="cmp"){c.innerHTML=pCmp();return}
 var b=p==="batch";h='<h3><span class="g5pilltag '+(b?'bef':'aft')+'">'+pL(b?"tagB":"tagF")+'</span> '+pL(b?"hB":"hF")+'</h3><p class="g5why">'+pL(b?"whyB":"whyF")+'</p>';
 if(PF.res)h+='<p class="sup">'+pL("seeRes")+'</p>';
 else if(!PF.live){h+=pSteps(p);btn='<div class="g5btns"><button class="btn g5go" data-pf="go">'+PFPLAY+pL("go")+'</button><button class="btn ghost g5demo" data-pf="demo">'+PFDEMO+pL("demo")+'</button></div>'}
 else h+='<p class="sup">'+pL("keys")+'</p>';
 c.innerHTML='<div>'+h+'</div>'+btn}
function pCtl(){var c=document.getElementById("pfctl");if(!c)return;if(PF.intro||PF.demo){c.innerHTML="";return}var B=function(a,l,cl){return '<button class="btn '+(cl||'ghost')+' sm" data-pf="'+a+'">'+l+'</button>'};
 var h=B("back",pL("back"))+(PF.ph!=="cmp"?B("retry",pL("retry")):'')+'<span class="g5sp"></span>'+(PF.live?B("submit",pL("submit"),"g5sub"):'')+B("newg",pL("newg"));c.innerHTML=h}
function pTray(ids,cls,max){var R=PF.r;return '<div class="pftray '+(cls||'')+'">'+ids.slice(0,max||PFN).map(function(id){return pDie(R.dice[id])}).join("")+'</div>'}
function pLine(){var el=document.getElementById("pfline");if(!el)return;if(PF.ph==="cmp"){el.innerHTML="";el.className="pfline hide";return}el.className="pfline";var R=PF.r,b=R.mode==="batch";
 var st=function(cls,title,sub,body){return '<div class="pfs '+cls+'"><div class="pfsh"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div>'+body+'</div>'};
 var cur1=R.s1.cur!=null?pDie(R.dice[R.s1.cur],"work"):'',cur3=R.s3.cur!=null?pDie(R.dice[R.s3.cur],"work"):'';
 var h='<div class="pfrib '+(b?'bef':'aft')+'">'+pL(b?"tagB":"tagF")+'</div>';
 h+=st("raw",pL("raw"),R.raw.length+'',pTray(R.raw,"sm"));
 h+=st("bot",pL("s1"),pL("mk")+' <span class=pfdn>1</span>',(R.repair>0?'<div class="pfrep">'+pL("repairing")+'</div>':'')+'<div class="pfw">'+cur1+'</div>'+(b?'<div class="pfo"><small>'+pL("outL")+' · '+R.s1.out.length+'</small>'+pTray(R.s1.out,"sm")+'</div>':''));
 var front=R.q12.length?R.q12[0]:null;
 var me='<div class="pfin"><small>'+pL("inL")+' · '+R.q12.length+'</small><div class="pfq">'+(front!=null?'<div class="pffront"><small>'+pL("front")+'</small>'+pDie(R.dice[front],"big")+'</div>':'<div class="pfempty">'+(PF.live?pL("nothing"):'')+'</div>')+pTray(R.q12.slice(1),"sm")+'</div></div>';
 me+='<div class="pfbtn"><button class="btn pfdo" data-pfa="work" '+(PF.live&&front!=null&&!(R.p.busy>0)?'':'disabled')+'>'+pL("work")+' <span class=pfdn>2</span></button><button class="btn pfan" data-pfa="andon" '+(PF.live&&front!=null&&!(R.p.busy>0)?'':'disabled')+'>🚨 '+pL("andon")+'</button></div>';
 if(b)me+='<div class="pfo"><small>'+pL("outL")+' · '+R.p.out.length+'</small>'+pTray(R.p.out,"sm")+'</div>';
 h+=st("me",pL("s2"),pL("mk")+' <span class=pfdn>2</span>',me);
 h+=st("bot",pL("s3"),pL("mk")+' <span class=pfdn>3</span>',(R.q23.length?'<div class="pfo"><small>'+pL("q")+' · '+R.q23.length+'</small>'+pTray(R.q23,"sm")+'</div>':'')+'<div class="pfw">'+cur3+'</div>'+(b?'<div class="pfo"><small>'+pL("outL")+' · '+R.s3.out.length+'</small>'+pTray(R.s3.out,"sm")+'</div>':''));
 h+=st("cust",pL("cust"),R.first!=null?pL("firstL")+': '+R.first.toFixed(1)+' s':'',pTray(R.cust,"cu")+(R.scrap.length?'<div class="pfo"><small>'+pL("scrapL")+' · '+R.scrap.length+'</small>'+pTray(R.scrap,"sm sc")+'</div>':''));
 el.innerHTML=h;
 if(PF.res){var o=document.createElement("div");o.className="g5rov pfrov";o.innerHTML='<div class="g5rbox"><span class="g5rt">'+pL("resT")+' · '+pL(b?"hB":"hF")+'</span>'+PF.res()+'<div class="row"><button class="btn" data-pf="next">'+pL("cont")+' →</button><button class="btn ghost" data-pf="retry">'+pL("retry")+'</button>'+(PF.si>0?'<button class="btn ghost" data-pf="back">'+pL("back")+'</button>':'')+'</div></div>';el.appendChild(o);el.classList.add("hasres")}}
function pMsg(t){var m=document.getElementById("pfmsg");if(!m)return;m.textContent=t;m.classList.add("on");clearTimeout(PF.mt);PF.mt=setTimeout(function(){m.classList.remove("on")},1800)}
function pGo(){if(PF.live||PF.res)return;PF.live=true;PF.last=performance.now();pStop();PF.tm=setInterval(pTick,50);var l=document.getElementById("pfline");if(l&&l.getBoundingClientRect().bottom>window.innerHeight&&l.scrollIntoView)l.scrollIntoView({behavior:"smooth",block:"center"});pDraw()}
function pTick(){if(!PF||!document.getElementById("pfline")){pStop();return}var now=performance.now(),dt=Math.min(.2,(now-PF.last)/1000)*(PF.demo?2:1);PF.last=now;if(!PF.live)return;var R=PF.r,b=R.mode==="batch",D=R.dice;R.t+=dt;
 if(R.repair>0)R.repair-=dt;else{if(R.s1.cur==null&&R.raw.length){R.s1.cur=R.raw.shift();R.s1.rem=PFBOT}
  if(R.s1.cur!=null){R.s1.rem-=dt;if(R.s1.rem<=0){var d=D[R.s1.cur];if(R.made===R.driftAt)R.drift=true;d.face=R.drift?6:1;d.bad=R.drift;R.made++;R.s1.out.push(R.s1.cur);R.s1.cur=null}}}
 if(R.s1.out.length&&(!b||(!R.raw.length&&R.s1.cur==null))){R.q12=R.q12.concat(R.s1.out);R.s1.out=[]}
 if(R.p.busy>0){R.p.busy-=dt;if(R.p.busy<=0&&R.p.cur!=null){var e=D[R.p.cur];if(!e.bad)e.face=2;R.p.out.push(R.p.cur);R.p.cur=null}}
 if(R.p.out.length&&(!b||(!R.q12.length&&!(R.p.busy>0)))){R.q23=R.q23.concat(R.p.out);R.p.out=[]}
 if(R.s3.cur==null&&R.q23.length){R.s3.cur=R.q23.shift();R.s3.rem=PFBOT}
 if(R.s3.cur!=null){R.s3.rem-=dt;if(R.s3.rem<=0){var g=D[R.s3.cur];if(!g.bad)g.face=3;R.s3.out.push(R.s3.cur);R.s3.cur=null}}
 var toC=[];if(R.s3.out.length&&(!b||(!R.q23.length&&R.s3.cur==null))){toC=R.s3.out;R.s3.out=[]}
 toC.forEach(function(id){R.cust.push(id);R.deliv.push(R.t);if(R.first==null)R.first=R.t});
 var wip=R.s1.out.length+R.q12.length+R.p.out.length+R.q23.length+R.s3.out.length;if(wip>R.maxWip)R.maxWip=wip;
 if(!(R.p.busy>0)&&!R.q12.length&&R.cust.length<PFN)R.idle+=dt;
 if(PF.demo)pDemoStep();
 if(R.cust.length>=PFN){pEnd();return}
 pClock();pLine()}
function pAct(a){if(!PF||!PF.live)return;var R=PF.r;if(R.p.busy>0||!R.q12.length)return;var id=R.q12[0],d=R.dice[id];
 if(a==="work"){R.q12.shift();R.p.cur=id;R.p.busy=PFP;if(d.bad)pMsg(pL("passBad"))}
 else{if(d.bad){R.q12.shift();R.scrap.push(id);R.caught++;var nd={id:R.dice.length,face:5,bad:false};R.dice.push(nd);R.raw.push(nd.id);var late=R.mode==="batch";if(R.drift){R.drift=false;if(!late)R.repair=1.5}pMsg(pL(late?"caughtLate":"caught"))}else{R.falseA++;R.p.busy=1;pMsg(pL("falseA"))}}
 pLine()}
function pStats(R){var bad=R.dice.filter(function(d){return d.bad}).length,ship=R.cust.filter(function(id){return R.dice[id].bad}).length;return {first:R.first,total:R.t,wip:R.maxWip,idle:R.idle,bad:bad,ship:ship,good:R.cust.length-ship,falseA:R.falseA,deliv:R.deliv.slice(),mode:R.mode,complete:R.cust.length>=PFN,scrap:R.scrap.length}}
function pEnd(early){pStop();PF.live=false;if(PF.demo){var dc=document.getElementById("pfcapt");if(dc)dc.textContent=pL("demoEnd");setTimeout(function(){pDemo(true)},1800);return}var R=PF.r,s=pStats(R);PF.runs[R.mode]=s;var pr=Math.floor(Math.random()*3);
 var kpi=function(){return '<div class="g5kpi"><div><b>'+(s.first!=null?s.first.toFixed(1)+' s':'—')+'</b><span>'+pL("k_first")+'</span></div><div><b>'+s.total.toFixed(1)+' s</b><span>'+pL("k_total")+'</span></div><div><b>'+s.wip+'</b><span>'+pL("k_wip")+'</span></div><div><b>'+s.idle.toFixed(1)+' s</b><span>'+pL("k_idle")+'</span></div><div><b>'+s.bad+'</b><span>'+pL("k_bad")+'</span></div><div><b>'+s.ship+'</b><span>'+pL("k_ship")+'</span></div></div>'};
 if(R.mode==="batch")PF.res=function(){return '<div class="g5rate mid"><b>'+pL("baseH")+'</b><span>'+pL("baseM",{f:s.first!=null?s.first.toFixed(1):'—',t:s.total.toFixed(1)})+'</span></div>'+kpi()+'<p class="g5ins">'+pL("insB1",{b:s.bad})+'</p><p class="g5ins">'+pL("insB2",{w:s.wip,i:s.idle.toFixed(1)})+'</p><p class="g5ins g5nx">'+pL("nextF")+'</p>'};
 else{var crit=[["c_ship",s.ship===0],["c_early",s.bad<=2],["c_false",s.falseA===0]],n=crit.filter(function(c){return c[1]}).length,cls=n===3?"ok":n===2?"mid":"low",stars=Math.max(1,n),fb=PF.runs.batch&&PF.runs.batch.first!=null?PF.runs.batch.first.toFixed(1):'—';s.stars=stars;
  if(s.complete){var dd=gmData(),k=Math.round(s.total*10);PF.nb=dd.best.pf==null||k<dd.best.pf;if(PF.nb){dd.best.pf=k;save()}}
  PF.res=function(){var head=n===3?pV(PFX.praise[pr]):n===2?pL("almost"):pL("notyet");return '<div class="g5rate '+cls+'"><span class="g5rs">'+[1,2,3].map(function(i){return '<i class="'+(i<=stars?'on':'')+'">★</i>'}).join("")+'</span><b>'+head+'</b><span>'+pL("flowM",{f:s.first!=null?s.first.toFixed(1):'—',fb:fb})+'</span></div>'+kpi()+'<ul class="g5crit">'+crit.map(function(c){return '<li class="'+(c[1]?'y':'n')+'">'+(c[1]?'✓':'✗')+' '+pL(c[0])+'</li>'}).join("")+'</ul>'+(n<3?'<p class="g5ins g5tip">'+pL("missing")+' '+crit.filter(function(c){return !c[1]}).map(function(c){return pL(c[0])}).join(", ")+'. '+pL("keep")+'</p>':'')}}
 pDraw()}
function pSubmit(){if(PF.live)pEnd(true)}
function pReset(){pDemo(true);pStop();PF.live=false;PF.res=null;PF.r=pRound(PF.ph==="cmp"?"flow":PF.ph);delete PF.runs[PF.ph]}
function pNext(){if(PF.live)return;PF.si=Math.min(2,PF.si+1);PF.ph=PFSEQ[PF.si];PF.res=null;if(PF.ph!=="cmp")PF.r=pRound(PF.ph);pDraw()}
function pBack(){pDemo(true);if(PF.si===0){if(PF.res){pReset();pDraw()}else pMsg(pL("noBack"));return}PF.si--;PF.ph=PFSEQ[PF.si];pReset();pDraw()}
function pCmp(){var a=PF.runs.batch,f=PF.runs.flow,dd=gmData();if(!a||!f)return '<div><h3>'+pL("hC")+'</h3></div>';
 var n=f.stars||1,row=function(k,v0,v1,better,fmt){var g=better==="down"?v1<v0:v1>v0;var F=fmt||function(x){return x};return '<tr><td>'+pL(k)+'</td><td>'+F(v0)+'</td><td class="g5arr">→</td><td class="'+(g?"g5up":v1===v0?"":"g5dn")+'">'+F(v1)+(g?' ✓':'')+'</td></tr>'},sec=function(x){return x==null?'—':x.toFixed(1)+' s'};
 var mx=Math.max(a.total,f.total,1),tl=function(r,cls,lbl){return '<div class="pftl"><span>'+lbl+'</span><div class="pftlb">'+r.deliv.map(function(t){return '<i class="'+cls+'" style="left:'+(t/mx*100)+'%"></i>'}).join("")+'</div><em>'+sec(r.total)+'</em></div>'};
 return '<div class="pfcmp"><div class="g5stars g5res">'+[1,2,3].map(function(i){return '<span class="'+(i<=n?'on':'')+'"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg></span>'}).join("")+'</div><h3>'+pL("r"+n)+'</h3>'+
 '<h4>'+pL("cmpT")+'</h4><div class="g5flow"><span class="r bef">'+pL("tagB")+'</span><i>→</i><span class="r aft">'+pL("tagF")+'</span></div><table class="g5ct"><tbody>'+row("k_first",a.first,f.first,"down",sec)+row("k_total",a.total,f.total,"down",sec)+row("k_wip",a.wip,f.wip,"down")+row("k_idle",a.idle,f.idle,"down",sec)+row("k_bad",a.bad,f.bad,"down")+row("k_ship",a.ship,f.ship,"down")+'</tbody></table>'+
 '<h4>'+pL("tl")+'</h4>'+tl(a,"b",pL("tagB"))+tl(f,"f",pL("tagF"))+
 '<h4>'+pL("les")+'</h4><ul class="g5les">'+["l1","l2","l3","l4"].map(function(k,i){return '<li><b>'+(i+1)+'</b><span>'+pL(k)+'</span></li>'}).join("")+'</ul>'+
 (dd.best.pf!=null?'<p class="sup">'+pL("best")+': <b>'+(dd.best.pf/10).toFixed(1)+' s</b></p>':'')+'<div class="row"><button class="btn" data-pf="newg">'+pL("again")+'</button><button class="btn ghost" data-pf="back">'+pL("back")+'</button><button class="btn ghost" data-gv="">'+U("gm_back")+'</button></div></div>'}
function pDemo(stop){if(stop){if(!PF||!PF.demo)return;PF.demo=false;var c=document.querySelector(".pfcap");if(c)c.remove();pStop();PF.live=false;PF.res=null;PF.r=pRound(PF.ph);pDraw();return}
 if(!PF||PF.live||PF.res||PF.intro)return;PF.demo=true;PF.dw=0;PF.dshown={};pGo();var cap=document.createElement("div");cap.className="g5cap pfcap";cap.innerHTML='<span id="pfcapt"></span><button class="btn ghost sm" data-pf="demostop">'+pL("demoStop")+'</button>';document.querySelector(".pf").appendChild(cap)}
function pDemoStep(){var R=PF.r,c=document.getElementById("pfcapt");PF.dw+=.05;if(R.p.busy>0||!R.q12.length){if(c&&R.cust.length)c.innerHTML=pL("d4");return}
 var d=R.dice[R.q12[0]];if(c)c.innerHTML=pL(d.bad?"d3":PF.dw<1.2?"d1":"d2");if(PF.dw<(d.bad?1.4:.9))return;PF.dw=0;pAct(d.bad?"andon":"work")}
function pDemoEnd(){}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-pf]");if(!b||view!=="games"||GV!=="pf"||!PF)return;var a=b.dataset.pf;if(PF.demo&&a!=="demostop")return;
 if(a==="begin"){PF.intro=false;pDraw()}else if(a==="go")pGo();else if(a==="demo")pDemo();else if(a==="demostop")pDemo(true);else if(a==="next")pNext();else if(a==="retry"){pReset();pDraw()}else if(a==="back")pBack();else if(a==="submit")pSubmit();else if(a==="newg"){pDemo(true);pStop();pNew();PF.intro=false;pOpen()}});
document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest("[data-pfa]");if(!b||view!=="games"||GV!=="pf"||!PF||PF.demo||b.disabled)return;e.preventDefault();pAct(b.dataset.pfa)});
document.addEventListener("keydown",function(e){if(view!=="games"||GV!=="pf"||!PF||!PF.live||PF.demo)return;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key===" "){e.preventDefault();pAct("work")}else if(e.key==="x"||e.key==="X")pAct("andon")});
