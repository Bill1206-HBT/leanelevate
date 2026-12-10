/* ---------- 5S Workbench (game) ---------- */
var S5=null;
var S5IC='<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5l2.2 2.2 4.3-4.7"/></svg>';
var S5N=[["Sort","Sàng lọc"],["Set in order","Sắp xếp"],["Shine","Sạch sẽ"],["Standardize","Săn sóc"],["Sustain","Sẵn sàng"]];
var S5SEQ=["run","sort","set","shine","std","sus","rev","run","end"];
var S5GOAL=50;
var S5PAL=["#F2C14E","#FF8A73","#7CC6FE","#C38BFF","#E8E3D3","#F7A8C8"];
var S5TRASH=['<path d="M6 6h11l-1.4 13H7.4zM17 9h1.6a2 2 0 010 4H16.6" fill="none" stroke="currentColor" stroke-width="2"/>','<path d="M5 8l5-4 4 3 5-1-1 6 2 5-6 2-4-2-5 1 1-5z"/>','<path d="M7 4h4v6l-2 2v8H7zM13 14l2-2 1 1v8h-3z"/>','<path d="M4 9c3-3 6 1 9-2s5 1 7 0v8c-3 2-5-2-8 1s-5-1-8 1z"/>'];
var S5X={
wrongSlot:["Wrong box: tile {n} belongs in box {n}","Sai ô: thẻ số {n} thuộc ô số {n}"],dragHint:["Press and drag the tile into the box with the same number","Nhấn giữ và kéo thẻ vào ô cùng số"],wrongTool:["That tool cannot clean. Use the cloth.","Dụng cụ này không lau được. Hãy dùng khăn."],useCloth:["Drag the cloth from the tray onto the dirty tile","Kéo chiếc khăn từ khay lên thẻ bẩn"],dragTool:["Drag the tool onto a tile","Kéo dụng cụ lên thẻ"],cleaned:["Cleaned","Đã lau sạch"],dragBack:["Drag this tile back into its box","Kéo thẻ này về lại ô của nó"],dragLab:["Drag the label onto a “?” box","Kéo nhãn thả vào ô “?”"],trayT:["Tools","Khay dụng cụ"],labT:["Labels","Nhãn"],
tl_scis:["Scissors","Kéo"],tl_cloth:["Cloth","Khăn"],tl_hammer:["Hammer","Búa"],tl_driver:["Screwdriver","Tua vít"],
c_junk:["no unneeded items","không còn vật thừa"],c_home:["all 12 tiles in their box","đủ 12 thẻ đúng ô"],c_dirty:["no dirty tiles","không còn thẻ bẩn"],c_lab:["every row labelled","đủ nhãn các hàng"],benchScore:["Your bench meets {n} of 4 5S criteria.","Bàn của bạn đạt {n}/4 tiêu chí 5S."],timeFaster:["Search time: {p}% faster than before 5S.","Thời gian tìm: nhanh hơn lúc trước 5S {p}%."],timeSlower:["Search time: {p}% slower than before 5S, perhaps because you are still learning the game.","Thời gian tìm: chậm hơn lúc trước 5S {p}%, có thể do bạn còn đang làm quen game."],missing:["Still missing:","Còn thiếu:"],critT:["5S criteria","Tiêu chí 5S"],
tagB:["BEFORE 5S","TRƯỚC 5S"],tagA:["AFTER 5S","SAU 5S"],
revH:["After 5S: see how your bench changed","Sau 5S: bàn của bạn đã thay đổi thế nào"],
revP:["On the left is the bench you started with. On the right is the bench you have now, after the 5 S steps. Next, search for tiles 1–12 again on the new bench.","Bên trái là cái bàn lúc bạn bắt đầu. Bên phải là cái bàn bây giờ, sau 5 bước S. Tiếp theo, hãy tìm lại thẻ 1–12 trên cái bàn mới này."],
revGo:["Start search 2 · After 5S","Vào lượt tìm 2 · Sau 5S"],revK:["Your 5S bench","Bàn 5S của bạn"],
m_total:["Items on the bench","Vật trên bàn"],m_junk:["Unneeded items","Vật không cần"],m_home:["Tiles in their numbered box","Thẻ nằm đúng ô"],m_dirty:["Dirty tiles","Thẻ bẩn"],m_lab:["Labelled rows","Hàng có nhãn"],m_time:["Search time","Thời gian tìm"],m_avg:["Time per tile","Thời gian mỗi thẻ"],
cmpT:["Your bench, before and after 5S","Bàn của bạn, trước và sau 5S"],
note:["Search time also depends on how well you know the game by now, so look at the bench itself too: fewer items, a fixed place for each tile, clean tiles and labels are what let anyone find things fast.","Thời gian tìm còn phụ thuộc việc bạn đã quen game, nên hãy nhìn cả chính cái bàn: ít vật hơn, mỗi thẻ có chỗ cố định, thẻ sạch và có nhãn mới là thứ giúp bất kỳ ai cũng tìm nhanh."],
introH:["Find the number tiles, faster and faster","Tìm thẻ số, mỗi lúc một nhanh hơn"],
introP:["The bench is a mess. The order needs the number tiles 1 to 12, found in order. BEFORE 5S: search once on the messy bench. Then fix the bench with the 5 S steps. AFTER 5S: compare the two benches side by side and search again.","Bàn làm việc đang bừa bộn. Đơn hàng cần các thẻ số từ 1 đến 12, tìm theo thứ tự. TRƯỚC 5S: tìm một lượt trên bàn bừa bộn. Sau đó cải thiện bàn bằng 5 bước S. SAU 5S: so sánh hai cái bàn cạnh nhau rồi tìm lại một lượt."],
goal:["Goal: turn the messy bench into a 5S bench, then see how much easier the same search becomes.","Mục tiêu: biến cái bàn bừa bộn thành bàn 5S, rồi xem cùng một việc tìm thẻ trở nên dễ hơn thế nào."],
start:["Start","Bắt đầu"],go:["Start","Bắt đầu"],cont:["Continue","Tiếp tục"],
fA:["Search 1 · Before 5S","Lượt tìm 1 · Trước 5S"],fB:["Search 2 · After 5S","Lượt tìm 2 · Sau 5S"],fR:["Compare benches","So sánh bàn"],
run0:["Search 1 · Before 5S","Lượt tìm 1 · Trước 5S"],run1:["Search 2 · After 5S","Lượt tìm 2 · Sau 5S"],
runWhy0:["Measure how long it takes on a messy bench.","Đo xem trên bàn bừa bộn bạn mất bao lâu."],runWhy1:["Same task, on the bench you just improved.","Cùng nhiệm vụ, trên bàn bạn vừa cải thiện."],
find:["Find tile","Tìm thẻ số"],time:["time","thời gian"],
prog_sort:["Removed {a}/{b}","Đã bỏ {a}/{b}"],prog_set:["Placed {a}/12","Đã xếp {a}/12"],prog_shine:["Cleaned {a}/{b}","Đã lau {a}/{b}"],prog_std:["Labels {a}/{b} · Tiles {c}/12","Nhãn {a}/{b} · Thẻ {c}/12"],prog_sus:["Fixed {a}/5","Đã sửa {a}/5"],
need:["The order needs this tile!","Đơn hàng cần thẻ này!"],notOrder:["Not part of the order: remove it in S1","Thẻ này không thuộc đơn hàng"],clean:["Already clean","Thẻ này đã sạch"],okItem:["This one is fine","Chỗ này đúng chuẩn"],
wrongLab:["This label does not match that row","Nhãn này không khớp với hàng đó"],pickLab:["Tap a label first","Chạm vào một nhãn trước"],misc:["Misc","Linh tinh"],
pause:["Pause","Tạm dừng"],resume:["Resume","Tiếp tục"],paused:["Paused","Tạm dừng"],hint:["Hint (+3 s)","Gợi ý (+3 s)"],submit:["Submit","Nộp bài"],retry:["Replay step","Chơi lại bước"],back:["← Previous step","← Bước trước"],skip:["Skip step","Bỏ qua bước"],endg:["End game","Kết thúc"],newg:["New game","Chơi mới"],
noBack:["This is the first step","Đây là bước đầu tiên"],demo:["Watch how to play","Xem hướng dẫn"],demoStop:["Stop demo","Dừng xem"],demoEnd:["That's it! Press Start to play.","Vậy đó! Bấm Bắt đầu để chơi."],stepN:["Step {n}","Bước {n}"],
kT:["Time","Thời gian"],kF:["Found","Tìm được"],kW:["Wrong taps","Chạm sai"],kA:["Avg per tile","TB mỗi thẻ"],kH:["Hints","Gợi ý"],kD:["vs search 1","so với lượt 1"],kDone:["Done","Hoàn thành"],
slow:["Slowest: tile {n} ({t} s), {c}.","Chậm nhất: thẻ số {n} ({t} s), {c}."],
cDirty:["its number was covered by dirt","số bị bụi bẩn che"],cCover:["it was under other items","bị vật khác đè lên"],cJunk:["it was mixed in with unneeded items","lẫn giữa nhiều vật không cần"],cFar:["it was hard to spot in the clutter","khó nhận ra giữa bàn lộn xộn"],
base:["First time recorded","Đã ghi nhận lượt đầu"],baseM:["{t} s on the messy bench. Now improve the bench with the 5 S steps.","{t} s trên bàn bừa bộn. Giờ hãy cải thiện bàn bằng 5 bước S."],
early:["Submitted early","Nộp bài sớm"],earlyM:["Recorded: {f}/12 tiles in {t} s.","Đã ghi nhận: tìm được {f}/12 thẻ trong {t} s."],
hit:["{p}% faster than search 1. Goal reached!","Nhanh hơn lượt 1 {p}%. Đạt mục tiêu!"],miss:["{p} versus search 1. Goal: 50% faster.","{p} so với lượt 1. Mục tiêu: nhanh hơn 50%."],
notyet:["Not yet","Chưa đạt"],almost:["Almost","Gần đạt"],keep:["Keep going, you'll do better next time!","Cố lên, lần tới sẽ tốt hơn!"],
praise:[["Excellent!","Xuất sắc!"],["Great job!","Rất tốt!"],["Well done!","Làm tốt lắm!"]],
tipLbl:["Next time:","Lần sau thử:"],tipCover:["drag items aside as soon as a number seems missing.","kéo vật sang bên ngay khi thấy thiếu số."],tipDirty:["dirty tiles are faint but readable; look closely.","thẻ bẩn vẫn đọc được số mờ; nhìn kỹ."],tipScan:["scan the bench in one direction, left to right.","quét bàn theo một hướng, từ trái sang phải."],
r_sort:["Removed {a} of {b} unneeded items.","Đã bỏ {a}/{b} vật không cần."],r_set:["Placed {a} of 12 tiles in their numbered spot.","Đã xếp {a}/12 thẻ vào đúng ô số."],r_shine:["Cleaned {a} of {b} dirty tiles.","Đã lau {a}/{b} thẻ bẩn."],r_std:["{l} of {lb} labels, {c} of 12 tiles in place, {w} wrong tries.","Dán {l}/{lb} nhãn, {c}/12 thẻ đúng ô, sai {w} lần."],r_sus:["Fixed {a} of 5 problems.","Đã sửa {a}/5 điểm sai."],
eff_sort:["Leftovers stay on the bench and slow down search 2.","Vật còn sót sẽ nằm lại và làm chậm lượt tìm 2."],eff_set:["Tiles left outside the grid are harder to find.","Thẻ chưa vào ô sẽ khó tìm hơn."],eff_shine:["Dirty tiles stay hard to read.","Thẻ còn bẩn vẫn khó đọc số."],eff_std:["Unlabelled rows get no colour zone.","Hàng chưa dán nhãn sẽ không có vùng màu."],eff_sus:["Unfixed problems stay for search 2.","Điểm chưa sửa sẽ còn ở lượt tìm 2."],
tip_sort:["scan strip by strip and tap every brown striped tile and rubbish.","quét theo từng dải, chạm mọi thẻ nâu sọc và rác."],tip_set:["drag the tiles in order 1, 2, 3… so you do not miss one.","kéo thẻ theo thứ tự 1, 2, 3… để không sót."],tip_shine:["drag the cloth and rub back and forth over each stain.","kéo khăn và chà qua lại trên từng vết bẩn."],tip_std:["read the box numbers in a row first, then drag the matching label.","đọc số của các ô trong hàng trước, rồi kéo nhãn khớp."],tip_sus:["look for empty numbered boxes, brown tiles and stains.","tìm ô số bị trống, thẻ nâu và vết bẩn."],
why_sort:["Sort: keep only what the job needs.","Sàng lọc: chỉ giữ lại thứ công việc cần."],why_set:["Set in order: a fixed, numbered place for everything.","Sắp xếp: mọi thứ có một chỗ cố định, có đánh số."],why_shine:["Shine: clean so you can see clearly.","Sạch sẽ: lau sạch để nhìn rõ."],why_std:["Standardize: labels and colours make the right place obvious.","Săn sóc: nhãn và màu giúp ai cũng thấy chỗ đúng."],why_sus:["Sustain: check regularly so the bench stays in order.","Sẵn sàng: kiểm tra định kỳ để bàn luôn ngăn nắp."],
susH:["One month later…","Một tháng sau…"],resT:["Result","Kết quả"],seeRes:["Your result is shown on the bench below.","Kết quả hiện trên bàn bên dưới."],skipped:["Step skipped","Đã bỏ qua bước"],
r3:["Excellent! Your bench is a 5S model.","Xuất sắc! Bàn của bạn là mẫu 5S."],r2:["Good work. A few gaps left.","Làm tốt. Còn vài điểm cần hoàn thiện."],r1:["Keep going! Try again and finish each S fully.","Cố lên! Chơi lại và làm trọn từng chữ S."],
before:["Before 5S","Trước 5S"],after:["After 5S","Sau 5S"],imp:["faster","nhanh hơn"],best:["Best search 2","Kỷ lục lượt 2"],newb:["New best!","Kỷ lục mới!"],tbl:["The 5 S steps","5 bước S"],none:["skipped","bỏ qua"],les:["What each S did","Mỗi chữ S đã làm gì"],again:["Play again","Chơi lại"],
s1:["Fewer things to look through.","Ít thứ phải lướt qua hơn."],s2:["Every tile has a numbered place.","Mỗi thẻ có một ô đánh số."],s3:["Clean tiles are easy to read.","Thẻ sạch thì dễ đọc."],s4:["Labels and colours guide the eye.","Nhãn và màu dẫn mắt tới chỗ đúng."],s5:["Regular checks stop the bench sliding back.","Kiểm tra định kỳ giữ bàn không xuống cấp."],
d_run1:["This box shows the number to find","Ô này cho biết số cần tìm"],d_run2:["Tap tile 1","Chạm thẻ số 1"],d_run3:["Then tile 2…","Rồi thẻ số 2…"],d_run4:["Covered? Drag items aside","Bị che? Kéo vật sang bên"],d_run5:["…and so on up to 12","…cứ thế đến số 12"],
d_sort1:["Tap brown tiles 13–24","Chạm thẻ nâu số 13–24"],d_sort2:["Rubbish goes too","Rác cũng bỏ đi"],d_sort3:["Keep tiles 1–12","Giữ lại thẻ 1–12"],
d_set1:["Press and hold a tile…","Nhấn giữ một thẻ…"],d_set2:["…drag it into the box with the same number","…kéo vào ô cùng số"],d_shine1:["Pick the cloth from the tray","Lấy chiếc khăn trong khay"],d_shine2:["Rub it over the dirty tile","Chà khăn lên thẻ bẩn"],
d_std1:["Pick the label that matches a row","Chọn nhãn khớp với một hàng"],d_std2:["Drop it on that row’s “?” box","Thả vào ô “?” của hàng đó"],d_sus1:["This tile fell out of its box…","Thẻ này bị rơi khỏi ô…"],d_sus3:["…drag it back to its box","…kéo về lại ô của nó"],d_sus2:["Tap a new unneeded item","Chạm vật không cần mới xuất hiện"]
};
var S5STEPS={
run:[["Look at the box in the top-left corner of the bench: it shows the number to find.","Nhìn ô ở góc trên bên trái bàn: đó là số cần tìm."],["Tap the tile with that number. It fades out and the next number appears.","Chạm vào thẻ có số đó. Thẻ mờ đi và hiện số tiếp theo."],["A tile covered? Press and drag the items on top aside.","Thẻ bị che? Nhấn giữ và kéo các vật bên trên sang chỗ khác."],["Find all 12 to finish. A wrong tap adds 1 s. Done early or stuck? Press Submit.","Tìm đủ 12 thẻ là xong. Chạm sai bị +1 s. Muốn dừng sớm thì bấm Nộp bài."]],
sort:[["The order only needs tiles 1–12. Brown striped tiles 13–24 and rubbish (cup, paper, rag…) are not needed.","Đơn hàng chỉ cần thẻ 1–12. Thẻ nâu sọc số 13–24 và rác (cốc, giấy, giẻ…) là thứ không cần."],["Tap each unneeded item to remove it.","Chạm vào từng vật không cần để bỏ đi."],["Finished? It ends by itself, or press Submit.","Bỏ hết là tự kết thúc, hoặc bấm Nộp bài."]],
set:[["There are 12 dashed boxes numbered 1–12 on the bench: each tile’s home.","Trên bàn có 12 ô nét đứt đánh số 1–12: đó là chỗ của từng thẻ."],["Press and hold a tile, then drag and drop it into the box with the same number. Drop it in the wrong box and it bounces back.","Nhấn giữ một thẻ, rồi kéo thả vào ô có cùng số. Thả sai ô thì thẻ bật về chỗ cũ."],["Place all 12, or press Submit.","Xếp đủ 12 thẻ là xong, hoặc bấm Nộp bài."]],
shine:[["The tray at the top of the bench holds 4 tools: scissors, cloth, hammer, screwdriver.","Khay ở phía trên bàn có 4 dụng cụ: kéo, khăn, búa, tua vít."],["Drag the cloth onto a dirty tile and rub (2 rubs per tile). The other tools cannot clean.","Kéo chiếc khăn lên thẻ bẩn và chà (mỗi thẻ 2 lần chà). Các dụng cụ khác không lau được."],["Clean them all, or press Submit.","Lau sạch hết, hoặc bấm Nộp bài."]],
std:[["The tray at the top holds labels. Drag the right label onto the “?” box on the left of each row. Some labels are decoys.","Khay phía trên có các nhãn. Kéo nhãn đúng thả vào ô “?” bên trái mỗi hàng. Có nhãn nhử."],["Any tile not in a box yet? Drag it into the box with the same number.","Thẻ nào chưa nằm trong ô thì kéo vào đúng ô cùng số."],["All labels on and all 12 tiles in place, or press Submit.","Đủ nhãn và đủ 12 thẻ đúng ô là xong, hoặc bấm Nộp bài."]],
sus:[["A month passed with no checks. There are 5 problems on the bench.","Một tháng không ai kiểm tra. Trên bàn có 5 điểm sai."],["2 tiles fell out of their boxes (the empty box still shows the number): drag them back. 2 new unneeded items: tap to remove. Dirty tiles: tap to clean.","2 thẻ bị rơi ra khỏi ô (ô trống vẫn hiện số): kéo về đúng ô. 2 vật không cần mới: chạm để bỏ. Thẻ bị bẩn: chạm để lau."],["Fix all 5, or press Submit. What you miss stays for search 2.","Sửa đủ 5 điểm, hoặc bấm Nộp bài. Điểm nào sót sẽ còn ở lượt tìm 2."]]};
var S5TOOLS=[["scis",'<path d="M6 4a3 3 0 100 6 3 3 0 000-6zM6 14a3 3 0 100 6 3 3 0 000-6zM8.5 8.5L20 19M8.5 15.5L20 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'],["cloth",'<path d="M4 6c3-2 5 1 8-1s5 1 8-1v11c-3 2-5-1-8 1s-5-1-8 1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 10.5c3-2 5 1 8-1s5 1 8-1" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/>'],["hammer",'<path d="M3.5 4h10l2.5 2.5V9h-12.5zM8.5 9h3v13h-3z" fill="currentColor"/>'],["driver",'<path d="M15.5 2.5l4 4-2.6 2.6-4-4zM12 6l4 4-7.2 7.2-3.6 1.4 1.4-3.6z" fill="currentColor"/>']];
function s5V(a){return a[S.lang==="vi"?1:0]}
function s5L(k,o){var v=S5X[k],s=v?s5V(v):k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function s5r(a,b){return a+Math.random()*(b-a)}
function s5d(a,b){return Math.hypot(a.x-b.x,(a.y-b.y)*.62)}
function s5place(o,list,min){var best=null,bd=-1;for(var k=0;k<160;k++){var c={x:s5r(7,93),y:s5r(12,90)},m=list.reduce(function(a,b){return Math.min(a,s5d(c,b))},99);if(m>=min){best=c;break}if(m>bd){bd=m;best=c}}
 o.x=best.x;o.y=best.y;o.r=s5r(-45,45);o.s=s5r(.88,1.12);return o}
function s5New(){var it=[],i;
 for(i=1;i<=12;i++)it.push({k:"p",n:i,c:S5PAL[Math.floor(Math.random()*S5PAL.length)],hp:0});
 for(i=13;i<=24;i++)it.push({k:"j",n:i,hp:0});
 for(i=0;i<4;i++)it.push({k:"t",ico:i,hp:0});
 shuffle(it.filter(function(x){return x.k==="p"})).slice(0,4).forEach(function(x){x.hp=2});
 S5={si:0,ph:"run",items:shuffle(it),els:[],rounds:[],tasks:{},hist:[],cols:6,rows:[],std:false,arranged:false,z:100,tags:0,junk:16,aud:0,stdW:0,live:false};
 s5Scatter();s5Push()}
function s5Scatter(){var parts=[],it=S5.items;it.filter(function(x){return x.k==="p"&&!x.home}).forEach(function(x){s5place(x,parts,10);parts.push(x)});
 it.forEach(function(x){if(x.gone||x.k==="p")return;s5place(x,parts,5.5)});var zs=shuffle(it.map(function(_,k){return k}));it.forEach(function(x,k){x.z=10+zs[k]});S5.z=10+it.length}
function s5State(){return JSON.stringify({before:S5.before||null,after:S5.after||null,si:S5.si,ph:S5.ph,items:S5.items,rounds:S5.rounds,tasks:S5.tasks,cols:S5.cols,rows:S5.rows,std:S5.std,arranged:S5.arranged,z:S5.z,tags:S5.tags,aud:S5.aud,stdW:S5.stdW})}
function s5Snap2(){return {items:S5.items.filter(function(x){return !x.gone}).map(function(x){return {k:x.k,n:x.n,x:x.x,y:x.y,r:x.r,c:x.c,hp:x.hp,home:!!x.home,ico:x.ico}}),rows:(S5.rows||[]).slice(),cols:S5.cols,arranged:!!S5.arranged}}
function s5Met(sn){var it=sn.items;return {total:it.length,junk:it.filter(function(x){return x.k!=="p"}).length,home:it.filter(function(x){return x.home}).length,dirty:it.filter(function(x){return x.k==="p"&&x.hp>0}).length,lab:sn.rows.filter(Boolean).length}}
function s5Mini(sn,tag,cls){var h='<div class="g5mb '+cls+'"><span class="g5mtag">'+tag+'</span>';
 if(sn.arranged)for(var i=0;i<12;i++){var c=sn.cols,r=Math.floor(i/c),k=i%c,g=c===6?{x:17+k*13.6,y:30+r*36}:{x:24+k*17.5,y:24+r*24};h+='<i class="g5mh" style="left:'+g.x+'%;top:'+g.y+'%"></i>'}
 if(sn.arranged){var R=12/sn.cols;for(var q=0;q<R;q++)if(sn.rows[q]){var c2=sn.cols,y=c2===6?30+q*36:24+q*24;h+='<b class="g5ml '+(q%2?'zB':'zA')+'" style="top:'+y+'%">'+sn.rows[q]+'</b>'}}
 sn.items.forEach(function(x){var bg=x.k==="p"?(x.home&&sn.rows[Math.floor((x.n-1)/sn.cols)]?(Math.floor((x.n-1)/sn.cols)%2?"#7CC6FE":"#91ED51"):x.c):x.k==="j"?"#76675a":"transparent";
  h+='<span class="g5mi '+(x.k==="t"?"t":"")+(x.hp>0?" d":"")+'" style="left:'+x.x+'%;top:'+x.y+'%;transform:translate(-50%,-50%) rotate('+(x.r||0)+'deg);background:'+bg+'">'+(x.k==="t"?"":x.n)+'</span>'});
 return h+'</div>'}
function s5Cmp(withTime){var b=S5.before,a=S5.after||s5Snap2();if(!b)return "";var mb=s5Met(b),ma=s5Met(a);
 var row=function(k,v0,v1,better){var good=better==="up"?v1>v0:v1<v0;return '<tr><td>'+s5L(k)+'</td><td>'+v0+'</td><td class="g5arr">→</td><td class="'+(good?"g5up":v1===v0?"":"g5dn")+'">'+v1+(good?' ✓':'')+'</td></tr>'};
 var h='<div class="g5cmp">'+s5Mini(b,s5L("tagB"),"bef")+s5Mini(a,s5L("tagA"),"aft")+'</div><table class="g5ct"><tbody>'+row("m_total",mb.total,ma.total,"down")+row("m_junk",mb.junk,ma.junk,"down")+row("m_home",mb.home,ma.home,"up")+row("m_dirty",mb.dirty,ma.dirty,"down")+row("m_lab",mb.lab,ma.lab,"up");
 if(withTime){var r0=S5.rounds.filter(function(x){return x.k===0})[0],r1=S5.rounds.filter(function(x){return x.k===1})[0];if(r0&&r1){h+='<tr><td>'+s5L("m_time")+'</td><td>'+r0.t.toFixed(1)+' s</td><td class="g5arr">→</td><td class="'+(r1.t<r0.t?"g5up":"g5dn")+'">'+r1.t.toFixed(1)+' s</td></tr>';
  if(r0.found&&r1.found){var a0=r0.t/r0.found,a1=r1.t/r1.found;h+='<tr><td>'+s5L("m_avg")+'</td><td>'+a0.toFixed(1)+' s</td><td class="g5arr">→</td><td class="'+(a1<a0?"g5up":"g5dn")+'">'+a1.toFixed(1)+' s</td></tr>'}}}
 return h+'</tbody></table>'}
function s5Push(){S5.hist.push(s5State())}
function s5Load(js){var d=JSON.parse(js);for(var k in d)S5[k]=d[k];S5.live=false;S5.paused=false;S5.res=null;S5.lab=null;S5.labs=null;S5.t0=0;S5.hintI=null;S5.cur=null;S5.drag=null;s5Stop();
 S5.items.forEach(function(x){x.ok=false});var b=document.getElementById("g5b");if(b)b.querySelectorAll(".g5i").forEach(function(e){e.remove()});S5.els=[]}
function s5Retry(){s5Demo(true);s5Load(S5.hist[S5.hist.length-1]);if(!S5.arranged&&(S5.ph==="run"||S5.ph==="sort")){s5Scatter();S5.hist[S5.hist.length-1]=s5State()}s5Draw()}
function s5Back(){s5Demo(true);if(S5.ph!=="end"){if(S5.hist.length<2){s5Msg(s5L("noBack"));return}S5.hist.pop()}s5Load(S5.hist[S5.hist.length-1]);s5Open()}
function s5Open(){var st=document.getElementById("gstage");if(!st)return;if(!S5){s5New();S5.intro=true}
 st.innerHTML='<div class="g5"><div class="g5top"><div class="g5st" id="g5st"></div><div class="g5clock" id="g5clk"></div></div><div class="card g5card" id="g5card"></div><div class="g5ctl" id="g5ctl"></div><div class="g5b" id="g5b"><div class="g5hud" id="g5hud"></div><div class="g5ov" id="g5ov" hidden></div><div class="g5msg" id="g5msg"></div></div><div class="g5bar" id="g5bar"></div></div>';
 S5.els=[];if(S5.live&&!S5.paused){S5.paused=true;S5.pAt=Date.now()}s5Draw()}
function s5Stop(){if(S5&&S5.tm){clearInterval(S5.tm);S5.tm=null}}
function s5Step(){return ["sort","set","shine","std","sus"].indexOf(S5.ph)}
function s5RunIdx(){return S5.si===0?0:1}
function s5El(){if(!S5.t0)return 0;var pz=(S5.pAcc||0)+(S5.paused?Date.now()-S5.pAt:0);return Math.max(0,(Date.now()-S5.t0-pz)/1000)+(S5.pen||0)}
function s5Grid(i){var c=S5.cols,r=Math.floor(i/c),k=i%c;return c===6?{x:17+k*13.6,y:30+r*36}:{x:24+k*17.5,y:24+r*24}}
function s5Prog(){var p=S5.ph;if(p==="sort")return s5L("prog_sort",{a:S5.tags,b:S5.junk});if(p==="set")return s5L("prog_set",{a:S5.items.filter(function(x){return x.home}).length});
 if(p==="shine")return s5L("prog_shine",{a:S5.dirt0-S5.items.filter(function(x){return x.k==="p"&&x.hp>0}).length,b:S5.dirt0});if(p==="std")return s5L("prog_std",{a:S5.rows.filter(Boolean).length,b:12/S5.cols,c:S5.items.filter(function(x){return x.home}).length});if(p==="sus")return s5L("prog_sus",{a:S5.aud});return ""}
function s5Draw(){if(!document.getElementById("g5b"))return;if(S5.ph==="end"){s5End();return}s5Top();s5Card();s5Ctl();s5Bench();s5Bar();s5Rov()}
function s5Top(){var a=document.getElementById("g5st");if(!a)return;var cur=S5.intro?-1:s5Step(),dn=S5.intro?0:Math.min(5,Math.max(0,S5.si-1));
 a.innerHTML=S5N.map(function(n,i){return '<span class="'+(i===cur?'on':i<dn?'dn':'')+'">S'+(i+1)+' · '+s5V(n)+'</span>'}).join("");s5Clock()}
function s5Clock(){var h=document.getElementById("g5hud"),c=document.getElementById("g5clk");
 if(h){if(!S5||S5.intro||!S5.live)h.innerHTML="";else if(S5.ph==="run")h.innerHTML='<span>'+s5L("find")+'</span><b class="g5hn">'+Math.min(12,S5.next)+'</b><b>'+s5El().toFixed(1)+' s</b>';else h.innerHTML='<b class="g5pg">'+s5Prog()+'</b><span>'+s5El().toFixed(1)+' s</span>'}
 if(c){if(!S5||S5.intro){c.innerHTML="";return}c.innerHTML=(S5.live&&S5.ph==="run"?'<span class="g5tg">'+s5L("find")+' <b>'+Math.min(12,S5.next)+'</b></span>':'')+'<span>'+s5L("time")+'</span><b>'+(S5.live?s5El():0).toFixed(1)+'</b>'}}
function s5Steps(p){return '<ol class="g5steps">'+S5STEPS[p].map(function(x,i){return '<li><b>'+s5L("stepN",{n:i+1})+'</b><span>'+s5V(x)+'</span></li>'}).join("")+'</ol>'}
function s5Card(){var c=document.getElementById("g5card"),p=S5.ph,h="",btn="";
 if(S5.intro){var fl=['<span class="r bef">'+s5L("fA")+'</span>'].concat(S5N.map(function(n,i){return '<span class="s">S'+(i+1)+' · '+s5V(n)+'</span>'})).concat(['<span class="s">'+s5L("fR")+'</span>','<span class="r aft">'+s5L("fB")+'</span>']).join('<i>→</i>');
  c.innerHTML='<div><h3>'+s5L("introH")+'</h3><p>'+s5L("introP")+'</p><div class="g5flow">'+fl+'</div><p class="sup">'+s5L("goal")+'</p></div><div class="g5btns"><button class="btn g5go" data-g5="begin"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5l12 7.5-12 7.5z"/></svg>'+s5L("start")+'</button></div>';return}
 if(p==="rev"){c.innerHTML='<div><h3><span class="g5pilltag aft">'+s5L("tagA")+'</span> '+s5L("revH")+'</h3><p>'+s5L("revP")+'</p>'+s5Cmp(false)+'</div><div class="g5btns"><button class="btn g5go" data-g5="next"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5l12 7.5-12 7.5z"/></svg>'+s5L("revGo")+'</button></div>';return}
 if(p==="run"){var k=s5RunIdx();h='<h3><span class="g5pilltag '+(k?'aft':'bef')+'">'+s5L(k?"tagA":"tagB")+'</span> '+s5L("run"+k)+'</h3><p class="g5why">'+s5L("runWhy"+k)+'</p>'}
 else{var st=s5Step();h='<h3>'+(p==="sus"?s5L("susH")+' · ':'')+'S'+(st+1)+' · '+s5V(S5N[st])+'</h3><p class="g5why">'+s5L("why_"+p)+'</p>'}
 if(S5.res)h+='<p class="sup">'+s5L("seeRes")+'</p>';
 else if(!S5.live){h+=s5Steps(p);btn='<div class="g5btns"><button class="btn g5go" data-g5="go"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5l12 7.5-12 7.5z"/></svg>'+s5L("go")+'</button><button class="btn ghost g5demo" data-g5="demo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>'+s5L("demo")+'</button></div>'}
 else h+='<p class="sup">'+s5V(S5STEPS[p][1])+'</p>';
 c.innerHTML='<div>'+h+'</div>'+btn}
function s5Ctl(){var c=document.getElementById("g5ctl");if(!c)return;if(S5.intro||S5.demo){c.innerHTML="";return}
 var B=function(a,l,cl){return '<button class="btn '+(cl||'ghost')+' sm" data-g5="'+a+'">'+l+'</button>'},h=B("back",s5L("back"))+B("retry",s5L("retry"))+'<span class="g5sp"></span>';
 if(S5.live){if(S5.ph==="run"&&S5.t0)h+=B("pause",S5.paused?s5L("resume"):s5L("pause"))+(S5.paused?'':B("hint",s5L("hint")));h+=B("submit",s5L("submit"),"g5sub")}
 else if(!S5.res&&S5.ph!=="rev")h+=B("skip",s5L("skip"));
 h+=B("endg",s5L("endg"))+B("newg",s5L("newg"));c.innerHTML=h}
function s5Bench(){var b=document.getElementById("g5b");if(!b)return;b.classList.toggle("paused",!!S5.paused);
 var ov=document.getElementById("g5ov");if(ov&&S5.paused){ov.hidden=false;ov.textContent=s5L("paused")}else if(ov&&ov.textContent===s5L("paused"))ov.hidden=true;
 var ex=b.querySelector(".g5fix");if(ex)ex.remove();
 if(S5.arranged||(S5.ph==="set"&&S5.live)){var f=document.createElement("div");f.className="g5fix";var h="";
  for(var i=0;i<12;i++){var g=s5Grid(i);h+='<i class="g5home" style="left:'+g.x+'%;top:'+g.y+'%"><span>'+(i+1)+'</span></i>'}
  if(S5.arranged&&(S5.std||S5.ph==="std"||S5.rows.some(Boolean))){var R=12/S5.cols;for(var r=0;r<R;r++){var y=s5Grid(r*S5.cols).y,lab=S5.rows[r];h+='<button class="g5row'+(lab?' full z'+(r%2?'B':'A'):'')+'" data-row="'+r+'" style="top:'+y+'%">'+(lab||'?')+'</button>'}}
  f.innerHTML=h;b.insertBefore(f,b.firstChild)}
 var rb=b.querySelector(".g5rib");if(rb)rb.remove();if(S5.ph==="run"&&!S5.intro){rb=document.createElement("div");rb.className="g5rib "+(s5RunIdx()?"aft":"bef");rb.textContent=s5L(s5RunIdx()?"tagA":"tagB");b.appendChild(rb)}
 var tr=b.querySelector(".g5tray");if(tr)tr.remove();
 if(S5.live&&(S5.ph==="shine"||S5.ph==="std")){tr=document.createElement("div");tr.className="g5tray";
  if(S5.ph==="shine")tr.innerHTML='<span class="g5trt">'+s5L("trayT")+'</span>'+S5TOOLS.map(function(t){return '<button class="g5tool" data-tool="'+t[0]+'" title="'+s5L("tl_"+t[0])+'"><svg viewBox="0 0 24 24">'+t[1]+'</svg><small>'+s5L("tl_"+t[0])+'</small></button>'}).join("");
  else{var RR=12/S5.cols,labs=[];for(var q=0;q<RR;q++)labs.push((q*S5.cols+1)+"–"+((q+1)*S5.cols));S5.labs=S5.labs||shuffle(labs.concat(["13–18","#misc"]));
   tr.innerHTML='<span class="g5trt">'+s5L("labT")+'</span>'+S5.labs.map(function(l){var used=S5.rows.indexOf(l)>=0;return '<button class="g5lab'+(S5.lab===l?' sel':'')+(used?' used':'')+'" data-lab="'+esc(l)+'">'+esc(l==="#misc"?s5L("misc"):l)+'</button>'}).join("")}
  b.appendChild(tr)}
 S5.items.forEach(function(it,i){var e=S5.els[i];if(!e){e=document.createElement("button");e.dataset.i=i;e.type="button";b.appendChild(e);S5.els[i]=e}s5Paint(it,e,i)})}
function s5Paint(it,e,i){var cls="g5i k-"+it.k+(it.ok?" ok":"")+(it.gone?" gone":"")+(it.hp>0?" dirty":"")+(S5.hintI===i?" hint":"")+(S5.drag&&S5.drag.i===i&&S5.drag.moved?" drag":"");
 if(it.k==="p"&&it.home){var row=Math.floor((it.n-1)/S5.cols);if(S5.rows[row])cls+=row%2?" zB":" zA"}
 e.className=cls;e.style.left=it.x+"%";e.style.top=it.y+"%";e.style.zIndex=it.gone?0:it.z;e.style.setProperty("--r",it.r+"deg");e.style.setProperty("--s",it.s);
 if(it.k==="p")e.style.background=it.c;
 var inner=it.k==="t"?'<svg viewBox="0 0 24 24" fill="currentColor">'+S5TRASH[it.ico]+'</svg>':'<span class="g5n">'+it.n+'</span>';
 if(it.hp>0)inner+='<span class="g5d" style="opacity:'+(.35+.3*it.hp/2)+'"></span>';
 if(e.innerHTML!==inner)e.innerHTML=inner;e.setAttribute("aria-label",it.k==="t"?"rubbish":String(it.n))}
function s5Bar(){var b=document.getElementById("g5bar");if(b)b.innerHTML=""}
function s5Rov(){var b=document.getElementById("g5b");if(!b)return;var o=document.getElementById("g5rov");b.classList.toggle("hasres",!!S5.res);
 if(!S5.res){if(o)o.remove();return}if(!o){o=document.createElement("div");o.id="g5rov";o.className="g5rov";b.appendChild(o)}
 var p=S5.ph,t=p==="run"?s5L("run"+s5RunIdx()):'S'+(s5Step()+1)+' · '+s5V(S5N[s5Step()]);
 o.innerHTML='<div class="g5rbox"><span class="g5rt">'+s5L("resT")+' · '+t+'</span>'+S5.res()+'<div class="row"><button class="btn" data-g5="next">'+s5L("cont")+' →</button><button class="btn ghost" data-g5="retry">'+s5L("retry")+'</button><button class="btn ghost" data-g5="back">'+s5L("back")+'</button></div></div>'}
function s5Msg(t){var m=document.getElementById("g5msg");if(!m)return;m.textContent=t;m.classList.add("on");clearTimeout(S5.mt);S5.mt=setTimeout(function(){m.classList.remove("on")},1400)}
function s5Shake(i){var e=S5.els[i];if(!e)return;e.classList.remove("bad");void e.offsetWidth;e.classList.add("bad")}
function s5Tick(){if(!S5||!document.getElementById("g5b")){s5Stop();return}if(!S5.paused&&!S5.demo)s5Clock()}
function s5Ctx(n){var t=S5.items.filter(function(x){return x.k==="p"&&x.n===n})[0];if(!t)return {};
 return {dirty:t.hp>0,cov:S5.items.some(function(x){return x!==t&&!x.gone&&!x.ok&&x.z>t.z&&s5d(x,t)<6.5}),junk:S5.items.filter(function(x){return(x.k==="j"||x.k==="t")&&!x.gone}).length}}
function s5Go(){if(S5.live||S5.res)return;var p=S5.ph,gb=document.getElementById("g5b");
 if(gb&&gb.getBoundingClientRect().bottom>window.innerHeight&&gb.scrollIntoView)gb.scrollIntoView({behavior:"smooth",block:"start"});
 S5.live=true;S5.paused=false;S5.pAcc=0;S5.pen=0;S5.t0=0;
 if(p==="run"){S5.items.forEach(function(x){x.ok=false});S5.next=1;if(!S5.demo){var snap=s5Snap2();if(s5RunIdx()===0)S5.before=snap;else S5.after=snap}S5.cur={wrong:0,hints:0,splits:[],last:0,ctx:{}};
  var start=function(){S5.t0=Date.now();S5.cur.ctx[1]=s5Ctx(1);s5Ctl()};
  if(S5.demo)start();else{var ov=document.getElementById("g5ov"),n=3;ov.hidden=false;ov.textContent=n;
   var cd=setInterval(function(){n--;var o=document.getElementById("g5ov");if(!S5||!o||!S5.live){clearInterval(cd);if(o&&!S5.paused)o.hidden=true;return}if(n>0)o.textContent=n;else{clearInterval(cd);o.hidden=true;start()}},600)}}
 else{S5.t0=Date.now();
  if(p==="set"){var b=document.getElementById("g5b");S5.cols=b&&b.clientWidth<520?4:6}
  if(p==="shine")S5.dirt0=S5.items.filter(function(x){return x.k==="p"&&x.hp>0}).length;
  if(p==="std"){S5.rows=[];S5.labs=null;S5.lab=null;S5.stdW=0}}
 s5Stop();S5.tm=setInterval(s5Tick,100);s5Draw()}
function s5Rate(cls,head,msg,stars){return '<div class="g5rate '+cls+'">'+(stars!=null?'<span class="g5rs">'+[1,2,3].map(function(i){return '<i class="'+(i<=stars?'on':'')+'">★</i>'}).join("")+'</span>':'')+'<b>'+head+'</b><span>'+msg+'</span></div>'}
function s5EndRun(){var k=s5RunIdx(),t=S5.t0?s5El():0,found=S5.next-1,cu=S5.cur||{wrong:0,hints:0,splits:[],ctx:{}};
 var r={k:k,t:t,found:found,wrong:cu.wrong,hints:cu.hints,early:found<12};S5.live=false;S5.paused=false;s5Stop();S5.hintI=null;
 var b0=S5.rounds.filter(function(x){return x.k===0})[0];
 if(k===1&&b0&&!b0.early&&!r.early){r.pc=Math.round((1-t/b0.t)*100);r.hit=r.pc>=S5GOAL}
 r.cls=r.early?"low":"mid";r.stars=null;
 if(k===1){var bm=s5Met(s5Snap2()),crit=[["c_junk",bm.junk===0],["c_home",bm.home===12],["c_dirty",bm.dirty===0],["c_lab",bm.lab>=12/S5.cols]],bn=crit.filter(function(c){return c[1]}).length;r.bn=bn;r.stars=bn===4?3:bn>=2?2:1;r.cls=bn===4?"ok":bn>=2?"mid":"low";r.hit=bn===4;r.crit=crit}
 S5.rounds=S5.rounds.filter(function(x){return x.k!==k}).concat([r]);
 var avg=found?Math.max(0,(t-cu.wrong-cu.hints*3)/found):0,sl=cu.splits.length?cu.splits.reduce(function(a,b){return b.t>a.t?b:a}):null,cx=sl?(cu.ctx[sl.n]||{}):{},cause=cx.dirty?"cDirty":cx.cov?"cCover":cx.junk>8?"cJunk":"cFar",pr=Math.floor(Math.random()*3);
 S5.res=function(){var head,msg;
  if(k===1){head=r.bn===4?s5V(S5X.praise[pr]):r.bn>=2?s5L("almost"):s5L("notyet");msg=s5L("benchScore",{n:r.bn})+(r.pc!=null?' '+s5L(r.pc>=0?"timeFaster":"timeSlower",{p:Math.abs(r.pc)}):'')+(r.early?' '+s5L("earlyM",{f:found,t:t.toFixed(1)}):'')}
  else if(r.early){head=s5L("early");msg=s5L("earlyM",{f:found,t:t.toFixed(1)})}
  else if(k===0){head=s5L("base");msg=s5L("baseM",{t:t.toFixed(1)})}
  else{head=s5L("kDone");msg=t.toFixed(1)+' s'}
  var h=s5Rate(r.cls,head,msg,r.stars)+'<div class="g5kpi"><div><b>'+t.toFixed(1)+' s</b><span>'+s5L("kT")+'</span></div><div><b>'+found+'/12</b><span>'+s5L("kF")+'</span></div><div><b>'+cu.wrong+'</b><span>'+s5L("kW")+'</span></div><div><b>'+(found?avg.toFixed(1)+' s':'—')+'</b><span>'+s5L("kA")+'</span></div><div><b>'+cu.hints+'</b><span>'+s5L("kH")+'</span></div>'+(r.pc!=null?'<div><b>'+(r.pc>=0?'−':'+')+Math.abs(r.pc)+'%</b><span>'+s5L("kD")+'</span></div>':'')+'</div>';
  if(sl)h+='<p class="g5ins">'+s5L("slow",{n:sl.n,t:sl.t.toFixed(1),c:s5L(cause)})+'</p>';
  if(k===1){h+='<ul class="g5crit">'+r.crit.map(function(c){return '<li class="'+(c[1]?'y':'n')+'">'+(c[1]?'✓':'✗')+' '+s5L(c[0])+'</li>'}).join("")+'</ul>';if(r.bn<4)h+='<p class="g5ins g5tip">'+s5L("missing")+' '+r.crit.filter(function(c){return !c[1]}).map(function(c){return s5L(c[0])}).join(", ")+'. '+s5L("keep")+'</p>'}return h};
 s5Draw()}
function s5EndTask(skip){var p=S5.ph,a,b,o;S5.live=false;S5.paused=false;s5Stop();var t=S5.t0?s5El():0;
 if(p==="sort"){a=S5.tags;b=S5.junk}
 if(p==="set"){a=S5.items.filter(function(x){return x.home}).length;b=12;S5.arranged=true}
 if(p==="shine"){var d0=S5.dirt0==null?S5.items.filter(function(x){return x.k==="p"&&x.hp>0}).length:S5.dirt0;b=d0;a=d0-S5.items.filter(function(x){return x.k==="p"&&x.hp>0}).length}
 if(p==="std"){var lb=12/S5.cols,ll=S5.rows.filter(Boolean).length,hc=S5.items.filter(function(x){return x.home}).length;S5.std=ll>=lb;a=ll+hc;b=lb+12;var stdO={l:ll,lb:lb,c:hc}}
 if(p==="sus"){a=S5.aud;b=5}
 var pct=b?a/b:1,cls=pct>=1?"ok":pct>=.6?"mid":"low",stars=cls==="ok"?3:cls==="mid"?2:1,pr=Math.floor(Math.random()*3);
 o={a:a,b:b,w:S5.stdW};if(p==="std"){o.l=stdO.l;o.lb=stdO.lb;o.c=stdO.c}S5.tasks[p]={a:a,b:b,t:t,cls:cls,skip:!!skip};
 S5.res=function(){var head=skip?s5L("skipped"):cls==="ok"?s5V(S5X.praise[pr]):cls==="mid"?s5L("almost"):s5L("notyet");
  var h=s5Rate(cls,head,s5L("r_"+p,o),stars)+'<div class="g5kpi"><div><b>'+a+'/'+b+'</b><span>'+s5L("kDone")+'</span></div><div><b>'+t.toFixed(1)+' s</b><span>'+s5L("kT")+'</span></div></div>';
  if(cls!=="ok")h+='<p class="g5ins">'+s5L("eff_"+p)+'</p><p class="g5ins g5tip">'+s5L("tipLbl")+' '+s5L("tip_"+p)+'</p><p class="g5ins">'+s5L("keep")+'</p>';
  return h+'<p class="g5ins g5nx">'+s5L("why_"+p)+'</p>'};
 s5Draw()}
function s5Decay(){var hs=shuffle(S5.items.filter(function(x){return x.k==="p"&&x.home})),fixed=S5.items.filter(function(x){return x.k==="p"&&x.home});if(hs.length<3)return;
 [hs[0],hs[1]].forEach(function(x){x.home=false;x.dev="out";var sp={};for(var k=0;k<80;k++){s5place(sp,fixed,9);var ok=true;for(var g=0;g<12;g++)if(s5d(sp,s5Grid(g))<8){ok=false;break}if(ok)break}x.x=sp.x;x.y=sp.y;x.r=s5r(-35,35);x.z=++S5.z});
 hs[2].hp=2;hs[2].dev="dirt";
 [{k:"j",n:19,hp:0},{k:"t",ico:0,hp:0}].forEach(function(x){s5place(x,fixed,8);x.dev="junk";x.z=++S5.z;S5.items.push(x)});S5.aud=0}
function s5Place(i){var it=S5.items[i],g=s5Grid(it.n-1);it.home=true;it.x=g.x;it.y=g.y;it.r=0;it.s=1;it.z=++S5.z;if(it.dev==="out"){it.dev=null;S5.aud++}s5Paint(it,S5.els[i],i);s5Clock();s5Done()}
function s5Done(){var p=S5.ph,homes=S5.items.filter(function(x){return x.home}).length;if(!S5.live)return;
 if(p==="set"&&homes>=12)s5EndTask();else if(p==="std"&&homes>=12&&S5.rows.filter(Boolean).length>=12/S5.cols)s5EndTask();else if(p==="sus"&&S5.aud>=5)s5EndTask()}
function s5Drop(i,ox,oy){var it=S5.items[i];if(!it||it.k!=="p"||it.home)return;var g=s5Grid(it.n-1);if(s5d(it,g)<7.5){s5Place(i);return}
 for(var k=0;k<12;k++){if(k===it.n-1)continue;if(s5d(it,s5Grid(k))<6){it.x=ox;it.y=oy;s5Paint(it,S5.els[i],i);s5Shake(i);s5Msg(s5L("wrongSlot",{n:it.n}));return}}}
function s5Wipe(i){var it=S5.items[i],now=Date.now();if(!it||it.k!=="p"||it.hp<=0||it.gone)return;if(it.wt&&now-it.wt<260)return;it.wt=now;it.hp--;s5Paint(it,S5.els[i],i);var fe=S5.els[i];if(fe){fe.classList.remove("wipe");void fe.offsetWidth;fe.classList.add("wipe")}s5Clock();
 if(!S5.items.some(function(x){return x.k==="p"&&x.hp>0}))s5EndTask()}
function s5Next(){if(!S5.res&&S5.live)return;S5.si++;S5.ph=S5SEQ[S5.si];S5.res=null;S5.live=false;S5.paused=false;S5.hintI=null;S5.t0=0;S5.items.forEach(function(x){x.ok=false});
 if(S5.ph==="sus")s5Decay();if(S5.ph==="end"){s5Finish();return}s5Push();s5Draw()}
function s5Finish(){S5.ph="end";s5Stop();var fr=S5.rounds.filter(function(x){return x.k===1})[0];
 if(fr&&!fr.early){var d=gmData(),k=Math.round(fr.t*10);S5.nb=d.best.s5==null||k<d.best.s5;if(S5.nb){d.best.s5=k;save()}}s5Draw()}
function s5Tap(i){var it=S5.items[i];if(!it||it.gone||!S5.live||S5.paused)return;var p=S5.ph;
 if(p==="run"){if(!S5.t0||it.ok)return;
  if(it.k==="p"&&it.n===S5.next){var now=s5El();S5.cur.splits.push({n:it.n,t:now-S5.cur.last});S5.cur.last=now;it.ok=true;S5.next++;S5.hintI=null;s5Paint(it,S5.els[i],i);
   if(S5.next>12){s5EndRun();return}S5.cur.ctx[S5.next]=s5Ctx(S5.next);s5Clock()}
  else{S5.pen+=1;S5.cur.wrong++;s5Shake(i);s5Msg("+1 s")}return}
 if(p==="sort"){if(it.k==="j"||it.k==="t"){it.gone=true;S5.tags++;s5Paint(it,S5.els[i],i);s5Clock();if(S5.tags>=S5.junk)s5EndTask()}else{s5Shake(i);s5Msg(s5L("need"))}return}
 if(p==="set"||p==="std"){if(it.k!=="p"){s5Msg(s5L("notOrder"));return}if(!it.home)s5Msg(s5L("dragHint"));return}
 if(p==="shine"){s5Msg(it.hp>0?s5L("useCloth"):s5L("clean"));return}
 if(p==="sus"){if(!it.dev&&it.hp>0){it.hp=0;s5Paint(it,S5.els[i],i);s5Msg(s5L("cleaned"));return}if(!it.dev&&(it.k==="j"||it.k==="t")){it.gone=true;s5Paint(it,S5.els[i],i);return}if(it.dev){if(it.dev==="out"){s5Msg(s5L("dragBack"));return}
   else if(it.dev==="junk"){it.gone=true;it.dev=null;S5.aud++}else{it.hp=0;it.dev=null;S5.aud++}
   s5Paint(it,S5.els[i],i);s5Clock();if(S5.aud>=5)s5EndTask()}else{s5Shake(i);s5Msg(s5L("okItem"))}}}
function s5Row(r){if(S5.ph!=="std"||!S5.live||S5.paused||S5.rows[r])return;if(!S5.lab){s5Msg(s5L("pickLab"));return}var want=(r*S5.cols+1)+"–"+((r+1)*S5.cols);
 if(S5.lab!==want){S5.stdW++;s5Msg(s5L("wrongLab"));S5.lab=null;s5Bench();return}
 S5.rows[r]=want;S5.lab=null;s5Bench();s5Clock();s5Done()}
function s5Pause(){if(!S5.live)return;if(S5.paused){S5.pAcc+=Date.now()-S5.pAt;S5.paused=false}else{S5.paused=true;S5.pAt=Date.now()}s5Ctl();s5Bench()}
function s5Hint(){if(S5.ph!=="run"||!S5.live||!S5.t0||S5.paused)return;var i=S5.items.findIndex(function(x){return x.k==="p"&&x.n===S5.next});if(i<0)return;
 S5.pen+=3;S5.cur.hints++;S5.hintI=i;S5.items[i].z=++S5.z;s5Paint(S5.items[i],S5.els[i],i);s5Msg("+3 s");setTimeout(function(){if(S5&&S5.hintI===i){S5.hintI=null;var e=S5.els[i];if(e)s5Paint(S5.items[i],e,i)}},1600)}
function s5Submit(){if(!S5.live)return;if(S5.ph==="run")s5EndRun();else s5EndTask()}
function s5Skip(){if(S5.res){s5Next();return}if(S5.live){s5Submit();return}if(S5.ph==="run"){S5.cur=null;S5.next=1;S5.t0=0;s5EndRun()}else{S5.t0=0;if(S5.ph==="shine")S5.dirt0=null;s5EndTask(true)}}
function s5EndGame(){if(S5.live)s5Submit();s5Finish()}
function s5End(){var st=document.getElementById("gstage");if(!st)return;var d=gmData(),R=S5.rounds,b0=R.filter(function(x){return x.k===0})[0],b1=R.filter(function(x){return x.k===1})[0];
 var pc=b0&&b1&&!b0.early&&!b1.early?Math.round((1-b1.t/b0.t)*100):null,stars=(function(){var m=s5Met(S5.after||s5Snap2()),n=(m.junk===0)+(m.home===12)+(m.dirty===0)+(m.lab>=12/S5.cols);return n===4?3:n>=2?2:1})(),mx=Math.max(b0?b0.t:0,b1?b1.t:0,1);
 var bar=function(lbl,r,cl){return '<div class="g5br"><span>'+lbl+'</span><i><b class="'+cl+'" style="width:'+(r?r.t/mx*100:0)+'%"></b></i><em>'+(r?r.t.toFixed(1)+' s'+(r.early?' ('+r.found+'/12)':''):'—')+'</em></div>'};
 var steps=["sort","set","shine","std","sus"].map(function(p,i){var t=S5.tasks[p];return '<tr><td>S'+(i+1)+' · '+s5V(S5N[i])+'</td><td>'+(t?t.a+'/'+t.b:'—')+'</td><td>'+(t?t.t.toFixed(1)+' s':'—')+'</td><td>'+(t?'<span class="g5pill '+t.cls+'">'+(t.skip?s5L("none"):t.cls==="ok"?"★★★":t.cls==="mid"?"★★":"★")+'</span>':'<span class="g5pill low">'+s5L("none")+'</span>')+'</td></tr>'}).join("");
 st.innerHTML='<div class="card gres g5res"><div class="g5stars">'+[1,2,3].map(function(i){return '<span class="'+(i<=stars?'on':'')+'"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg></span>'}).join("")+'</div><h2>'+s5L("r"+stars)+'</h2>'+
 '<h3>'+s5L("cmpT")+'</h3>'+s5Cmp(true)+'<p class="g5note">'+s5L("note")+'</p>'+'<div class="g5bars">'+bar(s5L("before"),b0,"b0")+bar(s5L("after"),b1,"")+'</div>'+
 '<div class="gstats"><div><b>'+(pc==null?'—':(pc>=0?'−':'+')+Math.abs(pc)+'%')+'</b><span>'+s5L("kD")+'</span></div><div><b>'+(b1?b1.t.toFixed(1)+' s':'—')+'</b><span>'+s5L("after")+(S5.nb?' · '+s5L("newb"):'')+'</span></div><div><b>'+(d.best.s5!=null?(d.best.s5/10).toFixed(1)+' s':'—')+'</b><span>'+s5L("best")+'</span></div></div>'+
 '<h3>'+s5L("tbl")+'</h3><div class="g5tw"><table class="g5t"><tbody>'+steps+'</tbody></table></div>'+
 '<h3>'+s5L("les")+'</h3><ul class="g5les">'+S5N.map(function(n,i){return '<li><b>S'+(i+1)+' · '+s5V(n)+'</b><span>'+s5L("s"+(i+1))+'</span></li>'}).join("")+'</ul>'+
 '<div class="row"><button class="btn" data-g5="newg">'+s5L("again")+'</button><button class="btn ghost" data-g5="back">'+s5L("back")+'</button><button class="btn ghost" data-gv="">'+U("gm_back")+'</button></div></div>'}
function s5Pos(el){var b=document.getElementById("g5b").getBoundingClientRect(),r=el.getBoundingClientRect();return {x:(r.left+r.width/2-b.left)/b.width*100,y:(r.top+r.height/2-b.top)/b.height*100}}
function s5Demo(stop){
 if(stop){if(!S5||!S5.demo)return;(S5.demoT||[]).forEach(clearTimeout);S5.demo=false;var b0=document.getElementById("g5b");if(b0)b0.querySelectorAll(".g5hand,.g5cap").forEach(function(e){e.remove()});s5Load(S5.hist[S5.hist.length-1]);s5Draw();return}
 if(!S5||S5.live||S5.res||S5.demo||S5.intro)return;S5.demo=true;S5.demoT=[];s5Go();
 var b=document.getElementById("g5b");if(!b)return;var hand=document.createElement("div");hand.className="g5hand";hand.innerHTML='<svg viewBox="0 0 24 24" width="34" height="34"><path d="M9 2.5a1.5 1.5 0 013 0V10l1-.3a1.5 1.5 0 011.9 1L15 11l1.2-.2a1.5 1.5 0 011.7 1.1l.1.4 1-.1a1.5 1.5 0 011.6 1.4V17c0 2.8-2.2 5-5 5h-2.4a5 5 0 01-4-2l-3.5-4.6a1.6 1.6 0 012.3-2.2L9 14.5z" fill="#fff" stroke="#14202B" stroke-width="1.3" stroke-linejoin="round"/></svg>';hand.style.left="50%";hand.style.top="60%";b.appendChild(hand);
 var cap=document.createElement("div");cap.className="g5cap";cap.innerHTML='<span id="g5capt"></span><button class="btn ghost sm" data-g5="demostop">'+s5L("demoStop")+'</button>';b.appendChild(cap);
 var p=S5.ph,I=function(f){return S5.items.findIndex(f)},st=[],pt=function(i){return function(){var it=S5.items[i];return it?{x:it.x,y:it.y}:null}},el=function(sel){return function(){var e=document.querySelector(sel);return e?s5Pos(e):null}};
 if(p==="run"){st.push({to:el("#g5hud"),c:"d_run1"});[1,2].forEach(function(n,j){var i=I(function(x){return x.k==="p"&&x.n===n});st.push({to:pt(i),c:j?"d_run3":"d_run2",a:function(){s5Tap(i)}})});
  var t3=I(function(x){return x.k==="p"&&x.n===3}),cv=S5.items.reduce(function(a,x,k){return x.k!=="p"&&!x.gone&&(a<0||s5d(x,S5.items[t3])<s5d(S5.items[a],S5.items[t3]))?k:a},-1);
  if(cv>=0&&!S5.arranged)st.push({to:pt(cv),c:"d_run4",a:function(){var x=S5.items[cv];x.x=Math.min(95,x.x+12);x.y=Math.max(8,x.y-6);x.z=++S5.z;s5Paint(x,S5.els[cv],cv)}});
  [3,4].forEach(function(n){var i=I(function(x){return x.k==="p"&&x.n===n});st.push({to:pt(i),c:"d_run5",a:function(){s5Tap(i)}})})}
 if(p==="sort"){var js=S5.items.map(function(x,k){return k}).filter(function(k){return S5.items[k].k==="j"&&!S5.items[k].gone}).slice(0,2),tr=I(function(x){return x.k==="t"&&!x.gone}),pp=I(function(x){return x.k==="p"});
  js.forEach(function(i){st.push({to:pt(i),c:"d_sort1",a:function(){s5Tap(i)}})});if(tr>=0)st.push({to:pt(tr),c:"d_sort2",a:function(){s5Tap(tr)}});st.push({to:pt(pp),c:"d_sort3"})}
 if(p==="set")[1,2].forEach(function(n){var i=I(function(x){return x.k==="p"&&x.n===n});st.push({to:pt(i),c:"d_set1"});st.push({to:function(){return s5Grid(n-1)},c:"d_set2",a:function(){s5Place(i)}})});
 if(p==="shine"){var dp=I(function(x){return x.k==="p"&&x.hp>0});st.push({to:el('#g5b [data-tool="cloth"]'),c:"d_shine1"});if(dp>=0)for(var w=0;w<2;w++)st.push({to:pt(dp),c:"d_shine2",d:800,a:function(){S5.items[dp].wt=0;s5Wipe(dp)}})}
 if(p==="std"){var want="1–"+S5.cols;st.push({to:el('#g5b [data-lab="'+want+'"]'),c:"d_std1",a:function(){S5.lab=want;s5Bench()}});st.push({to:el('#g5b [data-row="0"]'),c:"d_std2",a:function(){s5Row(0)}})}
 if(p==="sus"){var sw=I(function(x){return x.dev==="out"}),jk=I(function(x){return x.dev==="junk"});if(sw>=0){st.push({to:pt(sw),c:"d_sus1"});st.push({to:function(){return s5Grid(S5.items[sw].n-1)},c:"d_sus3",a:function(){s5Place(sw)}})}if(jk>=0)st.push({to:pt(jk),c:"d_sus2",a:function(){s5Tap(jk)}})}
 var t=700;st.forEach(function(s){S5.demoT.push(setTimeout(function(){if(!S5||!S5.demo)return;var q=s.to&&s.to();if(q){hand.style.left=q.x+"%";hand.style.top=q.y+"%"}var c=document.getElementById("g5capt");if(c)c.textContent=s5L(s.c)},t));
  if(s.a)S5.demoT.push(setTimeout(function(){if(!S5||!S5.demo)return;hand.classList.remove("tap");void hand.offsetWidth;hand.classList.add("tap");s.a()},t+650));t+=s.d||1500});
 S5.demoT.push(setTimeout(function(){var c=document.getElementById("g5capt");if(c)c.textContent=s5L("demoEnd")},t));S5.demoT.push(setTimeout(function(){s5Demo(true)},t+1800))}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-g5],[data-lab],#g5b [data-row]");if(!b||view!=="games"||GV!=="s5"||!S5)return;if(S5.demo&&b.dataset.g5!=="demostop")return;
 if(b.dataset.lab!==undefined){if(S5.ph==="std"&&S5.live&&!S5.paused){S5.lab=b.dataset.lab;s5Bench();s5Msg(s5L("dragLab"))}return}
 if(b.dataset.row!==undefined){s5Row(+b.dataset.row);return}
 var a=b.dataset.g5;
 if(a==="begin"){S5.intro=false;s5Draw()}else if(a==="newg"){s5Demo(true);s5Stop();s5New();s5Open()}else if(a==="go")s5Go();else if(a==="next")s5Next();
 else if(a==="pause")s5Pause();else if(a==="hint")s5Hint();else if(a==="submit")s5Submit();else if(a==="retry")s5Retry();else if(a==="back")s5Back();
 else if(a==="skip")s5Skip();else if(a==="endg")s5EndGame();else if(a==="demo")s5Demo();else if(a==="demostop")s5Demo(true)});
document.addEventListener("pointerdown",function(e){if(view!=="games"||GV!=="s5"||!S5||!S5.items||S5.intro||S5.demo||!S5.live||S5.paused)return;
 var tt=e.target.closest&&e.target.closest("#g5b [data-tool],#g5b [data-lab]");
 if(tt){if(tt.classList.contains("used"))return;e.preventDefault();var gh=tt.cloneNode(true);gh.classList.add("g5ghost");gh.style.left=e.clientX+"px";gh.style.top=e.clientY+"px";document.body.appendChild(gh);
  S5.tdrag={kind:tt.dataset.tool?"tool":"lab",v:tt.dataset.tool||tt.dataset.lab,gh:gh,sx:e.clientX,sy:e.clientY,moved:false};return}
 var t=e.target.closest&&e.target.closest("#g5b [data-i]");if(!t)return;var i=+t.dataset.i,it=S5.items[i];if(!it||it.gone)return;e.preventDefault();
 if(S5.ph==="shine"){s5Tap(i);return}
 var r=document.getElementById("g5b").getBoundingClientRect();S5.drag={i:i,sx:e.clientX,sy:e.clientY,ox:it.x,oy:it.y,w:r.width,h:r.height,moved:false}});
document.addEventListener("pointermove",function(e){if(!S5||view!=="games"||GV!=="s5")return;
 if(S5.tdrag){var g0=S5.tdrag;if(Math.hypot(e.clientX-g0.sx,e.clientY-g0.sy)>6)g0.moved=true;g0.gh.style.left=e.clientX+"px";g0.gh.style.top=e.clientY+"px";
  if(g0.kind==="tool"&&g0.v==="cloth"){var u=document.elementFromPoint(e.clientX,e.clientY),ti=u&&u.closest&&u.closest("#g5b [data-i]");if(ti)s5Wipe(+ti.dataset.i)}return}
 if(S5.drag){var g=S5.drag,dx=e.clientX-g.sx,dy=e.clientY-g.sy;if(!g.moved&&Math.hypot(dx,dy)<7)return;var it=S5.items[g.i];if(!g.moved){g.moved=true;it.z=++S5.z}
  it.x=Math.max(3,Math.min(97,g.ox+dx/g.w*100));it.y=Math.max(4,Math.min(96,g.oy+dy/g.h*100));s5Paint(it,S5.els[g.i],g.i)}});
document.addEventListener("pointerup",function(e){if(!S5)return;
 if(S5.tdrag){var g0=S5.tdrag;S5.tdrag=null;g0.gh.remove();var u=document.elementFromPoint(e.clientX,e.clientY);
  if(!g0.moved){if(g0.kind==="lab"&&S5.ph==="std"){S5.lab=g0.v;s5Bench();s5Msg(s5L("dragLab"))}else s5Msg(s5L("dragTool"));return}
  if(g0.kind==="lab"){var rw=u&&u.closest&&u.closest("#g5b [data-row]");if(rw){S5.lab=g0.v;s5Row(+rw.dataset.row)}return}
  var ti=u&&u.closest&&u.closest("#g5b [data-i]");if(ti){if(g0.v!=="cloth")s5Msg(s5L("wrongTool"));else{var it0=S5.items[+ti.dataset.i];if(it0&&it0.hp<=0)s5Msg(s5L("clean"));else s5Wipe(+ti.dataset.i)}}return}
 if(!S5.drag)return;var g=S5.drag;S5.drag=null;if(!g.moved){s5Tap(g.i);return}var el=S5.els[g.i];if(el)s5Paint(S5.items[g.i],el,g.i);
 if(S5.ph==="set"||S5.ph==="std"||S5.ph==="sus")s5Drop(g.i,g.ox,g.oy)});
document.addEventListener("pointercancel",function(){if(S5){S5.drag=null;if(S5.tdrag){S5.tdrag.gh.remove();S5.tdrag=null}}});
