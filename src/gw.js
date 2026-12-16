/* ---------- Gemba Walk: walk the floor, collect the data, draw the current-state VSM (game) ---------- */
var GW=null,GWT={};
var GWIC='<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="4.5" r="2"/><path d="M9 7.5l-2 6 3 3 1 5M7 13.5l-2.5 3M9.5 9.5l3 2.5"/><circle cx="17.5" cy="15.5" r="3.2"/><path d="M19.8 17.8l2.2 2.2"/></svg>';
function gwV(a){return a[S.lang==="vi"?1:0]}
function gwL(k,o){var v=GWX[k],s=v?gwV(v):k;if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function gwN(x,d){var t=(d?Number(x).toFixed(d):String(Math.round(x))).split("."),vi=S.lang==="vi",i=t[0].replace(/\B(?=(\d{3})+(?!\d))/g,vi?".":",");return t.length>1?i+(vi?",":".")+t[1]:i}
function gwNum(v){v=String(v==null?"":v).trim().replace(/\s/g,"").replace("%","");if(/^\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,"");v=v.replace(",",".");var n=parseFloat(v);return isNaN(n)?null:n}
function gwRng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function gwE(s){return esc(s)}

var GWX={
title:["Gemba Walk","Gemba Walk"],
introH:["Gemba Walk · SóNon Electronics Vietnam","Gemba Walk · SóNon Electronics Việt Nam"],
introP:["Our Japanese customer is upset: SL-10 Bluetooth speaker orders take almost 4 weeks to arrive, and the managers want to buy another SMT machine. You are the new CI engineer. Go to the gemba, collect the facts station by station and draw the current-state value stream map.","Khách Nhật đang rất bực: đơn loa Bluetooth SL-10 mất gần 4 tuần mới tới, ban quản lý định mua thêm một máy SMT. Bạn là kỹ sư CI mới. Hãy xuống gemba, thu thập số liệu từng trạm và vẽ bản đồ chuỗi giá trị hiện trạng."],
introQ:["\"I don't want opinions, I want facts. Walk the floor and draw me a value stream map.\" — Ms Ha Tran, plant director","\"Chị không cần ý kiến, chị cần số liệu. Em xuống xưởng và vẽ cho chị bản đồ chuỗi giá trị.\" — Bà Trần Thu Hà, giám đốc nhà máy"],
start:["Start","Bắt đầu"],resume:["Continue where you left off","Chơi tiếp từ chỗ dừng"],newg:["New game","Chơi mới"],newq:["Press again to start over from the beginning","Bấm lần nữa để chơi lại từ đầu"],
p1:["Plan","Plan"],p2:["Gemba","Gemba"],p3:["Map","Bản đồ"],p4:["Analyse","Analyse"],p5:["Improve","Improve"],soon:["coming next","sắp có"],
clock:["Shift clock","Đồng hồ ca"],score:["Score","Điểm"],resp:["Respect","Respect"],
next:["Next","Tiếp"],check:["Check","Kiểm tra"],cont:["Continue","Tiếp tục"],done:["Done","Xong"],
ok1:["Correct!","Chính xác!"],ok2:["Correct on the second try.","Đúng ở lần thử thứ hai."],
/* plan */
pl1H:["Part 1 · Plan: what does the customer need?","Phần 1 · Plan: khách hàng cần gì?"],
mailFrom:["From: Hokuto Audio (distributor, Osaka)","Từ: Hokuto Audio (nhà phân phối, Osaka)"],
mailBody:["Monthly demand for SL-10: 13,200 speakers. Please confirm you can deliver on time.","Nhu cầu hằng tháng cho SL-10: 13.200 loa. Đề nghị xác nhận giao đúng hạn."],
cal:["The plant works 22 days a month.","Nhà máy làm 22 ngày mỗi tháng."],
qDem:["Daily demand (speakers per day)?","Nhu cầu mỗi ngày (loa/ngày)?"],
hDem:["Monthly demand ÷ working days.","Nhu cầu tháng ÷ số ngày làm việc."],
shift:["Shift sheet: 1 shift of 8 h = 480 min · lunch 45 min · breaks 15 min (the whole plant stops together).","Tờ lịch ca: 1 ca 8 giờ = 480 phút · ăn trưa 45 phút · giải lao 15 phút (cả nhà máy nghỉ cùng lúc)."],
qTakt:["Takt time in seconds?","Takt time tính bằng giây?"],
hTakt:["Takt = available time per day ÷ daily demand. Available time = 480 − 45 − 15 = 420 min = 25,200 s.","Takt = thời gian có mỗi ngày ÷ nhu cầu ngày. Thời gian có = 480 − 45 − 15 = 420 phút = 25.200 giây."],
ans:["Answer: {a}","Đáp án: {a}"],
taktOk:["Takt 42 s: one SL-10 must leave the plant every 42 seconds.","Takt 42 s: cứ 42 giây phải có một chiếc SL-10 rời nhà máy."],
prH:["4 rules for the gemba","4 nguyên tắc khi đi gemba"],prP:["Tap each card before you go down to the floor.","Chạm vào từng thẻ trước khi xuống xưởng."],
pr1:["Go and see","Đến tận nơi xem"],pr1d:["Facts come from the floor, not from reports or the office.","Sự thật nằm ở hiện trường, không ở báo cáo hay văn phòng."],
pr2:["Ask why","Hỏi tại sao"],pr2d:["Ask about the process, how work arrives and what stops it.","Hỏi về quy trình: việc đến từ đâu, cái gì làm nó dừng."],
pr3:["See waste","Nhìn ra lãng phí"],pr3d:["Look for piles, waiting, walking, rework: the 8 wastes.","Tìm đống hàng, chờ đợi, đi lại, làm lại: 8 lãng phí."],
pr4:["Show respect","Tôn trọng con người"],pr4d:["You are there to learn, not to judge people. Blame the process, never the person.","Bạn đến để học, không phải để phán xét. Lỗi ở quy trình, không ở con người."],
esdH:["ESD locker: dress for the SMT floor","Tủ đồ ESD: trang phục vào xưởng SMT"],esdP:["Static electricity kills components. Pick what you wear on the floor, then check.","Tĩnh điện làm hỏng linh kiện. Chọn đồ mặc vào xưởng rồi bấm kiểm tra."],
e1:["ESD smock","Áo chống tĩnh điện"],e2:["ESD shoes","Giày ESD"],e3:["Grounded wrist strap","Vòng đeo tay nối đất"],e4:["Hair cap","Mũ trùm tóc"],e5:["Metal watch and ring","Đồng hồ kim loại, nhẫn"],e6:["Wool jacket","Áo khoác len"],e7:["Phone to photograph the SMT line","Điện thoại để chụp khu SMT"],
esdMiss:["Something is missing: the floor needs all 4 ESD items.","Còn thiếu đồ: xưởng yêu cầu đủ 4 món ESD."],
esdTrap:["Mr Sau stops you at the door: {x} is not allowed on the ESD floor. +5 min on the clock.","Chú Sáu chặn ở cửa: {x} không được mang vào khu ESD. Đồng hồ ca +5 phút."],
esdOk:["Dressed correctly. Head to the shipping dock and walk upstream.","Trang phục đúng. Xuống kho xuất hàng rồi đi ngược dòng."],
goFloor:["Go to the floor","Xuống xưởng"],
haQ:["\"Start at the shipping dock and walk upstream to the goods gate.\"","\"Bắt đầu từ kho xuất hàng, đi ngược dòng về cổng nhận linh kiện.\""],
/* gemba */
stN:["Stop {n}/6","Trạm {n}/6"],tasks:["Tasks at this stop","Việc ở trạm này"],
t_count:["Count the inventory","Đếm tồn kho"],t_watch:["Time 5 cycles","Bấm giờ 5 chu kỳ"],t_log:["Read the log","Đọc sổ máy"],t_people:["People board","Bảng nhân sự"],t_waste:["Spot the waste","Tìm lãng phí"],t_talk:["Talk to {w}","Nói chuyện với {w}"],t_gate:["Gate book","Sổ cổng"],
tapScene:["Tap a task, or a marker in the scene.","Chọn một việc, hoặc bấm điểm sáng trong hình."],
allDone:["All tasks done. Check the data box, then add it to the map.","Đã xong mọi việc. Xem hộp dữ liệu rồi ghi lên bản đồ."],
addMap:["Add to the map →","Ghi lên bản đồ →"],nextSt:["Walk upstream →","Đi tiếp ngược dòng →"],
/* count */
cntP:["Tap every {c} to count it. Look carefully: stock is often hidden.","Bấm vào từng {c} để đếm. Nhìn kỹ: hàng hay bị giấu."],
cntN:["Counted: {n} {c} = {q} pcs","Đã đếm: {n} {c} = {q} sp"],cntDone:["Count finished","Đếm xong"],
cntMiss:["Not everything is counted yet. Is something covered or behind something?","Vẫn còn hàng chưa đếm. Có chỗ nào bị che hoặc khuất không?"],
cntHid:["Hidden stock found: {t}!","Tìm thấy hàng giấu: {t}!"],
qDays:["How many days of demand is this? ({q} ÷ 600 per day)","Lượng này bằng bao nhiêu ngày nhu cầu? ({q} ÷ 600 mỗi ngày)"],
hDays:["Days of stock = quantity ÷ daily demand. Round to 1 decimal.","Số ngày tồn = số lượng ÷ nhu cầu ngày. Làm tròn 1 chữ số thập phân."],
/* watch */
wP:["Press LAP each time a finished piece drops into the tray. Watch 5 cycles.","Bấm LAP mỗi khi sản phẩm xong rơi vào khay. Theo dõi 5 chu kỳ."],
wGo:["Start the stopwatch","Bắt đầu bấm giờ"],lap:["LAP","LAP"],
wPerf:["Perfect","Perfect"],wGood:["Good","Good"],wMiss:["Miss","Miss"],
wPick:["Which value is the typical, repeatable cycle time? (not the average)","Giá trị nào là chu kỳ điển hình, lặp lại? (không lấy trung bình)"],
wOut:["That cycle had a disturbance ({e}). It does not repeat, so it is not the cycle time.","Chu kỳ đó có sự cố ({e}). Nó không lặp lại nên không phải cycle time."],
wNear:["Close. Pick the value that repeats most often.","Gần đúng. Chọn giá trị lặp lại nhiều nhất."],
wRes:["Cycle time {t} s. Note the disturbance; it is variation, not part of the cycle.","Cycle time {t} s. Ghi chú sự cố; đó là biến động, không thuộc chu kỳ."],
/* log */
lgP:["Available time 420 min. Read the log, then work out the numbers.","Thời gian có 420 phút. Đọc sổ rồi tính các con số."],
lgMin:["min","phút"],qUp:["Uptime (%)?","Uptime (%)?"],qCo:["Changeover time (min)? Enter 0 if none.","Thời gian đổi mẫu (phút)? Không có thì nhập 0."],
hUp:["Uptime = (420 − minutes lost) ÷ 420. Changeover minutes are lost minutes too.","Uptime = (420 − phút mất) ÷ 420. Phút đổi mẫu cũng là phút mất."],
hCo:["C/O = the time of one model change in the log.","C/O = thời gian một lần đổi model trong sổ."],
/* people */
ppP:["Tap the people who work only at this process, then check.","Chọn những người làm chuyên trách ở công đoạn này rồi bấm kiểm tra."],
ppBad:["Not quite. Shared roles (leaders, QC, material handlers, engineers) are not counted per process.","Chưa đúng. Vai trò dùng chung (tổ trưởng, QC, cấp liệu, kỹ sư) không tính cho từng công đoạn."],
ppOk:["{n} operator(s) at this process.","{n} người ở công đoạn này."],
/* waste */
wsP:["What waste is this?","Đây là lãng phí gì?"],wsBad:["Not this one. Think about what is really lost here.","Chưa phải. Nghĩ xem thứ gì thật sự bị mất ở đây."],
/* talk */
tkP1:["How do you open?","Bạn mở lời thế nào?"],tkP2:["What do you ask?","Bạn hỏi gì?"],tkP3:["Which arrow goes on the map?","Mũi tên nào vẽ lên bản đồ?"],tkPg:["What does planning send to the suppliers?","Kế hoạch gửi gì cho nhà cung cấp?"],
tkCold:["{w} looks away. Respect −10. Try again.","{w} quay đi. Respect −10. Thử lại."],
tkCurt:["Respect is low. {w} only says: \"I just do my job.\"","Respect thấp. {w} chỉ nói: \"Em làm việc của em thôi.\""],
o1:["Hi, I'm learning how the work flows here. May I watch for a few minutes?","Chào anh/chị, em đang tìm hiểu công việc chảy thế nào ở đây, cho em đứng xem vài phút được không?"],
o2:["The manager sent me to check on you.","Quản lý cử em xuống kiểm tra anh/chị."],
o3:["Why is this area always so slow?","Sao khu này lúc nào cũng chậm vậy?"],
q1:["How do you know what to make next?","Làm sao anh/chị biết cần làm cái gì tiếp theo?"],
q2:["Who makes the most mistakes here?","Ai hay làm lỗi nhất ở đây?"],
q3:["Can you work faster while I time you?","Anh/chị làm nhanh hơn lúc em bấm giờ được không?"],
aDay:["Schedule from planning · daily","Lịch từ kế hoạch · hằng ngày"],aWeek:["Schedule from planning · weekly","Lịch từ kế hoạch · hằng tuần"],aKan:["Kanban (pull)","Kanban (kéo)"],aPush:["Push (whatever arrives)","Đẩy (làm gì có nấy)"],
aBad:["Listen again to what {w} said.","Nghe lại xem {w} nói gì."],
/* data box */
dbH:["Data box","Hộp dữ liệu"],dbCT:["C/T","C/T"],dbCO:["C/O","C/O"],dbUp:["Uptime","Uptime"],dbOp:["Operators","Người"],dbInv:["Inventory","Tồn kho"],dbSig:["Signal","Tín hiệu"],dbDel:["Deliveries","Giao hàng"],dbShip:["Shipping","Xuất hàng"],
/* map build */
mbH:["Build the map","Ráp bản đồ"],mbP:["Pick the VSM symbol for each highlighted spot.","Chọn ký hiệu VSM cho từng vị trí đang sáng."],
mbN:["Spot {n}/{t}: {q}","Vị trí {n}/{t}: {q}"],mbBad:["That symbol means something else: {m}","Ký hiệu đó có nghĩa khác: {m}"],
/* map */
mpH:["Current-state value stream map","Bản đồ chuỗi giá trị hiện trạng"],
mpP:["Every number on this map is one you collected at the gemba. In Part 3 you will read the map: lead time, value-added ratio and the bottleneck.","Mọi con số trên bản đồ là số bạn tự thu thập ở gemba. Ở Phần 3 bạn sẽ đọc bản đồ: lead time, tỷ lệ giá trị gia tăng và điểm nghẽn."],
endH:["Gemba walk complete","Hoàn thành Gemba Walk"],
endP:["Parts 3 (Analyse) and 4 (Improve) are coming in the next version. Your progress is saved.","Phần 3 (Analyse) và Phần 4 (Improve) sẽ có ở bản tiếp theo. Tiến độ của bạn đã được lưu."],
badges:["Badges","Huy hiệu"],nob:["None yet","Chưa có"],
b_esd:["ESD Safe","ESD Safe"],b_hid:["Hidden Stock","Hidden Stock"],b_waste:["Waste Hunter","Waste Hunter"],b_eye:["Sharp Eye","Sharp Eye"],b_resp:["Respect 100","Respect 100"],
b_esdd:["Right ESD gear first time","Mặc đúng đồ ESD ngay lần đầu"],b_hidd:["Found all 3 hidden piles","Tìm đủ 3 chỗ hàng giấu"],b_wasted:["Found all 8 wastes","Tìm đủ 8 lãng phí"],b_eyed:["Typical cycle right first time at all 4 stops","Chọn đúng chu kỳ điển hình ngay lần đầu ở cả 4 trạm"],b_respd:["Never lost respect","Không bị trừ Respect"],
leadQ:["Lead time = ?","Lead time = ?"],procQ:["Process time = ?","Thời gian gia công = ?"],
mapBtn:["See the map","Xem bản đồ"],
cust:["Hokuto Audio (Japan)","Hokuto Audio (Nhật)"],supp:["Component suppliers","Nhà cung cấp linh kiện"],plan:["Production planning (MRP)","Kế hoạch sản xuất (MRP)"],
demand:["600 / day","600 / ngày"],takt:["Takt 42 s","Takt 42 s"],
edi:["Daily orders (EDI)","Đơn hằng ngày (EDI)"],fcst:["8-week forecast + weekly orders","Dự báo 8 tuần + đơn tuần"],
wk:["Weekly","Hằng tuần"],dly:["Daily","Hằng ngày"],x2:["2× / week","2 lần/tuần"],x1:["1× / day","1 lần/ngày"],
d:["d","ngày"],s:["s","s"],pcs:["pcs","sp"],
wst:["Wastes found","Lãng phí đã tìm"],
skillHint:["One ⚠ is easy to miss. Look closely at the assembly stop.","Có một dấu ⚠ rất dễ bỏ sót. Nhìn kỹ trạm lắp ráp."]
};
var GWW={tr:["Transportation","Vận chuyển"],inv:["Inventory","Tồn kho"],mo:["Motion","Thao tác thừa (đi lại)"],wa:["Waiting","Chờ đợi"],op:["Overproduction","Sản xuất thừa"],pr:["Over-processing","Gia công thừa"],de:["Defects","Lỗi (làm lại)"],sk:["Unused skills","Không dùng hết năng lực"]};
var GWWK=["tr","inv","mo","wa","op","pr","de","sk"];

/* Stations, walked upstream. Base numbers; each game varies quantities and cycle times by up to ±10%. */
var GWS=[
{id:"fg",n:["Shipping dock (finished goods)","Kho xuất hàng (thành phẩm)"],sh:["Shipping","Kho xuất"],who:"Lan",whoR:["Lan, finished-goods clerk","Chị Lan, thủ kho thành phẩm"],kind:"fg",
 tasks:["count","waste","talk"],inv:{n:6,q:250,c:["pallet","pallet"],hid:5,hidT:["a pallet under stretch wrap","1 pallet dưới màng bọc"]},
 wastes:[{k:"op",t:["Red SL-10 pallets fill the rack: \"We built them 2 weeks ago in case the customer orders red.\"","Pallet loa màu đỏ chất kín kệ: \"Làm sẵn 2 tuần trước phòng khi khách đặt màu đỏ.\""]}],
 talk:{a:["\"Planning gives me the shipping list every morning, the container leaves at 4 pm. This week we worked 2 hours overtime every day and Saturday just to fill it.\"","\"Kế hoạch đưa danh sách xuất mỗi sáng, container chạy lúc 4 giờ chiều. Tuần này phải tăng ca 2 tiếng mỗi ngày và làm cả thứ Bảy mới đủ hàng.\""],arrow:"aDay"}},
{id:"test",n:["Sound test and packing","Test âm thanh và đóng gói"],sh:["Test & pack","Test, đóng gói"],who:"Thảo",whoR:["Thao, test operator","Chị Thảo, test âm thanh"],kind:"test",
 tasks:["count","watch","log","people","waste","talk"],inv:{n:5,q:60,c:["tray","khay"],hid:-1},
 ct:30,out:17,ev:["buzzing speaker, retest","loa rè, test lại"],
 log:[[["Test machine calibration","Hiệu chuẩn máy test"],21]],co:0,
 people:[["Thảo",["Test & pack operator","Test và đóng gói"],1],["Bích",["QC, visits twice a shift","QC, ghé 2 lần/ca"],0]],
 wastes:[{k:"mo",t:["When cartons run out, Thao walks 40 m to the side store, about 20 times a shift.","Hết carton là chị Thảo đi 40 m ra kho phụ, khoảng 20 lần mỗi ca."]}],
 talk:{a:["\"Whatever assembly finishes, I test. I never know what comes next.\"","\"Lắp ráp xong cái gì chị test cái đó. Chị không biết cái gì sẽ tới.\""],arrow:"aPush"}},
{id:"asm",n:["Final assembly","Lắp ráp vỏ"],sh:["Assembly","Lắp ráp"],who:"Tuấn",whoR:["Tuan, assembly operator","Anh Tuấn, công nhân lắp ráp"],kind:"asm",
 tasks:["count","watch","log","people","waste","talk"],inv:{n:9,q:200,c:["tray","khay"],hid:8,hidT:["a tray behind the trolley","1 khay sau xe đẩy"]},
 ct:52,out:18,ev:["dropped screw, searching","rơi vít, đi tìm"],
 log:[[["Waiting for boards (wrong model arrived)","Chờ bảng mạch (về sai model)"],30],[["Screwdriver broken","Súng vít hỏng"],12]],co:0,
 people:[["Tuấn",["Assembly operator","Công nhân lắp ráp"],1],["Hoa",["Assembly operator","Công nhân lắp ráp"],1],["Mai",["Assembly operator","Công nhân lắp ráp"],1],["Dũng",["Team leader for 3 lines","Tổ trưởng 3 chuyền"],0]],
 wastes:[{k:"wa",t:["Hoa and Mai stand idle: the trays are full, but of black models. The line is running white.","Hoa và Mai đứng chờ: khay đầy nhưng là model đen, chuyền đang làm màu trắng."]},
  {k:"sk",hid:1,t:["Tuan once proposed a screw-feeding chute. Nobody ever asked him about it again.","Anh Tuấn từng đề xuất máng trượt cấp vít. Chưa ai hỏi lại anh ấy."]}],
 talk:{a:["\"We assemble whatever the speaker area sends us.\"","\"Bên lắp loa gửi gì tụi em lắp nấy.\""],arrow:"aPush"}},
{id:"sol",n:["Speaker fitting and soldering","Lắp loa và hàn dây"],sh:["Soldering","Hàn dây"],who:"Ngọc",whoR:["Ngoc, soldering operator","Chị Ngọc, lắp loa và hàn dây"],kind:"sol",
 tasks:["count","watch","log","people","waste","talk"],inv:{n:10,q:300,c:["rack","giá"],hid:9,hidT:["a rack in the repair area","1 giá ở khu sửa lỗi"]},
 ct:35,out:15,ev:["cold iron, waiting to heat","mỏ hàn nguội, chờ nóng"],
 log:[[["Wire change (model change)","Đổi dây (đổi model)"],15],[["Solder ran out","Thiếu thiếc"],14]],co:15,
 people:[["Ngọc",["Fitting and soldering","Lắp loa, hàn dây"],1],["Hùng",["Material handler for 4 areas","Cấp liệu cho 4 khu"],0]],
 wastes:[{k:"de",t:["A box of speaker units with cold solder joints waits to be re-soldered.","Một thùng cụm loa có mối hàn nguội đang chờ hàn lại."]},
  {k:"inv",t:["Ten racks of boards are stacked high; Ngoc digs through them to find the right model.","Mười giá bảng mạch chất cao; chị Ngọc phải lục tìm đúng model."]}],
 talk:{a:["\"Planning prints a daily schedule. I solder to it, even when assembly needs another model.\"","\"Kế hoạch in lịch ngày, em hàn theo lịch dù lắp ráp đang cần model khác.\""],arrow:"aDay"}},
{id:"smt",n:["SMT (board placement)","SMT (dán linh kiện bảng mạch)"],sh:["SMT","SMT"],who:"Phúc",whoR:["Phuc, SMT operator","Anh Phúc, vận hành SMT"],kind:"smt",
 tasks:["count","watch","log","people","waste","talk"],inv:{n:6,q:700,c:["box","thùng"],hid:-1},
 ct:20,out:14,ev:["feeder empty, reloading","feeder hết linh kiện, nạp lại"],
 log:[[["Model change","Đổi model"],60],[["Feeder jam","Kẹt feeder"],16]],co:60,
 people:[["Phúc",["SMT operator","Vận hành SMT"],1],["Khoa",["SMT operator","Vận hành SMT"],1],["Vy",["Process engineer, helps with model changes","Kỹ sư hỗ trợ đổi model"],0]],
 wastes:[{k:"tr",t:["Finished boards go up to the 2nd-floor store; three days later they come back down.","Bảng mạch xong chở lên kho tầng 2, ba ngày sau lại chở xuống."]}],
 talk:{a:["\"A model change takes 60 minutes, so each model runs for days. Planning sends us a weekly schedule.\"","\"Đổi model mất 60 phút nên mỗi model chạy vài ngày cho đỡ đổi. Kế hoạch gửi lịch tuần.\""],arrow:"aWeek"}},
{id:"gate",n:["Goods-in gate","Cổng nhận linh kiện"],sh:["Gate","Cổng"],who:"Minh",whoR:["Minh, production planning (by phone)","Anh Minh, kế hoạch sản xuất (qua điện thoại)"],kind:"gate",
 tasks:["gate","waste","talk"],
 gate:{rows:[[["Mon","Thứ Hai"],["Component truck, 3 suppliers","Xe linh kiện, 3 nhà cung cấp"]],[["Thu","Thứ Năm"],["Component truck, 3 suppliers","Xe linh kiện, 3 nhà cung cấp"]]],q:["How often do components arrive?","Linh kiện về bao nhiêu lần?"],opts:[["Every day","Mỗi ngày"],["2× a week","2 lần/tuần"],["Once a week","1 lần/tuần"]],a:1},
 wastes:[{k:"pr",t:["Every box is counted three times (guard, store, incoming QC) and written in three books.","Mỗi thùng bị bảo vệ, kho và IQC đếm 3 lần, ghi vào 3 cuốn sổ."]}],
 talk:{a:["\"I send suppliers an 8-week forecast and an order every week. The customer sends orders daily by EDI.\"","\"Anh gửi nhà cung cấp dự báo 8 tuần và đơn hàng mỗi tuần. Khách gửi đơn hằng ngày qua EDI.\""],
  opts:[["8-week forecast + weekly orders","Dự báo 8 tuần + đơn tuần"],["Kanban card each day","Thẻ kanban mỗi ngày"],["One order per production lot","Một đơn cho mỗi lô sản xuất"]],a:0}}
];
var GWCLK={count:5,watch:6,log:3,people:2,waste:2,talk:4,gate:3};

function gwNew(){var seed=(Date.now()^(Math.random()*1e9))>>>0,r=gwRng(seed),st={};
 GWS.forEach(function(s){var o={done:{},tries:{},f:0.9+r()*0.2};if(s.inv)o.q=Math.max(10,Math.round(s.inv.q*(0.9+r()*0.2)/10)*10);
  if(s.ct){o.ct=Math.round(s.ct*(0.9+r()*0.2));var c=[o.ct,o.ct-1,o.ct+1,o.ct],p=Math.floor(r()*5);c.splice(p,0,o.ct+s.out);o.cyc=c;o.outI=p}
  o.ws={};st[s.id]=o});
 GW={v:1,seed:seed,ph:"intro",pl:0,si:0,score:0,resp:100,min:0,st:st,b:{},esdT:0,prs:{},mb:0,mbT:{},eyeMiss:0,started:false};gwSave()}
function gwSave(){S.gw=GW;save()}
function gwLoad(){if(!GW&&S.gw&&S.gw.v===1)GW=S.gw;if(!GW)gwNew()}
function gwT(){var m=450+GW.min,h=Math.floor(m/60),mm=m%60;return (h<10?"0":"")+h+":"+(mm<10?"0":"")+mm}
function gwAdd(p){GW.score+=p;gwTop()}
function gwResp(d){GW.resp=Math.max(0,GW.resp+d);gwTop()}
function gwMsg(t,bad){var m=document.getElementById("gwmsg");if(!m)return;m.textContent=t;m.className="pfmsg on"+(bad?" gwbadm":"");clearTimeout(GWT.mt);GWT.mt=setTimeout(function(){m.classList.remove("on")},Math.max(2400,t.length*45))}
function gwS(){return GWS[GW.si]}
function gwO(){return GW.st[gwS().id]}
function gwCu(s,n){var v=gwV(s.inv.c);if(S.lang==="vi"||n===1)return v;return v==="box"?"boxes":v+"s"}
function gwInvQ(s){var o=GW.st[s.id];return s.inv.n*o.q}
function gwDays(s){return Math.round(gwInvQ(s)/600*10)/10}
function gwUp(s){var l=0;s.log.forEach(function(x){l+=x[1]});return (420-l)/420*100}

/* ---------- shell ---------- */
function gwOpen(){var st=document.getElementById("gstage");if(!st)return;gwLoad();gwStopW();
 st.innerHTML='<div class="pf gw"><div class="pftop"><div class="pfst" id="gwst"></div><div class="gwstat" id="gwstat"></div></div><div class="gwmain"><div class="card pfcard gwcard" id="gwcard"></div><div class="lbarea gwarea" id="gwarea"></div></div><div class="pfctl" id="gwctl"></div><div class="pfmsg" id="gwmsg"></div></div>';gwDraw()}
function gwDraw(){if(!document.getElementById("gwcard"))return;var r=document.querySelector(".pf.gw");if(r)r.classList.toggle("wide",["build","map","end"].indexOf(GW.ph)>=0);gwTop();gwCard();gwArea();gwCtl()}
function gwTop(){var e=document.getElementById("gwst");if(!e||!GW)return;
 var cur={intro:-1,plan:0,gemba:1,build:2,map:2,end:2}[GW.ph];
 e.innerHTML=["p1","p2","p3","p4","p5"].map(function(k,i){var cl=i>2?'gwsoon':i===cur?'on':i<cur?'dn':'';return '<span class="'+cl+'">'+(i+1)+' · '+gwL(k)+(i>2?' <i>('+gwL("soon")+')</i>':'')+'</span>'}).join("");
 var s=document.getElementById("gwstat");if(s)s.innerHTML=GW.ph==="intro"?'':'<span><i>'+gwL("clock")+'</i><b>'+gwT()+'</b></span><span><i>'+gwL("score")+'</i><b>'+GW.score+'</b></span><span class="'+(GW.resp<60?'lo':GW.resp<100?'md':'')+'"><i>'+gwL("resp")+'</i><b>'+GW.resp+'</b></span>'}
function gwCtl(){var c=document.getElementById("gwctl");if(!c)return;c.innerHTML=GW.ph==="intro"?'':'<span class="g5sp"></span><button class="btn ghost sm" data-gw="newg">'+gwL("newg")+'</button>'}
function gwArea(){var a=document.getElementById("gwarea");if(!a)return;var p=GW.ph;
 if(p==="intro")a.innerHTML=gwIntroArt();
 else if(p==="plan")a.innerHTML=gwPlanArea();
 else if(p==="gemba")a.innerHTML=gwScene()+'<div class="gwpanel" id="gwpanel">'+gwPanel()+'</div>';
 else if(p==="build")a.innerHTML=gwMapSvg(true)+'<div class="gwpanel" id="gwpanel">'+gwBuildPanel()+'</div>';
 else a.innerHTML=gwMapSvg(false)+(p==="end"?'<div class="gwpanel">'+gwEndPanel()+'</div>':'');
 if(p==="gemba"&&GWT.task==="watch")gwWatchPaint()}

/* ---------- intro ---------- */
function gwIntroArt(){var s='<svg class="gwsc" viewBox="0 0 900 300" role="img" aria-label="SóNon Electronics value stream">';
 s+='<rect x="0" y="236" width="900" height="64" fill="rgba(7,42,32,.6)"/>';
 var X=[110,250,390,530,670,800],L=GWS.slice().reverse();
 L.forEach(function(st,i){var x=X[i];s+='<rect x="'+(x-52)+'" y="120" width="104" height="70" rx="10" fill="#17614B" stroke="#5FE3A9" stroke-opacity=".5"/><text x="'+x+'" y="160" text-anchor="middle" font-size="14" font-weight="700" fill="#F3FBF7">'+gwE(gwV(st.sh))+'</text>';
  if(i<5)s+='<path d="M'+(x+56)+' 155h'+(X[i+1]-x-112)+'" stroke="#A7CDBE" stroke-width="2" stroke-dasharray="5 5"/><path d="M'+(X[i+1]-60)+' 149l6 6-6 6" fill="none" stroke="#A7CDBE" stroke-width="2"/>'});
 s+='<text x="450" y="70" text-anchor="middle" font-size="22" font-weight="800" fill="#5FE3A9">SL-10 · 13.200 / '+(S.lang==="vi"?"tháng":"month")+' · ~4 '+(S.lang==="vi"?"tuần":"weeks")+'</text>';
 s+='<path d="M800 220 C 600 270, 300 270, 110 220" fill="none" stroke="#F2C14E" stroke-width="2.5" stroke-dasharray="7 6"/><path d="M118 213l-10 7 12 4" fill="none" stroke="#F2C14E" stroke-width="2.5"/><text x="450" y="290" text-anchor="middle" font-size="14" font-weight="700" fill="#F2C14E">'+(S.lang==="vi"?"Bạn đi ngược dòng: kho xuất → cổng nhận linh kiện":"You walk upstream: shipping dock → goods-in gate")+'</text>';
 return s+'</svg>'}

/* ---------- card (left column) ---------- */
function gwCard(){var c=document.getElementById("gwcard"),p=GW.ph;if(!c)return;
 if(p==="intro"){var has=GW.started;c.innerHTML='<div><h3>'+gwL("introH")+'</h3><p>'+gwL("introP")+'</p><p class="gwq">'+gwL("introQ")+'</p></div><div class="g5btns"><button class="btn g5go" data-gw="start">'+LBPLAY+gwL(has?"resume":"start")+'</button>'+(has?'<button class="btn ghost" data-gw="newg">'+gwL("newg")+'</button>':'')+'</div>';return}
 if(p==="plan"){c.innerHTML='<div><h3>'+gwL("pl1H")+'</h3><ol class="gwchk">'+["qDem","qTakt","prH","esdH"].map(function(k,i){return '<li class="'+(i<GW.pl?'ok':i===GW.pl?'on':'')+'">'+gwL(k)+'</li>'}).join("")+'</ol></div>';return}
 if(p==="gemba"){var s=gwS(),o=gwO(),h='<div class="gwhd"><span class="gwk">'+gwL("stN",{n:GW.si+1})+'</span><h3>'+gwE(gwV(s.n))+'</h3></div><ul class="gwtl">';
  s.tasks.forEach(function(t){var d=o.done[t],on=GWT.task===t;h+='<li><button class="gwtb'+(d?' ok':'')+(on?' on':'')+'" data-gwt="'+t+'"><span class="gwck">'+(d?'✓':'')+'</span>'+gwE(gwL("t_"+t,{w:s.who}))+'</button></li>'});
  h+='</ul>';if(gwAll())h+='<p class="sup">'+gwL("allDone")+'</p>';
  h+=gwMini();c.innerHTML='<div>'+h+'</div>';return}
 if(p==="build"){c.innerHTML='<div><h3>'+gwL("mbH")+'</h3><p>'+gwL("mbP")+'</p>'+gwMini()+'</div>';return}
 if(p==="map"||p==="end"){c.innerHTML='<div><h3>'+gwL("mpH")+'</h3><p>'+gwL("mpP")+'</p></div>'+(p==="map"?'<div class="g5btns"><button class="btn g5go" data-gw="finish">'+gwL("cont")+'</button></div>':'');return}}
function gwMini(){var h='<div class="gwmini">';GWS.forEach(function(s,i){var d=GW.ph!=="gemba"||i<GW.si;h+='<span class="'+(d?'ok':i===GW.si&&GW.ph==="gemba"?'on':'')+'">'+gwE(gwV(s.sh))+'</span>'});return h+'</div>'}
function gwAll(){var s=gwS(),o=gwO();return s.tasks.every(function(t){return o.done[t]})}

/* ---------- Part 1 · Plan ---------- */
function gwInp(id,ph){return '<div class="gwin"><input id="'+id+'" inputmode="decimal" autocomplete="off" placeholder="'+(ph||"")+'"><button class="btn g5go sm" data-gw="chk" data-k="'+id+'">'+gwL("check")+'</button></div>'}
function gwPlanArea(){var k=GW.pl,h='<div class="gwplan">';
 if(k===0||k===1){h+='<div class="gwmail"><div class="gwmailh">✉ '+gwL("mailFrom")+'</div><p>'+gwL("mailBody")+'</p><p class="sup">'+gwL("cal")+'</p></div>';
  if(k===0)h+='<label class="gwlab">'+gwL("qDem")+'</label>'+gwInp("pDem","600?");
  else h+='<p class="gwok">✓ 13.200 ÷ 22 = 600</p><div class="gwmail gwshift"><p>'+gwL("shift")+'</p></div><label class="gwlab">'+gwL("qTakt")+'</label>'+gwInp("pTakt")}
 else if(k===2){h+='<p class="gwok">✓ '+gwL("taktOk")+'</p><h4>'+gwL("prH")+'</h4><p class="sup">'+gwL("prP")+'</p><div class="gwprs">';
  for(var i=1;i<=4;i++){var on=GW.prs[i];h+='<button class="gwpr'+(on?' on':'')+'" data-gwpr="'+i+'"><b>'+gwL("pr"+i)+'</b><span>'+(on?gwL("pr"+i+"d"):'?')+'</span></button>'}
  h+='</div>'+(Object.keys(GW.prs).length>=4?'<div class="gwrow"><button class="btn g5go" data-gw="plnext">'+gwL("next")+'</button></div>':'')}
 else{h+='<h4>'+gwL("esdH")+'</h4><p class="sup">'+gwL("esdP")+'</p><div class="gwesd">';GWT.esd=GWT.esd||{};
  [1,2,3,4,5,6,7].forEach(function(i){h+='<button class="gwei'+(GWT.esd[i]?' on':'')+'" data-gwe="'+i+'">'+gwEsdIc(i)+'<span>'+gwL("e"+i)+'</span></button>'});
  h+='</div><div class="gwrow"><button class="btn g5go" data-gw="esd">'+gwL("check")+'</button></div>'}
 return h+'</div>'}
function gwEsdIc(i){var c=["","#7CC6FE","#7CC6FE","#7CC6FE","#7CC6FE","#F2C14E","#C9A27A","#A7CDBE"][i],p=[
 "",'<path d="M10 8l6-3 6 3 3 6-3 1v14H10V15l-3-1z"/>','<path d="M7 20h10l2-6h5c2 0 3 2 3 4v4H7z"/>','<circle cx="16" cy="16" r="7" fill="none" stroke-width="3"/><path d="M23 16h5v8" fill="none" stroke-width="2"/>','<path d="M8 18c0-7 4-10 8-10s8 3 8 10z"/>',
 '<circle cx="14" cy="16" r="6"/><rect x="11" y="6" width="6" height="4"/><rect x="11" y="22" width="6" height="4"/><circle cx="25" cy="20" r="3" fill="none" stroke-width="2"/>','<path d="M9 8l7-2 7 2 3 7-3 1v13H9V16l-3-1z"/><path d="M12 12h8M12 16h8M12 20h8" stroke="#8a6c4c" stroke-width="1.5"/>','<rect x="11" y="5" width="11" height="22" rx="2"/><circle cx="16.5" cy="23" r="1.3" fill="#072A20"/>'][i];
 return '<svg viewBox="0 0 32 32" width="38" height="38" fill="'+c+'" stroke="'+c+'">'+p+'</svg>'}
function gwPlanChk(id){var el=document.getElementById(id);if(!el)return;var v=gwNum(el.value);if(v==null){el.focus();return}
 var key=id,tr=GW.st._t=GW.st._t||{};tr[key]=(tr[key]||0)+1;
 var A={pDem:[600,0],pTakt:[42,0.5]}[id],ok=Math.abs(v-A[0])<=A[1];
 if(ok){gwAdd(tr[key]===1?20:10);gwMsg(gwL(tr[key]===1?"ok1":"ok2"));GW.pl++;GW.min+=2;gwSave();gwDraw();return}
 if(tr[key]===1){gwMsg(gwL(id==="pDem"?"hDem":"hTakt"),1)}else{gwMsg(gwL("ans",{a:A[0]}),1);GW.pl++;GW.min+=2;gwSave();gwDraw()}}
function gwEsd(){var sel=GWT.esd||{},need=[1,2,3,4],trap=[5,6,7].filter(function(i){return sel[i]});GW.esdT++;
 if(trap.length){GW.min+=5;gwResp(-5);gwMsg(gwL("esdTrap",{x:trap.map(function(i){return gwL("e"+i)}).join(", ")}),1);gwSave();gwTop();return}
 if(need.some(function(i){return !sel[i]})){gwMsg(gwL("esdMiss"),1);return}
 if(GW.esdT===1){GW.b.esd=1;gwAdd(20)}gwMsg(gwL("esdOk"));GW.ph="gemba";GW.si=0;GWT.task=null;GW.min+=3;gwSave();gwDraw();gwFit()}

/* ---------- Part 2 · Gemba: the scene ---------- */
function gwHs(t,x,y,lab,done){return '<g class="gwhs'+(done?' ok':'')+(GWT.task===t?' on':'')+'" data-gwt="'+t+'" transform="translate('+x+','+y+')"><circle r="17" class="gwring"/><circle r="13" fill="'+(done?'#5FE3A9':'#F2C14E')+'"/><text y="5" text-anchor="middle" font-size="14" font-weight="800" fill="#072A20">'+(done?'✓':lab)+'</text></g>'}
function gwPerson(x,y,c,hair){return '<g transform="translate('+x+','+y+')"><circle cx="0" cy="-34" r="9" fill="#E9C9A4"/><path d="M-9.5 -36a9.5 9 0 0 1 19 0z" fill="'+(hair||'#2b2118')+'"/><rect x="-11" y="-24" width="22" height="26" rx="8" fill="'+(c||'#7CC6FE')+'"/><rect x="-9" y="2" width="7" height="18" rx="3" fill="#2f4a5a"/><rect x="2" y="2" width="7" height="18" rx="3" fill="#2f4a5a"/></g>'}
function gwCont(s,i,x,y,counted){var k=s.kind,col=counted?'#5FE3A9':'#C9A27A',lab=counted?GW.st[s.id].q:'',g='';
 if(k==="fg")g='<rect x="-26" y="-34" width="52" height="34" rx="3" fill="'+(counted?'#5FE3A9':'#D96A5B')+'"/><rect x="-28" y="0" width="56" height="7" fill="#8a6f4e"/>';
 else if(k==="smt")g='<rect x="-24" y="-30" width="48" height="30" rx="3" fill="'+col+'"/><path d="M-24 -18h48" stroke="rgba(0,0,0,.2)"/>';
 else if(k==="sol")g='<rect x="-18" y="-46" width="36" height="46" rx="2" fill="none" stroke="#8fa0a8" stroke-width="3"/>'+[0,1,2,3].map(function(j){return '<rect x="-15" y="'+(-42+j*11)+'" width="30" height="5" fill="'+(counted?'#5FE3A9':'#3FAE6B')+'"/>'}).join("");
 else g='<rect x="-24" y="-14" width="48" height="14" rx="2" fill="'+(counted?'#5FE3A9':'#7CC6FE')+'"/><rect x="-24" y="-24" width="48" height="10" rx="2" fill="'+(counted?'#5FE3A9':'#5A9ED6')+'" opacity=".8"/>';
 return '<g class="gwct'+(counted?' ok':'')+'" data-gwc="'+i+'" transform="translate('+x+','+y+')"><rect x="-28" y="-52" width="56" height="60" fill="#000" fill-opacity="0"/>'+g+(lab?'<text y="-'+(k==="sol"?52:k==="fg"?40:k==="smt"?36:30)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#F3FBF7">'+lab+'</text>':'')+'</g>'}
function gwTarp(s,x,y){var k=s.kind,p=k==="fg"?'<path d="M-30 6 Q-34 -40 0 -44 Q34 -40 30 6z" fill="#8FB8C9" opacity=".92"/><path d="M-20 -30 L18 -8M-24 -10L20 2" stroke="#fff" stroke-opacity=".5"/>':k==="asm"?'<rect x="-34" y="-46" width="68" height="40" rx="4" fill="#8fa0a8"/><rect x="-34" y="-8" width="68" height="6" fill="#6b7a80"/><circle cx="-26" cy="6" r="6" fill="#2f3d2f"/><circle cx="26" cy="6" r="6" fill="#2f3d2f"/>':'<rect x="-30" y="-56" width="60" height="58" rx="4" fill="#3a5a6a"/><text y="-22" text-anchor="middle" font-size="11" font-weight="700" fill="#F2C14E">'+(S.lang==="vi"?"SỬA LỖI":"REPAIR")+'</text>';
 return '<g class="gwtarp" data-gwh="1" transform="translate('+x+','+y+')">'+p+'</g>'}
function gwScene(){var s=gwS(),o=gwO(),k=s.kind,t=GWT.task,h='<div class="gwscw"><svg class="gwsc" viewBox="0 0 900 300" role="img" aria-label="'+gwE(gwV(s.n))+'">';
 h+='<defs><pattern id="gwfl" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(200,232,219,.07)"/></pattern></defs><rect width="900" height="300" fill="url(#gwfl)"/><rect y="250" width="900" height="50" fill="rgba(7,42,32,.55)"/>';
 /* equipment */
 if(k==="fg")h+='<rect x="560" y="60" width="300" height="160" rx="6" fill="#0E3B2E" stroke="#A7CDBE" stroke-opacity=".3"/><rect x="600" y="90" width="220" height="130" fill="#17614B"/><text x="710" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#A7CDBE">'+(S.lang==="vi"?"CỬA XUẤT · Container 16:00":"DOCK · Container 4 pm")+'</text>';
 else if(k==="test")h+='<rect x="560" y="170" width="240" height="12" rx="3" fill="#8a6f4e"/><rect x="570" y="182" width="8" height="68" fill="#6d573c"/><rect x="782" y="182" width="8" height="68" fill="#6d573c"/><rect x="600" y="120" width="70" height="50" rx="6" fill="#4b6372"/><circle cx="635" cy="145" r="14" fill="#2f3d2f"/><rect x="700" y="136" width="70" height="34" rx="3" fill="#C9A27A"/>';
 else if(k==="asm")h+='<rect x="430" y="170" width="430" height="12" rx="3" fill="#8a6f4e"/><rect x="440" y="182" width="8" height="68" fill="#6d573c"/><rect x="842" y="182" width="8" height="68" fill="#6d573c"/><rect x="430" y="160" width="430" height="10" fill="#2f3d2f"/>';
 else if(k==="sol")h+='<rect x="560" y="170" width="240" height="12" rx="3" fill="#8a6f4e"/><rect x="570" y="182" width="8" height="68" fill="#6d573c"/><rect x="782" y="182" width="8" height="68" fill="#6d573c"/><rect x="610" y="146" width="40" height="24" rx="4" fill="#4b6372"/><path d="M650 150l40-24" stroke="#d0d0d0" stroke-width="4" stroke-linecap="round"/><circle cx="692" cy="125" r="4" fill="#FF8A73"/>';
 else if(k==="smt")h+='<rect x="470" y="110" width="390" height="140" rx="10" fill="#56707f"/><rect x="490" y="128" width="160" height="60" rx="6" fill="#0E3B2E"/><text x="570" y="164" text-anchor="middle" font-size="16" font-weight="800" fill="#5FE3A9">SMT</text><rect x="670" y="128" width="170" height="60" rx="6" fill="#4b6372"/><rect x="470" y="200" width="390" height="10" fill="#2f3d2f"/>';
 else h+='<rect x="600" y="90" width="120" height="160" rx="6" fill="#4b6372"/><rect x="620" y="110" width="80" height="50" rx="4" fill="#A7CDBE" opacity=".5"/><rect x="740" y="150" width="140" height="80" rx="8" fill="#C9A27A"/><rect x="760" y="120" width="70" height="40" rx="6" fill="#C9A27A"/><circle cx="770" cy="236" r="12" fill="#2f3d2f"/><circle cx="850" cy="236" r="12" fill="#2f3d2f"/>';
 /* people */
 if(k==="asm"){h+=gwPerson(520,240,"#7CC6FE")+gwPerson(640,240,"#7CC6FE","#5a3b2a")+gwPerson(760,240,"#7CC6FE","#3b2a20")}
 else if(k==="smt"){h+=gwPerson(520,245,"#7CC6FE")+gwPerson(800,245,"#7CC6FE","#4a3020")}
 else if(k==="gate")h+=gwPerson(660,245,"#F2C14E","#777");
 else h+=gwPerson(k==="fg"?520:680,245,k==="fg"?"#F7A8C8":"#7CC6FE","#2b2118");
 /* containers */
 if(s.inv){var n=s.inv.n,cols=k==="sol"?5:k==="fg"?3:k==="smt"?3:5,sx=k==="sol"?46:k==="fg"?66:60,cnt=o.cnt||{};
  for(var i=0;i<n;i++){if(i===s.inv.hid)continue;var cx=60+(i%cols)*sx,cy=k==="sol"?(i<cols?150:240):(i<cols?245:(k==="fg"?190:200));h+=gwCont(s,i,cx,cy,cnt[i])}
  if(s.inv.hid>=0){var hx=k==="fg"?260:k==="asm"?380:360,hy=k==="sol"?245:245;h+=o.hidF?gwCont(s,s.inv.hid,hx,hy,cnt[s.inv.hid]):gwTarp(s,hx,hy)}}
 /* hotspots */
 var P={fg:{count:[130,120],waste:[300,150],talk:[520,170]},test:{count:[180,150],watch:[635,90],log:[740,100],people:[850,60],waste:[870,190],talk:[680,170]},
  asm:{count:[180,120],watch:[520,140],log:[860,120],people:[860,60],waste:[650,120],talk:[760,170],skill:[455,214]},
  sol:{count:[180,80],watch:[690,100],log:[760,150],people:[850,60],waste:[620,100],waste2:[300,150],talk:[680,170]},
  smt:{count:[120,150],watch:[570,96],log:[760,100],people:[850,60],waste:[400,130],talk:[520,170]},
  gate:{gate:[560,170],waste:[660,100],talk:[820,90]}}[k];
 s.tasks.forEach(function(tk){var p=P[tk];if(p)h+=gwHs(tk,p[0],p[1],{count:"#",watch:"⏱",log:"≡",people:"☺",waste:"⚠",talk:"…",gate:"≡"}[tk],o.done[tk])});
 if(P.waste2&&!o.ws.inv)h+=gwHs("waste",P.waste2[0],P.waste2[1],"⚠",false).replace('data-gwt="waste"','data-gwt="waste" data-gwx="1"');
 if(P.skill&&!o.ws.sk)h+='<g class="gwhs gwskill" data-gwt="waste" data-gwx="sk" transform="translate('+P.skill[0]+','+P.skill[1]+')"><circle r="9" fill="#F2C14E" opacity=".55"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#072A20">⚠</text></g>';
 return h+'</svg></div>'}

/* ---------- task panels ---------- */
function gwPanel(){var s=gwS(),o=gwO(),t=GWT.task;
 if(!t){if(gwAll())return gwDataBox(true);return '<p class="sup gwhint">'+gwL("tapScene")+'</p>'}
 return ({count:gwPCount,watch:gwPWatch,log:gwPLog,people:gwPPeople,waste:gwPWaste,talk:gwPTalk,gate:gwPGate})[t](s,o)}
function gwRefresh(){var a=document.getElementById("gwarea");if(a&&GW.ph==="gemba"){a.innerHTML=gwScene()+'<div class="gwpanel" id="gwpanel">'+gwPanel()+'</div>';if(GWT.task==="watch")gwWatchPaint()}gwCard();gwTop()}
function gwDone(t,clk){var o=gwO();o.done[t]=1;GW.min+=GWCLK[t]||2;GWT.task=null;gwSave();
 /* auto-open next undone task */
 var s=gwS(),nx=s.tasks.filter(function(x){return !o.done[x]})[0];GWT.task=nx||null;gwRefresh()}
function gwTry(key){var o=gwO();o.tries[key]=(o.tries[key]||0)+1;return o.tries[key]}
/* count */
function gwPCount(s,o){var c=o.cnt||{},n=0;Object.keys(c).forEach(function(k){if(c[k])n++});var cu=gwCu(s,n),q=n*o.q;
 if(o.done.count)return '<p class="gwok">✓ '+gwL("cntN",{n:s.inv.n,c:gwCu(s,2),q:gwN(gwInvQ(s))})+' · '+gwN(gwDays(s),1)+' '+gwL("d")+'</p>';
 var h='<h4>'+gwL("t_count")+'</h4>';
 if(!o.cntOk)h+='<p class="sup">'+gwL("cntP",{c:gwCu(s,1)})+'</p><p class="gwbig">'+gwL("cntN",{n:n,c:cu,q:gwN(q)})+'</p><div class="gwrow"><button class="btn g5go sm" data-gw="cntdone">'+gwL("cntDone")+'</button></div>';
 else h+='<p class="gwbig">'+gwL("cntN",{n:n,c:cu,q:gwN(q)})+'</p><label class="gwlab">'+gwL("qDays",{q:gwN(q)})+'</label>'+gwInp("gDays");
 return h}
function gwCountTap(i){var o=gwO();if(GWT.task!=="count"||o.cntOk)return;o.cnt=o.cnt||{};o.cnt[i]=!o.cnt[i];gwRefresh()}
function gwHidTap(){var s=gwS(),o=gwO();if(o.hidF)return;o.hidF=1;GW.hidN=(GW.hidN||0)+1;gwAdd(15);gwMsg(gwL("cntHid",{t:gwV(s.inv.hidT)}));if(GW.hidN>=3)GW.b.hid=1;GWT.task="count";gwSave();gwRefresh()}
function gwCntDone(){var s=gwS(),o=gwO(),c=o.cnt||{},n=0;for(var i=0;i<s.inv.n;i++)if(c[i])n++;
 if(n<s.inv.n){gwMsg(gwL("cntMiss"),1);return}o.cntOk=1;gwRefresh();setTimeout(function(){var e=document.getElementById("gDays");if(e)e.focus()},50)}
function gwChkDays(v){var s=gwS(),a=gwDays(s),tr=gwTry("days");
 if(Math.abs(v-a)<=0.051){gwAdd(tr===1?20:10);gwMsg(gwL(tr===1?"ok1":"ok2"));gwDone("count");return}
 if(tr===1)gwMsg(gwL("hDays"),1);else{gwMsg(gwL("ans",{a:gwN(a,1)}),1);gwDone("count")}}
/* watch */
var GWSC=70;
function gwPWatch(s,o){if(o.done.watch)return '<p class="gwok">✓ '+gwL("wRes",{t:o.ct})+'</p>';
 var w=GWT.w,h='<h4>'+gwL("t_watch")+'</h4>';
 if(!w){h+='<p class="sup">'+gwL("wP")+'</p><div class="gwrow"><button class="btn g5go sm" data-gw="wgo">'+LBPLAY+gwL("wGo")+'</button></div>';return h}
 if(!w.fin){h+='<div class="gwsw"><div class="gwswt"><b id="gwswc">0.0</b> s<span id="gwswn"></span></div><div class="gwbar"><i id="gwbar"></i></div><div class="gwev" id="gwev"></div><button class="btn g5go gwlap" data-gw="lap">'+gwL("lap")+'</button><div class="gwlaps" id="gwlaps"></div></div>';return h}
 h+='<p>'+gwL("wPick")+'</p><div class="gwopts">'+o.cyc.map(function(v,i){var j=w.marks[i]||"";return '<button class="gwopt" data-gwcy="'+i+'"><b>'+v+' s</b><small>'+(j?gwL("w"+j):"")+'</small></button>'}).join("")+'</div>';return h}
function gwWatchGo(){var o=gwO();GWT.w={i:0,t0:performance.now(),marks:[],judged:[],fin:false,ends:[]};var t=0;o.cyc.forEach(function(c){t+=c*GWSC;GWT.w.ends.push(t)});gwRefresh();
 var loop=function(){var w=GWT.w;if(!w||w.fin)return;var el=document.getElementById("gwbar");if(!el){gwStopW();return}
  var now=performance.now()-w.t0;
  for(var j=0;j<w.ends.length;j++){if(!w.judged[j]&&now>w.ends[j]+600){w.judged[j]=1;w.marks[j]="Miss";gwLapShow(j)}}
  if(now>w.ends[w.ends.length-1]+650){w.fin=true;gwWatchEnd();return}
  gwWatchPaint();GWT.raf=requestAnimationFrame(loop)};GWT.raf=requestAnimationFrame(loop)}
function gwWatchPaint(){var w=GWT.w,o=gwO();if(!w||w.fin)return;var now=performance.now()-w.t0,i=0;while(i<w.ends.length-1&&now>w.ends[i])i++;
 var st=i?w.ends[i-1]:0,dur=w.ends[i]-st,f=Math.min(1,(now-st)/dur),b=document.getElementById("gwbar"),c=document.getElementById("gwswc"),n=document.getElementById("gwswn"),e=document.getElementById("gwev");
 if(b)b.style.width=(f*100)+"%";if(c)c.textContent=gwN(Math.min(dur,now-st)/GWSC,1);if(n)n.textContent=" · "+(S.lang==="vi"?"chu kỳ ":"cycle ")+(i+1)+"/5";
 if(e){var ev=i===o.outI&&f>0.35;e.textContent=ev?"⚠ "+gwV(gwS().ev):"";e.className="gwev"+(ev?" on":"")}}
function gwLap(){var w=GWT.w;if(!w||w.fin)return;var now=performance.now()-w.t0,best=-1,bd=1e9;
 w.ends.forEach(function(t,j){if(w.judged[j])return;var d=now-t;if(d>=-450&&d<=600&&Math.abs(d)<bd){bd=Math.abs(d);best=j}});
 if(best<0){gwMsg(S.lang==="vi"?"Sớm quá: chờ sản phẩm rơi vào khay.":"Too early: wait for the piece to drop into the tray.",1);return}
 w.judged[best]=1;var m=bd<=160?"Perf":bd<=400?"Good":"Miss";w.marks[best]=m;if(m==="Perf")gwAdd(10);else if(m==="Good")gwAdd(5);gwLapShow(best)}
function gwLapShow(j){var w=GWT.w,o=gwO(),e=document.getElementById("gwlaps");if(!e)return;var m=w.marks[j];e.insertAdjacentHTML("beforeend",'<span class="gwlp '+m+'">'+o.cyc[j]+' s · '+gwL("w"+m)+'</span>')}
function gwWatchEnd(){gwStopW();GWT.w.fin=true;gwRefresh()}
function gwStopW(){if(GWT.raf){cancelAnimationFrame(GWT.raf);GWT.raf=null}}
function gwCyPick(i){var s=gwS(),o=gwO(),v=o.cyc[i],tr=gwTry("cyc");
 if(i===o.outI){gwMsg(gwL("wOut",{e:gwV(s.ev)}),1)}
 else if(v===o.ct){gwAdd(tr===1?20:10);if(tr>1)GW.eyeMiss=1;gwMsg(gwL("wRes",{t:o.ct}));GWT.w=null;GW.eyeN=(GW.eyeN||0)+1;if(GW.eyeN>=4&&!GW.eyeMiss)GW.b.eye=1;gwDone("watch");return}
 else gwMsg(gwL("wNear"),1);
 if(tr>=2){GW.eyeMiss=1;gwMsg(gwL("ans",{a:o.ct+" s"}),1);GWT.w=null;GW.eyeN=(GW.eyeN||0)+1;gwDone("watch")}}
/* log */
function gwPLog(s,o){var lost=0;s.log.forEach(function(x){lost+=x[1]});
 if(o.done.log)return '<p class="gwok">✓ '+gwL("dbUp")+' '+gwN(gwUp(s),0)+'% · '+gwL("dbCO")+' '+s.co+' '+gwL("lgMin")+'</p>';
 var h='<h4>'+gwL("t_log")+'</h4><p class="sup">'+gwL("lgP")+'</p><table class="gwlog"><tbody>'+s.log.map(function(x){return '<tr><td>'+gwE(gwV(x[0]))+'</td><td>'+x[1]+' '+gwL("lgMin")+'</td></tr>'}).join("")+'</tbody></table>';
 if(!o.upOk)h+='<label class="gwlab">'+gwL("qUp")+'</label>'+gwInp("gUp","%");else h+='<p class="gwok">✓ '+gwL("dbUp")+' '+gwN(gwUp(s),0)+'%</p><label class="gwlab">'+gwL("qCo")+'</label>'+gwInp("gCo");
 return h}
function gwChkUp(v){var s=gwS(),o=gwO(),a=gwUp(s),tr=gwTry("up");
 if(Math.abs(v-a)<=1.01){gwAdd(tr===1?20:10);gwMsg(gwL(tr===1?"ok1":"ok2"));o.upOk=1;gwRefresh();return}
 if(tr===1)gwMsg(gwL("hUp"),1);else{gwMsg(gwL("ans",{a:gwN(a,1)+"%"}),1);o.upOk=1;gwRefresh()}}
function gwChkCo(v){var s=gwS(),tr=gwTry("co");
 if(Math.abs(v-s.co)<0.5){gwAdd(tr===1?20:10);gwMsg(gwL(tr===1?"ok1":"ok2"));gwDone("log");return}
 if(tr===1)gwMsg(gwL("hCo"),1);else{gwMsg(gwL("ans",{a:s.co+" "+gwL("lgMin")}),1);gwDone("log")}}
/* people */
function gwPPeople(s,o){var n=s.people.filter(function(p){return p[2]}).length;
 if(o.done.people)return '<p class="gwok">✓ '+gwL("ppOk",{n:n})+'</p>';
 var sel=o.pp||{},h='<h4>'+gwL("t_people")+'</h4><p class="sup">'+gwL("ppP")+'</p><div class="gwpp">';
 s.people.forEach(function(p,i){h+='<button class="gwpc'+(sel[i]?' on':'')+'" data-gwp="'+i+'"><span class="gwav">'+gwE(p[0].charAt(0))+'</span><b>'+gwE(p[0])+'</b><small>'+gwE(gwV(p[1]))+'</small></button>'});
 return h+'</div><div class="gwrow"><button class="btn g5go sm" data-gw="ppchk">'+gwL("check")+'</button></div>'}
function gwPpChk(){var s=gwS(),o=gwO(),sel=o.pp||{},ok=s.people.every(function(p,i){return !!sel[i]===!!p[2]}),tr=gwTry("pp");
 if(ok){gwAdd(tr===1?20:10);gwMsg(gwL("ppOk",{n:s.people.filter(function(p){return p[2]}).length}));gwDone("people");return}
 if(tr===1)gwMsg(gwL("ppBad"),1);else{o.pp={};s.people.forEach(function(p,i){if(p[2])o.pp[i]=1});gwMsg(gwL("ppBad"),1);gwDone("people")}}
/* waste */
function gwPWaste(s,o){var x=GWT.wx,w=null;
 if(x==="sk")w=s.wastes.filter(function(q){return q.k==="sk"})[0];else if(x==="1")w=s.wastes.filter(function(q){return q.k==="inv"})[0];else w=s.wastes.filter(function(q){return !q.hid&&q.k!=="inv"})[0];
 if(!w)return '';if(o.ws[w.k])return '<p class="gwok">✓ '+gwV(GWW[w.k])+'</p>';
 GWT.wk=w.k;return '<h4>⚠ '+gwL("t_waste")+'</h4><p class="gwsit">'+gwE(gwV(w.t))+'</p><p class="sup">'+gwL("wsP")+'</p><div class="gwopts gw8">'+GWWK.map(function(k){return '<button class="gwopt" data-gww="'+k+'">'+gwE(gwV(GWW[k]))+'</button>'}).join("")+'</div>'}
function gwWastePick(k){var s=gwS(),o=gwO(),a=GWT.wk,tr=gwTry("w_"+a);
 if(k===a){o.ws[a]=1;gwAdd(tr===1?15:8);GW.wf=GW.wf||{};GW.wf[a]=1;gwMsg(gwL("ok1")+" "+gwV(GWW[a])+".");if(Object.keys(GW.wf).length>=8)GW.b.waste=1;
  var main=s.wastes.filter(function(q){return !q.hid&&q.k!=="inv"})[0];if(main&&a===main.k)gwDone("waste");else{GWT.task=null;GWT.wx=null;gwSave();gwRefresh()}return}
 gwMsg(gwL("wsBad"),1)}
/* talk */
function gwPTalk(s,o){var tk=o.tk||(o.tk={st:0}),w=s.who,h='<h4>'+gwL("t_talk",{w:w})+'</h4><p class="sup gwwho">'+gwE(gwV(s.whoR))+'</p>';
 if(o.done.talk)return '<p class="gwok">✓ '+gwE(gwV(s.talk.a))+'</p>';
 if(tk.st===0){tk.oo=tk.oo||shuffle(["o1","o2","o3"]);h+='<p>'+gwL("tkP1")+'</p><div class="gwopts gwsay">'+tk.oo.map(function(k){return '<button class="gwopt" data-gwk="'+k+'">'+gwL(k)+'</button>'}).join("")+'</div>'}
 else if(tk.st===1){tk.qq=tk.qq||shuffle(["q1","q2","q3"]);h+='<p class="gwbub">'+(S.lang==="vi"?"\"Được chứ, em cứ xem.\"":"\"Sure, go ahead.\"")+'</p><p>'+gwL("tkP2")+'</p><div class="gwopts gwsay">'+tk.qq.map(function(k){return '<button class="gwopt" data-gwk="'+k+'">'+gwL(k)+'</button>'}).join("")+'</div>'}
 else{var curt=GW.resp<60;h+='<p class="gwbub">'+(curt?gwL("tkCurt",{w:w}):gwE(gwV(s.talk.a)))+'</p><p>'+(s.talk.opts?gwL("tkPg"):gwL("tkP3"))+'</p>';
  var opts=s.talk.opts?s.talk.opts.map(function(x,i){return ['t'+i,gwV(x)]}):["aDay","aWeek","aKan","aPush"].map(function(k){return [k,gwL(k)]});
  h+='<div class="gwopts">'+opts.map(function(x){return '<button class="gwopt" data-gwa="'+x[0]+'">'+gwE(x[1])+'</button>'}).join("")+'</div>'}
 return h}
function gwTalkPick(k){var s=gwS(),o=gwO(),tk=o.tk;
 if(tk.st===0){if(k==="o1"){tk.st=1;gwAdd(10)}else{gwResp(-10);gwMsg(gwL("tkCold",{w:s.who}),1)}gwSave();gwRefresh();return}
 if(tk.st===1){if(k==="q1"){tk.st=2;gwAdd(10)}else{gwResp(-10);gwMsg(gwL("tkCold",{w:s.who}),1)}gwSave();gwRefresh();return}}
function gwArrowPick(k){var s=gwS(),tr=gwTry("arr"),ok=s.talk.opts?k==="t"+s.talk.a:k===s.talk.arrow;
 if(ok){gwAdd(tr===1?20:10);gwMsg(gwL(tr===1?"ok1":"ok2"));gwDone("talk");return}
 if(tr===1)gwMsg(gwL("aBad",{w:s.who}),1);else{gwMsg(gwL("ans",{a:s.talk.opts?gwV(s.talk.opts[s.talk.a]):gwL(s.talk.arrow)}),1);gwDone("talk")}}
/* gate book */
function gwPGate(s,o){var g=s.gate;if(o.done.gate)return '<p class="gwok">✓ '+gwV(g.opts[g.a])+'</p>';
 return '<h4>'+gwL("t_gate")+'</h4><table class="gwlog"><tbody>'+g.rows.map(function(r){return '<tr><td>'+gwE(gwV(r[0]))+'</td><td>'+gwE(gwV(r[1]))+'</td></tr>'}).join("")+'</tbody></table><p>'+gwE(gwV(g.q))+'</p><div class="gwopts">'+g.opts.map(function(x,i){return '<button class="gwopt" data-gwg="'+i+'">'+gwE(gwV(x))+'</button>'}).join("")+'</div>'}
function gwGatePick(i){var s=gwS(),tr=gwTry("gate");if(i===s.gate.a){gwAdd(tr===1?20:10);gwMsg(gwL(tr===1?"ok1":"ok2"));gwDone("gate");return}
 if(tr===1)gwMsg(S.lang==="vi"?"Đếm lại số dòng xe linh kiện trong sổ.":"Count the component trucks in the book again.",1);else{gwMsg(gwL("ans",{a:gwV(s.gate.opts[s.gate.a])}),1);gwDone("gate")}}

/* ---------- data box + next station ---------- */
function gwBoxData(s){var o=GW.st[s.id],r=[];
 if(s.ct)r.push([gwL("dbCT"),o.ct+" s"],[gwL("dbCO"),s.co+" "+gwL("lgMin")],[gwL("dbUp"),gwN(gwUp(s),0)+"%"],[gwL("dbOp"),s.people.filter(function(p){return p[2]}).length]);
 if(s.inv)r.push([gwL("dbInv"),gwN(gwInvQ(s))+" "+gwL("pcs")+" · "+gwN(gwDays(s),1)+" "+gwL("d")]);
 if(s.talk&&s.talk.arrow)r.push([gwL("dbSig"),gwL(s.talk.arrow)]);
 if(s.id==="fg")r.push([gwL("dbShip"),gwL("x1")]);if(s.id==="gate")r.push([gwL("dbDel"),gwL("x2")],[gwL("plan"),gwL("fcst")]);
 return r}
function gwDataBox(btn){var s=gwS(),h='<div class="gwdb"><div class="gwdbh">'+gwL("dbH")+' · '+gwE(gwV(s.sh))+'</div><table><tbody>'+gwBoxData(s).map(function(r){return '<tr><td>'+gwE(r[0])+'</td><td><b>'+gwE(String(r[1]))+'</b></td></tr>'}).join("")+'</tbody></table></div>';
 if(btn){h+='<div class="gwrow"><button class="btn g5go" data-gw="nextst">'+(GW.si<5?gwL("nextSt"):gwL("mapBtn"))+'</button></div>'}
 return h}
function gwNextSt(){GW.min+=4;GWT.task=null;GWT.wx=null;if(GW.si===2&&!(GW.wf&&GW.wf.sk)){gwMsg(gwL("skillHint"))}
 if(GW.si<5){GW.si++;gwSave();gwDraw();gwFit();return}
 GW.ph="build";GW.mb=0;gwSave();gwDraw();gwFit()}

/* ---------- map building + current-state map ---------- */
var GWSYM={fac:["External source (customer / supplier)","Nguồn bên ngoài (khách hàng / nhà cung cấp)"],ctl:["Production control","Bộ phận điều độ (kế hoạch)"],eli:["Electronic information","Thông tin điện tử"],mi:["Manual information","Thông tin thủ công (giấy)"],trk:["Truck shipment","Xe tải vận chuyển"],tri:["Inventory","Tồn kho"],pb:["Process box","Hộp công đoạn"],db:["Data box","Hộp dữ liệu"],push:["Push arrow","Mũi tên đẩy"],tl:["Timeline","Đường thời gian"]};
var GWSYK=["fac","ctl","eli","mi","trk","tri","pb","db","push","tl"];
var GWMB=[["fac",["The customer: Hokuto Audio","Khách hàng: Hokuto Audio"]],["fac",["The component suppliers","Các nhà cung cấp linh kiện"]],["ctl",["Who decides the production schedules?","Ai quyết định lịch sản xuất?"]],["eli",["Daily orders sent by EDI","Đơn hằng ngày gửi qua EDI"]],["mi",["Weekly paper schedule to SMT","Lịch tuần in giấy gửi SMT"]],["trk",["The container to Cat Lai port","Container ra cảng Cát Lái"]],["tri",["Boards waiting between SMT and soldering","Bảng mạch chờ giữa SMT và hàn"]],["pb",["Final assembly","Công đoạn lắp ráp"]],["db",["C/T, C/O, uptime, operators","C/T, C/O, uptime, số người"]],["push",["Units pushed from test to the shipping dock","Hàng bị đẩy từ test sang kho xuất"]],["tl",["Days waiting vs seconds worked","Số ngày chờ và số giây gia công"]]];
var GWMBP=[[1105,62],[95,62],[600,58],[930,50],[380,120],[1144,174],[382,312],[750,209],[750,285],[1037,208],[600,420]];
function gwSymIc(k,w){w=w||40;var c="#5FE3A9",p={
 fac:'<path d="M4 34V16l9 6v-6l9 6v-6l9 6V8h5v26z" fill="none" stroke="'+c+'" stroke-width="2.4"/>',
 ctl:'<rect x="5" y="9" width="30" height="20" rx="2" fill="none" stroke="'+c+'" stroke-width="2.4"/><path d="M10 16h20M10 22h14" stroke="'+c+'" stroke-width="2"/>',
 eli:'<path d="M4 30l10-12 6 6 12-14" fill="none" stroke="'+c+'" stroke-width="2.4"/><path d="M27 8l7 0-1 7" fill="none" stroke="'+c+'" stroke-width="2.4"/>',
 mi:'<path d="M4 20h26" stroke="'+c+'" stroke-width="2.4"/><path d="M28 14l7 6-7 6" fill="none" stroke="'+c+'" stroke-width="2.4"/>',
 trk:'<rect x="3" y="12" width="20" height="14" fill="none" stroke="'+c+'" stroke-width="2.2"/><path d="M23 16h7l5 5v5H23z" fill="none" stroke="'+c+'" stroke-width="2.2"/><circle cx="10" cy="29" r="3" fill="'+c+'"/><circle cx="29" cy="29" r="3" fill="'+c+'"/>',
 tri:'<path d="M20 5L36 33H4z" fill="none" stroke="#F2C14E" stroke-width="2.4"/><text x="20" y="29" text-anchor="middle" font-size="14" font-weight="800" fill="#F2C14E">I</text>',
 pb:'<rect x="4" y="8" width="32" height="24" rx="2" fill="none" stroke="'+c+'" stroke-width="2.4"/><path d="M4 15h32" stroke="'+c+'" stroke-width="2"/>',
 db:'<rect x="6" y="4" width="28" height="32" fill="none" stroke="'+c+'" stroke-width="2.2"/><path d="M6 12h28M6 20h28M6 28h28" stroke="'+c+'" stroke-width="1.6"/>',
 push:'<path d="M3 20h27" stroke="'+c+'" stroke-width="7" stroke-dasharray="4 3"/><path d="M28 11l9 9-9 9z" fill="'+c+'"/>',
 tl:'<path d="M2 14h10v12h10V14h10v12h6" fill="none" stroke="'+c+'" stroke-width="2.4"/>'}[k];
 return '<svg viewBox="0 0 40 40" width="'+w+'" height="'+w+'">'+p+'</svg>'}
function gwBuildPanel(){var i=GW.mb,t=GWMB.length;if(i>=t)return '';
 return '<p class="gwbig">'+gwL("mbN",{n:i+1,t:t,q:gwV(GWMB[i][1])})+'</p><div class="gwsym">'+GWSYK.map(function(k){return '<button class="gwsb" data-gwsy="'+k+'">'+gwSymIc(k,34)+'<span>'+gwE(gwV(GWSYM[k]))+'</span></button>'}).join("")+'</div>'}
function gwSymPick(k){var i=GW.mb,a=GWMB[i][0],tr=(GW.mbT[i]=(GW.mbT[i]||0)+1);
 if(k!==a){gwMsg(gwL("mbBad",{m:gwV(GWSYM[k])}),1);if(tr<3)return;gwMsg(gwL("ans",{a:gwV(GWSYM[a])}),1)}
 else{gwAdd(tr===1?10:5)}
 GW.mb++;if(GW.mb>=GWMB.length){GW.ph="map";GW.min+=10;gwMsg(S.lang==="vi"?"Bản đồ hiện trạng đã đầy đủ!":"The current-state map is complete!")}gwSave();gwDraw()}
function gwMapSvg(build){var L=S.lang==="vi",T=function(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"middle")+'" font-size="'+(o.s||13)+'" font-weight="'+(o.w||600)+'" fill="'+(o.c||"#F3FBF7")+'">'+gwE(t)+'</text>'};
 var placed=function(n){return !build||GW.mb>n},hi=function(n){return build&&GW.mb===n},s='<div class="gwscw"><svg class="gwmap" viewBox="0 0 1200 500" role="img" aria-label="'+gwE(gwL("mpH"))+'">';
 var slot=function(n,inner){var p=GWMBP[n];if(placed(n))return inner;return '<g class="gwslot'+(hi(n)?' on':'')+'"><rect x="'+(p[0]-34)+'" y="'+(p[1]-24)+'" width="68" height="48" rx="8"/><text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle" font-size="18" font-weight="800">'+(n+1)+'</text></g>'};
 var fac=function(x,y,lab,sub){return '<path d="M'+(x-60)+' '+(y+28)+'V'+(y-6)+'l20 12v-12l20 12v-12l20 12v-24h10v40z" fill="#17614B" stroke="#5FE3A9" stroke-width="2"/>'+T(x,y+46,lab,{s:12,w:700})+(sub?T(x,y+62,sub,{s:12,c:"#A7CDBE"}):'')};
 /* customer, supplier, planning */
 s+=slot(0,fac(1105,52,gwL("cust"),gwL("demand")+" · "+gwL("takt")));
 s+=slot(1,fac(95,52,gwL("supp")));
 s+=slot(2,'<rect x="520" y="30" width="160" height="56" rx="4" fill="#17614B" stroke="#5FE3A9" stroke-width="2"/>'+T(600,54,gwL("plan"),{s:12,w:700})+T(600,72,"MRP",{s:12,c:"#A7CDBE"}));
 s+=slot(3,'<path d="M1046 58 H965 l-10 -9 v18 l-10 -9 H800" fill="none" stroke="#5FE3A9" stroke-width="2"/><path d="M790 58l10-6v12z" fill="#5FE3A9"/>'+T(925,42,gwL("edi"),{s:11,c:"#A7CDBE"}));
 s+='<path d="M520 58 H160" stroke="#5FE3A9" stroke-width="2"/><path d="M160 58l10-6v12z" fill="#5FE3A9"/>'+T(340,50,gwL("fcst"),{s:11,c:"#A7CDBE"});
 s+=slot(4,'<path d="M560 86 V 120 H 262 V 180" fill="none" stroke="#5FE3A9" stroke-width="2"/><path d="M262 180l-6-10h12z" fill="#5FE3A9"/>'+T(380,114,gwL("wk"),{s:11,c:"#A7CDBE"}));
 s+='<path d="M600 86 V 140 H 502 V 180" fill="none" stroke="#5FE3A9" stroke-width="2"/><path d="M502 180l-6-10h12z" fill="#5FE3A9"/>'+T(540,134,gwL("dly"),{s:11,c:"#A7CDBE"});
 s+='<path d="M640 86 V 150 H 1080 V 180" fill="none" stroke="#5FE3A9" stroke-width="2"/><path d="M1080 180l-6-10h12z" fill="#5FE3A9"/>'+T(860,144,gwL("dly"),{s:11,c:"#A7CDBE"});
 /* trucks */
 s+='<g transform="translate(60,150)">'+gwSymIc("trk",44)+'</g>'+T(82,206,gwL("x2"),{s:11,c:"#A7CDBE"});
 s+=slot(5,'<g transform="translate(1122,150)">'+gwSymIc("trk",44)+'</g>'+T(1144,206,gwL("x1"),{s:11,c:"#A7CDBE"}));
 /* processes left→right: smt, sol, asm, test ; inventories raw, after smt, before asm, before test, fg */
 var PR=[["smt",262],["sol",502],["asm",750],["test",958]],IV=[["smt",160],["sol",382],["asm",628],["test",862],["fg",1090]];
 PR.forEach(function(x){var st=GWS.filter(function(q){return q.id===x[0]})[0],o=GW.st[x[0]],cx=x[1],isA=x[0]==="asm";
  var box='<rect x="'+(cx-62)+'" y="186" width="124" height="46" rx="3" fill="#17614B" stroke="#5FE3A9" stroke-width="2"/>'+T(cx,214,gwV(st.sh),{s:13,w:700});
  s+=isA?slot(7,box):box;
  var dbx='<rect x="'+(cx-62)+'" y="236" width="124" height="98" fill="rgba(7,42,32,.7)" stroke="#A7CDBE" stroke-opacity=".5"/>'+[["C/T",o.ct+" s"],["C/O",st.co+" "+(L?"ph":"min")],["Uptime",gwN(gwUp(st),0)+"%"],[L?"Người":"Ops",st.people.filter(function(p){return p[2]}).length]].map(function(r,j){return T(cx-54,256+j*22,r[0],{a:"start",s:12,c:"#A7CDBE"})+T(cx+54,256+j*22,String(r[1]),{a:"end",s:12,w:700})}).join("");
  s+=isA?slot(8,dbx):dbx});
 IV.forEach(function(x,j){var st=GWS.filter(function(q){return q.id===x[0]})[0],cx=x[1],d=gwDays(st);
  var tri='<path d="M'+cx+' 278l22 38h-44z" fill="rgba(242,193,78,.18)" stroke="#F2C14E" stroke-width="2"/>'+T(cx,310,"I",{s:13,w:800,c:"#F2C14E"})+T(cx,334,gwN(gwInvQ(st)),{s:11,c:"#F2C14E"})+T(cx,350,gwN(d,1)+" "+gwL("d"),{s:12,w:700,c:"#F2C14E"});
  s+=j===1?slot(6,tri):tri});
 /* push arrows */
 [[324,440],[564,688],[812,896]].forEach(function(a){s+='<path d="M'+a[0]+' 208H'+(a[1]-8)+'" stroke="#A7CDBE" stroke-width="7" stroke-dasharray="5 4"/><path d="M'+(a[1]-10)+' 200l10 8-10 8z" fill="#A7CDBE"/>'});
 s+=slot(9,'<path d="M1020 208H1054" stroke="#A7CDBE" stroke-width="7" stroke-dasharray="5 4"/><path d="M1052 200l10 8-10 8z" fill="#A7CDBE"/>');
 /* timeline */
 var tl='',xs=[160,262,382,502,628,750,862,958,1090],up=true;tl+='<path d="M120 400';
 xs.forEach(function(x,j){tl+=' H'+(x+(j<xs.length-1?(xs[j+1]-x)/2:40))+' V'+(j%2?400:430)});tl+='" fill="none" stroke="#5FE3A9" stroke-width="2"/>';
 IV.forEach(function(x){var st=GWS.filter(function(q){return q.id===x[0]})[0];tl+=T(x[1],394,gwN(gwDays(st),1)+" "+gwL("d"),{s:12,w:700,c:"#F2C14E"})});
 PR.forEach(function(x){tl+=T(x[1],450,GW.st[x[0]].ct+" s",{s:12,w:700})});
 tl+='<rect x="1030" y="440" width="160" height="54" rx="4" fill="rgba(7,42,32,.85)" stroke="#5FE3A9"/>'+T(1110,462,gwL("leadQ"),{s:12,w:700,c:"#F2C14E"})+T(1110,484,gwL("procQ"),{s:12,w:700});
 s+=slot(10,tl);
 if(build){var p=GWMBP[GW.mb];if(p)s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="44" fill="none" stroke="#F2C14E" stroke-width="3" class="gwpulse"/>'}
 return s+'</svg></div>'}
function gwEndPanel(){var b=GW.b,ks=["esd","hid","waste","eye","resp"];if(GW.resp>=100)b.resp=1;
 var got=ks.filter(function(k){return b[k]});
 return '<h4>'+gwL("endH")+'</h4><div class="gwend"><span><i>'+gwL("score")+'</i><b>'+GW.score+'</b></span><span><i>'+gwL("resp")+'</i><b>'+GW.resp+'</b></span><span><i>'+gwL("wst")+'</i><b>'+Object.keys(GW.wf||{}).length+'/8</b></span></div><p class="gwlab">'+gwL("badges")+'</p><div class="gwbdg">'+ks.map(function(k){return '<span class="'+(b[k]?'on':'')+'"><b>'+gwL("b_"+k)+'</b><small>'+gwL("b_"+k+"d")+'</small></span>'}).join("")+'</div><p class="sup">'+gwL("endP")+'</p>'}
function gwFinish(){GW.ph="end";if(GW.resp>=100)GW.b.resp=1;var d=gmData();if(d.best.gw==null||GW.score>d.best.gw)d.best.gw=GW.score;gwSave();gwDraw();gwFit()}
function gwFit(){if(typeof gFit==="function")setTimeout(function(){gFit(document.querySelector(".pf.gw"))},60)}

/* ---------- input handling ---------- */
function gwChk(id){var el=document.getElementById(id);if(!el)return;var v=gwNum(el.value);if(v==null){el.focus();return}
 if(id==="pDem"||id==="pTakt")return gwPlanChk(id);if(id==="gDays")return gwChkDays(v);if(id==="gUp")return gwChkUp(v);if(id==="gCo")return gwChkCo(v)}
document.addEventListener("keydown",function(e){if(e.key!=="Enter"||view!=="games"||GV!=="gw")return;var t=e.target;if(t&&t.tagName==="INPUT"&&t.closest(".gw")){e.preventDefault();gwChk(t.id)}});
document.addEventListener("keydown",function(e){if((e.key===" "||e.code==="Space")&&view==="games"&&GV==="gw"&&GWT.w&&!GWT.w.fin){e.preventDefault();gwLap()}});
document.addEventListener("click",function(e){if(view!=="games"||GV!=="gw"||!GW)return;var b=e.target.closest&&e.target.closest("[data-gw],[data-gwt],[data-gwc],[data-gwh],[data-gwpr],[data-gwe],[data-gwcy],[data-gwp],[data-gww],[data-gwk],[data-gwa],[data-gwg],[data-gwsy]");if(!b||!b.closest(".gw"))return;
 var d=b.dataset;
 if(d.gw){var a=d.gw;
  if(a==="start"){GW.started=true;if(GW.ph==="intro")GW.ph="plan";gwSave();gwDraw();gwFit()}
  else if(a==="newg"){if(GWT.nq&&Date.now()-GWT.nq<4000){GWT={};gwStopW();gwNew();GW.started=true;GW.ph="plan";gwSave();gwDraw();gwFit()}else{GWT.nq=Date.now();gwMsg(gwL("newq"))}}
  else if(a==="chk")gwChk(d.k);
  else if(a==="plnext"){GW.pl=3;GW.min+=2;gwSave();gwDraw()}
  else if(a==="esd")gwEsd();
  else if(a==="cntdone")gwCntDone();
  else if(a==="wgo")gwWatchGo();
  else if(a==="lap")gwLap();
  else if(a==="ppchk")gwPpChk();
  else if(a==="nextst")gwNextSt();
  else if(a==="finish")gwFinish();
  return}
 if(d.gwt!==undefined){if(GWT.w&&!GWT.w.fin)return;gwStopW();var t=d.gwt;GWT.task=t;GWT.wx=d.gwx||null;if(t!=="watch")GWT.w=GWT.w&&GWT.w.fin&&t==="watch"?GWT.w:null;gwRefresh();
  var p=document.getElementById("gwpanel");if(p&&window.innerWidth<980)p.scrollIntoView({block:"nearest",behavior:"smooth"});return}
 if(d.gwc!==undefined){gwCountTap(+d.gwc);return}
 if(d.gwh!==undefined){gwHidTap();return}
 if(d.gwpr!==undefined){GW.prs[d.gwpr]=1;gwSave();gwArea();return}
 if(d.gwe!==undefined){GWT.esd=GWT.esd||{};GWT.esd[d.gwe]=!GWT.esd[d.gwe];gwArea();return}
 if(d.gwcy!==undefined){gwCyPick(+d.gwcy);return}
 if(d.gwp!==undefined){var o=gwO();o.pp=o.pp||{};o.pp[d.gwp]=!o.pp[d.gwp];gwRefresh();return}
 if(d.gww!==undefined){gwWastePick(d.gww);return}
 if(d.gwk!==undefined){gwTalkPick(d.gwk);return}
 if(d.gwa!==undefined){gwArrowPick(d.gwa);return}
 if(d.gwg!==undefined){gwGatePick(+d.gwg);return}
 if(d.gwsy!==undefined){gwSymPick(d.gwsy);return}});

/* ---------- hub registration ---------- */
UI.gw_t=B("Gemba Walk","Gemba Walk");
UI.gw_d=B("Walk an electronics plant upstream, count stock, time the work, talk to people and draw the current-state value stream map from your own data.","Đi ngược dòng một nhà máy điện tử: đếm tồn kho, bấm giờ, hỏi chuyện công nhân và tự vẽ bản đồ chuỗi giá trị hiện trạng từ số liệu của bạn.");
UI.gs_m_gw=B("VSM · 25–35 min","VSM · 25–35 phút");
GART.gw=function(){var s='<rect x="10" y="88" width="300" height="10" rx="5" fill="#2f3d2f"/>';
 [60,140,220].forEach(function(x){s+='<rect x="'+(x-26)+'" y="52" width="52" height="30" rx="4" fill="#17614B" stroke="#5FE3A9"/>'});
 [100,180].forEach(function(x){s+='<path d="M'+x+' 60l10 18h-20z" fill="none" stroke="#F2C14E" stroke-width="2"/>'});
 s+='<circle cx="270" cy="38" r="8" fill="#e9c9a4"/><rect x="262" y="48" width="16" height="22" rx="6" fill="#F2C14E"/><rect x="262" y="70" width="6" height="16" fill="#2f4a5a"/><rect x="272" y="70" width="6" height="16" fill="#2f4a5a"/><circle cx="292" cy="58" r="8" fill="none" stroke="#ECF3E6" stroke-width="2.5"/><path d="M298 64l6 6" stroke="#ECF3E6" stroke-width="2.5"/>';
 return s+'<path d="M40 22h200" stroke="#5FE3A9" stroke-width="2"/><path d="M40 22l10-6v12z" fill="#5FE3A9"/><text x="140" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#A7CDBE">'+(S.lang==="vi"?"ĐI NGƯỢC DÒNG":"WALK UPSTREAM")+'</text>'};
