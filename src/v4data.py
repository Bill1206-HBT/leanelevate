# New Library readings and case studies for LeanElevate V4 (paraphrased summaries; facts as reported by each source)
import json

def S(h_en,p_en,li_en,h_vi,p_vi,li_vi):
    return ({"h":h_en,"p":p_en,"li":li_en},{"h":h_vi,"p":p_vi,"li":li_vi})

def case(**k):
    secs=k.pop('secs');k['sections_en']=[a for a,b in secs];k['sections_vi']=[b for a,b in secs];k['kind']='case';return k

H=("Background and problem","Bối cảnh và vấn đề"),("What they did","Họ đã làm gì"),("Results","Kết quả"),("Lessons for your own work","Bài học cho công việc của bạn")

CASES=[
case(id="medtronic-xomed-2004",sector="mfg",date="2004-02-10",source="Lean Enterprise Institute",
 url="https://www.lean.org/the-lean-post/articles/lean-thinking-therapy-spreads-beyond-the-shop/",
 country_en="United States",country_vi="Hoa Kỳ",
 title_en="Medtronic Xomed: lean from the shop floor to shipping, R&D and accounting",
 title_vi="Medtronic Xomed: Lean từ xưởng sản xuất đến giao hàng, R&D và kế toán",
 did_en="Mapped more than 40 product-family value streams, reorganised the plant under five value-stream managers, levelled overseas demand with an electronic pull system, and used a heijunka box to level work in domestic shipping.",
 did_vi="Lập sơ đồ hơn 40 chuỗi giá trị theo họ sản phẩm, tổ chức lại nhà máy dưới năm quản lý chuỗi giá trị, san bằng nhu cầu từ nước ngoài bằng hệ thống kéo điện tử, và dùng hộp heijunka để san đều công việc ở khâu giao hàng nội địa.",
 effect_en="Between 2000 and 2003 total production lead time fell from 253 to 129 days, the cost of a shipped product fell 38% and sales per employee rose 40%. Domestic shipping went from more than 6 hours to 1 hour with 10 people instead of 17.",
 effect_vi="Từ 2000 đến 2003, tổng thời gian sản xuất giảm từ 253 xuống 129 ngày, chi phí mỗi sản phẩm xuất đi giảm 38% và doanh thu trên mỗi nhân viên tăng 40%. Khâu giao hàng nội địa từ hơn 6 giờ còn 1 giờ, với 10 người thay vì 17.",
 results_en=["Total production lead time 253 → 129 days (2000–2003)","Order-to-shipment lead time −54%, labour cost per unit −47%","Scrap −85%, rework −57%, floor space used −50%","On-time shipping within 24 h: mid-80% → consistently high-90%","R&D on-time delivery for instruments 40% → 88% in one year"],
 results_vi=["Tổng thời gian sản xuất 253 → 129 ngày (2000–2003)","Thời gian từ đơn hàng đến giao −54%, chi phí nhân công mỗi sản phẩm −47%","Phế phẩm −85%, làm lại −57%, diện tích sử dụng −50%","Giao trong 24 giờ: từ khoảng 85% lên ổn định trên 95%","R&D giao dụng cụ đúng hạn 40% → 88% trong một năm"],
 practices=["Value stream mapping","Kaizen","Just-in-Time","Kanban","Standardized work"],modules=["waste","m5","m7"],
 secs=[S(H[0][0],"Medtronic Xomed makes microsurgical products for ear, nose and throat specialists at a plant in Jacksonville, Florida, with about 390 employees and some 6,000 end items sold in more than 100 countries. In late 1999 it started Lean to keep up with fast sales growth. Batch processing, high inventory and erratic overseas demand kept disrupting production.",[],
   H[0][1],"Medtronic Xomed sản xuất dụng cụ vi phẫu tai mũi họng tại nhà máy ở Jacksonville, Florida, khoảng 390 nhân viên và khoảng 6.000 mã thành phẩm bán ra hơn 100 nước. Cuối năm 1999 công ty bắt đầu Lean để theo kịp tốc độ tăng doanh số. Sản xuất theo lô, tồn kho cao và nhu cầu thất thường từ nước ngoài liên tục làm gián đoạn sản xuất.",[]),
  S(H[1][0],"The effort spread from the shop floor to every support area.",["Trained 22 managers in value-stream mapping, mapped more than 40 product families and aimed kaizen events at the points with the biggest impact.","Gave five full-time value-stream managers end-to-end ownership, with short daily reviews and a monthly performance review.","Levelled overseas distributor orders with an electronic pull system and target stock levels reviewed every quarter; suppliers got min/max levels.","Restated the accounts from a base year so the real cash savings became visible.","In domestic shipping, removed duplicate scanning, used a heijunka box with 15-minute slots, and redesigned the picking layout; operators later proposed zone picking."],
   H[1][1],"Hoạt động lan từ xưởng sản xuất sang mọi bộ phận hỗ trợ.",["Đào tạo 22 quản lý về sơ đồ chuỗi giá trị, lập sơ đồ cho hơn 40 họ sản phẩm và tập trung sự kiện kaizen vào những điểm có tác động lớn nhất.","Giao cho năm quản lý chuỗi giá trị chuyên trách quyền làm chủ trọn chuỗi, họp nhanh hằng ngày và đánh giá hiệu suất hằng tháng.","San bằng đơn hàng của nhà phân phối nước ngoài bằng hệ thống kéo điện tử và mức tồn kho mục tiêu xem lại mỗi quý; nhà cung cấp được giao mức tối thiểu/tối đa.","Lập lại báo cáo tài chính từ một năm gốc để thấy rõ khoản tiết kiệm tiền mặt thật.","Ở khâu giao hàng nội địa: bỏ quét mã trùng lặp, dùng hộp heijunka với khung 15 phút, bố trí lại khu lấy hàng; sau đó công nhân đề xuất lấy hàng theo vùng."]),
  S(H[2][0],"The box score for 2000–2003 shows lead time, cost, quality and space improving together.",["Total production lead time cut from 253 to 129 days; manufacturing cycle time −97%.","Cost of a shipped product −38%, overall distribution cost −42%, sales per employee +40%.","Scrap −85%, rework −57%, customer-reported defective parts per million −40%, inventory turns doubled.","Domestic shipping (2000 → 2002): lead time from 6+ hours to 1 hour, staff from 17 to 10, distribution cost from 1.84% to 1.31% of sales."],
   H[2][1],"Bảng kết quả 2000–2003 cho thấy thời gian, chi phí, chất lượng và diện tích cùng cải thiện.",["Tổng thời gian sản xuất từ 253 còn 129 ngày; thời gian chu kỳ sản xuất −97%.","Chi phí mỗi sản phẩm xuất đi −38%, tổng chi phí phân phối −42%, doanh thu trên mỗi nhân viên +40%.","Phế phẩm −85%, làm lại −57%, lỗi khách hàng phát hiện (ppm) −40%, vòng quay tồn kho tăng gấp đôi.","Giao hàng nội địa (2000 → 2002): từ hơn 6 giờ còn 1 giờ, nhân sự từ 17 còn 10, chi phí phân phối từ 1,84% còn 1,31% doanh thu."]),
  S(H[3][0],"Offices, warehouses and engineering show the same waste as the shop floor: batches, queues and demand spikes. Organise around value streams, level demand before pushing for flow, and make sure the accounting can actually show the savings.",[],
   H[3][1],"Văn phòng, kho và kỹ thuật cũng có lãng phí giống xưởng: làm theo lô, hàng chờ và nhu cầu dồn cục. Hãy tổ chức theo chuỗi giá trị, san bằng nhu cầu trước khi đòi dòng chảy, và bảo đảm hệ thống kế toán thể hiện được khoản tiết kiệm thật.",[])]),

case(id="coloplast-hungary-2025",sector="mfg",date="2025-10-14",source="Planet Lean",
 url="https://www.planet-lean.com/articles/learning-together-lgn-visits-coloplast-hungary",
 country_en="Hungary",country_vi="Hungary",
 title_en="Coloplast Hungary: distribution lead time from 36–48 hours to 4–5 hours",
 title_vi="Coloplast Hungary: thời gian xử lý ở trung tâm phân phối từ 36–48 giờ còn 4–5 giờ",
 did_en="Ran a one-week Jishuken in the parts distribution centre of this medical-device site in 2020 and a second one on manual packaging in 2023, then built skills with a lean practitioner programme, problem solving for shift leaders and A3 coaching.",
 did_vi="Tổ chức một tuần Jishuken tại trung tâm phân phối của nhà máy thiết bị y tế này năm 2020 và một đợt nữa cho khâu đóng gói thủ công năm 2023, rồi xây dựng năng lực bằng chương trình đào tạo Lean, giải quyết vấn đề cho trưởng ca và kèm cặp A3.",
 effect_en="Lead time from picking to cross-docking fell from 36–48 hours to 12–14 hours in the first Jishuken week and to 4–5 hours by 2025; WIP pallets fell from 177 to 72 and material moves from five to one.",
 effect_vi="Thời gian từ lấy hàng đến xuất chuyển tiếp giảm từ 36–48 giờ xuống 12–14 giờ ngay trong tuần Jishuken đầu tiên và còn 4–5 giờ vào năm 2025; số pallet bán thành phẩm từ 177 còn 72, số lần di chuyển vật tư từ năm còn một.",
 results_en=["Lead time 36–48 h → 12–14 h (Feb 2020) → 4–5 h (Sep 2025)","WIP pallets 177 → 120 → 72","Material moves 5 → 2 → 1","2023: 64 FTE reduction through better use of labour, not layoffs"],
 results_vi=["Thời gian 36–48 giờ → 12–14 giờ (2/2020) → 4–5 giờ (9/2025)","Pallet bán thành phẩm 177 → 120 → 72","Số lần di chuyển vật tư 5 → 2 → 1","Năm 2023: giảm nhu cầu 64 FTE nhờ dùng lao động tốt hơn, không sa thải"],
 practices=["Kaizen","Visual management","A3","SMED"],modules=["m4","m5","m7"],
 secs=[S(H[0][0],"Coloplast, a global medical-device company, was growing 7–8% a year in 2020, and its parts distribution centre (PDC) in Tatabánya expected 30% more volume over five years. Space was tight, work-in-process was high, and orders took 36–48 hours from picking to cross-docking. The driver was growth, not cost cutting.",[],
   H[0][1],"Coloplast, tập đoàn thiết bị y tế toàn cầu, tăng trưởng 7–8% mỗi năm vào năm 2020, và trung tâm phân phối linh kiện (PDC) tại Tatabánya dự kiến sản lượng tăng 30% trong năm năm. Mặt bằng chật, bán thành phẩm nhiều, và đơn hàng mất 36–48 giờ từ lấy hàng đến xuất chuyển tiếp. Động lực là tăng trưởng, không phải cắt giảm chi phí.",[]),
  S(H[1][0],"The team kept working on the same area for five years.",["February 2020: a one-week Jishuken with Lean Global Network coaches and by the end of the week the “fast lane” workaround had been eliminated.","2023: a second Jishuken on manual packaging shifted the mindset toward “thinking in seconds”.","Built capability: a lean practitioner programme, structured problem solving for shift leaders and A3 coaching for engineers.","Made visual management and shop-floor routines part of daily work; in manufacturing the current focus is shorter changeovers with SMED."],
   H[1][1],"Nhóm kiên trì cải tiến cùng một khu vực trong năm năm.",["Tháng 2/2020: một tuần Jishuken với chuyên gia của Lean Global Network, đến cuối tuần đã loại bỏ được giải pháp tạm “làn ưu tiên”.","Năm 2023: đợt Jishuken thứ hai cho khâu đóng gói thủ công, giúp chuyển tư duy sang “nghĩ theo từng giây”.","Xây năng lực: chương trình đào tạo Lean, giải quyết vấn đề có cấu trúc cho trưởng ca và kèm cặp A3 cho kỹ sư.","Đưa quản lý trực quan và nề nếp tại hiện trường vào công việc hằng ngày; ở sản xuất, trọng tâm hiện nay là rút ngắn chuyển đổi bằng SMED."]),
  S(H[2][0],"Gains came step by step and held over five years.",["Lead time: 36–48 hours before, 12–14 hours after the first week, 4–5 hours in September 2025.","WIP pallets: 177 → 120 → 72.","Material moves: five → two → one.","2023: a reduction of 64 FTE through better use of labour, not through layoffs."],
   H[2][1],"Kết quả đến từng bước và giữ vững suốt năm năm.",["Thời gian: 36–48 giờ trước đây, 12–14 giờ sau tuần đầu, 4–5 giờ vào tháng 9/2025.","Pallet bán thành phẩm: 177 → 120 → 72.","Số lần di chuyển vật tư: năm → hai → một.","Năm 2023: giảm 64 FTE nhờ dùng lao động hiệu quả hơn, không phải bằng sa thải."]),
  S(H[3][0],"Lean can create capacity for growth instead of cutting jobs. Short, intense learning weeks start the change, but the results come from staying with the same process for years. Be careful with automation: ask whether a technology should be used, not only whether it can.",[],
   H[3][1],"Lean có thể tạo năng lực cho tăng trưởng thay vì cắt giảm việc làm. Những tuần học tập ngắn và tập trung khởi động thay đổi, nhưng kết quả đến từ việc kiên trì với cùng một quy trình nhiều năm. Thận trọng với tự động hóa: hãy hỏi có nên dùng công nghệ đó không, chứ không chỉ hỏi có dùng được không.",[])]),

case(id="molding-oee-80-days-2025",sector="mfg",date="2025-07-30",source="Kaizen Institute",
 url="https://kaizen.com/sg/insights-sg/boost-oee/",
 country_en="Not stated",country_vi="Không nêu",
 title_en="A moulding plant: OEE from 62% to 72% in 80 days",
 title_vi="Một nhà máy ép khuôn: OEE từ 62% lên 72% trong 80 ngày",
 did_en="Merged three maintenance stores into one with stock control, attacked micro stoppages with focused improvement, gave routine checks to operators (autonomous maintenance), started daily problem-solving meetings with real-time OEE, and planned the annual shutdown in detail.",
 did_vi="Gộp ba kho bảo trì thành một và quản lý tồn kho, xử lý dừng vặt bằng cải tiến trọng điểm, giao kiểm tra định kỳ cho công nhân vận hành (bảo trì tự quản), họp giải quyết vấn đề hằng ngày với OEE theo thời gian thực, và lập kế hoạch chi tiết cho đợt dừng máy hằng năm.",
 effect_en="In 80 days moulding OEE rose from 62% to 72%, micro stoppages fell 40%, critical spares were always available, and the annual shutdown was completed as planned for the first time.",
 effect_vi="Trong 80 ngày, OEE khâu ép khuôn tăng từ 62% lên 72%, dừng vặt giảm 40%, phụ tùng quan trọng luôn sẵn có, và lần đầu tiên đợt dừng máy hằng năm hoàn thành đúng kế hoạch.",
 results_en=["Moulding OEE 62% → 72% in 80 days","Micro stoppages −40%","Zero stock-outs of critical spares and consumables","Annual shutdown executed in full, as planned"],
 results_vi=["OEE ép khuôn 62% → 72% trong 80 ngày","Dừng vặt −40%","Không còn thiếu phụ tùng và vật tư tiêu hao quan trọng","Đợt dừng máy hằng năm thực hiện đủ, đúng kế hoạch"],
 practices=["TPM","Kaizen","Root cause analysis","5 Whys","Visual management"],modules=["m6","m4"],
 secs=[S(H[0][0],"A moulding plant (the client and country are not named) had good capacity but unstable performance. Frequent short stops had no daily control, spare parts were spread over three maintenance stores with no stock control, maintenance was mostly firefighting, and the annual shutdown regularly left work unfinished.",[],
   H[0][1],"Một nhà máy ép khuôn (không nêu tên khách hàng và quốc gia) có công suất tốt nhưng hiệu suất không ổn định. Các lần dừng ngắn xảy ra thường xuyên mà không được theo dõi hằng ngày, phụ tùng nằm rải rác ở ba kho bảo trì không quản lý tồn kho, bảo trì chủ yếu là chữa cháy, và đợt dừng máy hằng năm thường bỏ dở việc.",[]),
  S(H[1][0],"Five actions ran in parallel.",["Centralised the three maintenance stores into one, with a standard layout and real-time stock tracking of spares and consumables.","Focused improvement (kobetsu kaizen): analysed downtime data, found the most frequent stops and fixed chronic equipment problems with cross-functional teams.","Autonomous maintenance: operators took over cleaning, lubrication and inspection, freeing technicians for preventive work.","Daily kaizen: a daily meeting between production and maintenance, 5 Whys and fishbone analysis, and real-time OEE monitoring.","Structured shutdown planning: every task scheduled in advance, parts ordered and staged before the stop."],
   H[1][1],"Năm hành động triển khai song song.",["Gộp ba kho bảo trì thành một, bố trí chuẩn và theo dõi tồn kho phụ tùng, vật tư tiêu hao theo thời gian thực.","Cải tiến trọng điểm (kobetsu kaizen): phân tích dữ liệu dừng máy, tìm các lần dừng lặp lại nhiều nhất và xử lý tận gốc bằng nhóm liên phòng ban.","Bảo trì tự quản: công nhân vận hành đảm nhận vệ sinh, bôi trơn và kiểm tra, để kỹ thuật viên tập trung vào bảo trì phòng ngừa.","Kaizen hằng ngày: họp hằng ngày giữa sản xuất và bảo trì, phân tích 5 Why và xương cá, theo dõi OEE theo thời gian thực.","Lập kế hoạch dừng máy có cấu trúc: lên lịch mọi việc trước, đặt và chuẩn bị sẵn phụ tùng trước khi dừng."]),
  S(H[2][0],"Over 80 days:",["Moulding OEE rose from 62% to 72% (ten percentage points).","Micro stoppages fell by 40%.","No more shortages of critical spares and consumables; critical spares 100% available.","The annual maintenance shutdown was carried out in full, as planned."],
   H[2][1],"Sau 80 ngày:",["OEE ép khuôn tăng từ 62% lên 72% (mười điểm phần trăm).","Dừng vặt giảm 40%.","Không còn thiếu phụ tùng và vật tư tiêu hao quan trọng; phụ tùng quan trọng sẵn có 100%.","Đợt dừng bảo trì hằng năm được thực hiện đầy đủ, đúng kế hoạch."]),
  S(H[3][0],"Micro stoppages are a large hidden OEE loss: measure them daily and fix the causes. A well-run spare-parts store and operators who do basic maintenance free skilled technicians for prevention, and a daily routine between production and maintenance keeps the gain.",[],
   H[3][1],"Dừng vặt là tổn thất OEE lớn nhưng khó thấy: hãy đo hằng ngày và xử lý nguyên nhân. Kho phụ tùng được quản lý tốt và công nhân tự làm bảo trì cơ bản giúp kỹ thuật viên có thời gian cho phòng ngừa, còn buổi họp hằng ngày giữa sản xuất và bảo trì giúp giữ được kết quả.",[])]),

case(id="pu-foam-tpm-2024",sector="mfg",date="2024-07-10",source="Kaizen Institute",
 url="https://kaizen.com/insights/tpm-project-polyurethane-foam/",
 country_en="Not stated",country_vi="Không nêu",
 title_en="A polyurethane foam maker: TPM doubles the time between failures",
 title_vi="Một nhà sản xuất mút xốp PU: TPM tăng gấp đôi thời gian giữa hai lần hỏng",
 did_en="Restored worn equipment to its original condition, removed sources of chemical contamination, trained operators in autonomous maintenance with standard routes and lubrication carts, marked maintenance points visually and introduced daily kaizen and a skills matrix.",
 did_vi="Phục hồi thiết bị xuống cấp về tình trạng ban đầu, loại bỏ nguồn nhiễm bẩn hóa chất, đào tạo công nhân bảo trì tự quản với lộ trình chuẩn và xe bôi trơn, đánh dấu trực quan các điểm bảo trì, áp dụng kaizen hằng ngày và ma trận kỹ năng.",
 effect_en="Mean time between failures rose from 18 to 38 hours, monthly breakdowns fell from 18 to 4 and equipment availability rose from 67% to 80%, with no additional investment (no timeframe stated).",
 effect_vi="Thời gian trung bình giữa hai lần hỏng tăng từ 18 lên 38 giờ, số lần hỏng mỗi tháng từ 18 còn 4 và độ sẵn sàng thiết bị từ 67% lên 80%, không cần đầu tư thêm (bài không nêu khung thời gian).",
 results_en=["MTBF 18 h → 38 h","Breakdowns per month 18 → 4","Equipment availability 67% → 80%","No timeframe or savings amount given"],
 results_vi=["MTBF 18 giờ → 38 giờ","Số lần hỏng mỗi tháng 18 → 4","Độ sẵn sàng thiết bị 67% → 80%","Bài không nêu khung thời gian hay số tiền tiết kiệm"],
 practices=["TPM","Visual management","Standardized work","Kaizen","Root cause analysis"],modules=["m6","m2"],
 secs=[S(H[0][0],"A flexible polyurethane foam producer working mainly for the furniture industry relied on a single maintenance technician. Maintenance followed calendar cycles instead of real wear and chemical exposure. Spills, leaks and breakdowns wasted raw material and reduced availability, and chemical contamination, made worse by limited operator training, hurt quality.",[],
   H[0][1],"Một nhà sản xuất mút xốp PU, chủ yếu cung cấp cho ngành nội thất, chỉ dựa vào một kỹ thuật viên bảo trì. Bảo trì theo lịch cố định thay vì theo mức hao mòn và tiếp xúc hóa chất thực tế. Rò rỉ, tràn và hỏng hóc làm hao nguyên liệu và giảm thời gian máy chạy, còn nhiễm bẩn hóa chất, càng tệ hơn vì công nhân ít được đào tạo, làm giảm chất lượng.",[]),
  S(H[1][0],"The project combined equipment care with people development.",["Reconditioned equipment back to its original condition.","Used structured problem solving on the root causes of contamination.","Organised workplaces and digitised maintenance routes, routines and instructions.","Trained operators in basic maintenance; kaizen events on autonomous maintenance, contamination removal and lubrication standards.","Marked critical maintenance points with standard symbols and colours; introduced lubrication carts, daily kaizen and a skills matrix with competence tests."],
   H[1][1],"Dự án kết hợp chăm sóc thiết bị với phát triển con người.",["Phục hồi thiết bị về tình trạng ban đầu.","Giải quyết vấn đề có cấu trúc cho các nguyên nhân gốc của nhiễm bẩn.","Sắp xếp nơi làm việc và số hóa lộ trình, nề nếp, hướng dẫn bảo trì.","Đào tạo công nhân bảo trì cơ bản; sự kiện kaizen về bảo trì tự quản, loại bỏ nhiễm bẩn và tiêu chuẩn bôi trơn.","Đánh dấu điểm bảo trì quan trọng bằng ký hiệu và màu chuẩn; dùng xe bôi trơn, kaizen hằng ngày và ma trận kỹ năng có kiểm tra năng lực."]),
  S(H[2][0],"Reported before and after the project:",["Mean time between failures: 18 → 38 hours.","Breakdowns per month: 18 → 4.","Equipment availability: 67% → 80%.","OEE improved significantly and yearly savings were achieved without new investment (no figures given)."],
   H[2][1],"Kết quả trước và sau dự án:",["Thời gian trung bình giữa hai lần hỏng: 18 → 38 giờ.","Số lần hỏng mỗi tháng: 18 → 4.","Độ sẵn sàng thiết bị: 67% → 80%.","OEE cải thiện rõ và tiết kiệm hằng năm đạt được mà không đầu tư mới (không nêu con số)."]),
  S(H[3][0],"Maintain equipment by its real condition, not only by the calendar. Restoring basic condition and removing contamination at the source comes before anything else, and operators who own basic maintenance, supported by visual standards and a skills matrix, keep the gains.",[],
   H[3][1],"Bảo trì theo tình trạng thực của thiết bị, không chỉ theo lịch. Khôi phục điều kiện cơ bản và loại bỏ nhiễm bẩn tận nguồn phải làm trước tiên, và công nhân làm chủ bảo trì cơ bản, có tiêu chuẩn trực quan và ma trận kỹ năng hỗ trợ, sẽ giữ được kết quả.",[])]),

case(id="injection-supplier-jishuken-2026",sector="mfg",date="2026-07-30",source="Planet Lean",
 url="https://www.planet-lean.com/articles/my-first-jishuken-improving-delivery-performance-at-an-injection-parts-supplier",
 country_en="Not stated",country_vi="Không nêu",
 title_en="An injection-parts supplier to Toyota: from push scheduling to pull",
 title_vi="Nhà cung cấp linh kiện ép nhựa cho Toyota: từ lập lịch đẩy sang kéo",
 did_en="Studied material and information flow (MIFA), set up a part control centre with supermarket and FIFO between injection and spraying, replaced rigid daily schedules with rolling three-day lists, and added a dedicated material runner (mizusumashi).",
 did_vi="Phân tích dòng vật tư và thông tin (MIFA), lập trung tâm kiểm soát linh kiện với siêu thị và FIFO giữa khâu ép và khâu phun sơn, thay lịch cứng hằng ngày bằng danh sách cuốn chiếu ba ngày, và bố trí người cấp liệu chuyên trách (mizusumashi).",
 effect_en="About 12% of deliveries had been late. The author reports better delivery and smoother flow after moving from push to pull, but gives no figures after the Jishuken.",
 effect_vi="Trước đó khoảng 12% lượt giao hàng bị trễ. Tác giả cho biết giao hàng tốt hơn và dòng chảy trơn tru hơn sau khi chuyển từ đẩy sang kéo, nhưng không nêu số liệu sau Jishuken.",
 results_en=["Baseline: about 12% late deliveries","Delivery and flow improved (no figures or timeframe given)","Leaders now steer by leading indicators: part-control-centre stability and runner performance"],
 results_vi=["Ban đầu: khoảng 12% lượt giao trễ","Giao hàng và dòng chảy cải thiện (không nêu số liệu, thời gian)","Lãnh đạo nay điều hành bằng chỉ số dẫn dắt: độ ổn định của trung tâm kiểm soát linh kiện và hiệu quả người cấp liệu"],
 practices=["Kanban","Just-in-Time","Value stream mapping","Gemba Walk","Kaizen"],modules=["m5","m7"],
 secs=[S(H[0][0],"A supplier of injection-moulded interior parts for Toyota (not named) delivered about 12% of orders late. Many small orders of many different parts meant frequent changeovers, machines and people were limited, injection and spraying set priorities badly, and nobody was responsible for moving parts between the two processes.",[],
   H[0][1],"Một nhà cung cấp linh kiện nội thất ép nhựa cho Toyota (không nêu tên) giao trễ khoảng 12% đơn hàng. Nhiều đơn nhỏ với nhiều mã khác nhau khiến phải chuyển đổi liên tục, máy và người có hạn, khâu ép và khâu phun sơn ưu tiên sai, và không ai phụ trách chuyển linh kiện giữa hai khâu.",[]),
  S(H[1][0],"A Jishuken (a hands-on, coached improvement workshop) redesigned the flow between the two processes.",["Observed material and information flow with MIFA and found waiting, repeated inspection and excess stock between injection and spraying.","Set up a part control centre between the processes, run as a supermarket with FIFO and barcode scanning in and out.","Replaced fixed daily schedules with lists for today and the next one, two and three days, and coached planners to check real WIP at the gemba before planning.","Assigned a dedicated mizusumashi (material runner) between injection, the control centre and spraying.","Shifted leaders from chasing late deliveries to watching leading indicators."],
   H[1][1],"Một đợt Jishuken (hội thảo cải tiến thực hành có chuyên gia kèm) thiết kế lại dòng chảy giữa hai khâu.",["Quan sát dòng vật tư và thông tin bằng MIFA, phát hiện chờ đợi, kiểm tra lặp lại và tồn kho thừa giữa khâu ép và phun sơn.","Lập trung tâm kiểm soát linh kiện giữa hai khâu, vận hành như siêu thị với FIFO và quét mã vạch khi nhập, xuất.","Thay lịch cố định hằng ngày bằng danh sách cho hôm nay và một, hai, ba ngày tới, kèm người lập kế hoạch kiểm tra bán thành phẩm thực tế tại hiện trường trước khi lên kế hoạch.","Bố trí mizusumashi (người cấp liệu) chuyên trách giữa khâu ép, trung tâm kiểm soát và khâu phun sơn.","Chuyển lãnh đạo từ chạy theo đơn trễ sang theo dõi chỉ số dẫn dắt."]),
  S(H[2][0],"The article reports the change qualitatively.",["The system moved from push scheduling to pull flow.","Delivery performance and flow improved; no post-Jishuken figures or timeframe are given.","Leaders now manage part-control-centre stability and runner performance rather than lagging delivery results."],
   H[2][1],"Bài viết mô tả thay đổi về mặt định tính.",["Hệ thống chuyển từ lập lịch đẩy sang dòng chảy kéo.","Giao hàng và dòng chảy cải thiện; bài không nêu số liệu sau Jishuken hay khung thời gian.","Lãnh đạo nay quản lý độ ổn định của trung tâm kiểm soát linh kiện và hiệu quả người cấp liệu, thay vì kết quả giao hàng đã trễ."]),
  S(H[3][0],"Don't copy tools: understand the purpose, observe real conditions and design a solution that fits. Manage flow with leading indicators instead of pressure for results, and use workshops like Jishuken to develop people who can solve problems on their own.",[],
   H[3][1],"Đừng sao chép công cụ: hiểu mục đích, quan sát thực tế và thiết kế giải pháp phù hợp. Quản lý dòng chảy bằng chỉ số dẫn dắt thay vì áp lực kết quả, và dùng các buổi như Jishuken để phát triển những người tự giải quyết được vấn đề.",[])]),

case(id="nike-footwear-suppliers-2026",sector="mfg",date="2026-06-18",source="Planet Lean",
 url="https://www.planet-lean.com/articles/all-business-is-problem-solving-when-nike-met-toyota",
 country_en="Vietnam, China, Indonesia",country_vi="Việt Nam, Trung Quốc, Indonesia",
 title_en="Nike’s footwear suppliers: from Lean tools to daily problem solving",
 title_vi="Các nhà cung cấp giày của Nike: từ công cụ Lean đến giải quyết vấn đề hằng ngày",
 did_en="Former Toyota experts helped suppliers redesign footwear production, starting with a pilot factory near Ho Chi Minh City: connected processes, smaller batches, takt time, kanban and visual boards. A second phase focused on leader standard work, visual management and daily team problem solving.",
 did_vi="Các chuyên gia từng làm ở Toyota giúp nhà cung cấp thiết kế lại sản xuất giày, bắt đầu từ một nhà máy thí điểm gần TP. Hồ Chí Minh: nối các công đoạn, giảm cỡ lô, nhịp sản xuất, kanban và bảng trực quan. Giai đoạn hai tập trung vào công việc tiêu chuẩn của lãnh đạo, quản lý trực quan và giải quyết vấn đề theo nhóm hằng ngày.",
 effect_en="Inventory dropped by roughly 80%, lead times and defects fell sharply and turnover decreased across dozens of factories, according to the author (no timeframe given).",
 effect_vi="Theo tác giả, tồn kho giảm khoảng 80%, thời gian sản xuất và lỗi giảm mạnh, tỷ lệ nghỉ việc giảm ở hàng chục nhà máy (bài không nêu khung thời gian).",
 results_en=["Inventory about −80%","Lead times and defects “fell sharply”; productivity rose (no figures)","Worker turnover decreased","Spread to dozens of factories (no timeframe given)"],
 results_vi=["Tồn kho khoảng −80%","Thời gian sản xuất và lỗi “giảm mạnh”; năng suất tăng (không nêu số)","Tỷ lệ công nhân nghỉ việc giảm","Lan ra hàng chục nhà máy (không nêu khung thời gian)"],
 practices=["Takt time","Kanban","Visual management","Standardized work","A3","Hoshin Kanri"],modules=["m5","m7","m4"],
 secs=[S(H[0][0],"By the late 1990s Nike’s fast outsourcing across Asia had made its supply chain very complex. Revenue grew while profits were squeezed by inefficiency, quality failures became public, and supplier labour conditions drew criticism. The author, a lean coach who worked at one of the suppliers, calls it a perfect storm.",[],
   H[0][1],"Cuối thập niên 1990, việc thuê ngoài sản xuất nhanh chóng khắp châu Á khiến chuỗi cung ứng của Nike rất phức tạp. Doanh thu tăng nhưng lợi nhuận bị bào mòn vì kém hiệu quả, lỗi chất lượng bị công khai, và điều kiện lao động ở nhà cung cấp bị chỉ trích. Tác giả, một huấn luyện viên Lean từng làm tại một nhà cung cấp, gọi đó là một cơn bão hoàn hảo.",[]),
  S(H[1][0],"The work ran in two phases.",["“Lean 1.0”: former Toyota experts worked with suppliers to redesign footwear production, starting with a pilot factory near Ho Chi Minh City.","At the pilot they connected processes, improved material flow and cut large batches, using takt time, kanban, layout changes and visual boards, then spread the approach to dozens of factories.","“Lean 2.0” turned to people: leader standard work, visual management that makes problems visible, daily team accountability for solving problems, and sustained leadership discipline."],
   H[1][1],"Công việc diễn ra theo hai giai đoạn.",["“Lean 1.0”: các chuyên gia từng làm ở Toyota cùng nhà cung cấp thiết kế lại sản xuất giày, bắt đầu từ một nhà máy thí điểm gần TP. Hồ Chí Minh.","Tại nhà máy thí điểm, họ nối các công đoạn, cải thiện dòng vật tư và bỏ lô lớn, dùng nhịp sản xuất, kanban, bố trí lại mặt bằng và bảng trực quan, rồi nhân rộng ra hàng chục nhà máy.","“Lean 2.0” chuyển sang con người: công việc tiêu chuẩn của lãnh đạo, quản lý trực quan giúp lộ vấn đề, trách nhiệm giải quyết vấn đề theo nhóm hằng ngày, và kỷ luật lãnh đạo bền bỉ."]),
  S(H[2][0],"Results as reported by the author, without timeframes:",["Inventory fell by roughly 80%.","Lead times and defects fell sharply and productivity improved significantly.","Worker turnover decreased.","The approach reached dozens of factories and hundreds of thousands of workers."],
   H[2][1],"Kết quả theo tác giả, không nêu khung thời gian:",["Tồn kho giảm khoảng 80%.","Thời gian sản xuất và lỗi giảm mạnh, năng suất tăng rõ.","Tỷ lệ công nhân nghỉ việc giảm.","Cách làm lan tới hàng chục nhà máy và hàng trăm nghìn công nhân."]),
  S(H[3][0],"Lean cannot belong to a small group of experts. The first, tool-focused phase plateaued; lasting gains came when front-line workers solved problems every day. The author also warns that A3 is often filled in as a template instead of used for learning, and that hoshin kanri needs real two-way dialogue.",[],
   H[3][1],"Lean không thể chỉ thuộc về một nhóm chuyên gia nhỏ. Giai đoạn đầu tập trung vào công cụ đã chững lại; kết quả bền vững đến khi công nhân tuyến đầu giải quyết vấn đề mỗi ngày. Tác giả cũng cảnh báo A3 thường bị điền như biểu mẫu thay vì dùng để học, và hoshin kanri cần đối thoại hai chiều thật sự.",[])]),

case(id="lego-hungary-lean-digital-2026",sector="mfg",date="2026-02-03",source="Planet Lean",
 url="https://www.planet-lean.com/articles/brick-by-brick--lean-and-digital-at-lego-manufacturing-kft",
 country_en="Hungary",country_vi="Hungary",
 title_en="LEGO Manufacturing kft.: Lean first, then digital",
 title_vi="LEGO Manufacturing kft.: Lean trước, số hóa sau",
 did_en="Built Lean foundations first (KPI boards, floor management, eight-step problem solving, a maturity assessment and a global toolbox), then added carefully chosen digital tools: a process-confirmation app, a 5S audit app and prompts for gemba walks.",
 did_vi="Xây nền tảng Lean trước (bảng KPI, quản lý hiện trường, giải quyết vấn đề tám bước, đánh giá mức độ trưởng thành và bộ công cụ toàn cầu), rồi mới thêm công cụ số được chọn lọc: ứng dụng xác nhận quy trình, ứng dụng đánh giá 5S và gợi ý đi gemba.",
 effect_en="The article gives no figures. It describes better visibility, ownership and follow-up at scale, with hundreds of process confirmations a week, and a lean system that keeps working when people leave.",
 effect_vi="Bài viết không nêu số liệu. Bài mô tả khả năng quan sát, tinh thần làm chủ và theo dõi xử lý tốt hơn trên diện rộng, với hàng trăm lần xác nhận quy trình mỗi tuần, và một hệ thống Lean vẫn vận hành khi có người nghỉ.",
 results_en=["Hundreds of process confirmations per week through the app","Deviations found in 5S audits are photographed and turned into PDCA actions","No quantified results given"],
 results_vi=["Hàng trăm lần xác nhận quy trình mỗi tuần qua ứng dụng","Sai lệch trong đánh giá 5S được chụp ảnh và chuyển thành hành động PDCA","Bài không nêu kết quả định lượng"],
 practices=["5S","Visual management","PDCA","Gemba Walk","Standardized work"],modules=["m2","m4","m7"],
 secs=[S(H[0][0],"LEGO began its lean journey in 2007 with the LEGO Production System, piloted in Denmark, and extended Lean beyond manufacturing in 2011. Early on, people struggled to understand KPIs and to run PDCA cycles consistently. Around 2022 the continuous improvement team merged with Business Intelligence, raising the question of how to combine Lean and digital tools.",[],
   H[0][1],"LEGO bắt đầu hành trình Lean năm 2007 với Hệ thống sản xuất LEGO, thí điểm tại Đan Mạch, và mở rộng Lean ra ngoài sản xuất từ năm 2011. Thời gian đầu, mọi người khó hiểu các chỉ số KPI và khó duy trì chu trình PDCA đều đặn. Khoảng năm 2022, nhóm cải tiến liên tục sáp nhập với bộ phận Business Intelligence, đặt ra câu hỏi kết hợp Lean và công cụ số thế nào.",[]),
  S(H[1][0],"Lean foundations came first, digital tools second.",["Foundations: physical KPI boards, basic floor management, an eight-step problem-solving method, a maturity-based improvement assessment and a global lean toolbox with standard training.","Hybrid performance management: digital boards for process monitoring and daily huddles, but hour-by-hour boards, face-to-face shift handovers and senior leadership boards stay manual.","Digital nudges: after the daily factory huddle the aim is at least two gemba walks, and a system suggests areas and themes when no topic is obvious.","An in-house process-confirmation app replaced paper checklists, with standards kept in one place so updates are immediate.","A 5S audit app linked to the factory layout: deviations are photographed and turned into PDCA actions."],
   H[1][1],"Nền tảng Lean đi trước, công cụ số theo sau.",["Nền tảng: bảng KPI giấy, quản lý hiện trường cơ bản, phương pháp giải quyết vấn đề tám bước, đánh giá cải tiến theo mức trưởng thành và bộ công cụ Lean toàn cầu kèm đào tạo chuẩn.","Quản lý hiệu suất kết hợp: bảng số để theo dõi quy trình và họp nhanh hằng ngày, nhưng bảng theo giờ, giao ca trực tiếp và bảng của lãnh đạo cấp cao vẫn làm thủ công.","Gợi ý số: sau buổi họp nhà máy hằng ngày, mục tiêu là ít nhất hai lượt đi gemba, hệ thống gợi ý khu vực và chủ đề khi chưa có chủ đề rõ ràng.","Ứng dụng xác nhận quy trình tự phát triển thay cho bảng kiểm giấy, tiêu chuẩn lưu một chỗ nên cập nhật ngay.","Ứng dụng đánh giá 5S gắn với sơ đồ nhà máy: sai lệch được chụp ảnh và chuyển thành hành động PDCA."]),
  S(H[2][0],"The article reports qualitative outcomes only.",["Better visibility, ownership and follow-up across the factory.","Hundreds of process confirmations carried out every week.","A lean system that holds up when people move on."],
   H[2][1],"Bài viết chỉ nêu kết quả định tính.",["Quan sát, làm chủ và theo dõi xử lý tốt hơn trên toàn nhà máy.","Hàng trăm lần xác nhận quy trình mỗi tuần.","Hệ thống Lean vẫn vững khi có người chuyển đi."]),
  S(H[3][0],"Don’t digitise for its own sake: map the process, remove waste with classic lean tools, then ask whether digital adds value. Simple process changes often beat complex IT, and digital tools should support the right behaviour, not replace it.",[],
   H[3][1],"Đừng số hóa chỉ để số hóa: vẽ quy trình, loại bỏ lãng phí bằng công cụ Lean cổ điển, rồi mới hỏi công cụ số có thêm giá trị không. Thay đổi quy trình đơn giản thường hiệu quả hơn giải pháp CNTT phức tạp, và công cụ số nên hỗ trợ hành vi đúng chứ không thay thế nó.",[])]),
]

LIB=[
 dict(t=("A3 Report (Lean Lexicon)","A3 Report (Lean Lexicon)"),src="Lean Enterprise Institute",k=("Glossary entry","Mục thuật ngữ"),u="https://www.lean.org/lexicon-terms/a3-report/",m=["m4"],
  d=("How Toyota puts the problem, analysis, countermeasures and action plan on one A3 sheet, and why the A3 is mainly a way to coach people through problem solving.","Toyota đưa vấn đề, phân tích, biện pháp và kế hoạch hành động lên một tờ A3 như thế nào, và vì sao A3 chủ yếu là cách kèm cặp người khác giải quyết vấn đề.")),
 dict(t=("Hoshin Kanri (Lean Lexicon)","Hoshin Kanri (Lean Lexicon)"),src="Lean Enterprise Institute",k=("Glossary entry","Mục thuật ngữ"),u="https://www.lean.org/lexicon-terms/hoshin-kanri/",m=["m7"],
  d=("Hoshin kanri (policy deployment) as a PDCA-based way to align every level with a few strategic priorities, and how it links to A3 problem solving.","Hoshin kanri (triển khai chính sách) là cách dựa trên PDCA để mọi cấp cùng hướng về vài ưu tiên chiến lược, và cách nó liên kết với giải quyết vấn đề bằng A3.")),
 dict(t=("Understanding the Fundamentals of Value-Stream Mapping","Nền tảng của sơ đồ chuỗi giá trị"),src="Lean Enterprise Institute, The Lean Post",k=("Article","Bài viết"),u="https://www.lean.org/the-lean-post/articles/understanding-the-fundamentals-of-value-stream-mapping/",m=["m5","waste"],
  d=("A primer on value-stream mapping: current and future state, the data in each process box (cycle time, downtime, lead time) and how it differs from ordinary process mapping.","Bài nhập môn về sơ đồ chuỗi giá trị: trạng thái hiện tại và tương lai, dữ liệu trong từng ô công đoạn (thời gian chu kỳ, thời gian dừng, thời gian sản xuất) và điểm khác với sơ đồ quy trình thông thường.")),
 dict(t=("MIFA and VSM: what Toyota really taught us about material and information flow","MIFA và VSM: Toyota thực sự dạy gì về dòng vật tư và thông tin"),src="Planet Lean · David Brunt, David Marriott (2026)",k=("Article","Bài viết"),u="https://www.planet-lean.com/articles/mifa-and-vsm-what-toyota-really-taught-us-about-material-and-information-flow",m=["m5"],
  d=("Argues that Toyota’s MIFA and value-stream mapping are essentially the same method, and that a map only helps when it starts from a real problem and leads to a target flow.","Lập luận rằng MIFA của Toyota và sơ đồ chuỗi giá trị về cơ bản là cùng một phương pháp, và sơ đồ chỉ có ích khi bắt đầu từ một vấn đề thật và dẫn tới dòng chảy mục tiêu.")),
 dict(t=("Single Minute Exchange of Die (Lean Lexicon)","Single Minute Exchange of Die (Lean Lexicon)"),src="Lean Enterprise Institute",k=("Glossary entry","Mục thuật ngữ"),u="https://www.lean.org/lexicon-terms/single-minute-exchange-of-die/",m=["m5"],
  d=("The official definition of SMED: changeovers in single-digit minutes, by separating internal and external setup and converting internal work to external.","Định nghĩa chính thức của SMED: chuyển đổi dưới 10 phút, bằng cách tách việc trong và việc ngoài, rồi chuyển việc trong thành việc ngoài.")),
 dict(t=("SMED (Single-Minute Exchange of Die)","SMED (Single-Minute Exchange of Die)"),src="Vorne Industries (leanproduction.com)",k=("Tutorial","Hướng dẫn"),u="https://leanproduction.com/smed",m=["m5"],
  d=("A practical guide to running a SMED project: the benefits, choosing a pilot, and the phases of separating, converting and streamlining changeover elements.","Hướng dẫn thực hành chạy dự án SMED: lợi ích, chọn khu vực thí điểm, và các giai đoạn tách, chuyển đổi và tinh gọn từng bước chuyển đổi.")),
 dict(t=("Error-Proofing (Lean Lexicon)","Error-Proofing (Lean Lexicon)"),src="Lean Enterprise Institute",k=("Glossary entry","Mục thuật ngữ"),u="https://www.lean.org/lexicon-terms/error-proofing/",m=["m3"],
  d=("Poka-yoke explained with examples: designs that fit only one way and sensors that stop the wrong part or a missing part from moving on.","Giải thích poka-yoke kèm ví dụ: thiết kế chỉ lắp được một chiều và cảm biến chặn linh kiện sai hoặc thiếu đi tiếp.")),
 dict(t=("Poka-Yoke and Shigeo Shingo: why “foolproofing” became mistake-proofing","Poka-Yoke và Shigeo Shingo: vì sao “chống ngốc” đổi thành chống sai lỗi"),src="Lean Blog · Mark Graban (2024)",k=("Article","Bài viết"),u="https://www.leanblog.org/2024/02/shigeo-shingo-mistake-proofing-poka-yoke/",m=["m3"],
  d=("The story behind the name poka-yoke and its lesson: blaming people doesn’t prevent defects, designing the process so mistakes can’t become defects does.","Câu chuyện đằng sau cái tên poka-yoke và bài học của nó: đổ lỗi cho người không ngăn được lỗi, thiết kế quy trình để sai sót không thành lỗi mới ngăn được.")),
 dict(t=("Total Productive Maintenance (TPM): principles, pillars and implementation","TPM: nguyên tắc, các trụ cột và cách triển khai"),src="Kaizen Institute",k=("Article","Bài viết"),u="https://kaizen.com/insights/tpm-principles-pillars-implementation/",m=["m6"],
  d=("Explains the eight pillars of TPM, the main equipment losses that hurt efficiency, and how TPM turns maintenance into a competitive advantage.","Giải thích tám trụ cột của TPM, các tổn thất thiết bị chính làm giảm hiệu suất, và cách TPM biến bảo trì thành lợi thế cạnh tranh.")),
 dict(t=("How do I implement Total Productive Maintenance in a factory?","Triển khai TPM trong nhà máy như thế nào?"),src="Kaizen Institute",k=("Article","Bài viết"),u="https://kaizen.com/insights/how-to-implement-tpm-factory/",m=["m6"],
  d=("A three-phase roadmap for TPM, starting by stabilising processes and finding basic failures before moving on to planned and predictive maintenance.","Lộ trình ba giai đoạn cho TPM, bắt đầu bằng ổn định quy trình và tìm các hỏng hóc cơ bản trước khi tiến tới bảo trì kế hoạch và dự đoán.")),
]

def js():
    def B(p):return 'B(%s,%s)'%(json.dumps(p[0],ensure_ascii=False),json.dumps(p[1],ensure_ascii=False))
    lib=',\n'.join('{t:%s,src:%s,k:%s,u:%s,m:%s,d:%s}'%(B(x['t']),json.dumps(x['src'],ensure_ascii=False),B(x['k']),json.dumps(x['u']),json.dumps(x['m']),B(x['d'])) for x in LIB)
    return ('/* ---- V4 content additions: library readings + case studies ---- */\n'
            'if(typeof LIB!=="undefined")LIB.push(\n'+lib+');\n'
            'if(typeof STATIC_NEWS!=="undefined")STATIC_NEWS.push.apply(STATIC_NEWS,'+json.dumps(CASES,ensure_ascii=False).replace('</','<\\/')+');\n'+GROUPS_JS+STAGES_JS)


GROUPS_JS=r'''
/* ---- V4: library readings grouped by topic ---- */
var LGRP=[
 {id:"g_basic",m:["intro","waste"],t:B("Lean basics & waste","Nền tảng Lean & lãng phí")},
 {id:"g_tools",m:["m2"],t:B("5S, visual & standard work","5S, trực quan & công việc tiêu chuẩn")},
 {id:"g_qual",m:["m3","m4"],t:B("Quality & problem solving","Chất lượng & giải quyết vấn đề")},
 {id:"g_flow",m:["m5"],t:B("Flow, pull & changeover","Dòng chảy, kéo & chuyển đổi")},
 {id:"g_eq",m:["m6"],t:B("Equipment & TPM","Thiết bị & TPM")},
 {id:"g_daily",m:["m7"],t:B("Daily management & strategy","Quản lý hằng ngày & chiến lược")}];
function lgItems(g){return LIB.map(function(x,i){return [x,i]}).filter(function(p){return p[0].m.some(function(id){return g.m.indexOf(id)>=0})})}
var _v4RenderLib=renderLib;
renderLib=function(){
 var sel=lbf;if(sel!=="all"&&!LGRP.some(function(g){return g.id===sel}))sel=lbf="all";
 lbf="all";_v4RenderLib.apply(this,arguments);lbf=sel;
 var row=document.querySelector('.row [data-lf="all"]');if(!row)return;row=row.parentNode;
 var grid=row.nextElementSibling;if(!grid||!grid.classList.contains('grid'))return;
 var cards=[].slice.call(grid.children);if(cards.length!==LIB.length)return;
 row.className='row v4lgf';
 row.innerHTML='<button class="fc" data-lf="all" aria-pressed="'+(sel==="all")+'">'+U("lib_all")+' <span>'+LIB.length+'</span></button>'+LGRP.map(function(g){var n=lgItems(g).length;return n?'<button class="fc" data-lf="'+g.id+'" aria-pressed="'+(sel===g.id)+'">'+esc(T(g.t))+' <span>'+n+'</span></button>':''}).join('');
 var frag=document.createDocumentFragment();
 LGRP.forEach(function(g){
  if(sel!=="all"&&sel!==g.id)return;
  var it=lgItems(g);if(!it.length)return;
  var sec=document.createElement('section');sec.className='v4lgs';
  sec.innerHTML='<h3 class="v4lgh">'+esc(T(g.t))+'<small>'+g.m.map(function(id){return T(modName(id))}).map(esc).join(' · ')+'</small></h3>';
  var gd=document.createElement('div');gd.className='grid';
  it.forEach(function(p){gd.appendChild(cards[p[1]].cloneNode(true))});
  sec.appendChild(gd);frag.appendChild(sec)});
 grid.innerHTML='';grid.className='v4lgwrap';grid.appendChild(frag)};
'''


STAGES_JS=r'''
/* ---- V4: learning path in four stages (Solve problems merged into Build the foundation) ---- */
STAGES=[
{t:B("Understand Lean","Hiểu về Lean"),d:B("What value is, and how to see waste.","Giá trị là gì và cách nhìn ra lãng phí."),m:["intro","waste"]},
{t:B("Build the foundation","Xây nền tảng"),d:B("Organize the workplace, build quality in at the source, and solve problems at the root with PDCA.","Tổ chức nơi làm việc, xây dựng chất lượng tại nguồn, và giải quyết vấn đề tận gốc bằng PDCA."),m:["m2","m3","m4"]},
{t:B("Improve flow and equipment","Cải thiện dòng chảy và thiết bị"),d:B("Pull, quick changeover, takt time, TPM and OEE.","Hệ thống kéo, chuyển đổi nhanh, takt time, TPM và OEE."),m:["m5","m6"]},
{t:B("Lean in Action","Lean trong thực tiễn"),d:B("Use Lean in your own work, then take the final assessment.","Áp dụng Lean vào công việc của bạn, rồi làm bài đánh giá cuối khóa."),m:["m7","m8","m9"]}];
UI.v3_pathd=B("Four stages. Modules can be taken in any order, but this sequence builds each idea on the last.","Bốn chặng. Có thể học module theo thứ tự bất kỳ, nhưng trình tự này giúp mỗi ý tưởng dựa trên ý trước.");
'''

if __name__=='__main__':
    open('v4content.js','w',encoding='utf-8').write(js())
    print(len(CASES),'cases',len(LIB),'readings')
