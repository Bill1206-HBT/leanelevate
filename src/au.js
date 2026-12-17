/* Employee ID + Department fields: false = hidden (sign-up form and admin list). Set true to bring them back. */
var AU_EMP_FIELDS=false;
/* ---------- Login, module access and admin (Supabase) ----------
   Active only when window.LP_CONFIG has supabaseUrl + supabaseAnonKey (hosted build).
   Without it (claude.ai artifact, local file) the portal runs open, as before. */
var AU={on:false,ready:false,sb:null,user:null,prof:null,mods:[],acc:{},set:null,tab:"in",msg:"",busy:false,recovery:false,adm:null,af:"all",aq:"",aopen:null,pushT:null,muted:false,showLogin:false,retGV:null};
var AUX={
in_t:["Sign in","Đăng nhập"],up_t:["Create account","Đăng ký"],fg_t:["Forgot password","Quên mật khẩu"],
email:["Work email","Email"],pass:["Password","Mật khẩu"],pass2:["New password (min. 8 characters)","Mật khẩu mới (tối thiểu 8 ký tự)"],name:["Full name","Họ và tên"],emp:["Employee ID","Mã nhân viên"],dept:["Department","Bộ phận"],
in_b:["Sign in","Đăng nhập"],up_b:["Create account","Tạo tài khoản"],fg_b:["Send reset link","Gửi link đặt lại mật khẩu"],np_b:["Save new password","Lưu mật khẩu mới"],
fg_l:["Forgot password?","Quên mật khẩu?"],back_l:["← Back to sign in","← Quay lại đăng nhập"],
intro:["Sign in to continue learning. Your progress is saved to your account, on any device.","Đăng nhập để tiếp tục học. Tiến độ được lưu theo tài khoản, học trên máy nào cũng được."],
up_note:["Create a free account to unlock more modules and games. What you have learned so far is kept.","Tạo tài khoản miễn phí để mở thêm module và game. Phần bạn đã học được giữ nguyên."],
chk:["Check your email to confirm your account, then sign in.","Kiểm tra email để xác nhận tài khoản, sau đó đăng nhập."],
sent:["If this email has an account, a reset link is on its way.","Nếu email này có tài khoản, link đặt lại mật khẩu đã được gửi."],
np_t:["Set a new password","Đặt mật khẩu mới"],np_ok:["Password updated.","Đã cập nhật mật khẩu."],
e_fill:["Please fill in every field.","Vui lòng điền đủ các ô."],e_pw:["The password needs at least 8 characters.","Mật khẩu cần tối thiểu 8 ký tự."],e_login:["Wrong email or password.","Sai email hoặc mật khẩu."],e_net:["Could not reach the server. Check the connection and try again.","Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."],e_conf:["Please confirm your email first (check your inbox).","Vui lòng xác nhận email trước (kiểm tra hộp thư)."],
loading:["Loading…","Đang tải…"],
pend_t:["Waiting for approval","Đang chờ duyệt"],pend_p:["Your account has been created. The admin will approve it and open the modules for you. Check again later.","Tài khoản của bạn đã được tạo. Admin sẽ duyệt và mở module cho bạn. Vui lòng quay lại sau."],
blk_t:["Account locked","Tài khoản đã bị khóa"],blk_p:["Your account is locked. Please contact the admin.","Tài khoản của bạn đang bị khóa. Vui lòng liên hệ admin."],
noprof:["Your profile could not be loaded.","Không tải được hồ sơ của bạn."],e_lib:["The sign-in library did not load. Check that vendor/supabase.min.js was uploaded, then reload.","Không tải được thư viện đăng nhập. Kiểm tra file vendor/supabase.min.js đã được upload, rồi tải lại trang."],
recheck:["Check again","Kiểm tra lại"],out:["Sign out","Đăng xuất"],admin:["Admin","Quản trị"],
lock_t:["This module is locked","Module này đang khóa"],lock_p:["You don't have access to this module yet. Contact the admin to open it.","Bạn chưa có quyền vào module này. Liên hệ admin để được mở."],lock_back:["Back to modules","Về danh sách module"],lock_toast:["Locked module. Contact the admin to open it.","Module đang khóa. Liên hệ admin để được mở."],
noadm_t:["No access","Không có quyền"],noadm_p:["This page is for the portal admin only.","Trang này chỉ dành cho admin của portal."],off_p:["The admin page works only when the portal is connected to Supabase (hosted version).","Trang admin chỉ hoạt động khi portal đã kết nối Supabase (bản chạy trên hosting)."],
a_h:["Admin","Quản trị"],a_i:["Choose what is public, what needs sign-in and what you open by hand, then follow each learner. Changes apply the next time a learner opens the portal.","Chọn nội dung công khai, nội dung cần đăng nhập và nội dung bạn mở tay, rồi theo dõi từng học viên. Thay đổi có hiệu lực khi học viên mở lại portal."],
k_all:["Learners","Học viên"],k_pend:["Waiting","Chờ duyệt"],k_act:["Active","Đang học"],k_blk:["Locked","Bị khóa"],k_avg:["Average progress","Tiến độ trung bình"],
s_set:["New accounts","Tài khoản mới"],m_man:["Approve manually","Duyệt thủ công"],m_man_d:["New accounts wait until you approve them.","Tài khoản mới phải chờ bạn duyệt."],m_auto:["Approve automatically","Tự động duyệt"],m_auto_d:["New accounts start at once with the default modules.","Tài khoản mới học được ngay với các module mặc định."],
s_mod:["Modules","Module"],c_mod:["Module","Module"],c_open:["Open for learners","Mở cho học viên"],c_def:["Default for new learners","Mặc định cho người mới"],c_cnt:["People with access","Số người có quyền"],
open:["Open","Mở"],locked:["Locked","Khóa"],
s_ppl:["Learners","Học viên"],f_all:["All","Tất cả"],f_pend:["Waiting","Chờ duyệt"],f_act:["Active","Đang học"],f_blk:["Locked","Bị khóa"],srch:AU_EMP_FIELDS?["Search name, email, ID, department","Tìm tên, email, mã NV, bộ phận"]:["Search name or email","Tìm theo tên hoặc email"],
c_who:["Learner","Học viên"],c_dep:["ID · Department","Mã NV · Bộ phận"],c_st:["Status","Trạng thái"],c_pg:["Progress","Tiến độ"],c_seen:["Last seen","Lần cuối"],c_act:["Actions","Thao tác"],
st_pending:["Waiting","Chờ duyệt"],st_active:["Active","Đang học"],st_blocked:["Locked","Bị khóa"],r_admin:["Admin","Admin"],
b_ok:["Approve","Duyệt"],b_blk:["Lock","Khóa"],b_unblk:["Unlock","Mở khóa"],b_acc:["Access","Quyền"],b_all:["Grant all","Cấp tất cả"],b_none:["Remove all","Thu hồi tất cả"],b_mkadm:["Make admin","Đặt làm admin"],b_rmadm:["Remove admin","Bỏ quyền admin"],
lessons:["lessons","bài"],quiz:["quizzes","quiz"],never:["—","—"],none:["No learners match.","Không có học viên phù hợp."],
csv:["Export CSV","Xuất CSV"],reload:["Refresh","Làm mới"],saved:["Saved","Đã lưu"],err:["Could not save: ","Không lưu được: "],self:["You can't lock or demote yourself here.","Không thể tự khóa hoặc tự bỏ quyền admin của chính mình."],
a_note:["Public = anyone, no sign-in. Members = anyone signed in. Granted = only the people you open it for (Learners → Access). Switching Open off closes it for everyone. Locks work in the interface: the content still ships inside the page.","Công khai = ai cũng xem được, không cần đăng nhập. Thành viên = ai đã đăng nhập. Cấp riêng = chỉ người bạn mở (Học viên → Quyền). Tắt Mở = đóng với tất cả. Khóa ở giao diện: nội dung vẫn nằm trong trang."],
lvl:["Access","Quyền truy cập"],lv_public:["Public","Công khai"],lv_member:["Members","Thành viên"],lv_granted:["Granted","Cấp riêng"],s_game:["Games","Game"],c_game:["Game","Game"],everyone:["Everyone","Tất cả"],members:["All members","Mọi thành viên"],
gate_t:["Sign in to continue","Đăng nhập để tiếp tục"],gate_p:["What you have learned so far is kept.","Phần bạn đã học được giữ nguyên."],gate_pg:["What you have learned so far is kept.","Phần bạn đã học được giữ nguyên."],gate_new:["New here?","Chưa có tài khoản?"],gate_free:["Create a free account","Tạo tài khoản miễn phí"],
lockg_t:["This game is locked","Game này đang khóa"],lock_pg:["You don't have access to this game yet. Contact the admin to open it.","Bạn chưa có quyền chơi game này. Liên hệ admin để được mở."],back_games:["Back to games","Về danh sách game"],back_site:["← Back to the site","← Quay lại trang"],g_none:["Nothing is set to Granted yet.","Chưa có mục nào ở mức Cấp riêng."]
};
function auL(k){var v=AUX[k];return v?v[S.lang==="vi"?1:0]:k}
function auCfgSet(){var c=window.LP_CONFIG||{};return !!(c.supabaseUrl&&c.supabaseAnonKey)}
function auCfg(){var c=window.LP_CONFIG||{};return auCfgSet()&&window.supabase&&typeof window.supabase.createClient==="function"?c:null}
function auE(s){return esc(s==null?"":String(s))}
var AU_DEF={done:{},best:0,fbest:0,seen:{},scen:false,last:"dashboard",badges:[],p0:{},ex0:false,gx:{},ls:{}};
function auResetS(){var lang=S.lang;Object.keys(S).forEach(function(k){delete S[k]});Object.assign(S,JSON.parse(JSON.stringify(AU_DEF)));S.lang=lang}
function auInit(){var c=auCfg();if(!c)return;AU.on=true;
 AU.sb=window.supabase.createClient(c.supabaseUrl,c.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 AU.sb.auth.onAuthStateChange(function(ev,s){if(ev==="PASSWORD_RECOVERY")AU.recovery=true;if(ev==="SIGNED_IN"||ev==="SIGNED_OUT"||ev==="PASSWORD_RECOVERY")auSession(s)});
 AU.sb.auth.getSession().then(function(r){auSession(r&&r.data?r.data.session:null)},function(){AU.ready=true;AU.msg=auL("e_net");render()})}
function auSession(s){var u=s?s.user:null;if(u&&AU.user&&AU.user.id===u.id&&AU.prof){return}AU.user=u;
 var fin=function(){AU.ready=true;render()};
 if(!u){AU.prof=null;AU.acc={};auLoadPub().then(fin,fin);return}
 AU.showLogin=false;if(AU.retGV&&typeof GV!=="undefined"){GV=AU.retGV;AU.retGV=null}
 auLoad().then(function(){AU.ready=true;return auPull()}).then(function(){render()},function(){AU.ready=true;render()})}
function auLoad(){var sb=AU.sb,id=AU.user.id;
 return Promise.all([sb.from("profiles").select("*").eq("id",id).maybeSingle(),sb.from("modules").select("*").order("sort"),sb.from("module_access").select("module_id").eq("user_id",id),sb.from("settings").select("*").eq("id",1).maybeSingle()]).then(function(r){
  AU.prof=r[0].data||null;AU.mods=r[1].data||[];AU.acc={};(r[2].data||[]).forEach(function(x){AU.acc[x.module_id]=1});AU.set=r[3].data||null;
  if(AU.prof)sb.rpc("touch_last_seen").then(function(){},function(){})})}
function auAdmin(){return !!(AU.prof&&AU.prof.role==="admin"&&AU.prof.status==="active")}
/* access levels: public (anyone) · member (signed in) · granted (opened per person). Fallback if the table cannot be read: */
var AU_LV={intro:"public",waste:"public",g_s5:"public",g_pf:"public",g_lb:"public",g_blast:"public",g_match:"public",g_cards:"public",g_sm:"member",g_gw:"member"};
function auItem(id){return AU.mods.filter(function(x){return x.id===id})[0]||null}
function auLv(id){var m=auItem(id);return m&&m.access?m.access:(AU_LV[id]||"granted")}
function auMember(){return !!(AU.user&&AU.prof&&AU.prof.status==="active")}
function auCan(id){if(!AU.on)return true;if(auAdmin())return true;var m=auItem(id);if(m&&m.is_open===false)return false;var lv=auLv(id);if(lv==="public")return true;if(!auMember())return false;return lv==="member"||!!AU.acc[id]}
function auLoadPub(){return AU.sb.from("modules").select("*").order("sort").then(function(r){if(r&&!r.error&&r.data)AU.mods=r.data},function(){})}
function auMerge(a,b){if(Array.isArray(a)&&Array.isArray(b)){var o=a.slice();b.forEach(function(x){if(o.indexOf(x)<0)o.push(x)});return o}
 if(a&&b&&typeof a==="object"&&typeof b==="object"){var r=Object.assign({},a);Object.keys(b).forEach(function(k){r[k]=(k in a)?auMerge(a[k],b[k]):b[k]});return r}
 if(typeof a==="number"&&typeof b==="number")return Math.max(a,b);if(typeof a==="boolean"||typeof b==="boolean")return !!(a||b);return b==null?a:b}
function auIsMod(v){return MODS.some(function(m){return m.id===v})}
/* ---- progress sync ---- */
function auSummary(){var pt=progTotals();return {lessons_read:pt.r,lessons_total:pt.t,quizzes_passed:pt.qd,quizzes_total:pt.q,final_best:S.fbest||null}}
function auQueue(){if(!AU.on||!AU.user||!AU.prof||AU.muted)return;clearTimeout(AU.pushT);AU.pushT=setTimeout(auPush,2500)}
function auPush(){if(!AU.user)return;var now=new Date().toISOString(),row=Object.assign({user_id:AU.user.id,data:S,updated_at:now},auSummary());
 AU.sb.from("progress").upsert(row).then(function(r){if(!r.error){S._syncAt=now;AU.muted=true;save();AU.muted=false}},function(){})}
function auPull(){if(!AU.prof)return Promise.resolve();var id=AU.user.id;
 return AU.sb.from("progress").select("data,updated_at").eq("user_id",id).maybeSingle().then(function(r){var row=r&&r.data;AU.muted=true;
  var lang=S.lang,mergeUp=false;
  if(row&&row.data&&!S._uid){var loc=JSON.parse(JSON.stringify(S));auResetS();Object.assign(S,auMerge(row.data,loc));S.lang=lang;mergeUp=true}
  else if(row&&row.data&&(S._uid!==id||!S._syncAt||Date.parse(row.updated_at)>Date.parse(S._syncAt))){auResetS();Object.assign(S,row.data);S.lang=lang;S._syncAt=row.updated_at}
  else if(!row&&S._uid&&S._uid!==id)auResetS();
  S._uid=id;save();AU.muted=false;if(!row||mergeUp)auPush()})}
/* ---- screens ---- */
function auShell(inner){document.body.classList.add("au-gate");main.innerHTML='<div class="aug"><div class="augc"><div class="aub"><span class="logo">'+ic("loop",22)+'</span><span>'+U("brand")+'</span><span class="aulang"><button data-aulang="en" class="'+(S.lang==="en"?"on":"")+'">EN</button><button data-aulang="vi" class="'+(S.lang==="vi"?"on":"")+'">VI</button></span></div>'+inner+'</div></div>'}
function auField(id,k,type,ac){return '<label class="auf"><span>'+auL(k)+'</span><input id="'+id+'" type="'+type+'" autocomplete="'+ac+'" required></label>'}
function auLogin(){var t=AU.tab,h='';
 if(AU.recovery){h='<h2 class="auh">'+auL("np_t")+'</h2><form data-auform="np">'+auField("au_np","pass2","password","new-password")+'<button class="btn" type="submit">'+auL("np_b")+'</button></form>'}
 else if(t==="fg"){h='<h2 class="auh">'+auL("fg_t")+'</h2><form data-auform="fg">'+auField("au_em","email","email","email")+'<button class="btn" type="submit">'+auL("fg_b")+'</button></form><button class="aulink" data-autab="in">'+auL("back_l")+'</button>'}
 else{h='<h2 class="auh">'+auL(t==="up"?"up_t":"in_t")+'</h2><p class="sup">'+auL(t==="up"?"up_note":"intro")+'</p><div class="autabs"><button data-autab="in" class="'+(t==="in"?"on":"")+'">'+auL("in_t")+'</button><button data-autab="up" class="'+(t==="up"?"on":"")+'">'+auL("up_t")+'</button></div>'+
  (t==="up"?'<form data-auform="up">'+auField("au_nm","name","text","name")+(AU_EMP_FIELDS?'<div class="au2">'+auField("au_ec","emp","text","off")+auField("au_dp","dept","text","organization-title")+'</div>':'')+auField("au_em","email","email","email")+auField("au_pw","pass2","password","new-password")+'<button class="btn" type="submit">'+auL("up_b")+'</button></form>'
  :'<form data-auform="in">'+auField("au_em","email","email","email")+auField("au_pw","pass","password","current-password")+'<button class="btn" type="submit">'+auL("in_b")+'</button></form><button class="aulink" data-autab="fg">'+auL("fg_l")+'</button>')}
 auShell(h+'<p class="aumsg'+(AU.msg?' on':'')+'" role="status">'+auE(AU.msg)+'</p>'+(AU.recovery?'':'<button class="aulink auback" data-au="close">'+auL("back_site")+'</button>'))}
function k2(g){return {gw:"gw_t",s5:"g5_t",pf:"pf_t",lb:"lb_t",sm:"sm_t",blast:"gb_t",match:"gm_t",cards:"gf_t"}[g]||"gm_h"}
function auLockPage(k){var g=k==="g",back=g?'<button class="btn ghost" data-gv="">'+auL("back_games")+'</button>':'<button class="btn ghost" data-go="modules">'+auL("lock_back")+'</button>';
 if(!AU.user){var nm="";try{if(g){nm=U(k2(AU.retGV))}else{var mm=MODS.filter(function(x){return x.id===view})[0];if(mm)nm=mcode(mm)+' · '+T(mm.t)}}catch(x){}
  document.body.classList.remove("au-gate");
  main.innerHTML='<div class="augate"><div class="augtop"><span class="auglk">'+AULK+'</span>'+(nm?'<span class="augitem">'+esc(nm)+'</span>':'')+'</div><div class="augbody"><h2>'+auL("gate_t")+'</h2><p>'+auL(g?"gate_pg":"gate_p")+'</p><button class="btn augmain" data-au="login">'+auL("in_b")+'</button><p class="augnew">'+auL("gate_new")+' <button class="aulink" data-au="signup">'+auL("gate_free")+' →</button></p></div><div class="augfoot">'+(g?'<button class="aulink" data-gv="">← '+auL("back_games")+'</button>':'<button class="aulink" data-go="modules">← '+auL("lock_back")+'</button>')+'</div></div>';return}
 if(AU.prof&&AU.prof.status==="pending"){auPage("pend_t","pend_p",back);return}
 auPage(g?"lockg_t":"lock_t",g?"lock_pg":"lock_p",back)}
function auState(tk,pk,extra){auShell('<h2 class="auh">'+auL(tk)+'</h2><p>'+auL(pk)+'</p>'+(extra||'')+'<div class="row"><button class="btn" data-au="recheck">'+auL("recheck")+'</button><button class="btn ghost" data-au="out">'+auL("out")+'</button></div>'+(AU.prof?'<p class="sup">'+auE(AU.prof.email)+'</p>':''))}
function auPage(tk,pk,btn){document.body.classList.remove("au-gate");main.innerHTML='<div class="card aulocked"><span class="aulk">'+AULK+'</span><h2 class="auh">'+auL(tk)+'</h2><p>'+auL(pk)+'</p>'+(btn||'')+'</div>'}
var AULK='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
function authGate(){
 if(!auCfgSet()){if(view==="admin"){auPage("noadm_t","off_p");return true}return false}
 if(!auCfg()){auShell('<h2 class="auh">'+auL("noprof")+'</h2><p>'+auL("e_lib")+'</p>');return true}
 if(!AU.ready){auShell('<p class="auload">'+auL("loading")+'</p>');return true}
 if(AU.recovery||(!AU.user&&(AU.showLogin||view==="admin"))){auLogin();return true}
 if(AU.user&&!AU.prof){auState("noprof","e_net");return true}
 if(AU.user&&AU.prof.status==="blocked"){auState("blk_t","blk_p");return true}
 document.body.classList.remove("au-gate");
 if(view==="admin"){if(auAdmin())renderAdmin();else auPage("noadm_t","noadm_p");return true}
 if(auIsMod(view)&&!auCan(view)){auLockPage("m");return true}
 return false}
function auChrome(){chrome();auAfter()}
function auAfter(){var nav=document.querySelector("nav[aria-label=Main]");if(!nav)return;var c=document.getElementById("auchip");
 if(!AU.on||(AU.user&&!AU.prof)){if(c)c.remove();return}
 if(!c){c=document.createElement("div");c.id="auchip";var lg=nav.querySelector(".lang");nav.insertBefore(c,lg?lg.nextSibling:null)}
 if(!AU.user){c.innerHTML='<button class="auin" data-au="login">'+auL("in_b")+'</button>';auDeco();return}
 var nm=AU.prof.full_name||AU.prof.email||"";c.innerHTML=(auAdmin()?'<button class="auadm'+(view==="admin"?' on':'')+'" data-go="admin">'+auL("admin")+'</button>':'')+'<span class="auav" title="'+auE(nm)+'">'+auE(((AU.prof.full_name||"").trim().split(/\s+/).pop()||nm||"?").charAt(0).toUpperCase())+'</span><button class="auout" data-au="out" title="'+auL("out")+'" aria-label="'+auL("out")+'"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5M5 12h11"/></svg></button>';
 auDeco()}
function auDeco(){if(!AU.on||auAdmin())return;var mark=function(b,id){if(auCan(id))return;b.classList.add("aulock");if(!b.querySelector(".aulki")){var i=document.createElement("span");i.className="aulki";i.innerHTML=AULK;b.appendChild(i)}};
 Array.prototype.forEach.call(document.querySelectorAll("#main [data-open]"),function(b){mark(b,b.dataset.open)});
 Array.prototype.forEach.call(document.querySelectorAll("#main [data-glo]"),function(b){mark(b,b.dataset.glo.split(":")[0])});
 Array.prototype.forEach.call(document.querySelectorAll("#main [data-gv],#main [data-dgv]"),function(b){var g=b.dataset.gv||b.dataset.dgv;if(g)mark(b,"g_"+g)})}
/* ---- admin ---- */
function auNum(n){return n==null?0:n}
function auWhen(t){if(!t)return auL("never");var d=new Date(t),s=(Date.now()-d)/1000;if(s<3600)return Math.max(1,Math.round(s/60))+(S.lang==="vi"?" phút trước":" min ago");if(s<86400)return Math.round(s/3600)+(S.lang==="vi"?" giờ trước":" h ago");return d.toLocaleDateString(S.lang==="vi"?"vi-VN":"en-GB")}
function renderAdmin(){main.innerHTML='<div class="pagehead"><h1>'+auL("a_h")+'</h1><p>'+auL("a_i")+'</p></div><div id="admbox"><p class="mute">'+auL("loading")+'</p></div>';auAdmLoad()}
function auAdmLoad(){var sb=AU.sb;Promise.all([sb.from("profiles").select("*").order("created_at",{ascending:false}),sb.from("modules").select("*").order("sort"),sb.from("module_access").select("user_id,module_id"),sb.from("progress").select("user_id,lessons_read,lessons_total,quizzes_passed,quizzes_total,final_best,updated_at"),sb.from("settings").select("*").eq("id",1).maybeSingle()]).then(function(r){
  var err=r.filter(function(x){return x.error})[0];if(err){document.getElementById("admbox").innerHTML='<p class="aumsg on">'+auL("err")+auE(err.error.message)+'</p>';return}
  var acc={};(r[2].data||[]).forEach(function(x){(acc[x.user_id]=acc[x.user_id]||{})[x.module_id]=1});var pg={};(r[3].data||[]).forEach(function(x){pg[x.user_id]=x});
  AU.adm={ppl:r[0].data||[],mods:r[1].data||[],acc:acc,pg:pg,set:r[4].data||{approval_mode:"manual"}};auAdmDraw()},function(e){var b=document.getElementById("admbox");if(b)b.innerHTML='<p class="aumsg on">'+auL("e_net")+'</p>'})}
function auKind(m){return m.kind||"module"}
function auAdmRows(A,kind){return A.mods.filter(function(m){return auKind(m)===kind}).map(function(m){var lv=m.access||"granted",n=Object.keys(A.acc).filter(function(u){return A.acc[u][m.id]}).length;
  return '<tr><td>'+(m.code?'<span class="mono">'+auE(m.code)+'</span> ':'')+auE(S.lang==="vi"?m.title_vi:m.title_en)+'</td><td><select class="admsel lv-'+lv+'" data-ad="lvl" data-m="'+auE(m.id)+'" aria-label="'+auL("lvl")+'">'+["public","member","granted"].map(function(o){return '<option value="'+o+'"'+(o===lv?' selected':'')+'>'+auL("lv_"+o)+'</option>'}).join("")+'</select></td><td><button class="admsw'+(m.is_open?' on':'')+'" data-ad="open" data-m="'+auE(m.id)+'" aria-pressed="'+m.is_open+'"><i></i>'+auL(m.is_open?"open":"locked")+'</button></td><td><input type="checkbox" data-ad="def" data-m="'+auE(m.id)+'"'+(m.is_default?' checked':'')+(lv==="granted"?'':' disabled')+' aria-label="'+auL("c_def")+'"></td><td class="num">'+(lv==="public"?auL("everyone"):lv==="member"?auL("members"):n)+'</td></tr>'}).join("")}
function auGrantable(A){return A.mods.filter(function(m){return (m.access||"granted")==="granted"})}
function auPct(p){return p&&p.lessons_total?Math.round(p.lessons_read/p.lessons_total*100):0}
function auAdmDraw(){var A=AU.adm,box=document.getElementById("admbox");if(!A||!box)return;var P=A.ppl,cnt=function(s){return P.filter(function(p){return p.status===s}).length};
 var act=P.filter(function(p){return p.status==="active"&&p.role!=="admin"}),avg=act.length?Math.round(act.reduce(function(a,p){return a+auPct(A.pg[p.id])},0)/act.length):0;
 var h='<div class="g5kpi admk"><div><b>'+P.length+'</b><span>'+auL("k_all")+'</span></div><div><b class="'+(cnt("pending")?"lbbad":"")+'">'+cnt("pending")+'</b><span>'+auL("k_pend")+'</span></div><div><b>'+cnt("active")+'</b><span>'+auL("k_act")+'</span></div><div><b>'+cnt("blocked")+'</b><span>'+auL("k_blk")+'</span></div><div><b>'+avg+'%</b><span>'+auL("k_avg")+'</span></div></div>';
 var md=A.set.approval_mode||"manual";
 h+='<section class="card adms"><h2>'+auL("s_set")+'</h2><div class="admmode">'+[["manual","m_man","m_man_d"],["auto","m_auto","m_auto_d"]].map(function(x){return '<button class="admopt'+(md===x[0]?' on':'')+'" data-ad="mode" data-v="'+x[0]+'"><b>'+auL(x[1])+'</b><span>'+auL(x[2])+'</span></button>'}).join("")+'</div></section>';
 h+='<section class="card adms"><h2>'+auL("s_mod")+'</h2><p class="sup">'+auL("a_note")+'</p><div class="scroll"><table class="admt"><thead><tr><th>'+auL("c_mod")+'</th><th>'+auL("lvl")+'</th><th>'+auL("c_open")+'</th><th>'+auL("c_def")+'</th><th class="num">'+auL("c_cnt")+'</th></tr></thead><tbody>'+auAdmRows(A,"module")+'</tbody></table></div></section>';
 h+='<section class="card adms"><h2>'+auL("s_game")+'</h2><div class="scroll"><table class="admt"><thead><tr><th>'+auL("c_game")+'</th><th>'+auL("lvl")+'</th><th>'+auL("c_open")+'</th><th>'+auL("c_def")+'</th><th class="num">'+auL("c_cnt")+'</th></tr></thead><tbody>'+auAdmRows(A,"game")+'</tbody></table></div></section>';
 var q=AU.aq.toLowerCase(),L=P.filter(function(p){return (AU.af==="all"||p.status===AU.af)&&(!q||[p.full_name,p.email,p.emp_code,p.department].join(" ").toLowerCase().indexOf(q)>=0)});
 h+='<section class="card adms"><div class="admhd"><h2>'+auL("s_ppl")+'</h2><div class="row"><button class="btn ghost sm" data-ad="reload">'+auL("reload")+'</button><button class="btn ghost sm" data-ad="csv">'+auL("csv")+'</button></div></div><div class="admf">'+[["all","f_all",P.length],["pending","f_pend",cnt("pending")],["active","f_act",cnt("active")],["blocked","f_blk",cnt("blocked")]].map(function(x){return '<button class="fc" data-ad="filter" data-v="'+x[0]+'" aria-pressed="'+(AU.af===x[0])+'">'+auL(x[1])+' <span class="mono">'+x[2]+'</span></button>'}).join("")+'<input class="sbox admq" id="admq" type="search" placeholder="'+auL("srch")+'" value="'+auE(AU.aq)+'"></div>';
 h+=L.length?'<div class="admlist">'+L.map(function(p){var g=A.pg[p.id],pc=auPct(g),me=AU.user&&p.id===AU.user.id,op=AU.aopen===p.id,a=A.acc[p.id]||{};
  var acts=(p.status!=="active"?'<button class="btn sm" data-ad="st" data-u="'+p.id+'" data-v="active">'+auL(p.status==="blocked"?"b_unblk":"b_ok")+'</button>':'')+(p.status!=="blocked"&&!me?'<button class="btn ghost sm" data-ad="st" data-u="'+p.id+'" data-v="blocked">'+auL("b_blk")+'</button>':'')+'<button class="btn ghost sm'+(op?' on':'')+'" data-ad="acc" data-u="'+p.id+'">'+auL("b_acc")+' ('+auGrantable(A).filter(function(m){return a[m.id]}).length+')</button>';
  return '<div class="admrow'+(op?' open':'')+'"><div class="admr"><div class="admwho"><b>'+auE(p.full_name||p.email)+(p.role==="admin"?' <span class="admtag">'+auL("r_admin")+'</span>':'')+'</b><span>'+auE(p.email)+'</span></div>'+(AU_EMP_FIELDS?'<div class="admdep">'+auE(p.emp_code||"—")+'<span>'+auE(p.department||"")+'</span></div>':'')+'<div><span class="admst '+p.status+'">'+auL("st_"+p.status)+'</span></div><div class="admpg"><div class="bar"><b style="width:'+pc+'%"></b></div><span>'+auNum(g&&g.lessons_read)+'/'+auNum(g&&g.lessons_total)+' '+auL("lessons")+' · Quiz '+auNum(g&&g.quizzes_passed)+'/'+auNum(g&&g.quizzes_total)+'</span></div><div class="admseen">'+auWhen(p.last_seen)+'</div><div class="admact">'+acts+'</div></div>'+
   (op?'<div class="admacc">'+(auGrantable(A).length?'':'<p class="mute">'+auL("g_none")+'</p>')+'<div class="admchk">'+auGrantable(A).map(function(m){return '<label class="'+(m.is_open?'':'off')+'"><input type="checkbox" data-ad="grant" data-u="'+p.id+'" data-m="'+auE(m.id)+'"'+(a[m.id]?' checked':'')+'><span class="mono">'+auE(m.code||"")+'</span> '+auE(S.lang==="vi"?m.title_vi:m.title_en)+(m.is_open?'':' 🔒')+'</label>'}).join("")+'</div><div class="row"><button class="btn ghost sm" data-ad="gall" data-u="'+p.id+'">'+auL("b_all")+'</button><button class="btn ghost sm" data-ad="gnone" data-u="'+p.id+'">'+auL("b_none")+'</button>'+(me?'':'<button class="btn ghost sm" data-ad="role" data-u="'+p.id+'" data-v="'+(p.role==="admin"?"learner":"admin")+'">'+auL(p.role==="admin"?"b_rmadm":"b_mkadm")+'</button>')+'</div></div>':'')+'</div>'}).join("")+'</div>':'<p class="mute">'+auL("none")+'</p>';
 box.innerHTML=h+'</section>'}
function auDone(r){if(r&&r.error){toastAu(auL("err")+r.error.message);auAdmLoad();return false}toastAu(auL("saved"));return true}
function toastAu(t){var m=document.getElementById("autoast");if(!m){m=document.createElement("div");m.id="autoast";document.body.appendChild(m)}m.textContent=t;m.classList.add("on");clearTimeout(AU.tt);AU.tt=setTimeout(function(){m.classList.remove("on")},2400)}
function auAdmAct(b){var A=AU.adm,sb=AU.sb,a=b.dataset.ad,u=b.dataset.u,m=b.dataset.m,v=b.dataset.v;if(!A)return;
 if(a==="filter"){AU.af=v;auAdmDraw();return}if(a==="reload"){auAdmLoad();return}if(a==="csv"){auCsv();return}
 if(a==="acc"){AU.aopen=AU.aopen===u?null:u;auAdmDraw();return}
 if(a==="mode"){sb.from("settings").update({approval_mode:v,updated_at:new Date().toISOString()}).eq("id",1).then(function(r){if(auDone(r)){A.set.approval_mode=v;auAdmDraw()}});return}
 if(a==="lvl"){var it=A.mods.filter(function(x){return x.id===m})[0],nv=b.value;sb.from("modules").update({access:nv}).eq("id",m).then(function(r){if(auDone(r)){it.access=nv;auAdmDraw()}});return}
 if(a==="open"){var mo=A.mods.filter(function(x){return x.id===m})[0];sb.from("modules").update({is_open:!mo.is_open}).eq("id",m).then(function(r){if(auDone(r)){mo.is_open=!mo.is_open;auAdmDraw()}});return}
 if(a==="def"){var md=A.mods.filter(function(x){return x.id===m})[0];sb.from("modules").update({is_default:b.checked}).eq("id",m).then(function(r){if(auDone(r))md.is_default=b.checked});return}
 if(a==="st"||a==="role"){if(AU.user&&u===AU.user.id){toastAu(auL("self"));return}var patch={};patch[a==="st"?"status":"role"]=v;sb.from("profiles").update(patch).eq("id",u).then(function(r){if(auDone(r))auAdmLoad()});return}
 if(a==="grant"){var on=b.checked,q=on?sb.from("module_access").insert({user_id:u,module_id:m,granted_by:AU.user.id}):sb.from("module_access").delete().eq("user_id",u).eq("module_id",m);
  q.then(function(r){if(auDone(r)){var o=A.acc[u]=A.acc[u]||{};if(on)o[m]=1;else delete o[m];auAdmDraw()}});return}
 if(a==="gall"){var rows=auGrantable(A).map(function(x){return {user_id:u,module_id:x.id,granted_by:AU.user.id}});sb.from("module_access").upsert(rows).then(function(r){if(auDone(r))auAdmLoad()});return}
 if(a==="gnone"){sb.from("module_access").delete().eq("user_id",u).then(function(r){if(auDone(r))auAdmLoad()});return}}
function auCsv(){var A=AU.adm,cols=["full_name","email","emp_code","department","role","status","lessons_read","lessons_total","quizzes_passed","quizzes_total","final_best","modules","created_at","last_seen"];
 var q=function(x){x=x==null?"":String(x);return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};
 var rows=A.ppl.map(function(p){var g=A.pg[p.id]||{},a=Object.keys(A.acc[p.id]||{}).join(" ");return [p.full_name,p.email,p.emp_code,p.department,p.role,p.status,g.lessons_read,g.lessons_total,g.quizzes_passed,g.quizzes_total,g.final_best,a,p.created_at,p.last_seen].map(q).join(",")});
 var blob=new Blob(["﻿"+cols.join(",")+"\n"+rows.join("\n")],{type:"text/csv;charset=utf-8"}),l=document.createElement("a");l.href=URL.createObjectURL(blob);l.download="lean-portal-learners.csv";document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(l.href);l.remove()},500)}
/* ---- events ---- */
function auFormVal(id){var e=document.getElementById(id);return e?e.value.trim():""}
function auErr(e){var m=(e&&e.message||"").toLowerCase();return m.indexOf("invalid login")>=0?auL("e_login"):m.indexOf("not confirmed")>=0?auL("e_conf"):m.indexOf("fetch")>=0||m.indexOf("network")>=0?auL("e_net"):(e&&e.message)||auL("e_net")}
function auSubmit(f){if(AU.busy)return;var k=f.dataset.auform,sb=AU.sb,em=auFormVal("au_em"),pw=(document.getElementById("au_pw")||{}).value||"";
 var done=function(msg){AU.busy=false;AU.msg=msg||"";render()};
 if(k==="in"){if(!em||!pw)return done(auL("e_fill"));AU.busy=true;sb.auth.signInWithPassword({email:em,password:pw}).then(function(r){if(r.error)return done(auErr(r.error));AU.busy=false;AU.msg="";AU.showLogin=false;auSession(r.data.session)},function(e){done(auErr(e))});return}
 if(k==="up"){var nm=auFormVal("au_nm"),ec=auFormVal("au_ec"),dp=auFormVal("au_dp");if(!em||!pw||!nm||(AU_EMP_FIELDS&&(!ec||!dp)))return done(auL("e_fill"));if(pw.length<8)return done(auL("e_pw"));AU.busy=true;
  sb.auth.signUp({email:em,password:pw,options:{data:{full_name:nm,emp_code:ec,department:dp},emailRedirectTo:location.origin+location.pathname}}).then(function(r){if(r.error)return done(auErr(r.error));if(r.data&&r.data.session){AU.busy=false;AU.msg="";auSession(r.data.session)}else{AU.tab="in";done(auL("chk"))}},function(e){done(auErr(e))});return}
 if(k==="fg"){if(!em)return done(auL("e_fill"));AU.busy=true;sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname}).then(function(){AU.tab="in";done(auL("sent"))},function(e){done(auErr(e))});return}
 if(k==="np"){var np=(document.getElementById("au_np")||{}).value||"";if(np.length<8)return done(auL("e_pw"));AU.busy=true;sb.auth.updateUser({password:np}).then(function(r){if(r.error)return done(auErr(r.error));AU.recovery=false;done(auL("np_ok"));sb.auth.getSession().then(function(x){AU.prof=null;auSession(x.data.session)})},function(e){done(auErr(e))})}}
function auOut(){clearTimeout(AU.pushT);var fin=function(){AU.user=null;AU.prof=null;AU.adm=null;AU.msg="";AU.tab="in";AU.muted=true;auResetS();save();AU.muted=false;view="dashboard";location.hash="dashboard";render()};
 (AU.user&&AU.prof?AU.sb.from("progress").upsert(Object.assign({user_id:AU.user.id,data:S,updated_at:new Date().toISOString()},auSummary())):Promise.resolve()).then(function(){return AU.sb.auth.signOut()}).then(fin,fin)}
document.addEventListener("submit",function(e){var f=e.target.closest&&e.target.closest("[data-auform]");if(!f)return;e.preventDefault();auSubmit(f)});
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-autab],[data-aulang],[data-au],[data-ad]");
 if(t){if(t.dataset.autab){AU.tab=t.dataset.autab;AU.msg="";render();return}if(t.dataset.aulang){S.lang=t.dataset.aulang;save();render();return}
  if(t.dataset.au==="out"){auOut();return}if(t.dataset.au==="recheck"){AU.prof=null;var u=AU.user;AU.user=null;auSession({user:u});return}
  if(t.dataset.au==="login"||t.dataset.au==="signup"){AU.showLogin=true;AU.tab=t.dataset.au==="signup"?"up":"in";AU.msg="";render();window.scrollTo(0,0);return}
  if(t.dataset.au==="close"){AU.showLogin=false;AU.retGV=null;AU.msg="";if(view==="admin")go("dashboard");else render();return}
  if(t.dataset.ad&&view==="admin"&&t.tagName!=="INPUT"&&t.tagName!=="SELECT"){auAdmAct(t);return}}},true);
document.addEventListener("change",function(e){var t=e.target;if(t&&t.dataset&&t.dataset.ad&&view==="admin")auAdmAct(t)});
document.addEventListener("input",function(e){if(e.target&&e.target.id==="admq"){AU.aq=e.target.value;var pos=e.target.selectionStart;auAdmDraw();var n=document.getElementById("admq");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}}});
function auWrapGames(){if(typeof renderGames!=="function"||renderGames._au)return;var rg=renderGames;
 renderGames=function(){if(AU.on&&GV&&!auCan("g_"+GV)){var g=GV;GV=null;try{stopBlast()}catch(x){}if(!AU.user)AU.retGV=g;auLockPage("g");window.scrollTo(0,0);return}var r=rg.apply(this,arguments);auDeco();return r};renderGames._au=1}
setTimeout(function(){auWrapGames();auInit()},0);
