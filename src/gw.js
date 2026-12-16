/* ---------- Gemba Walk v2: walk CB Electronics upstream, fill the VSM stop by stop, analyse, improve ---------- */
var GW=null,GWT={};
var GWIC='<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="4.5" r="2"/><path d="M9 7.5l-2 6 3 3 1 5M7 13.5l-2.5 3M9.5 9.5l3 2.5"/><circle cx="17.5" cy="15.5" r="3.2"/><path d="M19.8 17.8l2.2 2.2"/></svg>';
function gwV(a){return a[S.lang==="vi"?1:0]}
function gwF(s,o){if(o)for(var p in o)s=s.split("{"+p+"}").join(o[p]);return s}
function gwL(k,o){var v=GWX[k];return gwF(v?gwV(v):k,o)}
function gwE(s){return esc(String(s))}
function gwN(x,d){var t=(d!=null?Number(x).toFixed(d):String(Math.round(x))).split("."),vi=S.lang==="vi",i=t[0].replace(/\B(?=(\d{3})+(?!\d))/g,vi?".":",");return t.length>1?i+(vi?",":".")+t[1]:i}
function gwNum(v){v=String(v==null?"":v).trim().replace(/\s/g,"").replace("%","");if(/^\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,"");v=v.replace(",",".");var n=parseFloat(v);return isNaN(n)?null:n}
function gwRng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
var GWD=600,GWA=25200,GWTK=42;

/* ---------- words ---------- */
var GWX={
co:["CB Electronics Vietnam","CB Electronics Việt Nam"],
introP:["CB Electronics makes the SL-10 Bluetooth speaker for a distributor in Japan. Orders take almost 4 weeks to arrive and management wants to buy another SMT machine. Your job: walk the shop floor, collect the facts and draw the value stream map that shows the real problem.","CB Electronics sản xuất loa Bluetooth SL-10 cho một nhà phân phối ở Nhật. Đơn hàng mất gần 4 tuần mới tới, ban quản lý định mua thêm một máy SMT. Nhiệm vụ của bạn: đi hiện trường, thu thập sự thật và vẽ bản đồ chuỗi giá trị cho thấy vấn đề thật."],
p1:["Plan","Plan"],p1d:["Customer demand and takt time","Nhu cầu khách hàng và takt time"],p2:["Gemba","Gemba"],p2d:["Collect data, spot wastes, fill the map","Thu thập số liệu, tìm lãng phí, điền bản đồ"],p3:["Analyse","Analyse"],p3d:["Lead time, bottleneck, capacity, 5 Whys","Lead time, điểm nghẽn, công suất, 5 Why"],p4:["Improve","Improve"],p4d:["Future state, 30-day check and quiz","Trạng thái tương lai, kiểm tra 30 ngày và quiz"],
start:["Start your shift","Bắt đầu ca làm"],resume:["Continue your walk","Chơi tiếp"],restart:["Restart","Chơi lại"],restartQ:["Press Restart again to start over","Bấm Chơi lại lần nữa để chơi từ đầu"],
dur:["About 30 minutes. New numbers every game, hidden stock in 3 places. Your progress is saved.","Khoảng 30 phút. Mỗi ván số liệu khác nhau, có hàng giấu ở 3 chỗ. Tiến độ được lưu tự động."],
clock:["Clock","Giờ"],score:["Score","Điểm"],resp:["Respect","Respect"],myvsm:["My VSM","VSM của tôi"],stop:["Stop {n}/6","Trạm {n}/6"],
cont:["Continue","Tiếp tục"],ok:["OK","OK"],cancel:["Cancel","Huỷ"],check:["Check","Kiểm tra"],next:["Next →","Tiếp →"],back:["← Back","← Lại"],close:["Close","Đóng"],
padTip:["You can also type with the keyboard and press Enter.","Có thể gõ bằng bàn phím rồi nhấn Enter."],
right:["Correct!","Chính xác!"],ans:["The answer is {a}.","Đáp án là {a}."],
noted:["Noted for your map:","Đã ghi cho bản đồ:"],stopDone:["This stop is complete. Now fill your VSM.","Trạm này đã xong. Giờ điền VSM."],
nextTask:["Next task:","Việc tiếp theo:"],showMe:["Show me","Chỉ cho tôi"],allDone:["Everything here is done.","Đã xong mọi việc ở đây."],
fill:["Fill my VSM, then walk on","Điền VSM rồi đi tiếp"],fillFirst:["Finish the tasks at this stop first.","Làm xong các việc ở trạm này trước đã."],tapWorker:["Tap the worker to talk.","Bấm vào công nhân để nói chuyện."],
o1:["“Welcome. Our distributor in Japan is angry: SL-10 speakers take almost 4 weeks to arrive. My managers say we need another SMT machine. I don't want opinions, I want facts. Walk the floor and draw me a value stream map. Every VSM starts with the customer, so let's start with the order.”","“Chào em. Nhà phân phối ở Nhật đang rất bực: loa SL-10 mất gần 4 tuần mới tới. Mấy anh quản lý bảo phải mua thêm máy SMT. Anh không cần ý kiến, anh cần sự thật. Em xuống xưởng và vẽ cho anh bản đồ chuỗi giá trị. VSM nào cũng bắt đầu từ khách hàng, nên mình đọc đơn hàng trước.”"],
readOrder:["Read the customer order","Đọc đơn hàng"],
mailH:["From: purchasing@hokuto-audio.jp · Subject: Monthly order","Từ: purchasing@hokuto-audio.jp · Tiêu đề: Đơn hàng tháng"],
mailB:["Dear CB team,<br>Please supply <b>13,200 SL-10 speakers per month</b>, one container daily. Your plant works <b>22 days a month</b>. The delivery delays must stop.","Gửi đội CB,<br>Đề nghị cung cấp <b>13.200 loa SL-10 mỗi tháng</b>, mỗi ngày một container. Nhà máy làm <b>22 ngày mỗi tháng</b>. Việc giao trễ phải chấm dứt."],
calcDem:["Calculate daily demand","Tính nhu cầu ngày"],padDem:["Daily customer demand","Nhu cầu khách hàng mỗi ngày"],padDemS:["13,200 speakers a month ÷ 22 working days","13.200 loa mỗi tháng ÷ 22 ngày làm việc"],uSpk:["speakers/day","loa/ngày"],
o2:["“Good, 600 speakers a day. Now the beat. Here is our 8-hour shift. The whole plant stops together for lunch and breaks, so subtract them.”","“Tốt, 600 loa mỗi ngày. Giờ tính nhịp. Đây là ca 8 tiếng của mình. Cả nhà máy nghỉ trưa và giải lao cùng lúc, nên trừ ra.”"],
sh1:["Shift (8 hours)","Ca làm (8 giờ)"],sh2:["Lunch","Ăn trưa"],sh3:["Breaks","Giải lao"],sh4:["Demand","Nhu cầu"],
calcTakt:["Calculate takt time","Tính takt time"],padTakt:["Takt time","Takt time"],padTaktS:["Available seconds per day ÷ daily demand","Số giây có trong ngày ÷ nhu cầu ngày"],uSec:["seconds","giây"],
hDem:["Monthly demand ÷ working days.","Nhu cầu tháng ÷ số ngày làm việc."],hTakt:["Available time = 480 − 45 − 15 = 420 min = 25,200 s. Then divide by 600.","Thời gian có = 480 − 45 − 15 = 420 phút = 25.200 giây. Rồi chia cho 600."],
o3:["“Takt is 42 seconds: the customer buys one speaker every 42 seconds. Every process must keep that beat. Now go to the floor. Start at the shipping dock and walk upstream, against the flow. Remember the gemba rules.”","“Takt là 42 giây: cứ 42 giây khách mua một chiếc loa. Mọi công đoạn phải theo kịp nhịp đó. Giờ em xuống xưởng. Bắt đầu từ kho xuất hàng và đi ngược dòng chảy. Nhớ các nguyên tắc gemba.”"],
r1:["Go and see","Đến tận nơi xem"],r1d:["Count real stock. Time real cycles. Don't trust the computer.","Đếm hàng thật. Bấm giờ chu kỳ thật. Đừng tin máy tính."],
r2:["Ask why","Hỏi tại sao"],r2d:["Ask how people know what to make next.","Hỏi xem mọi người biết làm gì tiếp theo bằng cách nào."],
r3:["See waste","Nhìn ra lãng phí"],r3d:["Look for the 8 wastes (TIMWOODS) at every stop.","Tìm 8 lãng phí (TIMWOODS) ở mỗi trạm."],
r4:["Show respect","Tôn trọng con người"],r4d:["Study the process, never blame the person.","Nghiên cứu quy trình, không đổ lỗi cho người."],
goEsd:["Go to the ESD locker","Tới tủ đồ ESD"],
esdH:["ESD locker","Tủ đồ ESD"],esdP:["Static electricity destroys electronic parts. Pick what you wear on the floor.","Tĩnh điện phá hỏng linh kiện điện tử. Chọn đồ bạn mặc vào xưởng."],
e1:["ESD smock","Áo chống tĩnh điện"],e2:["ESD shoes","Giày ESD"],e3:["Grounded wrist strap","Vòng đeo tay nối đất"],e4:["Hair cap","Mũ trùm tóc"],e5:["Metal watch and ring","Đồng hồ kim loại, nhẫn"],e6:["Wool jacket","Áo khoác len"],e7:["Phone to photograph the line","Điện thoại để chụp chuyền"],
enter:["Enter the shop floor","Vào xưởng"],
esdMiss:["Something is missing: the floor needs all 4 ESD items.","Còn thiếu đồ: vào xưởng cần đủ 4 món ESD."],
esdTrap:["The guard stops you: {x} not allowed on the ESD floor. −5 Respect, +5 min.","Bảo vệ chặn lại: {x} không được mang vào khu ESD. −5 Respect, +5 phút."],
w1H:["Welcome to the shop floor!","Chào mừng xuống xưởng!"],w1:["You start at the shipping dock (the customer end) and walk upstream, against the flow. That is how a VSM is drawn: start from the customer.","Bạn bắt đầu ở kho xuất hàng (phía khách hàng) và đi ngược dòng chảy. VSM được vẽ như vậy: bắt đầu từ khách hàng."],
w2:["The yellow bar shows your next task. Tap things in the scene: stock to count, ⚠ wastes, people to talk to.","Dải vàng cho biết việc tiếp theo. Bấm vào các thứ trong hình: hàng cần đếm, dấu ⚠ lãng phí, người để hỏi chuyện."],
w3:["When every task is ticked, press “Fill my VSM”: copy your notes onto the map. After 2 wrong tries the answer is shown.","Khi mọi việc đã tick, bấm “Điền VSM”: chép sổ tay lên bản đồ. Sai 2 lần thì đáp án hiện ra."],
skip:["Skip","Bỏ qua"],
t_count:["Count the stock","Đếm tồn kho"],t_watch:["Time 5 cycles","Bấm giờ 5 chu kỳ"],t_log:["Read the machine log","Đọc sổ máy"],t_people:["Read the people board","Xem bảng nhân sự"],t_waste:["Spot the waste","Tìm lãng phí"],t_talk:["Talk to {w}","Nói chuyện với {w}"],t_book:["Read the gate book","Đọc sổ cổng"],
lgS:["Log","Sổ máy"],bkS:["Gate book","Sổ cổng"],
cntH:["Counting {c}","Đang đếm {c}"],cntP:["{n} ticked. Tap again to untick. The yellow tag shows pieces in each one.","Đã tick {n}. Bấm lần nữa để bỏ tick. Thẻ vàng ghi số sản phẩm mỗi đơn vị."],
cntDone:["Done counting","Đếm xong"],cntAgain:["Start again","Đếm lại"],pieces:["pieces","sản phẩm"],
cntMiss:["Not everything is counted. Is anything covered or out of sight?","Chưa đếm hết. Có gì bị che hoặc khuất không?"],
hidF:["You lifted the cover and found hidden stock: {t}. Hidden inventory is still inventory. Count it.","Bạn lật tấm che và thấy hàng giấu: {t}. Hàng giấu vẫn là tồn kho. Đếm luôn."],
padDays:["How many days of stock is this?","Lượng này bằng bao nhiêu ngày tồn?"],padDaysS:["You counted {q} pieces. Daily demand is 600. Days = pieces ÷ 600, 1 decimal.","Bạn đếm được {q} sản phẩm. Nhu cầu 600/ngày. Số ngày = số lượng ÷ 600, lấy 1 số lẻ."],uDays:["days","ngày"],
cntRes:["{q} pieces ÷ 600 a day = {d} days of inventory. Days, not pieces, go on the timeline. Hidden stock is still inventory.","{q} sản phẩm ÷ 600 mỗi ngày = {d} ngày tồn kho. Trên timeline ghi số ngày, không ghi số cái. Hàng giấu vẫn là tồn kho."],
wH:["Stopwatch: {p}","Bấm giờ: {p}"],wP:["Press LAP (or Space) each time a finished piece drops into the tray. Watch 5 cycles.","Bấm LAP (hoặc phím Space) mỗi khi sản phẩm xong rơi vào khay. Theo dõi 5 chu kỳ."],
wGo:["Start timing","Bắt đầu bấm giờ"],lap:["LAP","LAP"],wCyc:["cycle {n}/5","chu kỳ {n}/5"],early:["Too early: wait for the piece to drop.","Sớm quá: chờ sản phẩm rơi vào khay."],
wPick:["Which value is the cycle time? Pick the typical, repeatable cycle, not the average.","Giá trị nào là cycle time? Chọn chu kỳ điển hình, lặp lại, không lấy trung bình."],
wOut:["That cycle had a disturbance ({e}). It does not repeat, so it is not the cycle time.","Chu kỳ đó có sự cố ({e}). Nó không lặp lại nên không phải cycle time."],
wNear:["Close. Pick the value that repeats.","Gần đúng. Chọn giá trị lặp lại."],
wRes:["Cycle time {t} s. The {x} s cycle was a disturbance: write it down as variation, never average it in.","Cycle time {t} s. Chu kỳ {x} s là sự cố: ghi chú là biến động, không đưa vào trung bình."],
lgH:["Machine log · {p}","Sổ máy · {p}"],lgP:["Available time 420 min per shift. Lost minutes this shift:","Thời gian có 420 phút mỗi ca. Số phút mất trong ca:"],lgNote:["Write it in my notebook","Ghi vào sổ tay"],
ppH:["People board · {p}","Bảng nhân sự · {p}"],ppP:["Tick only the people who work at this process all shift.","Chỉ tick những người làm cả ca ở công đoạn này."],
ppBad:["Not quite. Leaders, QC, material handlers and engineers are shared; they are not operators of this process.","Chưa đúng. Tổ trưởng, QC, người cấp liệu và kỹ sư là vai trò dùng chung, không phải người vận hành công đoạn này."],
ppRes:["{n} operator(s) on the data box.","Ghi {n} người vào hộp dữ liệu."],
wsH:["Spot the waste","Tìm lãng phí"],wsQ:["Which of the 8 wastes is this?","Đây là lãng phí nào trong 8 lãng phí?"],wsBad:["Not this one. What is really lost here?","Chưa phải. Thứ gì thật sự bị mất ở đây?"],burst:["kaizen burst: {w}","kaizen burst: {w}"],look:["Look here","Nhìn đây"],
tkOpen:["How do you start the conversation?","Bạn mở lời thế nào?"],tkAsk:["What do you ask?","Bạn hỏi gì?"],tkLine:["Which line do you draw on your map?","Bạn vẽ đường nào lên bản đồ?"],
busy:["(Busy working. Doesn't look up.)","(Đang làm việc, không ngẩng lên.)"],sure:["“Sure, watch. Ask me anything.”","“Được, cứ xem đi. Muốn hỏi gì cứ hỏi.”"],
cold:["{w} looks away. −10 Respect.","{w} quay đi. −10 Respect."],curt:["“I just do my job.” (Respect is low: people stop telling you things.)","“Em làm việc của em thôi.” (Respect thấp: người ta không muốn kể nữa.)"],
op1:["“Hi, I'm learning how the work flows here. Can I watch for a few minutes?”","“Chào anh/chị, em đang tìm hiểu công việc chảy thế nào ở đây. Cho em đứng xem vài phút được không?”"],
op2:["“Why is this area always so slow?”","“Sao khu này lúc nào cũng chậm vậy?”"],op3:["“Your manager sent me to check on you.”","“Quản lý cử em xuống kiểm tra anh/chị.”"],
qa2:["“Can you work faster while I time you?”","“Anh/chị làm nhanh hơn lúc em bấm giờ được không?”"],qa3:["“Who makes the most mistakes here?”","“Ai hay làm lỗi nhất ở đây?”"],
l_day:["Information arrow from planning (daily schedule)","Mũi tên thông tin từ kế hoạch (lịch ngày)"],l_week:["Information arrow from planning (weekly schedule)","Mũi tên thông tin từ kế hoạch (lịch tuần)"],l_cust:["Information arrow straight from the customer","Mũi tên thông tin thẳng từ khách hàng"],l_kan:["Kanban pull signal from the next process","Tín hiệu kéo kanban từ công đoạn sau"],l_push:["Push arrow: nobody signals, work just arrives","Mũi tên đẩy: không ai báo, việc tới đâu làm tới đó"],
lineBad:["Listen again to what {w} said.","Nghe lại xem {w} nói gì."],
fH:["Fill your VSM: {p}","Điền VSM: {p}"],fP:["Copy your gemba notes onto the map. The yellow box is where they go. After 2 wrong tries the answer is shown.","Chép sổ tay gemba lên bản đồ. Ô vàng là chỗ cần điền. Sai 2 lần thì đáp án hiện ra."],
notes:["Your gemba notes","Sổ tay gemba"],
f_pcs:["Inventory: pieces (under the triangle)","Tồn kho: số sản phẩm (dưới tam giác)"],f_days:["Inventory: days (on the timeline)","Tồn kho: số ngày (trên timeline)"],f_ct:["C/T (s)","C/T (giây)"],f_co:["C/O (min)","C/O (phút)"],f_up:["Uptime (%), whole number","Uptime (%), số nguyên"],f_ops:["Operators","Số người"],f_line:["Which line do you draw here?","Bạn vẽ đường nào ở đây?"],f_del:["Supplier deliveries","Nhà cung cấp giao hàng"],f_sup:["Information to suppliers","Thông tin gửi nhà cung cấp"],
fBad:["{n} box(es) are not right yet. Check your notes.","Còn {n} ô chưa đúng. Xem lại sổ tay."],fShow:["The correct values are now on your map. Read them carefully.","Đáp án đúng đã được ghi lên bản đồ. Đọc kỹ nhé."],fOk:["All correct, it's on your map!","Đúng hết, đã ghi lên bản đồ!"],
walkOn:["Walk upstream →","Đi tiếp ngược dòng →"],seeMap:["See the whole map →","Xem cả bản đồ →"],
n_cnt:["Counted: {s} = {q} pcs · demand 600/day","Đếm được: {s} = {q} sp · nhu cầu 600/ngày"],n_w:["Stopwatch: {s} s · typical cycle {t} s","Bấm giờ: {s} giây · chu kỳ điển hình {t} giây"],n_lg:["Log: available 420 min · {s}","Sổ máy: thời gian có 420 phút · {s}"],n_pp:["Operators: {s}","Người vận hành: {s}"],n_tk:["{w} said: {s}","{w} nói: {s}"],n_bk:["Gate book: trucks on {s}","Sổ cổng: xe về {s}"],
cust:["Hokuto Audio (Japan)","Hokuto Audio (Nhật)"],supp:["Component suppliers","Nhà cung cấp linh kiện"],plan:["Production planning","Kế hoạch sản xuất"],
edi:["daily orders (EDI)","đơn hằng ngày (EDI)"],fc:["8-week forecast + weekly orders","dự báo 8 tuần + đơn tuần"],wk:["weekly","hằng tuần"],dy:["daily","hằng ngày"],
lead:["Lead time","Lead time"],proc:["Process","Gia công"],va:["Value-add","Giá trị gia tăng"],ops:["{n} ops","{n} người"],d:["d","ngày"],
tourH:["Your current-state map","Bản đồ hiện trạng của bạn"],
tu:[[["The customer","Khách hàng"],["Every number starts here: 600 speakers a day, one every 42 seconds.","Mọi con số bắt đầu từ đây: 600 loa mỗi ngày, cứ 42 giây một chiếc."]],
 [["Information flow","Dòng thông tin"],["Orders arrive daily by EDI. Planning turns them into schedules: weekly for SMT, daily for soldering and shipping.","Đơn hàng về hằng ngày qua EDI. Kế hoạch biến chúng thành lịch: lịch tuần cho SMT, lịch ngày cho hàn và xuất hàng."]],
 [["Suppliers","Nhà cung cấp"],["Components arrive twice a week against an 8-week forecast.","Linh kiện về 2 lần mỗi tuần theo dự báo 8 tuần."]],
 [["Process boxes","Hộp công đoạn"],["Four processes turn parts into a speaker. Between them the product stops and waits.","Bốn công đoạn biến linh kiện thành chiếc loa. Giữa chúng sản phẩm dừng lại và chờ."]],
 [["Data boxes","Hộp dữ liệu"],["C/T, C/O and uptime: the numbers you timed and read yourself.","C/T, C/O và uptime: những con số bạn tự bấm giờ và đọc sổ."]],
 [["Inventory","Tồn kho"],["Five piles between the processes, including the stock you found hidden.","Năm đống hàng giữa các công đoạn, kể cả hàng bạn tìm thấy bị giấu."]],
 [["Push arrows","Mũi tên đẩy"],["Each process makes what its schedule says and pushes it on, needed or not.","Mỗi công đoạn làm theo lịch của nó rồi đẩy sang công đoạn sau, cần hay không cũng đẩy."]],
 [["Kaizen bursts","Kaizen burst"],["The red bursts mark the wastes you spotted. They are your improvement ideas.","Các dấu nổ đỏ đánh dấu lãng phí bạn đã tìm. Đó là ý tưởng cải tiến của bạn."]],
 [["Timeline","Timeline"],["Top: days the product waits. Bottom: seconds it is worked on.","Trên: số ngày sản phẩm phải chờ. Dưới: số giây sản phẩm được gia công."]],
 [["The question","Câu hỏi"],["How long does a speaker take from parts to customer, and how much of that adds value? That is Part 3.","Một chiếc loa đi từ linh kiện tới khách mất bao lâu, và bao nhiêu trong đó tạo giá trị? Đó là Phần 3."]]],
toA:["Go to Part 3 · Analyse →","Sang Phần 3 · Analyse →"],
anH:["Part 3 · Analyse","Phần 3 · Analyse"],answer:["Enter your answer","Nhập câu trả lời"],
aq0:["“Start with the big number. Add the days on the timeline: what is the lead time?”","“Bắt đầu từ con số lớn. Cộng số ngày trên timeline: lead time là bao nhiêu?”"],
aq1:["“Now the seconds at the bottom of the timeline: what is the total processing time?”","“Giờ cộng số giây dưới timeline: tổng thời gian gia công là bao nhiêu?”"],
aq2:["“What percentage of the lead time adds value? Lead time in seconds = days × 25,200.”","“Bao nhiêu phần trăm lead time tạo ra giá trị? Lead time tính bằng giây = số ngày × 25.200.”"],
aq3:["“Which process cannot keep the 42-second beat? Tap its bar.”","“Công đoạn nào không theo kịp nhịp 42 giây? Bấm vào cột của nó.”"],
aq4:["“If assembly ran non-stop at 52 seconds, how many speakers a day? (theoretical capacity = 25,200 ÷ C/T)”","“Nếu lắp ráp chạy liên tục 52 giây/chiếc thì được bao nhiêu loa mỗi ngày? (công suất lý thuyết = 25.200 ÷ C/T)”"],
aq5:["“It doesn't run non-stop: uptime is 90%. How many can it really put out in today's system? (25,200 × 90% ÷ 52)”","“Nhưng nó không chạy liên tục: uptime chỉ 90%. Trong hệ thống hiện tại thực sự ra được bao nhiêu? (25.200 × 90% ÷ 52)”"],
a5x:["Look inside that 90%: 30 min waiting for boards is starvation caused upstream; only 12 min (broken screwdriver) is assembly's own loss. Its own capacity is about 471; 436 is what it can put out in today's system. The end-of-line board shows 425 good speakers a day (436 × 97.5% first-pass yield). The gap to 600 is covered by overtime.","Nhìn vào 90% đó: 30 phút chờ bảng mạch là bị bỏ đói do công đoạn trước; chỉ 12 phút (súng vít hỏng) là lỗi của chính lắp ráp. Công suất tự thân khoảng 471; 436 là số ra được trong hệ thống hiện tại. Bảng sản lượng cuối chuyền ghi 425 loa đạt mỗi ngày (436 × tỷ lệ đạt ngay lần đầu 97,5%). Phần thiếu so với 600 đang bù bằng tăng ca."],
aq6:["“Four numbers people mix up all the time. Match each meaning to its name.”","“Bốn chỉ số người ta hay nhầm. Ghép mỗi ý nghĩa với tên của nó.”"],
k_takt:["Takt time","Takt time"],k_ct:["Cycle time","Cycle time"],k_cap:["Capacity","Công suất"],k_act:["Actual output","Sản lượng thực tế"],
k_taktd:["The pace needed to meet customer demand (42 s)","Nhịp cần đạt để đáp ứng nhu cầu khách (42 s)"],k_ctd:["Time to complete one cycle while running (52 s)","Thời gian làm xong một chu kỳ khi đang chạy (52 s)"],k_capd:["Maximum output under stated assumptions (484 · 471 · 436)","Sản lượng tối đa theo giả định (484 · 471 · 436)"],k_actd:["What is really achieved, after variation and defects (425)","Số thực sự đạt được sau biến động và lỗi (425)"],
pick:["Choose…","Chọn…"],mBad:["Not all right yet. Read each meaning again.","Chưa đúng hết. Đọc lại từng ý nghĩa."],
aq7:["“True or false?”","“Đúng hay sai?”"],tru:["True","Đúng"],fal:["False","Sai"],
tf:[[["“Takt 42 s means every machine must run at exactly 42 s.”","“Takt 42 s nghĩa là máy nào cũng phải chạy đúng 42 s.”"],0,["False: takt is the customer's pace. Each process needs a cycle time at or below takt, after losses.","Sai: takt là nhịp của khách. Mỗi công đoạn cần cycle time ≤ takt, sau khi đã tính phần mất."]],
 [["“Assembly can make 484 speakers a day.”","“Lắp ráp làm được 484 loa mỗi ngày.”"],0,["False: 484 is theoretical. Its own capacity is 471, it puts out 436 today and 425 are good.","Sai: 484 là lý thuyết. Công suất tự thân 471, hiện ra được 436 và đạt 425."]],
 [["“At 90% uptime, reaching 600 a day needs a cycle of 37.8 s or less (42 × 90%).”","“Với uptime 90%, muốn đạt 600/ngày thì chu kỳ phải ≤ 37,8 s (42 × 90%).”"],1,["True: that is the idea of a planned cycle time.","Đúng: đó là ý của planned cycle time."]],
 [["“To get more out of assembly you only need to fix the assembly line.”","“Muốn lắp ráp ra nhiều hơn thì chỉ cần sửa tại chuyền lắp ráp.”"],0,["False: 30 of its 42 lost minutes are waiting for boards, which must be fixed upstream.","Sai: 30 trong 42 phút mất là chờ bảng mạch, phải sửa ở đầu nguồn."]]],
aq8:["“Management wants a new high-speed SMT machine. Will it shorten lead time?”","“Ban quản lý muốn mua máy SMT tốc độ cao. Nó có rút ngắn lead time không?”"],
smt1:["Yes, SMT is the bottleneck","Có, SMT là điểm nghẽn"],smt2:["No: SMT runs at about 20 s, far below takt. The piles come from big lots, not missing capacity","Không: SMT chạy khoảng 20 s, thấp hơn takt nhiều. Đống hàng là do lô lớn, không phải do thiếu công suất"],smt3:["Yes, a faster machine always helps","Có, máy nhanh hơn luôn có lợi"],
smtX:["Right. A faster SMT would only make the pile after SMT grow faster.","Đúng. SMT nhanh hơn chỉ làm đống hàng sau SMT lớn nhanh hơn."],smtBad:["Look at SMT's C/T against takt.","Nhìn lại C/T của SMT so với takt."],
aq9:["“Last one: the 5 Whys. Why is there so much stock between the processes?”","“Câu cuối: 5 Why. Vì sao giữa các công đoạn có nhiều hàng như vậy?”"],
whyH:["Why {n}","Why {n}"],whyBad:["That blames people or jumps to a solution. −5 Respect. Look at the process.","Câu đó đổ lỗi cho người hoặc nhảy tới giải pháp. −5 Respect. Nhìn vào quy trình."],
whyEnd:["Root cause: the SMT KPI only rewards machine utilisation, so long runs look good. A system cause, not a people problem.","Nguyên nhân gốc: KPI của SMT chỉ thưởng hiệu suất máy, nên chạy lô dài trông đẹp số. Đây là nguyên nhân hệ thống, không phải lỗi con người."],
bnOk:["Assembly at 52 s is the only bar above the 42 s takt line. Every other process keeps the beat, SMT included.","Lắp ráp 52 s là cột duy nhất vượt đường takt 42 s. Mọi công đoạn khác theo kịp nhịp, kể cả SMT."],bnBad:["This bar is below the takt line: it keeps the beat.","Cột này nằm dưới đường takt: nó theo kịp nhịp."],
toI:["Go to Part 4 · Improve →","Sang Phần 4 · Improve →"],
imH:["Part 4 · Improve: design the future state","Phần 4 · Improve: thiết kế trạng thái tương lai"],
imP:["“You have 16 kaizen points. Pick the ideas that attack the root cause, and watch the map change.”","“Em có 16 điểm kaizen. Chọn các ý tưởng đánh vào nguyên nhân gốc, rồi xem bản đồ thay đổi.”"],
budget:["Budget {u}/16","Ngân sách {u}/16"],over:["Over budget","Vượt ngân sách"],
m_lead:["Lead time","Lead time"],m_cap:["Assembly output/day","Lắp ráp ra được/ngày"],m_ct:["Assembly C/T","C/T lắp ráp"],m_up:["Assembly uptime","Uptime lắp ráp"],
lock:["Lock the plan and check 30 days later →","Chốt kế hoạch và kiểm tra 30 ngày sau →"],
yamH:["Line balancing (Yamazumi)","Cân bằng chuyền (Yamazumi)"],yamP:["Tap a work element, then tap the operator column that should do it. Every column must be at or below takt (42 s).","Bấm một bước công việc rồi bấm cột của người sẽ làm nó. Mọi cột phải ≤ takt (42 s)."],
yamOk:["Balanced: {a} / {b} / {c} s","Đã cân bằng: {a} / {b} / {c} s"],yamDone:["Use this balance","Dùng cách cân bằng này"],op:["Op {n}","Người {n}"],
d30H:["30 days later…","30 ngày sau…"],
d30no:["Without standard work and daily management, people drifted back to old habits: operator 1 is at 46 s again and the broken screwdriver still stops the line 12 min a shift. Assembly now puts out about {c} a day.","Không có công việc chuẩn và quản lý hằng ngày, mọi người quay về thói quen cũ: người 1 lại lên 46 s và súng vít hỏng vẫn làm dừng chuyền 12 phút mỗi ca. Lắp ráp giờ chỉ ra khoảng {c} loa mỗi ngày."],
d30ok:["Standard work charts hold the new balance; the hourly board and 10-minute start-of-shift meeting catch problems early. The results held: about {c} a day.","Bảng công việc chuẩn giữ cách cân bằng mới; bảng sản lượng theo giờ và họp đầu ca 10 phút bắt vấn đề sớm. Kết quả được giữ vững: khoảng {c} loa mỗi ngày."],
d30m:["Tools create the improvement; a management system keeps it.","Công cụ tạo ra cải tiến; hệ thống quản lý giữ cải tiến."],
verH:["Director Binh's verdict","Đánh giá của Giám đốc Bình"],
s1:["Assembly puts out ≥ 600 a day and holds it after 30 days","Lắp ráp ra ≥ 600 loa/ngày và giữ được sau 30 ngày"],s2:["No trap cards","Không chọn thẻ bẫy"],s3:["Lead time ≤ 7 days","Lead time ≤ 7 ngày"],
v3:["“Excellent. Shorter lead time, the line meets takt and it stays that way. No new machine needed.”","“Xuất sắc. Lead time ngắn lại, chuyền theo kịp takt và giữ vững. Không cần mua máy mới.”"],
v2:["“Good progress, but something is missing. Look at the unmet star.”","“Tiến bộ tốt, nhưng còn thiếu. Xem ngôi sao chưa đạt.”"],
v1:["“Not yet. Go back to the root cause and the biggest piles on your map.”","“Chưa đạt. Quay lại nguyên nhân gốc và những đống hàng lớn nhất trên bản đồ.”"],
milkL:["The biggest pile was upstream: raw components. Without the milk run the lead time stays long.","Đống lớn nhất nằm ở đầu nguồn: linh kiện. Không có milk run thì lead time vẫn dài."],
retryI:["Change my plan","Sửa kế hoạch"],toQ:["Take the quiz →","Làm quiz →"],
qzH:["Quiz · {n}/10","Quiz · {n}/10"],qzNext:["Next question →","Câu tiếp →"],qzEnd:["See results →","Xem kết quả →"],
endH:["Gemba Walk complete","Hoàn thành Gemba Walk"],quiz:["Quiz","Quiz"],wastes:["Wastes found","Lãng phí đã tìm"],stars:["Stars","Sao"],badges:["Badges","Huy hiệu"],again:["Play a new game","Chơi ván mới"],
endP:["Your progress and best score are saved to your account.","Tiến độ và điểm cao nhất đã được lưu vào tài khoản."],
b_esd:["ESD Safe","ESD Safe"],b_esdd:["Right ESD gear first time","Mặc đúng đồ ESD ngay lần đầu"],b_hid:["Hidden Stock","Hidden Stock"],b_hidd:["Found all 3 hidden piles","Tìm đủ 3 chỗ hàng giấu"],b_waste:["Waste Hunter","Waste Hunter"],b_wasted:["Found all 8 wastes","Tìm đủ 8 lãng phí"],b_eye:["Sharp Eye","Sharp Eye"],b_eyed:["Typical cycle right first time at all 4 stops","Chọn đúng chu kỳ điển hình ngay lần đầu ở cả 4 trạm"],b_resp:["Respect 100","Respect 100"],b_respd:["Never lost respect","Không bị trừ Respect"],b_root:["Root Cause","Root Cause"],b_rootd:["5 Whys without a wrong turn","Đi hết 5 Why không chọn sai"],b_flow:["Flow Master","Flow Master"],b_flowd:["3 stars in Improve","3 sao ở Improve"],
skillHint:["One ⚠ at assembly is easy to miss.","Có một dấu ⚠ ở lắp ráp rất dễ bỏ sót."],
dirN:["Director Binh, plant director","Giám đốc Bình, giám đốc nhà máy"]
};
var GWW={tr:[["Transportation","Vận chuyển"],["Moving material more than needed","Di chuyển hàng nhiều hơn cần thiết"]],inv:[["Inventory","Tồn kho"],["More stock than needed right now","Nhiều hàng hơn mức cần lúc này"]],mo:[["Motion","Thao tác thừa"],["People walking, reaching or searching","Người đi lại, với lấy, tìm kiếm"]],wa:[["Waiting","Chờ đợi"],["People or parts standing idle","Người hoặc hàng đứng chờ"]],op:[["Overproduction","Sản xuất thừa"],["Making more, or earlier, than the customer needs","Làm nhiều hơn hoặc sớm hơn khách cần"]],pr:[["Over-processing","Gia công thừa"],["Extra work the customer does not pay for","Làm thêm việc khách không trả tiền"]],de:[["Defects","Lỗi"],["Scrap, rework and mistakes","Phế phẩm, làm lại, sai sót"]],sk:[["Skills","Không dùng hết năng lực"],["Not using people's ideas and talent","Không dùng ý tưởng và tài năng của con người"]]};
var GWWK=["tr","inv","mo","wa","op","pr","de","sk"];

/* ---------- the stops, walked upstream (stock varies ±10% each game; cycle times too, except assembly) ---------- */
var GWS=[
{id:"fg",n:["Shipping dock","Kho xuất hàng"],sh:["Shipping","Kho xuất"],sub:["Zone 6 · Finished speakers out","Khu 6 · Thành phẩm xuất"],wk:{n:["An, finished-goods clerk","An, thủ kho thành phẩm"],sh:"An",look:"vest"},
 tasks:["count","waste","talk"],inv:{n:6,q:250,c:["pallets","pallet"],hid:5,hidT:["a pallet under stretch wrap","1 pallet dưới màng bọc"]},
 wastes:[{k:"op",t:["Red SL-10 pallets fill the rack to the roof. An says: “We built them weeks ago, in case someone orders red.”","Pallet loa SL-10 màu đỏ chất kín kệ. An nói: “Làm sẵn từ mấy tuần trước, phòng khi có ai đặt màu đỏ.”"],x:["Overproduction is the worst waste because it creates the others: extra stock, transport, storage and hidden defects. Make only what the customer pulls.","Sản xuất thừa là lãng phí tệ nhất vì nó sinh ra các lãng phí khác: tồn kho, vận chuyển, cất trữ và lỗi bị che giấu. Chỉ làm những gì khách kéo."]}],
 talk:{q:["“How do you know what to load on the container each day?”","“Làm sao anh biết mỗi ngày đóng container hàng gì?”"],a:["“Planning gives me a shipping list every morning from the customer's orders. One container leaves at 4 pm. This month we did 2 hours overtime every day and Saturdays to fill it.”","“Kế hoạch đưa danh sách xuất mỗi sáng theo đơn của khách. Container chạy lúc 4 giờ chiều. Tháng này phải tăng ca 2 tiếng mỗi ngày và làm cả thứ Bảy mới đủ hàng.”"],line:"day",x:["Information comes from production planning. Draw an information arrow from planning labelled “daily”.","Thông tin đến từ kế hoạch sản xuất. Vẽ mũi tên thông tin từ kế hoạch, ghi “hằng ngày”."]}},
{id:"test",n:["Sound test & packing","Test âm thanh & đóng gói"],sh:["Test & pack","Test, đóng gói"],sub:["Zone 5 · Test every speaker","Khu 5 · Test từng chiếc loa"],wk:{n:["Mai, test operator","Mai, công nhân test"],sh:"Mai",look:"esd"},
 tasks:["count","watch","log","people","waste","talk"],inv:{n:5,q:60,c:["trays","khay"],hid:-1},
 ct:30,out:17,ev:["buzzing speaker, retest","loa rè, test lại"],log:[[["Test machine calibration","Hiệu chuẩn máy test"],21]],co:0,
 people:[["Mai",["Test & pack, all shift","Test & đóng gói, cả ca"],1],["Bích",["QC, visits twice a shift","QC, ghé 2 lần/ca"],0]],
 wastes:[{k:"mo",t:["When cartons run out, Mai walks 40 m to the side store, about 20 times a shift.","Hết thùng carton là Mai đi 40 m ra kho phụ, khoảng 20 lần mỗi ca."],x:["Motion: people walking and searching. Put the cartons at the point of use.","Thao tác thừa: người đi lại, tìm kiếm. Đặt carton ngay tại chỗ dùng."]}],
 talk:{q:["“How do you know what to test next?”","“Làm sao chị biết sẽ test cái gì tiếp theo?”"],a:["“Whatever assembly finishes, I test. I never know what is coming.”","“Lắp ráp xong cái gì chị test cái đó. Chị không biết cái gì sẽ tới.”"],line:"push",x:["Nobody tells test what to make: work just arrives. Draw a push arrow.","Không ai báo cho khâu test phải làm gì: việc cứ thế tới. Vẽ mũi tên đẩy."]}},
{id:"asm",n:["Final assembly","Lắp ráp vỏ"],sh:["Assembly","Lắp ráp"],sub:["Zone 4 · Three-person line","Khu 4 · Chuyền 3 người"],wk:{n:["Tam, assembly operator","Tâm, công nhân lắp ráp"],sh:"Tâm",look:"esd"},
 tasks:["count","watch","log","people","waste","talk"],inv:{n:9,q:200,c:["trays","khay"],hid:8,hidT:["a tray behind the trolley","1 khay sau xe đẩy"]},
 ct:52,fix:1,out:18,ev:["dropped screw, searching","rơi vít, đi tìm"],log:[[["Waiting for boards (wrong model arrived)","Chờ bảng mạch (về sai model)"],30],[["Screwdriver broken","Súng bắn vít hỏng"],12]],co:0,
 people:[["Tâm",["Assembly operator","Công nhân lắp ráp"],1],["Hoa",["Assembly operator","Công nhân lắp ráp"],1],["Lan",["Assembly operator","Công nhân lắp ráp"],1],["Dũng",["Team leader for 3 lines","Tổ trưởng 3 chuyền"],0]],
 wastes:[{k:"wa",t:["Hoa and Lan stand idle: the trays are full, but of black models. The line is building white.","Hoa và Lan đứng chờ: khay đầy hàng nhưng là model đen, chuyền đang làm màu trắng."],x:["Waiting: people idle while the wrong parts pile up. Flow the right model at the right time.","Chờ đợi: người đứng không trong khi hàng sai model chất đống. Cần đúng model, đúng lúc."]},
  {k:"sk",t:["Tam once proposed a screw-feeding chute for the line. Nobody ever asked him about it again.","Tâm từng đề xuất máng cấp vít cho chuyền. Chưa ai hỏi lại anh ấy."],x:["Unused skills: the people closest to the work have the best ideas. Ask them.","Không dùng hết năng lực: người gần công việc nhất có ý tưởng tốt nhất. Hãy hỏi họ."]}],
 talk:{q:["“How do you know which model to build next?”","“Làm sao anh biết sẽ lắp model nào tiếp theo?”"],a:["“We assemble whatever the speaker area sends us.”","“Bên lắp loa gửi gì tụi em lắp nấy.”"],line:"push",x:["Again no signal: work is pushed in. Draw a push arrow.","Lại không có tín hiệu: hàng bị đẩy vào. Vẽ mũi tên đẩy."]}},
{id:"sol",n:["Speaker fitting & soldering","Lắp loa & hàn dây"],sh:["Soldering","Hàn dây"],sub:["Zone 3 · Hand soldering","Khu 3 · Hàn tay"],wk:{n:["Ngoc, soldering operator","Ngọc, công nhân hàn"],sh:"Ngọc",look:"esd"},
 tasks:["count","watch","log","people","waste","talk"],inv:{n:10,q:300,c:["racks","giá"],hid:9,hidT:["a rack in the repair area","1 giá ở khu sửa lỗi"]},
 ct:35,out:15,ev:["cold iron, waiting to heat","mỏ hàn nguội, chờ nóng"],log:[[["Wire change (model change)","Đổi dây (đổi model)"],15],[["Solder ran out","Hết thiếc"],14]],co:15,
 people:[["Ngọc",["Fitting & soldering","Lắp loa, hàn dây"],1],["Hùng",["Material handler for 4 areas","Cấp liệu cho 4 khu"],0]],
 wastes:[{k:"de",t:["A box of speaker units with cold solder joints waits to be re-soldered.","Một thùng cụm loa có mối hàn nguội đang chờ hàn lại."],x:["Defects: every rework is paid twice. Find why the joints go cold.","Lỗi: mỗi lần làm lại là trả tiền hai lần. Tìm xem vì sao mối hàn bị nguội."]},
  {k:"inv",t:["Ten racks of boards are stacked high; Ngoc digs through them to find the right model.","Mười giá bảng mạch chất cao; Ngọc phải lục tìm đúng model."],x:["Inventory: stock hides problems and makes people search.","Tồn kho: hàng tồn che giấu vấn đề và bắt người ta phải tìm."]}],
 talk:{q:["“How do you know which model to solder next?”","“Làm sao chị biết hàn model nào tiếp theo?”"],a:["“Planning prints a daily schedule. I solder to it, even when assembly needs another model.”","“Kế hoạch in lịch ngày. Em hàn theo lịch, kể cả khi lắp ráp đang cần model khác.”"],line:"day",x:["A daily schedule from planning: information arrow labelled “daily”.","Lịch ngày từ kế hoạch: mũi tên thông tin ghi “hằng ngày”."]}},
{id:"smt",n:["SMT board placement","SMT dán linh kiện"],sh:["SMT","SMT"],sub:["Zone 2 · Surface-mount line","Khu 2 · Chuyền dán bề mặt"],wk:{n:["Phuc, SMT operator","Phúc, vận hành SMT"],sh:"Phúc",look:"esd"},
 tasks:["count","watch","log","people","waste","talk"],inv:{n:6,q:700,c:["component boxes","thùng linh kiện"],hid:-1},
 ct:20,out:14,ev:["feeder empty, reloading","feeder hết linh kiện, nạp lại"],log:[[["Model change","Đổi model"],60],[["Feeder jam","Kẹt feeder"],16]],co:60,
 people:[["Phúc",["SMT operator","Vận hành SMT"],1],["Khoa",["SMT operator","Vận hành SMT"],1],["Vy",["Process engineer, helps with model changes","Kỹ sư, hỗ trợ đổi model"],0]],
 wastes:[{k:"tr",t:["Finished boards are carried up to the 2nd-floor store. Three days later they come back down.","Bảng mạch xong được chở lên kho tầng 2. Ba ngày sau lại chở xuống."],x:["Transportation: moving material that adds nothing. Store at the point of use.","Vận chuyển: di chuyển hàng không tạo giá trị. Để hàng tại chỗ dùng."]}],
 talk:{q:["“How do you know which board to run next?”","“Làm sao anh biết chạy bảng mạch nào tiếp theo?”"],a:["“A model change takes 60 minutes, so each model runs for days. Planning sends a weekly schedule.”","“Đổi model mất 60 phút nên mỗi model chạy vài ngày cho đỡ đổi. Kế hoạch gửi lịch tuần.”"],line:"week",x:["A weekly schedule from planning: information arrow labelled “weekly”. Long changeovers force big lots.","Lịch tuần từ kế hoạch: mũi tên thông tin ghi “hằng tuần”. Đổi model lâu buộc phải chạy lô lớn."]}},
{id:"gate",n:["Goods-in gate","Cổng nhận linh kiện"],sh:["Gate","Cổng"],sub:["Zone 1 · Components in","Khu 1 · Linh kiện vào"],wk:{n:["Minh, production planner (on the phone)","Minh, nhân viên kế hoạch (qua điện thoại)"],sh:"Minh",look:"office"},
 tasks:["book","waste","talk"],book:[[["Mon","Thứ Hai"],["Component truck, 3 suppliers","Xe linh kiện, 3 nhà cung cấp"]],[["Thu","Thứ Năm"],["Component truck, 3 suppliers","Xe linh kiện, 3 nhà cung cấp"]]],
 wastes:[{k:"pr",t:["Every box is counted three times (guard, store, incoming QC) and written in three books.","Mỗi thùng bị bảo vệ, kho và IQC đếm 3 lần, ghi vào 3 cuốn sổ."],x:["Over-processing: work the customer never pays for. Count once, at the right place.","Gia công thừa: việc khách không bao giờ trả tiền. Đếm một lần, đúng chỗ."]}],
 talk:{q:["“What do you send to the suppliers?”","“Anh gửi gì cho nhà cung cấp?”"],a:["“An 8-week forecast and an order every week. The customer sends us orders daily by EDI.”","“Dự báo 8 tuần và đơn hàng mỗi tuần. Khách gửi đơn cho mình hằng ngày qua EDI.”"],x:["Forecast + weekly orders to suppliers, twice-weekly deliveries. You have the whole map now.","Dự báo + đơn tuần gửi nhà cung cấp, giao 2 lần mỗi tuần. Giờ bạn đã có đủ bản đồ."]}}
];
var GWDEL=[["Every day","Mỗi ngày"],["Twice a week","2 lần/tuần"],["Once a week","1 lần/tuần"]],GWSUP=[["8-week forecast + weekly orders","Dự báo 8 tuần + đơn tuần"],["Kanban card each day","Thẻ kanban mỗi ngày"],["One order per production lot","Một đơn cho mỗi lô sản xuất"]];
var GWLN=["day","week","cust","kan","push"];
var GWCLK={count:5,watch:6,log:3,people:2,waste:2,talk:4,book:3};
function gwStop(id){return GWS.filter(function(s){return s.id===id})[0]}

/* ---------- state ---------- */
function gwNew(){var seed=(Date.now()^(Math.random()*1e9))>>>0,r=gwRng(seed),st={};
 GWS.forEach(function(s){var o={done:{},cnt:{},ws:{},vt:0,vsm:0,nt:{}};if(s.inv)o.q=Math.max(10,Math.round(s.inv.q*(0.9+r()*0.2)/10)*10);
  if(s.ct){o.ct=s.fix?s.ct:Math.round(s.ct*(0.9+r()*0.2));if(s.id==="sol")o.ct=Math.min(o.ct,38);var c=[o.ct,o.ct-1,o.ct+1,o.ct],p=Math.floor(r()*5);c.splice(p,0,o.ct+s.out);o.cyc=c;o.outI=p}
  st[s.id]=o});
 GW={v:2,seed:seed,ph:"intro",pl:0,si:0,score:0,resp:100,min:0,st:st,b:{},wf:{},hidN:0,eyeN:0,eyeMiss:0,esdT:0,tour:0,an:0,at:{},why:0,whyMiss:0,kz:{},yamA:null,ver:null,qz:{i:0,ok:0,a:null},tip:0,started:false};gwSave()}
function gwSave(){S.gw=GW;save()}
function gwLoad(){if(!GW&&S.gw&&S.gw.v===2)GW=S.gw;if(!GW)gwNew()}
function gwT(){var m=450+GW.min,h=Math.floor(m/60),mm=m%60;return (h<10?"0":"")+h+":"+(mm<10?"0":"")+mm}
function gwAdd(p){GW.score+=p;gwBar()}
function gwResp(d){GW.resp=Math.max(0,GW.resp+d);gwBar()}
function gwS(){return GWS[GW.si]}
function gwO(id){return GW.st[id||gwS().id]}
function gwQ(s){return s.inv.n*GW.st[s.id].q}
function gwDays(s){return Math.round(gwQ(s)/GWD*10)/10}
function gwUp(s){var l=0;s.log.forEach(function(x){l+=x[1]});return (420-l)/420*100}
function gwOps(s){return s.people.filter(function(p){return p[2]}).length}
function gwToast(t,bad){var m=document.getElementById("gwtoast");if(!m)return;m.textContent=t;m.className="gwtoast on"+(bad?" bad":"");clearTimeout(GWT.tt);GWT.tt=setTimeout(function(){m.className="gwtoast"},Math.max(2600,t.length*48))}
function gwB(a,l,cl,x){return '<button class="'+(cl||"gwb")+'" data-gw="'+a+'"'+(x||"")+'>'+l+'</button>'}
function gwTry(k){return GW.at[k]=(GW.at[k]||0)+1}

/* ---------- avatars ---------- */
function gwAvG(look){var sk="#E3B98F",body={suit:"#F8FAFC",vest:"#F97316",esd:"#93C5FD",office:"#CBD5E1",guard:"#D6C29A"}[look]||"#93C5FD",hat={vest:'<path d="M17 13a11 9 0 0 1 22 0v2H17z" fill="#FACC15"/>',esd:'<path d="M17 12a11 8 0 0 1 22 0v3H17z" fill="#1E3A8A"/>'}[look]||'<path d="M17.5 13a10.5 9 0 0 1 21 0z" fill="#3B2A20"/>';
 var extra=look==="suit"?'<path d="M28 30v24" stroke="#0E3B2E" stroke-width="3"/><path d="M20 30l8 6 8-6" fill="none" stroke="#1E293B" stroke-width="2"/>':look==="vest"?'<path d="M21 34h14M21 42h14" stroke="#FDE68A" stroke-width="2.5"/>':look==="office"?'<rect x="35" y="34" width="6" height="10" rx="1.5" fill="#334155"/>':'';
 return '<circle cx="28" cy="17" r="10" fill="'+sk+'"/>'+hat+'<rect x="16" y="28" width="24" height="32" rx="7" fill="'+body+'"/>'+extra+'<rect x="10" y="30" width="6" height="24" rx="3" fill="'+body+'"/><rect x="40" y="30" width="6" height="24" rx="3" fill="'+body+'"/><rect x="18" y="58" width="8" height="34" rx="3" fill="#1E293B"/><rect x="30" y="58" width="8" height="34" rx="3" fill="#1E293B"/>'}
function gwAv(look,w){w=w||56;return '<svg viewBox="0 0 56 96" width="'+w+'" height="'+Math.round(w*96/56)+'" aria-hidden="true">'+gwAvG(look)+'</svg>'}
function gwSay(look,name,txt){return '<div class="gwsay">'+gwAv(look,48)+'<div><b>'+gwE(name)+'</b><p>'+txt+'</p></div></div>'}
function gwDir(txt){return gwSay("suit",gwL("dirN"),txt)}

/* ---------- shell ---------- */
function gwOpen(){var st=document.getElementById("gstage");if(!st)return;gwLoad();gwStopW();GWT.mod=null;GWT.pad=null;
 st.innerHTML='<div class="gw2" id="gwroot"><div class="gwbar" id="gwbar"></div><div id="gwview"></div><div class="gwmod" id="gwmod"><div class="gwmodc" id="gwmodc"></div></div><div class="gwtoast" id="gwtoast"></div></div>';gwDraw()}
function gwDraw(){var v=document.getElementById("gwview");if(!v)return;gwBar();var p=GW.ph;
 v.innerHTML=p==="intro"?gwIntro():p==="plan"?gwPlan():p==="gemba"?gwGemba():p==="tour"?gwTour():p==="an"?gwAn():p==="im"?gwIm():p==="ver"?gwVer():p==="qz"?gwQz():gwEnd();
 if(p==="gemba"&&!GW.tip){GW.tip=1;gwSave();gwTip(0)}}
function gwBar(){var b=document.getElementById("gwbar");if(!b||!GW)return;if(GW.ph==="intro"){b.innerHTML="";return}
 var p=GW.ph,lab=p==="plan"?"1 · "+gwL("p1"):p==="gemba"?'<span class="gwdots2">'+GWS.map(function(s,i){return '<i class="'+(i<GW.si?"d":i===GW.si?"o":"")+'"></i>'}).join("")+'</span> '+gwL("stop",{n:GW.si+1})+': '+gwE(gwV(gwS().sh)):p==="tour"?"2 · "+gwL("p2"):p==="an"?"3 · "+gwL("p3"):"4 · "+gwL("p4");
 var any=GWS.some(function(s){return GW.st[s.id].vsm});
 b.innerHTML='<span class="gwch gwst">'+lab+'</span><span class="gwch">'+gwL("clock")+' <b>'+gwT()+'</b></span><span class="gwch">'+gwL("score")+' <b>'+GW.score+'</b></span><span class="gwch'+(GW.resp<60?' lo':GW.resp<100?' md':'')+'">'+gwL("resp")+' <b>'+GW.resp+'%</b></span><span class="gwsp"></span>'+(any?gwB("myvsm",gwL("myvsm"),"gwch gwbtn"):'')+gwB("restart",gwL("restart"),"gwch gwbtn")}
function gwFit(){if(typeof gFit==="function")setTimeout(function(){gFit(document.getElementById("gwroot"))},60)}
function gwMod(h,cl){var m=document.getElementById("gwmod"),c=document.getElementById("gwmodc");if(!m)return;c.className="gwmodc"+(cl?" gwm-"+cl:"");c.innerHTML=h;m.classList.add("on");GWT.mod=1;c.scrollTop=0}
function gwModClose(){var m=document.getElementById("gwmod");if(m)m.classList.remove("on");GWT.mod=null;GWT.pad=null;gwStopW();if(GWT.w&&!GWT.w.fin)GWT.w=null}
function gwDoneP(){return gwAllDone()?'<p class="gwgo">'+gwL("stopDone")+'</p>':''}
function gwRes(title,txt,note,extra){gwMod('<h3 class="gwok">✓ '+gwE(title)+'</h3><p>'+txt+'</p>'+(note?'<p class="gwnote">'+gwL("noted")+' <b>'+gwE(note)+'</b></p>':'')+(extra||'')+'<div class="gwrow r">'+gwB("modok",gwL("cont"))+'</div>')}

/* ---------- number pad ---------- */
function gwPad(o){GWT.pad={v:"",o:o};gwPadDraw()}
function gwPadDraw(){var p=GWT.pad,o=p.o,k=["1","2","3","4","5","6","7","8","9",".","0","bk"];
 gwMod('<h3>'+gwE(o.t)+'</h3>'+(o.s?'<p class="gwsub">'+gwE(o.s)+'</p>':'')+'<div class="gwpadv"><b id="gwpadv">0</b> <span>'+gwE(o.u||"")+'</span></div><div class="gwpad">'+k.map(function(x){return '<button data-gwpk="'+x+'">'+(x==="bk"?"⌫":x==="."?(S.lang==="vi"?",":"."):x)+'</button>'}).join("")+'</div><p class="gwsub">'+gwL("padTip")+'</p><div class="gwrow r">'+gwB("padx",gwL("cancel"),"gwb2")+gwB("padok",gwL("ok"))+'</div>');GWT.pad=p}
function gwPadKey(x){var p=GWT.pad;if(!p)return;if(x==="bk")p.v=p.v.slice(0,-1);else if(x==="."){if(p.v.indexOf(".")<0)p.v=(p.v||"0")+"."}else if(p.v.length<9)p.v=p.v==="0"?x:p.v+x;var e=document.getElementById("gwpadv");if(e)e.textContent=p.v===""?"0":p.v.replace(".",S.lang==="vi"?",":".")}
function gwPadOk(){var p=GWT.pad;if(!p||p.v==="")return;var v=parseFloat(p.v),o=p.o;o.ok(v,o)}
function gwPadRetry(o,hint){gwToast(hint,1);GWT.pad={v:"",o:o};gwPadDraw()}
/* graded number: first wrong → hint and retry; second wrong → answer */
function gwAsk(key,o,a,tol,hint,done){o.ok=function(v){var tr=gwTry(key);if(Math.abs(v-a)<=tol){gwAdd(tr===1?20:10);done(true)}else if(tr<2)gwPadRetry(o,hint);else done(false)};gwPad(o)}

/* ---------- intro ---------- */
function gwIntro(){return '<div class="gwc gwintro"><div class="gwhero">'+gwAv("esd",60)+'</div><h2>Gemba Walk</h2><p class="gwco">'+gwL("co")+'</p><p>'+gwL("introP")+'</p><div class="gwparts">'+[1,2,3,4].map(function(i){return '<div><b>'+i+'. '+gwL("p"+i)+'</b><span>'+gwL("p"+i+"d")+'</span></div>'}).join("")+'</div><div class="gwrow c">'+gwB("start",gwL(GW.started?"resume":"start"),"gwb big go")+'</div><p class="gwsub c">'+gwL("dur")+'</p></div>'}

/* ---------- Part 1 · Plan ---------- */
function gwPlan(){var k=GW.pl,h='<div class="gwc">';
 if(k===0)h+=gwDir(gwL("o1"))+'<div class="gwrow r">'+gwB("pl",gwL("readOrder"))+'</div>';
 else if(k===1)h+='<div class="gwmail"><div class="gwmailh">'+gwL("mailH")+'</div><p>'+gwL("mailB")+'</p></div><div class="gwrow r">'+gwB("pdem",gwL("calcDem"))+'</div>';
 else if(k===2)h+=gwDir(gwL("o2"))+'<div class="gwnotep">'+[["sh1","480 min"],["sh2","45 min"],["sh3","15 min"],["sh4",(S.lang==="vi"?"600 loa":"600 speakers")]].map(function(r){return '<div><span>'+gwL(r[0])+'</span><span>'+r[1]+'</span></div>'}).join("")+'</div><div class="gwrow r">'+gwB("ptakt",gwL("calcTakt"))+'</div>';
 else if(k===3)h+=gwDir(gwL("o3"))+'<div class="gwrules">'+[1,2,3,4].map(function(i){return '<div><b>'+gwL("r"+i)+'</b><span>'+gwL("r"+i+"d")+'</span></div>'}).join("")+'</div><div class="gwrow r">'+gwB("pl",gwL("goEsd"),"gwb go")+'</div>';
 else{GWT.esd=GWT.esd||{};h+='<h3>'+gwL("esdH")+'</h3><p class="gwsub">'+gwL("esdP")+'</p><div class="gwesd">'+[1,2,3,4,5,6,7].map(function(i){return '<button class="gwei'+(GWT.esd[i]?' on':'')+'" data-gwe="'+i+'">'+gwL("e"+i)+'</button>'}).join("")+'</div><div class="gwrow r">'+gwB("esd",gwL("enter"),"gwb go")+'</div>'}
 return h+'</div>'}
function gwEsd(){var sel=GWT.esd||{},trap=[5,6,7].filter(function(i){return sel[i]});GW.esdT++;
 if(trap.length){GW.min+=5;gwResp(-5);gwToast(gwL("esdTrap",{x:trap.map(function(i){return gwL("e"+i)}).join(", ")}),1);gwSave();return}
 if([1,2,3,4].some(function(i){return !sel[i]})){gwToast(gwL("esdMiss"),1);return}
 if(GW.esdT===1){GW.b.esd=1;gwAdd(20)}GW.ph="gemba";GW.si=0;GWT={};GW.min+=3;gwSave();gwDraw();gwFit()}
function gwTip(i){var T=["w1","w2","w3"];if(i>2){gwModClose();return}gwMod('<h3>'+(i===0?'🏭 '+gwL("w1H"):'💡')+'</h3><p>'+gwL(T[i])+'</p><div class="gwdots">'+T.map(function(x,j){return '<i class="'+(j===i?'on':'')+'"></i>'}).join("")+'</div><div class="gwrow sb">'+gwB("tipx",gwL("skip"),"gwb2")+gwB("tip",gwL("next"),"gwb",' data-i="'+(i+1)+'"')+'</div>')}

/* ---------- Part 2 · Gemba view ---------- */
function gwNextT(){var s=gwS(),o=gwO();return s.tasks.filter(function(t){return !o.done[t]})[0]}
function gwTN(t){return gwL("t_"+t,{w:gwS().wk.sh})}
function gwGemba(){var s=gwS(),o=gwO(),nx=gwNextT(),h='';
 h+='<div class="gwnext">'+(nx?'<span>👉 '+gwL("nextTask")+' <b>'+gwE(gwTN(nx))+'</b></span>'+gwB("showme",gwL("showMe"),"gwb sm"):'<span>✅ '+gwL("allDone")+'</span>'+gwB("fill",'✏️ '+gwL("fill"),"gwb sm go"))+'</div>';
 h+='<div class="gwscw">'+gwScene()+'</div><div id="gwcntb">'+gwCntBar()+'</div>';
 h+='<div class="gwchips">'+s.tasks.map(function(t){return '<button class="gwchip'+(o.done[t]?' ok':'')+'" data-gwt="'+t+'">'+(o.done[t]?'✓ ':'○ ')+gwE(gwTN(t))+'</button>'}).join("")+'<span class="gwsp"></span>'+gwB("fill",'✏️ '+gwL("fill"),"gwchip fillb"+(nx?'':' ready'))+'</div>';
 return h}
function gwRe(){if(GW.ph!=="gemba"){gwDraw();return}var v=document.getElementById("gwview");if(v)v.innerHTML=gwGemba();gwBar()}
function gwCntBar(){if(GWT.counting!==gwS().id)return '';var s=gwS(),o=gwO(),n=0,q=0;for(var i=0;i<s.inv.n;i++)if(o.cnt[i]){n++;q+=o.q}
 return '<div class="gwcbar"><div><b>'+gwL("cntH",{c:gwV(s.inv.c)})+'</b><span>'+gwL("cntP",{n:n})+'</span></div><b class="gwbig">'+gwN(q)+'</b><span>'+gwL("pieces")+'</span><span class="gwsp"></span>'+gwB("cntdone",gwL("cntDone"),"gwb go")+gwB("cntre",gwL("cntAgain"),"gwb3")+'</div>'}

/* ---------- the scene (flat illustration) ---------- */
function gwFig(x,y,look,sc,attr){return '<g'+(attr||'')+' transform="translate('+x+','+y+') scale('+(sc||1)+') translate(-28,-96)">'+gwAvG(look)+'</g>'}
function gwTick(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="#16A34A"/><path d="M'+(x-4)+' '+y+'l3 3 5-6" stroke="#fff" stroke-width="2" fill="none"/>'}
function gwCont(s,i,x,y){var o=gwO(s.id),k=s.id,on=o.cnt[i],c=GWT.counting===s.id,g='',ty=k==="sol"?-70:-56;
 if(k==="fg")g='<rect x="-30" y="-36" width="60" height="30" rx="2" fill="#D97757"/><path d="M-30 -21h60M0 -36v30" stroke="#B4553A"/><rect x="-32" y="-6" width="64" height="7" fill="#7C4A1E"/>';
 else if(k==="sol")g='<rect x="-20" y="-50" width="40" height="50" rx="2" fill="none" stroke="#94A3B8" stroke-width="3"/>'+[0,1,2,3].map(function(j){return '<rect x="-16" y="'+(-46+j*11)+'" width="32" height="6" fill="#16A34A"/>'}).join("");
 else if(k==="smt")g='<rect x="-28" y="-34" width="56" height="34" rx="2" fill="#C8A26B"/><path d="M-28 -24h56" stroke="#A9834C"/><text y="-8" text-anchor="middle" font-size="9" font-weight="700" fill="#6B4E26">IC</text>';
 else g='<rect x="-28" y="-16" width="56" height="16" rx="2" fill="#60A5FA"/><rect x="-28" y="-28" width="56" height="12" rx="2" fill="#3B82F6"/>';
 return '<g class="gwct'+(on?' ok':'')+(c?' live':'')+'" data-gwc="'+i+'" transform="translate('+x+','+y+')"><rect x="-32" y="-74" width="64" height="80" fill="#000" fill-opacity="0"/>'+g+'<rect x="-17" y="'+ty+'" width="34" height="17" rx="3" fill="#FACC15" stroke="#CA8A04"/><text y="'+(ty+13)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#422006">'+o.q+'</text>'+(on?gwTick(22,ty):'')+'</g>'}
function gwHot(t,x,y,inner,lab){var o=gwO(),d=o.done[t],hl=GWT.hl===t;return '<g class="gwhs'+(d?' ok':'')+(hl?' hl':'')+'" data-gwt="'+t+'" transform="translate('+x+','+y+')">'+(hl?'<circle r="40" class="gwring"/>':'')+inner+(lab?'<text y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">'+gwE(lab)+'</text>':'')+(d?gwTick(20,-22):'')+'</g>'}
function gwWarn(x,y,x2){var o=gwO(),w=gwWasteOf(x2),d=w&&o.ws[w.k],sm=x2==="sk",hl=GWT.hl==="waste"&&!x2;if(d&&x2)return '';
 return '<g class="gwhs'+(d?' ok':'')+(hl?' hl':'')+'" data-gwt="waste"'+(x2?' data-gwx="'+x2+'"':'')+' transform="translate('+x+','+y+')"'+(sm?' opacity=".6"':'')+'>'+(hl?'<circle r="40" class="gwring"/>':'')+'<path d="M0 -'+(sm?13:24)+'L'+(sm?14:26)+' '+(sm?10:20)+'H-'+(sm?14:26)+'z" fill="#FACC15" stroke="#A16207" stroke-width="2"/><text y="'+(sm?7:14)+'" text-anchor="middle" font-size="'+(sm?13:22)+'" font-weight="900" fill="#422006">!</text>'+(sm?'':'<text y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">'+gwL("look")+'</text>')+(d?gwTick(20,-18):'')+'</g>'}
function gwScene(){var s=gwS(),o=gwO(),k=s.id,vi=S.lang==="vi",h='<svg class="gwsc" viewBox="0 0 1000 420" role="img" aria-label="'+gwE(gwV(s.n))+'">';
 h+='<rect width="1000" height="420" fill="#E5E9EF"/><rect width="1000" height="16" fill="#94A3B8"/>'+[120,430,740].map(function(x){return '<rect x="'+x+'" y="16" width="150" height="6" fill="#FEF9C3"/>'}).join("");
 h+='<rect x="0" y="262" width="1000" height="158" fill="#5E8F6E"/><rect x="0" y="252" width="1000" height="12" fill="#94A3B8"/><rect y="276" width="1000" height="5" fill="#FACC15"/><rect y="406" width="1000" height="6" fill="#FACC15"/>';
 h+='<path d="M600 395h46" stroke="#86C29A" stroke-width="10"/><path d="M644 383l16 12-16 12z" fill="#86C29A"/>';
 h+='<rect x="360" y="32" width="290" height="58" rx="5" fill="#0E3B2E"/><text x="505" y="60" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">'+gwE(gwV(s.n))+'</text><text x="505" y="80" text-anchor="middle" font-size="12" fill="#A7F3D0">'+gwE(gwV(s.sub))+'</text>';
 h+='<rect x="190" y="40" width="96" height="44" rx="3" fill="#FACC15"/><text x="238" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#422006">'+(vi?"KHU VỰC":"ESD")+'</text><text x="238" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#422006">'+(vi?"ESD":"PROTECTED")+'</text><rect x="40" y="34" width="120" height="70" fill="#BFDBFE" stroke="#94A3B8" stroke-width="3"/>';
 if(k==="fg")h+='<rect x="640" y="110" width="170" height="250" fill="#64748B"/>'+[0,1,2,3,4,5,6,7,8,9,10].map(function(i){return '<rect x="640" y="'+(116+i*22)+'" width="170" height="3" fill="#475569"/>'}).join("")+'<rect x="690" y="122" width="70" height="24" fill="#FACC15"/><text x="725" y="139" text-anchor="middle" font-size="12" font-weight="800" fill="#422006">DOCK 1</text><rect x="830" y="230" width="150" height="100" fill="#F8FAFC" stroke="#0E3B2E" stroke-width="2"/><text x="905" y="285" text-anchor="middle" font-size="16" font-weight="800" fill="#0E3B2E">CB ELECTRONICS</text><circle cx="860" cy="340" r="13" fill="#1E293B"/><circle cx="950" cy="340" r="13" fill="#1E293B"/>';
 else if(k==="test")h+='<rect x="560" y="250" width="300" height="12" fill="#A16207"/><rect x="572" y="262" width="8" height="70" fill="#713F12"/><rect x="840" y="262" width="8" height="70" fill="#713F12"/><rect x="600" y="190" width="90" height="60" rx="6" fill="#334155"/><circle cx="645" cy="220" r="18" fill="#0F172A"/><circle cx="645" cy="220" r="8" fill="#475569"/><rect x="720" y="210" width="80" height="40" fill="#C8A26B"/>';
 else if(k==="asm")h+='<rect x="440" y="250" width="440" height="12" fill="#A16207"/><rect x="450" y="262" width="8" height="70" fill="#713F12"/><rect x="862" y="262" width="8" height="70" fill="#713F12"/><rect x="440" y="238" width="440" height="12" fill="#475569"/>'+[500,640,780].map(function(x){return '<rect x="'+(x-16)+'" y="222" width="32" height="16" rx="3" fill="#93C5FD"/>'}).join("")+'<rect x="372" y="300" width="56" height="44" rx="3" fill="#94A3B8"/><rect x="372" y="344" width="56" height="5" fill="#64748B"/><circle cx="380" cy="356" r="6" fill="#1E293B"/><circle cx="420" cy="356" r="6" fill="#1E293B"/>';
 else if(k==="sol")h+='<rect x="560" y="250" width="300" height="12" fill="#A16207"/><rect x="572" y="262" width="8" height="70" fill="#713F12"/><rect x="840" y="262" width="8" height="70" fill="#713F12"/><rect x="610" y="222" width="46" height="28" rx="4" fill="#334155"/><path d="M656 228l46-30" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/><circle cx="704" cy="196" r="5" fill="#F97316"/><rect x="740" y="226" width="70" height="24" fill="#C8A26B"/>';
 else if(k==="smt")h+='<rect x="470" y="150" width="400" height="190" rx="12" fill="#64748B"/><rect x="490" y="170" width="170" height="80" rx="6" fill="#0F172A"/><text x="575" y="218" text-anchor="middle" font-size="22" font-weight="800" fill="#4ADE80">SMT</text><rect x="680" y="170" width="170" height="80" rx="6" fill="#94A3B8"/>'+[0,1,2,3,4,5].map(function(i){return '<rect x="'+(692+i*26)+'" y="182" width="18" height="56" rx="2" fill="#475569"/>'}).join("")+'<rect x="470" y="276" width="400" height="12" fill="#1E293B"/>';
 else h+='<rect x="760" y="150" width="140" height="210" rx="4" fill="#94A3B8"/><rect x="780" y="170" width="100" height="60" fill="#E0F2FE"/><rect x="560" y="250" width="160" height="12" fill="#A16207"/><rect x="570" y="262" width="8" height="70" fill="#713F12"/><rect x="702" y="262" width="8" height="70" fill="#713F12"/><rect x="40" y="230" width="260" height="110" rx="4" fill="#F8FAFC" stroke="#0E3B2E" stroke-width="2"/><rect x="300" y="250" width="70" height="80" rx="4" fill="#CBD5E1"/><text x="170" y="290" text-anchor="middle" font-size="15" font-weight="800" fill="#0E3B2E">'+(vi?"XE LINH KIỆN":"COMPONENT TRUCK")+'</text><circle cx="90" cy="350" r="13" fill="#1E293B"/><circle cx="320" cy="350" r="13" fill="#1E293B"/><rect x="640" y="236" width="26" height="14" rx="3" fill="#1E293B"/>';
 if(s.inv){var n=s.inv.n,cols=k==="sol"?5:k==="smt"?3:4,sx=k==="sol"?52:72;
  for(var i=0;i<n;i++){if(i===s.inv.hid)continue;var r=Math.floor(i/cols),c=i%cols,cx=70+c*sx,cy=k==="sol"?(r?370:300):(r?380:310);h+=gwCont(s,i,cx,cy)}
  if(s.inv.hid>=0){var hx=k==="fg"?370:k==="asm"?330:350,hy=k==="sol"?370:380;
   h+=o.hidF?gwCont(s,s.inv.hid,hx,hy):'<g class="gwtarp" data-gwh="1" transform="translate('+hx+','+hy+')">'+(k==="asm"?'<rect x="-30" y="-48" width="60" height="44" rx="4" fill="#94A3B8"/><rect x="-30" y="-6" width="60" height="6" fill="#64748B"/><text y="-20" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">?</text>':k==="sol"?'<rect x="-32" y="-60" width="64" height="62" rx="4" fill="#475569"/><text y="-36" text-anchor="middle" font-size="10" font-weight="800" fill="#FACC15">'+(vi?"SỬA LỖI":"REPAIR")+'</text><text y="-12" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">?</text>':'<path d="M-30 4Q-34 -44 0 -48Q34 -44 30 4z" fill="#2563EB"/><text y="-14" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">?</text>')+'</g>'}
  if(GWT.hl==="count")h+='<circle cx="150" cy="320" r="80" class="gwring"/>'}
 var W={fg:[560,360],test:[760,360],asm:[640,360],sol:[700,360],smt:[520,380],gate:[640,360]}[k];
 if(k==="asm")h+=gwFig(500,360,"esd")+gwFig(780,360,"esd");
 if(k==="smt")h+=gwFig(820,380,"esd");
 if(k==="gate")h+=gwFig(470,370,"guard");
 h+=gwHot("talk",W[0],W[1]-48,'<g transform="translate(0,48)">'+'<g transform="translate(-28,-96)">'+gwAvG(s.wk.look)+'</g><rect x="-30" y="-100" width="60" height="104" fill="#000" fill-opacity="0"/></g>'+(k==="gate"?'<g transform="translate(0,-70)"><rect x="-14" y="-10" width="28" height="18" rx="9" fill="#fff" stroke="#1E293B"/><text y="4" text-anchor="middle" font-size="12">📞</text></g>':''),"");
 if(s.tasks.indexOf("watch")>=0){var wx={test:645,asm:640,sol:680,smt:575}[k],wy={test:150,asm:180,sol:160,smt:128}[k];h+=gwHot("watch",wx,wy,'<circle r="20" fill="#fff" stroke="#0E3B2E" stroke-width="3"/><path d="M0 -10v10l7 5" stroke="#0E3B2E" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-5" y="-27" width="10" height="6" fill="#0E3B2E"/>')}
 if(s.tasks.indexOf("log")>=0)h+=gwHot("log",930,180,'<rect x="-22" y="-28" width="44" height="56" rx="3" fill="#FEF3C7" stroke="#A16207" stroke-width="2"/><rect x="-10" y="-33" width="20" height="9" rx="2" fill="#78350F"/><path d="M-14 -12h28M-14 -2h28M-14 8h20" stroke="#A16207" stroke-width="2"/>',gwL("lgS"));
 if(s.tasks.indexOf("people")>=0)h+=gwHot("people",880,74,'<rect x="-46" y="-30" width="92" height="60" rx="4" fill="#fff" stroke="#0E3B2E" stroke-width="2"/>'+[-26,0,26].map(function(x){return '<circle cx="'+x+'" cy="-6" r="8" fill="#93C5FD"/><rect x="'+(x-9)+'" y="6" width="18" height="12" rx="4" fill="#93C5FD"/>'}).join(""),"");
 if(s.tasks.indexOf("book")>=0)h+=gwHot("book",640,215,'<rect x="-26" y="-20" width="52" height="40" rx="3" fill="#FEF3C7" stroke="#A16207" stroke-width="2"/><path d="M0 -20v40" stroke="#A16207" stroke-width="2"/><path d="M-20 -8h14M-20 2h14M6 -8h14M6 2h14" stroke="#A16207" stroke-width="1.5"/>',gwL("bkS"));
 var WP={fg:[300,170],test:[920,320],asm:[700,150],sol:[300,180],smt:[400,170],gate:[480,160]}[k];h+=gwWarn(WP[0],WP[1]);
 if(k==="asm")h+=gwWarn(870,232,"sk");if(k==="sol")h+=gwWarn(420,215,"inv");
 h+=gwFig(965,400,"vest",0.85);
 return h+'</svg>'}

/* ---------- tasks ---------- */
function gwOpenTask(t,x){var s=gwS(),o=gwO();GWT.hl=null;
 if(t==="count"){if(o.done.count){gwToast("✓ "+gwTN(t));return}GWT.counting=s.id;gwRe();return}
 if(t==="waste"){var w=gwWasteOf(x);if(!w||o.ws[w.k]){gwToast("✓ "+gwV(GWW[w?w.k:"op"][0]));return}gwWasteMod(w);return}
 if(o.done[t]){gwToast("✓ "+gwTN(t));return}
 if(t==="watch")gwWatchMod();else if(t==="log")gwLogMod();else if(t==="people")gwPpMod();else if(t==="talk")gwTalkMod();else if(t==="book")gwBookMod()}
function gwDone(t){var o=gwO();o.done[t]=1;GW.min+=GWCLK[t]||2;gwSave();gwRe()}
function gwAllDone(){var s=gwS(),o=gwO();return s.tasks.every(function(t){return o.done[t]})}
/* count */
function gwCntDone(){var s=gwS(),o=gwO(),n=0;for(var i=0;i<s.inv.n;i++)if(o.cnt[i])n++;
 if(n<s.inv.n){gwToast(gwL("cntMiss"),1);return}var q=gwQ(s),a=gwDays(s);
 gwAsk(s.id+"days",{t:gwL("padDays"),s:gwL("padDaysS",{q:gwN(q)}),u:gwL("uDays")},a,0.051,gwL("padDaysS",{q:gwN(q)}),function(ok){GWT.counting=null;o.nt.cnt=1;gwDone("count");
  gwRes(gwTN("count"),(ok?'':gwE(gwL("ans",{a:gwN(a,1)}))+' ')+gwE(gwL("cntRes",{q:gwN(q),d:gwN(a,1)})),gwN(q)+" = "+gwN(a,1)+" "+gwL("d"),gwDoneP())})}
/* stopwatch */
var GWSC=70;
function gwWatchMod(){var s=gwS();GWT.w=null;gwMod('<h3>⏱ '+gwL("wH",{p:gwV(s.n)})+'</h3><p class="gwsub">'+gwL("wP")+'</p><div class="gwws"><svg viewBox="0 0 400 110" class="gwwsc"><rect width="400" height="110" rx="8" fill="#E5E9EF"/><rect y="84" width="400" height="26" fill="#5E8F6E"/><rect x="40" y="64" width="300" height="9" fill="#A16207"/>'+gwFig(200,108,s.wk.look,0.62)+'<g id="gwwp" transform="translate(50,46)"><rect width="30" height="16" rx="3" fill="#3B82F6"/></g><rect x="335" y="52" width="52" height="16" rx="2" fill="#64748B"/><text x="361" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">'+(S.lang==="vi"?"KHAY":"TRAY")+'</text></svg><div class="gwswt"><b id="gwswc">0.0</b> s <span id="gwswn"></span></div><div class="gwpbar"><i id="gwpb"></i></div><div class="gwev" id="gwev"></div><div id="gwwctl">'+gwB("wgo",'▶ '+gwL("wGo"),"gwb go wide")+'</div><div class="gwlaps" id="gwlaps"></div></div><div class="gwrow r">'+gwB("modx",gwL("close"),"gwb2")+'</div>',"wide")}
function gwWatchGo(){var o=gwO();GWT.w={t0:performance.now(),marks:[],judged:[],fin:false,ends:[],sid:gwS().id};var t=0;o.cyc.forEach(function(c){t+=c*GWSC;GWT.w.ends.push(t)});
 document.getElementById("gwwctl").innerHTML=gwB("lap",gwL("lap"),"gwb go wide lapb");
 var loop=function(){var w=GWT.w;if(!w||w.fin)return;if(!document.getElementById("gwpb")){gwStopW();return}var now=performance.now()-w.t0;
  for(var j=0;j<w.ends.length;j++){if(!w.judged[j]&&now>w.ends[j]+600){w.judged[j]=1;w.marks[j]="Miss";gwLapShow(j)}}
  if(now>w.ends[w.ends.length-1]+650){w.fin=true;gwWatchEnd();return}gwWatchPaint(now);GWT.raf=requestAnimationFrame(loop)};GWT.raf=requestAnimationFrame(loop)}
function gwWatchPaint(now){var w=GWT.w,o=gwO(),i=0;while(i<w.ends.length-1&&now>w.ends[i])i++;var st=i?w.ends[i-1]:0,dur=w.ends[i]-st,f=Math.min(1,(now-st)/dur);
 var b=document.getElementById("gwpb"),c=document.getElementById("gwswc"),n=document.getElementById("gwswn"),e=document.getElementById("gwev"),p=document.getElementById("gwwp");
 if(b)b.style.width=(f*100)+"%";if(c)c.textContent=gwN(Math.min(dur,now-st)/GWSC,1);if(n)n.textContent="· "+gwL("wCyc",{n:i+1});if(p)p.setAttribute("transform","translate("+(50+f*296)+","+(f>0.97?54:46)+")");
 if(e){var ev=i===o.outI&&f>0.3;e.textContent=ev?"⚠ "+gwV(gwS().ev):"";e.className="gwev"+(ev?" on":"")}}
function gwLap(){var w=GWT.w;if(!w||w.fin)return;var now=performance.now()-w.t0,best=-1,bd=1e9;
 w.ends.forEach(function(t,j){if(w.judged[j])return;var d=now-t;if(d>=-450&&d<=600&&Math.abs(d)<bd){bd=Math.abs(d);best=j}});
 if(best<0){gwToast(gwL("early"),1);return}w.judged[best]=1;var m=bd<=160?"Perfect":bd<=400?"Good":"Miss";w.marks[best]=m;if(m==="Perfect")gwAdd(10);else if(m==="Good")gwAdd(5);gwLapShow(best)}
function gwLapShow(j){var w=GWT.w,o=gwO(),e=document.getElementById("gwlaps");if(e)e.insertAdjacentHTML("beforeend",'<span class="gwlp '+w.marks[j]+'">'+o.cyc[j]+' s · '+w.marks[j]+'</span>')}
function gwStopW(){if(GWT.raf){cancelAnimationFrame(GWT.raf);GWT.raf=null}}
function gwWatchEnd(){gwStopW();var o=gwO(),w=GWT.w,c=document.getElementById("gwwctl");if(!c)return;
 c.innerHTML='<p><b>'+gwL("wPick")+'</b></p><div class="gwopts row">'+o.cyc.map(function(v,i){return '<button class="gwopt" data-gwcy="'+i+'"><b>'+v+' s</b><small>'+(w.marks[i]||"")+'</small></button>'}).join("")+'</div>'}
function gwCyPick(i){var s=gwS(),o=gwO(),v=o.cyc[i],good=v===o.ct&&i!==o.outI,tr=gwTry(s.id+"cy");
 var fin=function(ok){GW.eyeN++;if(!ok)GW.eyeMiss=1;if(GW.eyeN>=4&&!GW.eyeMiss)GW.b.eye=1;o.nt.w=1;GWT.w=null;gwDone("watch");
  gwRes(gwTN("watch"),(ok?'':gwE(gwL("ans",{a:o.ct+" s"}))+' ')+gwE(gwL("wRes",{t:o.ct,x:o.cyc[o.outI]})),"C/T "+o.ct+" s",gwDoneP())};
 if(good){gwAdd(tr===1?20:10);fin(tr===1);return}
 if(tr<2){gwToast(i===o.outI?gwL("wOut",{e:gwV(s.ev)}):gwL("wNear"),1);return}fin(false)}
/* log */
function gwLogMod(){var s=gwS();gwMod('<h3>📋 '+gwL("lgH",{p:gwV(s.n)})+'</h3><p class="gwsub">'+gwL("lgP")+'</p><div class="gwnotep">'+s.log.map(function(r){return '<div><span>'+gwE(gwV(r[0]))+'</span><span>'+r[1]+' '+(S.lang==="vi"?"phút":"min")+'</span></div>'}).join("")+'</div><div class="gwrow r">'+gwB("lognote",gwL("lgNote"),"gwb go")+'</div>')}
function gwLogNote(){gwO().nt.lg=1;gwModClose();gwDone("log");gwToast("✓ "+gwL("lgNote"))}
/* people */
function gwPpMod(){var s=gwS(),sel=GWT.pp||{};gwMod('<h3>👥 '+gwL("ppH",{p:gwV(s.n)})+'</h3><p class="gwsub">'+gwL("ppP")+'</p><div class="gwpp">'+s.people.map(function(p,i){return '<button class="gwpc'+(sel[i]?' on':'')+'" data-gwp="'+i+'">'+gwAv(p[2]?(i===0?s.wk.look:"esd"):"office",30)+'<span><b>'+gwE(p[0])+'</b><small>'+gwE(gwV(p[1]))+'</small></span></button>'}).join("")+'</div><div class="gwrow r">'+gwB("ppchk",gwL("check"))+'</div>')}
function gwPpChk(){var s=gwS(),o=gwO(),sel=GWT.pp||{},ok=s.people.every(function(p,i){return !!sel[i]===!!p[2]}),tr=gwTry(s.id+"pp");
 if(!ok&&tr<2){gwToast(gwL("ppBad"),1);return}if(ok)gwAdd(tr===1?20:10);GWT.pp=null;o.nt.pp=1;gwDone("people");
 gwRes(gwTN("people"),(ok?'':gwE(gwL("ppBad"))+' ')+gwE(gwL("ppRes",{n:gwOps(s)})),gwL("ops",{n:gwOps(s)}),gwDoneP())}
/* waste */
function gwWasteOf(x){var s=gwS();return x?s.wastes.filter(function(w){return w.k===x})[0]:s.wastes[0]}
function gwWasteMod(w){GWT.wk=w.k;gwMod('<h3>⚠ '+gwL("wsH")+'</h3><p class="gwsit">'+gwE(gwV(w.t))+'</p><p><b>'+gwL("wsQ")+'</b></p><div class="gwopts g2">'+GWWK.map(function(k){return '<button class="gwopt" data-gww="'+k+'"><b>'+gwE(gwV(GWW[k][0]))+'</b><small>'+gwE(gwV(GWW[k][1]))+'</small></button>'}).join("")+'</div>','wide')}
function gwWastePick(k){var s=gwS(),o=gwO(),a=GWT.wk,w=gwWasteOf(a),tr=gwTry(s.id+"w"+a);
 if(k!==a){gwToast(gwL("wsBad"),1);return}o.ws[a]=1;GW.wf[a]=1;gwAdd(tr===1?15:8);if(Object.keys(GW.wf).length>=8)GW.b.waste=1;
 var main=w===s.wastes[0];if(main)gwDone("waste");else{gwSave();gwRe()}
 gwRes(gwL("wsH"),gwE(gwV(w.x)),gwL("burst",{w:gwV(GWW[a][0])}),main?gwDoneP():'')}
/* talk */
function gwTalkMod(){var s=gwS(),tk=GWT.tk&&GWT.tk.id===s.id?GWT.tk:(GWT.tk={id:s.id,st:0}),nm=gwV(s.wk.n),h='';
 if(tk.st===0){tk.oo=tk.oo||shuffle(["op1","op2","op3"]);h=gwSay(s.wk.look,nm,gwL("busy"))+'<h4>'+gwL("tkOpen")+'</h4><div class="gwopts">'+tk.oo.map(function(k){return '<button class="gwopt" data-gwk="'+k+'">'+gwL(k)+'</button>'}).join("")+'</div>'}
 else if(tk.st===1){tk.qq=tk.qq||shuffle(["q","qa2","qa3"]);h=gwSay(s.wk.look,nm,gwL("sure"))+'<h4>'+gwL("tkAsk")+'</h4><div class="gwopts">'+tk.qq.map(function(k){return '<button class="gwopt" data-gwk="'+k+'">'+(k==="q"?gwE(gwV(s.talk.q)):gwL(k))+'</button>'}).join("")+'</div>'}
 else{h=gwSay(s.wk.look,nm,GW.resp<60?gwL("curt"):gwE(gwV(s.talk.a)));
  if(s.id==="gate")h+='<h4>'+gwL("f_sup")+'?</h4><div class="gwopts">'+GWSUP.map(function(x,i){return '<button class="gwopt" data-gwa="s'+i+'">'+gwE(gwV(x))+'</button>'}).join("")+'</div>';
  else h+='<h4>'+gwL("tkLine")+'</h4><div class="gwopts">'+["day","week","cust","kan","push"].map(function(k){return '<button class="gwopt" data-gwa="'+k+'">'+gwL("l_"+k)+'</button>'}).join("")+'</div>'}
 gwMod(h)}
function gwTalkPick(k){var s=gwS(),tk=GWT.tk;if(!tk)return;var good=tk.st===0?k==="op1":k==="q";
 if(good){tk.st++;gwAdd(10)}else{gwResp(-10);gwToast(gwL("cold",{w:s.wk.sh}),1)}gwSave();gwTalkMod()}
function gwLinePick(k){var s=gwS(),o=gwO(),tr=gwTry(s.id+"ln"),ok=s.id==="gate"?k==="s0":k===s.talk.line;
 if(!ok&&tr<2){gwToast(gwL("lineBad",{w:s.wk.sh}),1);return}if(ok)gwAdd(tr===1?20:10);o.nt.tk=1;GWT.tk=null;gwDone("talk");
 gwRes(gwTN("talk"),(ok?'':gwE(gwL("ans",{a:s.id==="gate"?gwV(GWSUP[0]):gwL("l_"+s.talk.line)}))+' ')+gwE(gwV(s.talk.x)),s.id==="gate"?gwV(GWSUP[0]):gwL("l_"+s.talk.line),gwDoneP())}
/* gate book */
function gwBookMod(){var s=gwS();gwMod('<h3>📒 '+gwL("t_book")+'</h3><div class="gwnotep">'+s.book.map(function(r){return '<div><span>'+gwE(gwV(r[0]))+'</span><span>'+gwE(gwV(r[1]))+'</span></div>'}).join("")+'</div><div class="gwrow r">'+gwB("booknote",gwL("lgNote"),"gwb go")+'</div>')}
function gwBookNote(){gwO().nt.bk=1;gwModClose();gwDone("book");gwToast("✓ "+gwL("lgNote"))}

/* ---------- fill the VSM ---------- */
function gwNotes(s){var o=gwO(s.id),r=[],vi=S.lang==="vi";
 if(o.nt.cnt){var parts=[];for(var i=0;i<s.inv.n;i++)parts.push(o.q);r.push(gwL("n_cnt",{s:parts.join(" + "),q:gwN(gwQ(s))}))}
 if(o.nt.w)r.push(gwL("n_w",{s:o.cyc.join(", "),t:o.ct}));
 if(o.nt.lg)r.push(gwL("n_lg",{s:s.log.map(function(x){return gwV(x[0])+" "+x[1]+" "+(vi?"phút":"min")}).join(" · ")}));
 if(o.nt.pp)r.push(gwL("n_pp",{s:s.people.map(function(p){return p[0]+" ("+gwV(p[1])+")"}).join(", ")}));
 if(o.nt.bk)r.push(gwL("n_bk",{s:s.book.map(function(x){return gwV(x[0])}).join(", ")}));
 if(o.nt.tk)r.push(gwL("n_tk",{w:s.wk.sh,s:gwV(s.talk.a)}));
 return r}
function gwFields(s){var o=gwO(s.id),f=[];
 if(s.id==="gate")return [["del","sel",1,GWDEL],["sup","sel",0,GWSUP]];
 f.push(["pcs","num",gwQ(s),0],["days","num",gwDays(s),0.051]);
 if(s.ct)f.push(["ct","num",o.ct,0],["co","num",s.co,0],["up","num",Math.round(gwUp(s)),1.01],["ops","num",gwOps(s),0]);
 f.push(["line","sel",GWLN.indexOf(s.talk.line),GWLN.map(function(k){return GWX["l_"+k]})]);return f}
function gwFillMod(){var s=gwS(),o=gwO();if(!gwAllDone()){gwToast(gwL("fillFirst"),1);return}if(o.vsm){gwFillDone();return}GWT.fv=GWT.fv||{};
 var h='<h3>✏️ '+gwL("fH",{p:gwV(s.n)})+'</h3><p class="gwsub">'+gwL("fP")+'</p><div class="gwmapw">'+gwMap({zone:s.id})+'</div><div class="gwfill"><div class="gwnb"><b>📝 '+gwL("notes")+'</b>'+gwNotes(s).map(function(x){return '<p>'+gwE(x)+'</p>'}).join("")+'</div><div class="gwff">';
 gwFields(s).forEach(function(x){var id="gwf_"+x[0],v=GWT.fv[x[0]]!=null?GWT.fv[x[0]]:"";
  h+='<label for="'+id+'">'+gwL("f_"+x[0])+'</label>'+(x[1]==="num"?'<input id="'+id+'" inputmode="decimal" autocomplete="off" value="'+gwE(v)+'">':'<select id="'+id+'"><option value="">—</option>'+x[3].map(function(op,i){return '<option value="'+i+'"'+(String(v)===String(i)?' selected':'')+'>'+gwE(gwV(op))+'</option>'}).join("")+'</select>')});
 h+='<div class="gwrow r">'+gwB("modx",gwL("close"),"gwb2")+gwB("fchk",gwL("check"))+'</div></div></div>';gwMod(h,"xl");gwZoneScroll(s.id)}
function gwZoneScroll(id){var w=document.querySelector("#gwmodc .gwmapw");if(w&&w.scrollWidth>w.clientWidth+4)w.scrollLeft=Math.max(0,GWZ[id][0]/1200*w.scrollWidth-30)}
function gwFillChk(){var s=gwS(),o=gwO(),f=gwFields(s),bad=0;GWT.fv={};
 f.forEach(function(x){var el=document.getElementById("gwf_"+x[0]);if(!el)return;GWT.fv[x[0]]=el.value;var v=x[1]==="num"?gwNum(el.value):(el.value===""?null:+el.value),ok=v!=null&&(x[1]==="num"?Math.abs(v-x[2])<=x[3]:v===x[2]);el.classList.toggle("bad",!ok);el.classList.toggle("good",ok);if(!ok)bad++});
 o.vt++;if(bad&&o.vt<2){gwToast(gwL("fBad",{n:bad}),1);return}
 gwAdd(bad?(f.length-bad)*5:(o.vt===1?f.length*10:f.length*5));o.vsm=1;GWT.fv=null;GW.min+=5;gwSave();gwFillDone(bad?gwL("fShow"):gwL("fOk"))}
function gwFillDone(msg){var s=gwS(),last=GW.si>=5;gwMod('<h3 class="gwok">✓ '+(msg||gwL("fOk"))+'</h3><div class="gwmapw">'+gwMap({zone:s.id})+'</div><div class="gwrow r">'+gwB("walk",last?gwL("seeMap"):gwL("walkOn"),"gwb go")+'</div>',"xl");gwZoneScroll(s.id);gwBar()}
function gwWalk(){gwModClose();GWT.counting=null;GWT.hl=null;GWT.tk=null;if(GW.si===2&&!GW.wf.sk)gwToast(gwL("skillHint"));
 if(GW.si<5){GW.si++;GW.min+=4;gwSave();gwDraw();gwFit();return}GW.ph="tour";GW.tour=0;gwSave();gwDraw();gwFit()}

/* ---------- the map ---------- */
var GWZ={gate:[12,128],smt:[132,338],sol:[342,568],asm:[572,798],test:[802,1028],fg:[1032,1192]};
var GWPX={smt:270,sol:500,asm:730,test:960},GWIX={smt:165,sol:385,asm:615,test:845,fg:1075};
function gwMap(op){op=op||{};var L=S.lang==="vi",fut=op.fut,k=function(id){return op.all||GW.st[id].vsm},q='?',
 T=function(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"middle")+'" font-size="'+(o.s||13)+'" font-weight="'+(o.w||600)+'" fill="'+(o.c||"#1E293B")+'">'+gwE(t)+'</text>'},
 G=function(id,txt,o){o=o||{};var kn=k(id);o.c=kn?(o.c||"#64748B"):"#DC2626";if(!kn)o.w=800;return {t:kn?txt:q,o:o}};
 var s='<svg class="gwmap" viewBox="0 0 1200 470" role="img" aria-label="VSM"><rect width="1200" height="470" fill="#fff"/>',Y='<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>';
 if(op.zone){var z=GWZ[op.zone];s+=gwF(Y,{x:z[0],y:118,w:z[1]-z[0],h:268});if(op.zone==="fg")s+=gwF(Y,{x:1032,y:12,w:160,h:104});if(op.zone==="gate")s+=gwF(Y,{x:12,y:12,w:160,h:104})+gwF(Y,{x:172,y:30,w:340,h:30})}
 if(op.hl){var r=op.hl;s+=gwF(Y,{x:r[0],y:r[1],w:r[2],h:r[3]})}
 var fac=function(x,y,a,b){return '<path d="M'+(x-58)+' '+(y+26)+'V'+(y-6)+'l19 12v-12l19 12v-12l19 12v-22h10v38z" fill="#F1F5F9" stroke="#475569" stroke-width="2"/>'+T(x,y+44,a,{s:12,w:700})+(b?T(x,y+60,b,{s:11,c:"#0E7A5A",w:700}):'')};
 s+=fac(1110,52,gwL("cust"),(L?"600/ngày · Takt 42 s":"600/day · Takt 42 s"))+fac(92,52,gwL("supp"));
 s+='<rect x="520" y="30" width="160" height="52" rx="4" fill="#F1F5F9" stroke="#475569" stroke-width="2"/>'+T(600,54,gwL("plan"),{s:12,w:700})+T(600,71,"MRP",{s:11,c:"#64748B"});
 s+='<path d="M1050 50H960l-10-8v16l-10-8H690" fill="none" stroke="#475569" stroke-width="2"/><path d="M682 50l10-6v12z" fill="#475569"/>'+T(870,40,gwL("edi"),{s:11,c:"#64748B"});
 var g=G("gate",gwL("fc"),{s:11});s+='<path d="M520 50H160" stroke="#475569" stroke-width="2"/><path d="M152 50l10-6v12z" fill="#475569"/>'+T(340,42,g.t,g.o);
 g=G("smt",gwL("wk"),{s:11});s+='<path d="M560 82V112H270V186" fill="none" stroke="#475569" stroke-width="2"/><path d="M270 188l-6-10h12z" fill="#475569"/>'+T(400,106,g.t,g.o);
 g=G("sol",gwL("dy"),{s:11});s+='<path d="M600 82V140H500V186" fill="none" stroke="#475569" stroke-width="2"/><path d="M500 188l-6-10h12z" fill="#475569"/>'+T(550,134,g.t,g.o);
 g=G("fg",gwL("dy"),{s:11});s+='<path d="M640 82V112H1075V262" fill="none" stroke="#475569" stroke-width="2"/><path d="M1075 264l-6-10h12z" fill="#475569"/>'+T(860,106,g.t,g.o);
 var trk=function(x,y){return '<g transform="translate('+x+','+y+')"><rect width="30" height="20" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M30 6h10l6 7v7H30z" fill="#fff" stroke="#475569" stroke-width="2"/><circle cx="9" cy="23" r="4" fill="#475569"/><circle cx="38" cy="23" r="4" fill="#475569"/></g>'};
 g=G("gate",gwV(GWDEL[1]),{s:11,w:700});s+='<path d="M92 112V146" stroke="#475569" stroke-width="2"/>'+trk(68,150)+T(92,196,g.t,g.o);
 s+='<path d="M1134 146V114" stroke="#475569" stroke-width="2"/><path d="M1134 112l-6 10h12z" fill="#475569"/>'+trk(1110,150)+T(1134,196,L?"1 lần/ngày":"1×/day",{s:11,c:"#64748B",w:700});
 ["smt","sol","asm","test"].forEach(function(id){var st=gwStop(id),o=GW.st[id],cx=GWPX[id],kn=k(id),ct=fut&&id==="asm"?fut.ct:o.ct,up=fut&&id==="asm"?Math.round(fut.up):Math.round(gwUp(st));
  s+='<rect x="'+(cx-62)+'" y="188" width="124" height="48" rx="3" fill="#E6F4EE" stroke="#0E7A5A" stroke-width="2"/>'+T(cx,207,gwV(st.sh),{s:12,w:800,c:"#0E3B2E"})+T(cx,226,kn?gwL("ops",{n:gwOps(st)}):(L?"? người":"? ops"),{s:11,c:kn?"#0E7A5A":"#DC2626",w:kn?600:800});
  s+='<rect x="'+(cx-62)+'" y="240" width="124" height="64" fill="#fff" stroke="#94A3B8"/>'+[["C/T",kn?ct+" s":q],["C/O",kn?st.co+(L?" phút":" min"):q],["Uptime",kn?up+"%":q]].map(function(r,j){return T(cx-54,259+j*19,r[0],{a:"start",s:11,c:"#64748B"})+T(cx+54,259+j*19,r[1],{a:"end",s:11,w:800,c:r[1]===q?"#DC2626":"#1E293B"})}).join("");
  if(fut&&id==="asm"&&(fut.ct!==o.ct||fut.up>90.5))s+='<rect x="'+(cx-64)+'" y="186" width="128" height="120" rx="4" fill="none" stroke="#16A34A" stroke-width="3"/>'});
 [[332,438],[562,668],[792,898],[1022,1050]].forEach(function(a){s+='<path d="M'+a[0]+' 212H'+(a[1]-10)+'" stroke="#64748B" stroke-width="7" stroke-dasharray="5 4"/><path d="M'+(a[1]-12)+' 203l12 9-12 9z" fill="#64748B"/>'});
 var lead=0,known=true,proc=0;
 ["smt","sol","asm","test","fg"].forEach(function(id){var st=gwStop(id),cx=GWIX[id],kn=k(id),d=fut&&fut.d[id]!=null?fut.d[id]:gwDays(st);if(kn)lead+=d;else known=false;
  s+='<path d="M'+cx+' 270l20 34h-40z" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>'+T(cx,299,"I",{s:13,w:900,c:"#A16207"})+T(cx,322,kn?gwN(fut?Math.round(d*GWD):gwQ(st)):q,{s:11,w:700,c:kn?"#A16207":"#DC2626"});
  if(fut&&d<gwDays(st))s+='<circle cx="'+cx+'" cy="290" r="23" fill="none" stroke="#16A34A" stroke-width="2.5"/>';
  s+=T(cx,370,kn?gwN(d,1)+" "+gwL("d"):q,{s:12,w:800,c:kn?"#A16207":"#DC2626"})});
 ["smt","sol","asm","test"].forEach(function(id){var kn=k(id),c=fut&&id==="asm"?fut.ct:GW.st[id].ct;if(kn)proc+=c;else known=false;s+=T(GWPX[id],420,kn?c+" s":q,{s:12,w:800,c:kn?"#0E7A5A":"#DC2626"})});
 var tl='M120 378';[165,270,385,500,615,730,845,960,1075].forEach(function(x,j,a){var nx=j<a.length-1?(x+a[j+1])/2:1110;tl+=' H'+nx+' V'+(j%2?378:402)});s+='<path d="'+tl+'" fill="none" stroke="#475569" stroke-width="2"/>';
 var showSum=op.sum;lead=Math.round(lead*10)/10;
 s+='<rect x="1036" y="388" width="156" height="72" rx="4" fill="#F8FAFC" stroke="#94A3B8"/>'+[[gwL("lead"),showSum&&known?gwN(lead,1)+" "+gwL("d"):q],[gwL("proc"),showSum&&known?proc+" s":q],[gwL("va"),showSum&&known?gwN(proc/(lead*GWA)*100,3)+"%":q]].map(function(r,j){return T(1044,408+j*20,r[0],{a:"start",s:11,c:"#64748B"})+T(1184,408+j*20,r[1],{a:"end",s:11,w:800,c:r[1]===q?"#DC2626":"#1E293B"})}).join("");
 GWS.forEach(function(st){var o=GW.st[st.id];Object.keys(o.ws).forEach(function(w,j){var z=GWZ[st.id],bx=z[0]+26+j*32,by=st.id==="fg"||st.id==="gate"?236:164;s+='<g transform="translate('+bx+','+by+')"><path d="M0-13l4 7 8-3-3 8 8 3-8 3 3 8-8-3-4 7-4-7-8 3 3-8-8-3 8-3-3-8 8 3z" fill="#FCA5A5" stroke="#DC2626" stroke-width="1.5"/></g>'})});
 return s+'</svg>'}
function gwMyVsm(){gwMod('<h3>🗺 '+gwL("myvsm")+'</h3><div class="gwmapw">'+gwMap({sum:GW.an>2||["im","ver","qz","end"].indexOf(GW.ph)>=0})+'</div><div class="gwrow r">'+gwB("modx",gwL("close"))+'</div>',"xl")}

/* ---------- map tour ---------- */
var GWTH=[[1032,12,160,104],[510,22,560,64],[12,12,160,196],[200,184,830,56],[200,238,830,70],[120,262,1000,70],[320,196,740,32],[130,146,960,36],[110,354,920,76],[1032,384,164,80]];
function gwTour(){var i=GW.tour,t=GWX.tu[i];
 return '<div class="gwc"><h3>'+gwL("tourH")+' · '+(i+1)+'/10</h3><div class="gwtourc"><b>'+gwE(gwV(t[0]))+'</b><p>'+gwE(gwV(t[1]))+'</p></div><div class="gwmapw">'+gwMap({all:true,hl:GWTH[i]})+'</div><div class="gwrow sb">'+(i?gwB("tourb",gwL("back"),"gwb2"):'<span></span>')+(i<9?gwB("tourn",gwL("next")):gwB("toan",gwL("toA"),"gwb go"))+'</div></div>'}

/* ---------- Part 3 · Analyse ---------- */
function gwLT(){var t=0;["smt","sol","asm","test","fg"].forEach(function(id){t+=gwDays(gwStop(id))});return Math.round(t*10)/10}
function gwPT(){var t=0;["smt","sol","asm","test"].forEach(function(id){t+=GW.st[id].ct});return t}
function gwSf(a,salt){var r=gwRng((GW.seed+(salt||0)*97)>>>0),b=a.slice();for(var i=b.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=b[i];b[i]=b[j];b[j]=t}return b}
function gwAn(){var i=GW.an,h='<div class="gwc"><h3>'+gwL("anH")+' · '+(i+1)+'/10</h3>'+gwDir(gwL("aq"+i));
 if(i<=2||i===4||i===5)h+='<div class="gwrow r">'+gwB("anpad",'🔢 '+gwL("answer"))+'</div>';
 else if(i===3){var cs=["smt","sol","asm","test"];h+='<svg class="gwbars" viewBox="0 0 520 230">'+cs.map(function(id,j){var v=GW.st[id].ct,hh=v*3,x=40+j*120;return '<g class="gwbr" data-gwbar="'+id+'"><rect x="'+x+'" y="'+(200-hh)+'" width="80" height="'+hh+'" rx="4" fill="#60A5FA"/><text x="'+(x+40)+'" y="'+(194-hh)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#1E293B">'+v+' s</text><text x="'+(x+40)+'" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">'+gwE(gwV(gwStop(id).sh))+'</text></g>'}).join("")+'<path d="M20 '+(200-GWTK*3)+'H500" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="8 5"/><text x="500" y="'+(194-GWTK*3)+'" text-anchor="end" font-size="13" font-weight="800" fill="#DC2626">Takt 42 s</text></svg>'}
 else if(i===6){var ks=["takt","ct","cap","act"],sel=GWT.mt||{};h+='<div class="gwmatch">'+gwSf(ks,7).map(function(kk){return '<label><span>'+gwL("k_"+kk+"d")+'</span><select data-gwm="'+kk+'"><option value="">'+gwL("pick")+'</option>'+ks.map(function(o){return '<option value="'+o+'"'+(sel[kk]===o?' selected':'')+'>'+gwL("k_"+o)+'</option>'}).join("")+'</select></label>'}).join("")+'</div><div class="gwrow r">'+gwB("mchk",gwL("check"))+'</div>'}
 else if(i===7){var j=GWT.tfi||0,t=GWX.tf[j];h+='<div class="gwtf"><p class="gwsit">'+gwE(gwV(t[0]))+'</p><div class="gwrow">'+gwB("tf",gwL("tru"),"gwb2",' data-v="1"')+gwB("tf",gwL("fal"),"gwb2",' data-v="0"')+'</div><p class="gwsub">'+(j+1)+'/4</p></div>'}
 else if(i===8)h+='<div class="gwopts">'+["smt1","smt2","smt3"].map(function(k){return '<button class="gwopt" data-gwsm="'+k+'">'+gwL(k)+'</button>'}).join("")+'</div>';
 else{var W=gwWhy(),w=GW.why;h+='<div class="gwwhy">'+W.slice(0,w).map(function(x,j){return '<div class="ok"><b>'+gwL("whyH",{n:j+1})+':</b> '+gwE(gwV(x.q))+' → '+gwE(gwV(x.o[0]))+'</div>'}).join("");
  if(w<5)h+='<div><b>'+gwL("whyH",{n:w+1})+':</b> '+gwE(gwV(W[w].q))+'</div></div><div class="gwopts">'+gwSf([0,1,2],w+11).map(function(j){return '<button class="gwopt" data-gwy="'+j+'">'+gwE(gwV(W[w].o[j]))+'</button>'}).join("")+'</div>';
  else h+='</div><p class="gwgo">'+gwL("whyEnd")+'</p><div class="gwrow r">'+gwB("toim",gwL("toI"),"gwb go")+'</div>'}
 h+='<div class="gwmapw sm">'+gwMap({all:true,sum:i>2})+'</div></div>';return h}
function gwWhy(){return [
 {q:["Why is there so much stock between processes?","Vì sao giữa các công đoạn có nhiều hàng?"],o:[["Each area builds to its own schedule and pushes the work on","Mỗi khu làm theo lịch riêng rồi đẩy sang khu sau"],["The operators are too slow","Công nhân làm quá chậm"],["We need a bigger warehouse","Cần kho lớn hơn"]]},
 {q:["Why are big lots pushed?","Vì sao phải đẩy lô lớn?"],o:[["SMT runs each model for days at a time","SMT chạy mỗi model nhiều ngày liền"],["The team leader likes full racks","Tổ trưởng thích kệ đầy"],["Buy a faster SMT machine","Mua máy SMT nhanh hơn"]]},
 {q:["Why does SMT run such long lots?","Vì sao SMT chạy lô dài như vậy?"],o:[["A model change takes 60 minutes","Mỗi lần đổi model mất 60 phút"],["The SMT team is lazy","Đội SMT lười đổi"],["Customers order big lots","Khách đặt lô lớn"]]},
 {q:["Why does a model change take so long?","Vì sao đổi model lâu như vậy?"],o:[["Nobody has separated internal and external changeover work","Chưa ai tách việc làm khi máy dừng và việc làm khi máy chạy"],["The engineer is not well trained","Kỹ sư chưa được đào tạo tốt"],["Hire more engineers","Tuyển thêm kỹ sư"]]},
 {q:["Why has nobody done it?","Vì sao chưa ai làm việc đó?"],o:[["The SMT KPI only measures machine utilisation, so long runs look good","KPI của SMT chỉ đo hiệu suất máy, nên chạy lô dài trông đẹp số"],["People don't care","Mọi người không quan tâm"],["There is no budget for a new machine","Không có ngân sách mua máy mới"]]}]}
function gwAnPad(){var i=GW.an,vi=S.lang==="vi",lt=gwLT(),pt=gwPT(),va=pt/(lt*GWA)*100;
 var A={0:[lt,0.11,gwL("uDays"),["Add every number on the top of the timeline.","Cộng mọi số ở phía trên timeline."]],1:[pt,0,gwL("uSec"),["Add every C/T on the bottom of the timeline.","Cộng mọi C/T ở phía dưới timeline."]],2:[va,0.0021,"%",["Processing seconds ÷ (lead-time days × 25,200) × 100, 3 decimals.","Số giây gia công ÷ (số ngày lead time × 25.200) × 100, lấy 3 số lẻ."]],4:[GWA/52,1.5,gwL("uSpk"),["25,200 ÷ 52","25.200 ÷ 52"]],5:[GWA*0.9/52,2,gwL("uSpk"),["25,200 × 0.9 ÷ 52","25.200 × 0,9 ÷ 52"]]}[i];
 gwAsk("an"+i,{t:gwL("anH"),s:gwV(A[3]),u:A[2]},A[0],A[1],gwV(A[3]),function(ok){var a=i===2?gwN(A[0],3)+"%":i>=4?gwN(Math.floor(A[0])):gwN(A[0],i===0?1:0);
  var ex=i===0?(vi?"Lead time "+a+" ngày: gần 4 tuần, đúng như khách phàn nàn.":"Lead time "+a+" days: almost the 4 weeks the customer complained about."):i===1?(vi?"Chỉ "+a+" giây được gia công.":"Only "+a+" seconds of real work."):i===2?(vi?"Một chiếc loa chờ "+gwN(lt,1)+" ngày để được làm trong khoảng "+pt+" giây: chỉ "+a+" là giá trị gia tăng.":"A speaker waits "+gwN(lt,1)+" days to be worked on for about "+pt+" seconds: only "+a+" adds value."):i===4?(vi?"Công suất lý thuyết "+a+" loa/ngày, đã thiếu so với 600.":"Theoretical capacity "+a+" a day, already short of 600."):gwL("a5x");
  gwMod('<h3 class="gwok">'+(ok?'✓ '+gwL("right"):gwE(gwL("ans",{a:a})))+'</h3><p>'+gwE(ex)+'</p><div class="gwrow r">'+gwB("annext",gwL("cont"))+'</div>')})}
function gwAnNext(){gwModClose();GW.an++;GWT.tfi=0;GWT.mt=null;GW.min+=3;gwSave();gwDraw();gwFit()}

/* ---------- Part 4 · Improve ---------- */
var GWK=[["yam",3,["Balance the assembly line (Yamazumi)","Cân bằng chuyền lắp ráp (Yamazumi)"],["Assembly C/T 52 → ≤ 42 s","C/T lắp ráp 52 → ≤ 42 s"]],["smed",3,["SMED on SMT","SMED cho SMT"],["Model change 60 → 15 min, small daily lots","Đổi model 60 → 15 phút, lô nhỏ hằng ngày"]],["sup",2,["Supermarket + kanban after SMT","Supermarket + kanban sau SMT"],["Right model at the right time; removes the 30 min waiting at assembly","Đúng model, đúng lúc; bỏ 30 phút chờ ở lắp ráp"]],["fifo",2,["FIFO lane, max 300, before assembly","Làn FIFO tối đa 300 trước lắp ráp"],["Stock before assembly → 0.5 d","Tồn trước lắp ráp → 0,5 ngày"]],["cell",2,["Assembly + test flow cell","Ô sản xuất liền lắp ráp + test"],["Stock before test → 0","Tồn trước test → 0"]],["fgs",2,["Finished-goods supermarket + heijunka","Supermarket thành phẩm + heijunka"],["Finished goods → 1 d","Thành phẩm → 1 ngày"]],["milk",3,["Daily milk run for components","Milk run linh kiện hằng ngày"],["Components → 1 d","Linh kiện → 1 ngày"]],["sw",2,["Standard work + daily management","Công việc chuẩn + quản lý hằng ngày"],["Locks the balance; hourly board, 10-min meeting, tool check; removes 12 min tool stops","Khoá cách cân bằng; bảng sản lượng theo giờ, họp 10 phút, kiểm tra dụng cụ; bỏ 12 phút dừng vì dụng cụ"]],["bsmt",4,["Buy a high-speed SMT machine","Mua máy SMT tốc độ cao"],["",""]],["ot",2,["Sunday overtime","Tăng ca Chủ nhật"],["",""]],["insp",2,["Extra end-of-line inspector","Thêm người kiểm tra cuối chuyền"],["",""]]];
function gwFut(kz){var D=function(id){return gwDays(gwStop(id))},d={};
 d.smt=kz.milk?1:D("smt");d.sol=kz.sup?(kz.smed?1:Math.round(D("sol")*0.6*10)/10):D("sol");d.asm=kz.fifo?0.5:D("asm");d.test=kz.cell?0:D("test");d.fg=kz.fgs?1:D("fg");
 var lead=0;for(var k in d)lead+=d[k];lead=Math.round(lead*10)/10;var ct=kz.yam&&GW.yamA?GW.yamA:52,up=(420-(kz.sup?0:30)-(kz.sw?0:12))/420*100;
 return {d:d,lead:lead,ct:ct,up:up,cap:Math.floor(GWA*up/100/ct+1e-9)}}
function gwUsed(){var u=0;GWK.forEach(function(c){if(GW.kz[c[0]])u+=c[1]});return u}
function gwIm(){var u=gwUsed(),f=gwFut(GW.kz),h='<div class="gwc"><h3>'+gwL("imH")+'</h3>'+gwDir(gwL("imP"))+'<div class="gwim"><div class="gwkz"><div class="gwbud'+(u>16?' over':'')+'"><b>'+gwL("budget",{u:u})+'</b><i style="width:'+Math.min(100,u/16*100)+'%"></i></div>';
 GWK.forEach(function(c){var on=GW.kz[c[0]];h+='<button class="gwk'+(on?' on':'')+'" data-gwkz="'+c[0]+'"><span class="gwkc">'+c[1]+'</span><span><b>'+gwE(gwV(c[2]))+'</b>'+(c[3][0]?'<small>'+gwE(gwV(c[3]))+'</small>':'')+'</span></button>'});
 h+='</div><div class="gwimr"><div class="gwmet">'+[[gwL("m_lead"),gwN(gwLT(),1),gwN(f.lead,1)+" "+gwL("d"),f.lead<=7],[gwL("m_cap"),"436",f.cap,f.cap>=600],[gwL("m_ct"),"52 s",f.ct+" s",f.ct<=42],[gwL("m_up"),"90%",Math.round(f.up)+"%",f.up>=99.9]].map(function(m){return '<div class="'+(m[3]?'good':'')+'"><span>'+m[0]+'</span><s>'+m[1]+'</s><b>'+m[2]+'</b></div>'}).join("")+'</div><div class="gwmapw">'+gwMap({all:true,fut:f,sum:true})+'</div></div></div><div class="gwrow r">'+gwB("lock",gwL("lock"),"gwb go"+(u>16?" dis":""))+'</div></div>';return h}
function gwKz(k){if(k==="yam"&&!GW.kz.yam){GWT.ys=null;gwYamMod();return}GW.kz[k]=!GW.kz[k];if(k==="yam"&&!GW.kz.yam)GW.yamA=null;gwSave();gwDraw()}
var GWYE=[["b",14,["Fit board","Đặt bảng mạch"]],["w",12,["Route wires","Đi dây"]],["s",10,["Board screws","Vít bảng mạch"]],["p",16,["Fit battery","Lắp pin"]],["n",8,["Buttons","Lắp nút"]],["k",12,["Fit speaker","Lắp loa"]],["g",10,["Glue","Bôi keo"]],["c",14,["Close cover","Đóng vỏ"]],["v",12,["Case screws","Vít vỏ"]],["l",8,["Label","Dán nhãn"]]];
var GWYC=["#60A5FA","#A78BFA","#F59E0B","#F87171","#34D399","#F472B6","#22D3EE","#FBBF24","#818CF8","#4ADE80"];
function gwYamTot(){var a=GWT.ya,t=[0,0,0];GWYE.forEach(function(e){t[a[e[0]]]+=e[1]});return t}
function gwYamMod(){if(!GWT.ya)GWT.ya={b:0,w:0,s:0,p:0,n:1,k:1,g:1,c:2,v:2,l:2};var a=GWT.ya,tot=gwYamTot(),ok=tot.every(function(t){return t<=GWTK}),sc=4;
 var h='<h3>'+gwL("yamH")+'</h3><p class="gwsub">'+gwL("yamP")+'</p><div class="gwyam" style="height:'+(60*sc+40)+'px">'+[0,1,2].map(function(c){var col=GWYE.map(function(e,i){return [e,i]}).filter(function(x){return a[x[0][0]]===c});
  return '<div class="gwyc'+(tot[c]>GWTK?' over':'')+'" data-gwyc="'+c+'"><div class="gwyst">'+col.map(function(x){return '<button class="gwye'+(GWT.ys===x[0][0]?' sel':'')+'" data-gwye="'+x[0][0]+'" style="height:'+(x[0][1]*sc)+'px;background:'+GWYC[x[1]]+'">'+gwE(gwV(x[0][2]))+' · '+x[0][1]+' s</button>'}).join("")+'</div><b>'+gwL("op",{n:c+1})+': '+tot[c]+' s</b></div>'}).join("")+'<div class="gwytk" style="bottom:'+(30+GWTK*sc)+'px"><span>Takt 42 s</span></div></div>';
 h+='<div class="gwrow sb">'+gwB("modx",gwL("cancel"),"gwb2")+(ok?'<span class="gwok">'+gwL("yamOk",{a:tot[0],b:tot[1],c:tot[2]})+'</span>'+gwB("yamok",gwL("yamDone"),"gwb go"):'')+'</div>';gwMod(h,"wide")}
function gwYamOk(){var t=gwYamTot();GW.yamA=Math.max.apply(null,t);GW.kz.yam=1;gwAdd(20);gwModClose();gwSave();gwDraw()}
function gwLock(){if(gwUsed()>16){gwToast(gwL("over"),1);return}var f=gwFut(GW.kz),sw=GW.kz.sw,c30=sw?f.cap:Math.floor(GWA*((420-(GW.kz.sup?0:30)-12)/420)/(GW.kz.yam?46:52));
 GW.ver={f:f,c30:c30,s1:!!sw&&f.cap>=GWD,s2:!GW.kz.bsmt&&!GW.kz.ot&&!GW.kz.insp,s3:f.lead<=7};gwSave();
 gwMod('<h3>📅 '+gwL("d30H")+'</h3><p>'+gwE(sw?gwL("d30ok",{c:gwN(c30)}):gwL("d30no",{c:gwN(c30)}))+'</p><p class="gwgo">'+gwL("d30m")+'</p><div class="gwrow r">'+gwB("tover",gwL("cont"))+'</div>')}
function gwVer(){var v=GW.ver,n=(v.s1?1:0)+(v.s2?1:0)+(v.s3?1:0),f=v.f;
 var h='<div class="gwc"><h3>'+gwL("verH")+'</h3>'+gwDir(gwL(n===3?"v3":n===2?"v2":"v1"))+'<div class="gwstars">'+[1,2,3].map(function(i){return '<div class="'+(v["s"+i]?'on':'')+'"><span>'+(v["s"+i]?'★':'☆')+'</span>'+gwL("s"+i)+'</div>'}).join("")+'</div>';
 if(!GW.kz.milk)h+='<p class="gwsit">'+gwL("milkL")+'</p>';
 h+='<div class="gwmet">'+[[gwL("m_lead"),gwN(gwLT(),1)+" "+gwL("d"),gwN(f.lead,1)+" "+gwL("d")],[gwL("m_cap"),"436",gwN(v.c30)],[gwL("va"),gwN(gwPT()/(gwLT()*GWA)*100,3)+"%",gwN((gwPT()-52+f.ct)/(f.lead*GWA)*100,3)+"%"]].map(function(m){return '<div><span>'+m[0]+'</span><s>'+m[1]+'</s><b>'+m[2]+'</b></div>'}).join("")+'</div><div class="gwmapw">'+gwMap({all:true,fut:f,sum:true})+'</div><div class="gwrow sb">'+gwB("reim",gwL("retryI"),"gwb2")+gwB("toqz",gwL("toQ"),"gwb go")+'</div></div>';return h}

/* ---------- quiz ---------- */
var GWQ=[
 [["Takt time is…","Takt time là…"],[["the pace of customer demand","nhịp nhu cầu của khách hàng"],["how fast the fastest machine runs","tốc độ của máy nhanh nhất"],["the average cycle time","cycle time trung bình"]],["Available time ÷ customer demand: 25,200 ÷ 600 = 42 s.","Thời gian có ÷ nhu cầu khách: 25.200 ÷ 600 = 42 s."]],
 [["Why does a VSM walk start at the shipping dock?","Vì sao đi VSM bắt đầu từ kho xuất hàng?"],[["The value stream is defined by the customer","Chuỗi giá trị được xác định từ khách hàng"],["It is closest to the office","Nó gần văn phòng nhất"],["Shipping has the most problems","Kho xuất có nhiều vấn đề nhất"]],["You walk upstream so every process is seen from the customer's point of view.","Đi ngược dòng để nhìn mọi công đoạn từ góc nhìn khách hàng."]],
 [["Stock found under a cover is…","Hàng tìm thấy dưới tấm che là…"],[["still inventory and goes on the map","vẫn là tồn kho và phải ghi lên bản đồ"],["not counted, it is out of the flow","không tính vì nằm ngoài dòng chảy"],["scrap","phế phẩm"]],["Hidden stock is still stock and still adds lead time.","Hàng giấu vẫn là tồn kho và vẫn cộng vào lead time."]],
 [["Five cycles: 52, 51, 70, 53, 52 s. The cycle time is…","Năm chu kỳ: 52, 51, 70, 53, 52 s. Cycle time là…"],[["52 s","52 s"],["55.6 s (the average)","55,6 s (trung bình)"],["70 s (the worst case)","70 s (trường hợp xấu nhất)"]],["Take the typical repeatable cycle; the 70 s cycle was a disturbance.","Lấy chu kỳ điển hình lặp lại; chu kỳ 70 s là sự cố."]],
 [["Uptime is…","Uptime là…"],[["(available time − lost minutes) ÷ available time","(thời gian có − phút mất) ÷ thời gian có"],["cycle time ÷ takt","cycle time ÷ takt"],["output ÷ demand","sản lượng ÷ nhu cầu"]],["Changeover and breakdown minutes are lost minutes.","Phút đổi model và phút hỏng máy đều là phút mất."]],
 [["The bottleneck is the process…","Điểm nghẽn là công đoạn…"],[["whose cycle time is above takt","có cycle time vượt takt"],["with the most inventory in front","có nhiều hàng chờ phía trước nhất"],["with the most expensive machine","có máy đắt nhất"]],["Assembly at 52 s cannot keep a 42 s takt.","Lắp ráp 52 s không theo kịp takt 42 s."]],
 [["A value-added ratio of 0.03% tells you…","Tỷ lệ giá trị gia tăng 0,03% cho biết…"],[["almost all lead time is waiting","gần như toàn bộ lead time là chờ đợi"],["operators work too slowly","công nhân làm quá chậm"],["machines are too old","máy móc quá cũ"]],["The product waits days to be worked on for seconds.","Sản phẩm chờ nhiều ngày để được làm trong vài giây."]],
 [["SMED reduces…","SMED giảm…"],[["changeover time, so lots can get smaller","thời gian đổi model, để lô nhỏ lại"],["the cycle time of each piece","cycle time của từng sản phẩm"],["the number of operators","số người vận hành"]],["Short changeovers make small daily lots economic.","Đổi model nhanh thì chạy lô nhỏ hằng ngày mới kinh tế."]],
 [["A supermarket with kanban…","Supermarket kèm kanban…"],[["lets the next process pull what it uses","cho công đoạn sau kéo đúng thứ nó dùng"],["stores as much as possible","chứa càng nhiều càng tốt"],["replaces the schedule with a forecast","thay lịch bằng dự báo"]],["Upstream only replaces what was taken.","Công đoạn trước chỉ làm bù phần đã bị lấy đi."]],
 [["Standard work and daily management are needed because…","Cần công việc chuẩn và quản lý hằng ngày vì…"],[["they keep the improvement from sliding back","chúng giữ cải tiến không bị trôi về cũ"],["they replace kaizen","chúng thay thế kaizen"],["auditors ask for them","kiểm toán yêu cầu"]],["Tools create improvement; a management system sustains it.","Công cụ tạo ra cải tiến; hệ thống quản lý duy trì nó."]]];
function gwQz(){var q=GW.qz,i=q.i,it=GWQ[i],h='<div class="gwc"><h3>'+gwL("qzH",{n:i+1})+'</h3><p class="gwq">'+gwE(gwV(it[0]))+'</p><div class="gwopts">';
 gwSf([0,1,2],i+3).forEach(function(j){var cl=q.a==null?'':j===0?' good':j===q.a?' bad':'';h+='<button class="gwopt'+cl+'" data-gwq="'+j+'"'+(q.a!=null?' disabled':'')+'>'+gwE(gwV(it[1][j]))+'</button>'});
 h+='</div>';if(q.a!=null)h+='<p class="gwsit">'+gwE(gwV(it[2]))+'</p><div class="gwrow r">'+gwB("qznext",i<9?gwL("qzNext"):gwL("qzEnd"),"gwb go")+'</div>';return h+'</div>'}
function gwQzPick(j){var q=GW.qz;if(q.a!=null)return;q.a=j;if(j===0){q.ok++;gwAdd(10)}gwSave();gwDraw()}
function gwQzNext(){var q=GW.qz;q.a=null;if(q.i<9){q.i++;gwSave();gwDraw();return}gwFinish()}
function gwFinish(){GW.ph="end";if(GW.resp>=100)GW.b.resp=1;var v=GW.ver;if(v&&v.s1&&v.s2&&v.s3)GW.b.flow=1;if(!GW.whyMiss&&GW.why>=5)GW.b.root=1;var d=gmData();if(d.best.gw==null||GW.score>d.best.gw)d.best.gw=GW.score;gwSave();gwDraw();gwFit()}
function gwEnd(){var b=GW.b,ks=["esd","hid","waste","eye","resp","root","flow"],v=GW.ver||{},n=(v.s1?1:0)+(v.s2?1:0)+(v.s3?1:0);
 return '<div class="gwc"><h3>🏁 '+gwL("endH")+'</h3><div class="gwmet">'+[[gwL("score"),GW.score],[gwL("resp"),GW.resp+"%"],[gwL("stars"),"★".repeat(n)+"☆".repeat(3-n)],[gwL("wastes"),Object.keys(GW.wf).length+"/8"],[gwL("quiz"),GW.qz.ok+"/10"]].map(function(m){return '<div><span>'+m[0]+'</span><b>'+m[1]+'</b></div>'}).join("")+'</div><h4>'+gwL("badges")+'</h4><div class="gwbdg">'+ks.map(function(k){return '<div class="'+(b[k]?'on':'')+'"><b>🏅 '+gwL("b_"+k)+'</b><small>'+gwL("b_"+k+"d")+'</small></div>'}).join("")+'</div><p class="gwsub">'+gwL("endP")+'</p><div class="gwrow r">'+gwB("myvsm",gwL("myvsm"),"gwb2")+gwB("again",gwL("again"),"gwb go")+'</div></div>'}

/* ---------- events ---------- */
function gwIsGw(){return typeof view!=="undefined"&&view==="games"&&GV==="gw"&&GW&&document.getElementById("gwroot")}
document.addEventListener("keydown",function(e){if(!gwIsGw())return;
 if(GWT.pad){if(/^[0-9]$/.test(e.key)){gwPadKey(e.key);e.preventDefault()}else if(e.key==="."||e.key===","){gwPadKey(".");e.preventDefault()}else if(e.key==="Backspace"){gwPadKey("bk");e.preventDefault()}else if(e.key==="Enter"){gwPadOk();e.preventDefault()}else if(e.key==="Escape")gwModClose();return}
 if((e.key===" "||e.code==="Space")&&GWT.w&&!GWT.w.fin){e.preventDefault();gwLap();return}
 if(e.key==="Enter"&&e.target&&e.target.closest&&e.target.closest(".gwfill")&&e.target.tagName==="INPUT"){e.preventDefault();gwFillChk();return}
 if(e.key==="Escape"&&GWT.mod&&!(GWT.w&&!GWT.w.fin))gwModClose()});
document.addEventListener("change",function(e){var t=e.target;if(!gwIsGw()||!t||!t.dataset)return;if(t.dataset.gwm){GWT.mt=GWT.mt||{};GWT.mt[t.dataset.gwm]=t.value}});
document.addEventListener("click",function(e){if(!gwIsGw())return;var tg=e.target;
 if(tg&&tg.id==="gwmod"){if(!(GWT.w&&!GWT.w.fin)&&!document.querySelector("#gwmodc .gwfill")&&!GWT.pad)gwModClose();return}
 var b=tg.closest&&tg.closest("[data-gw],[data-gwt],[data-gwc],[data-gwh],[data-gwe],[data-gwcy],[data-gwp],[data-gww],[data-gwk],[data-gwa],[data-gwpk],[data-gwbar],[data-gwsm],[data-gwy],[data-gwkz],[data-gwye],[data-gwyc],[data-gwq]");if(!b||!b.closest("#gwroot"))return;
 var d=b.dataset,vi=S.lang==="vi";
 if(d.gw){var a=d.gw;
  if(a==="start"){GW.started=true;if(GW.ph==="intro")GW.ph="plan";gwSave();gwDraw();gwFit()}
  else if(a==="restart"){if(GWT.rq&&Date.now()-GWT.rq<4000){gwModClose();GWT={};gwNew();GW.started=true;GW.ph="plan";gwSave();gwDraw();gwFit()}else{GWT.rq=Date.now();gwToast(gwL("restartQ"))}}
  else if(a==="again"){GWT={};gwNew();GW.started=true;GW.ph="plan";gwSave();gwDraw();gwFit()}
  else if(a==="pl"){GW.pl++;GW.min+=2;gwSave();gwDraw()}
  else if(a==="pdem")gwAsk("dem",{t:gwL("padDem"),s:gwL("padDemS"),u:gwL("uSpk")},600,0,gwL("hDem"),function(ok){gwModClose();if(!ok)gwToast(gwL("ans",{a:"600"}),1);GW.pl=2;GW.min+=2;gwSave();gwDraw()});
  else if(a==="ptakt")gwAsk("takt",{t:gwL("padTakt"),s:gwL("padTaktS"),u:gwL("uSec")},42,0.5,gwL("hTakt"),function(ok){gwModClose();if(!ok)gwToast(gwL("ans",{a:"42 s"}),1);GW.pl=3;GW.min+=2;gwSave();gwDraw()});
  else if(a==="esd")gwEsd();
  else if(a==="tip")gwTip(+d.i);else if(a==="tipx")gwModClose();
  else if(a==="showme"){var nx=gwNextT();GWT.hl=nx;gwRe();if(nx==="talk")gwToast(gwL("tapWorker"))}
  else if(a==="fill")gwFillMod();else if(a==="fchk")gwFillChk();else if(a==="walk")gwWalk();
  else if(a==="cntdone")gwCntDone();else if(a==="cntre"){gwO().cnt={};gwRe()}
  else if(a==="padok")gwPadOk();else if(a==="padx"||a==="modok"||a==="modx")gwModClose();
  else if(a==="wgo")gwWatchGo();else if(a==="lap")gwLap();
  else if(a==="lognote")gwLogNote();else if(a==="booknote")gwBookNote();else if(a==="ppchk")gwPpChk();
  else if(a==="myvsm")gwMyVsm();
  else if(a==="tourn"){GW.tour++;gwSave();gwDraw()}else if(a==="tourb"){GW.tour--;gwSave();gwDraw()}
  else if(a==="toan"){GW.ph="an";GW.an=0;gwSave();gwDraw();gwFit()}
  else if(a==="anpad")gwAnPad();else if(a==="annext")gwAnNext();
  else if(a==="mchk"){var mt=GWT.mt||{},ok=["takt","ct","cap","act"].every(function(k){return mt[k]===k}),tr=gwTry("mt");if(!ok&&tr<2){gwToast(gwL("mBad"),1);return}if(ok)gwAdd(tr===1?20:10);gwMod('<h3 class="gwok">'+(ok?'✓ '+gwL("right"):'📘')+'</h3>'+["takt","ct","cap","act"].map(function(k){return '<p class="gwsit"><b>'+gwL("k_"+k)+'</b>: '+gwL("k_"+k+"d")+'</p>'}).join("")+'<div class="gwrow r">'+gwB("annext",gwL("cont"))+'</div>')}
  else if(a==="tf"){var j=GWT.tfi||0,t=GWX.tf[j],ok2=+d.v===t[1];if(ok2)gwAdd(10);gwToast((ok2?"✓ ":"✗ ")+gwV(t[2]),!ok2);GWT.tfi=j+1;if(GWT.tfi>=4)setTimeout(gwAnNext,1400);else gwDraw()}
  else if(a==="toim"){GW.ph="im";gwSave();gwDraw();gwFit()}
  else if(a==="lock")gwLock();else if(a==="tover"){gwModClose();GW.ph="ver";gwSave();gwDraw();gwFit()}
  else if(a==="reim"){GW.ph="im";gwSave();gwDraw()}else if(a==="toqz"){GW.ph="qz";GW.qz={i:0,ok:0,a:null};gwSave();gwDraw();gwFit()}
  else if(a==="yamok")gwYamOk();else if(a==="qznext")gwQzNext();
  return}
 if(d.gwpk){gwPadKey(d.gwpk);return}
 if(d.gwt!==undefined){if(GWT.w&&!GWT.w.fin)return;gwOpenTask(d.gwt,d.gwx);return}
 if(d.gwc!==undefined){var o=gwO();if(o.done.count)return;GWT.counting=gwS().id;GWT.hl=null;o.cnt[d.gwc]=!o.cnt[d.gwc];gwRe();return}
 if(d.gwh!==undefined){var s=gwS(),o2=gwO();if(!o2.hidF){o2.hidF=1;GW.hidN++;gwAdd(15);if(GW.hidN>=3)GW.b.hid=1;GWT.counting=s.id;gwSave();gwRe();gwToast(gwL("hidF",{t:gwV(s.inv.hidT)}))}return}
 if(d.gwe!==undefined){GWT.esd=GWT.esd||{};GWT.esd[d.gwe]=!GWT.esd[d.gwe];b.classList.toggle("on");return}
 if(d.gwcy!==undefined){gwCyPick(+d.gwcy);return}
 if(d.gwp!==undefined){GWT.pp=GWT.pp||{};GWT.pp[d.gwp]=!GWT.pp[d.gwp];b.classList.toggle("on");return}
 if(d.gww!==undefined){gwWastePick(d.gww);return}
 if(d.gwk!==undefined){gwTalkPick(d.gwk);return}
 if(d.gwa!==undefined){gwLinePick(d.gwa);return}
 if(d.gwbar!==undefined){var tr2=gwTry("bn");if(d.gwbar==="asm"){gwAdd(tr2===1?20:10);gwMod('<h3 class="gwok">✓ '+gwL("right")+'</h3><p>'+gwL("bnOk")+'</p><div class="gwrow r">'+gwB("annext",gwL("cont"))+'</div>')}else gwToast(gwL("bnBad"),1);return}
 if(d.gwsm!==undefined){if(d.gwsm==="smt2"){gwAdd(20);gwMod('<h3 class="gwok">✓ '+gwL("right")+'</h3><p>'+gwL("smtX")+'</p><div class="gwrow r">'+gwB("annext",gwL("cont"))+'</div>')}else gwToast(gwL("smtBad"),1);return}
 if(d.gwy!==undefined){if(+d.gwy===0){GW.why++;gwAdd(10);gwSave();gwDraw()}else{GW.whyMiss=1;gwResp(-5);gwToast(gwL("whyBad"),1)}return}
 if(d.gwkz!==undefined){gwKz(d.gwkz);return}
 if(d.gwye!==undefined){var ya=GWT.ya;if(GWT.ys&&GWT.ys!==d.gwye&&ya[GWT.ys]!==ya[d.gwye]){ya[GWT.ys]=ya[d.gwye];GWT.ys=null}else GWT.ys=GWT.ys===d.gwye?null:d.gwye;gwYamMod();return}
 if(d.gwyc!==undefined){if(GWT.ys){GWT.ya[GWT.ys]=+d.gwyc;GWT.ys=null;gwYamMod()}return}
 if(d.gwq!==undefined){gwQzPick(+d.gwq);return}});

/* ---------- hub registration ---------- */
UI.gw_t=B("Gemba Walk","Gemba Walk");
UI.gw_d=B("Walk the CB Electronics plant upstream: count stock, time the work, talk to people, fill the value stream map stop by stop, then find the bottleneck and design the future state.","Đi ngược dòng nhà máy CB Electronics: đếm tồn kho, bấm giờ, hỏi chuyện, điền bản đồ chuỗi giá trị từng trạm, rồi tìm điểm nghẽn và thiết kế trạng thái tương lai.");
UI.gs_m_gw=B("VSM · about 30 min","VSM · khoảng 30 phút");
GART.gw=function(){var s='<rect x="10" y="88" width="300" height="10" rx="5" fill="#2f3d2f"/>';
 [60,140,220].forEach(function(x){s+='<rect x="'+(x-26)+'" y="52" width="52" height="30" rx="4" fill="#17614B" stroke="#5FE3A9"/>'});
 [100,180].forEach(function(x){s+='<path d="M'+x+' 60l10 18h-20z" fill="none" stroke="#F2C14E" stroke-width="2"/>'});
 s+='<circle cx="270" cy="38" r="8" fill="#e9c9a4"/><rect x="262" y="48" width="16" height="22" rx="6" fill="#F97316"/><rect x="262" y="70" width="6" height="16" fill="#2f4a5a"/><rect x="272" y="70" width="6" height="16" fill="#2f4a5a"/><circle cx="292" cy="58" r="8" fill="none" stroke="#ECF3E6" stroke-width="2.5"/><path d="M298 64l6 6" stroke="#ECF3E6" stroke-width="2.5"/>';
 return s+'<path d="M40 22h200" stroke="#5FE3A9" stroke-width="2"/><path d="M40 22l10-6v12z" fill="#5FE3A9"/><text x="140" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#A7CDBE">'+(S.lang==="vi"?"ĐI NGƯỢC DÒNG":"WALK UPSTREAM")+'</text>'};
