# Lean Portal – Hướng dẫn triển khai (Hosting + Supabase)

## 0. Gói này gồm gì

```
site/                      ← upload toàn bộ thư mục này lên hosting
  index.html               ← portal (đã có đăng nhập, khóa module, trang admin)
  config.js                ← điền URL + khóa Supabase của bạn
  vendor/supabase.min.js   ← thư viện Supabase (v2.118.0), chạy ngay trên hosting của bạn
supabase/
  schema.sql               ← tạo bảng, phân quyền (RLS), trigger — chạy 1 lần
  powerbi_reader.sql       ← (tùy chọn) tài khoản chỉ-đọc cho Power BI
HUONG_DAN_TRIEN_KHAI.md    ← file này
```

Kiến trúc: hosting chỉ phục vụ file tĩnh. Supabase lo đăng nhập (Auth) và lưu dữ liệu (Postgres). Hosting không cần PHP/MySQL.

---

## 1. Tạo project Supabase

1. Vào https://supabase.com → **New project**.
2. Chọn **Region: Southeast Asia (Singapore)** cho nhanh từ Việt Nam.
3. Đặt **Database password** mạnh và lưu lại (cần khi nối Power BI).

## 2. Tạo cơ sở dữ liệu

1. Supabase → **SQL Editor** → **New query**.
2. Dán toàn bộ nội dung `supabase/schema.sql` → **Run**.
3. Kiểm tra: **Table Editor** có 5 bảng `profiles`, `modules`, `module_access`, `progress`, `settings`; bảng `modules` có 10 dòng (M00–M09).

File chạy lại nhiều lần vẫn an toàn.

## 3. Cài đặt đăng nhập (Authentication)

1. **Authentication → Sign In / Providers → Email**: bật. Nên bật **Confirm email** (học viên phải bấm link xác nhận trong email).
2. **Authentication → URL Configuration**:
   - **Site URL**: `https://ten-mien-cua-ban.vn`
   - **Redirect URLs**: thêm `https://ten-mien-cua-ban.vn/*`
   (Thiếu bước này thì link xác nhận email / đặt lại mật khẩu sẽ quay về sai địa chỉ.)
3. **Email (SMTP)**: email mặc định của Supabase chỉ dùng để thử, giới hạn số email mỗi giờ rất thấp. Khi dùng thật, vào **Authentication → Emails → SMTP Settings** và khai báo SMTP riêng (email công ty, hoặc dịch vụ như Resend / Brevo / Gmail App Password).
4. (Tùy chọn) **Emails → Templates**: dịch nội dung email xác nhận / đặt lại mật khẩu sang tiếng Việt.

## 4. Điền config.js

Supabase → **Project Settings → API** (hoặc **API Keys**):

```js
window.LP_CONFIG = {
  supabaseUrl: "https://xxxxxxxx.supabase.co",
  supabaseAnonKey: "eyJ...   (anon / publishable key)"
};
```

- Khóa **anon / publishable** được phép công khai: mọi quyền đã được RLS kiểm ở máy chủ.
- **Không bao giờ** dán khóa `service_role` / `secret` vào `config.js`.
- Để trống cả hai giá trị = portal chạy chế độ mở (không đăng nhập), giống bản trên claude.ai.

## 5. Upload lên hosting

1. Bật **SSL / HTTPS** cho tên miền (cPanel → SSL/TLS hoặc Let's Encrypt). Đăng nhập cần HTTPS.
2. Upload nội dung thư mục `site/` vào thư mục gốc web (thường là `public_html/`):
   `index.html`, `config.js`, thư mục `vendor/`.
3. Mở `https://ten-mien-cua-ban.vn` → thấy màn **Đăng nhập** là đúng.

## 6. Tự đặt mình làm admin (chỉ làm 1 lần)

1. Trên portal, tab **Đăng ký**: đăng ký bằng `caobinh1206@gmail.com`, xác nhận email.
2. Supabase → **SQL Editor**, chạy:
   ```sql
   update public.profiles set role = 'admin', status = 'active'
    where email = 'caobinh1206@gmail.com';
   ```
3. Đăng nhập lại → góc trên có nút **Quản trị**.

---

## 7. Cơ chế admin – bạn kiểm soát những gì

**Ai là admin?** Người có `role = 'admin'` và `status = 'active'` trong bảng `profiles`. Quyền này chỉ đổi được bởi admin khác hoặc bằng SQL trong Supabase. Học viên không tự nâng quyền được: máy chủ chặn (trigger `guard_profile`).

**Vào trang admin:** nút **Quản trị** (chỉ hiện với admin) hoặc gõ `…/#admin`. Người khác vào `#admin` chỉ thấy "Không có quyền", và kể cả gọi thẳng API cũng không đọc được dữ liệu của người khác (RLS).

**Trang admin gồm:**

| Khu vực | Làm được gì |
|---|---|
| Tổng quan | Số học viên, chờ duyệt, đang học, bị khóa, tiến độ trung bình |
| Tài khoản mới | **Duyệt thủ công** (người mới chờ bạn duyệt) hoặc **Tự động duyệt** (vào học ngay với module mặc định) |
| Module | Công tắc **Mở/Khóa** từng module cho tất cả học viên · tick **Mặc định cho người mới** · số người có quyền |
| Học viên | Lọc / tìm kiếm · **Duyệt**, **Khóa**, **Mở khóa** · **Quyền module**: tick từng module, *Cấp tất cả*, *Thu hồi tất cả* · **Đặt làm admin** · xem tiến độ (bài đã đọc, quiz đạt) và lần truy cập cuối · **Xuất CSV** |

**Quy tắc học viên vào được module:**
`tài khoản đang học` **và** `module đang Mở` **và** `người đó được tick module này`.
Admin luôn vào được tất cả. Module bị khóa chung thì khóa với mọi học viên, kể cả người đã được tick.

**Luồng học viên:** Đăng ký (họ tên, mã NV, bộ phận, email, mật khẩu) → xác nhận email → *Chờ duyệt* → bạn bấm **Duyệt** → tự được cấp các module "mặc định" → bạn chỉnh thêm/bớt nếu cần. Module chưa có quyền hiện mờ, có ổ khóa.

**Tiến độ:** tự lưu lên Supabase theo tài khoản (khoảng 2–3 giây sau mỗi thay đổi), học máy nào cũng tiếp tục được. Đăng xuất sẽ xóa dữ liệu trên máy đó (an toàn khi dùng máy chung).

**Xóa hẳn một tài khoản:** Supabase → **Authentication → Users** → xóa. Hồ sơ, quyền và tiến độ của người đó tự xóa theo. Thường chỉ cần **Khóa** là đủ.

---

## 8. Mức bảo mật – nên biết

- **Được máy chủ bảo vệ (RLS):** ai sửa được quyền, trạng thái, cấu hình module; ai đọc được hồ sơ, tiến độ của ai. Đã kiểm thử: học viên tự duyệt mình → bị chặn; tự cấp module → bị chặn; đọc tiến độ người khác → 0 dòng.
- **Khóa ở giao diện:** nội dung bài học hiện vẫn nằm trong `index.html`. Người không đăng nhập hoặc không có quyền sẽ không thấy bài trên giao diện, nhưng người rành kỹ thuật có thể mở mã nguồn trang để đọc. Đủ cho đào tạo nội bộ.
- **Giai đoạn 2 (khi cần khóa tuyệt đối):** chuyển nội dung từng module vào một bảng Supabase có RLS theo quyền. Máy chủ chỉ trả nội dung module cho người được cấp.

## 9. (Tùy chọn) Báo cáo Power BI

1. Mở `supabase/powerbi_reader.sql`, đổi `DOI_MAT_KHAU_MANH_TAI_DAY` → chạy trong SQL Editor.
2. Supabase → **Connect** → lấy thông tin **Session pooler** (host, port, database).
3. Power BI → **Get Data → PostgreSQL database** → nhập host:port, database `postgres` → **Database** credentials: user `powerbi_reader.<project-ref>` (theo hướng dẫn của pooler), mật khẩu vừa đặt.
4. Chọn view `v_learner_report_bi`: họ tên, mã NV, bộ phận, trạng thái, bài đã đọc, quiz đạt, module được cấp, lần truy cập cuối.

Tài khoản này chỉ đọc được đúng view báo cáo, không sửa được gì.

## 10. Checklist sau khi triển khai

- [ ] Mở trang bằng HTTPS → màn Đăng nhập.
- [ ] Đăng ký tài khoản thử → nhận email xác nhận → đăng nhập → thấy "Đang chờ duyệt".
- [ ] Admin bấm **Duyệt** → học viên bấm "Kiểm tra lại" → vào được portal.
- [ ] Bỏ tick 1 module của học viên → module đó hiện ổ khóa, mở vào thấy "Module này đang khóa".
- [ ] Gạt **Khóa** 1 module → mọi học viên đều thấy khóa.
- [ ] Học viên đọc vài bài → admin thấy tiến độ tăng (bấm Làm mới).
- [ ] Quên mật khẩu → nhận email → đặt mật khẩu mới được.

## 11. Cập nhật portal về sau

Khi có bản `index.html` mới: chỉ thay file `index.html` trên hosting. **Giữ nguyên `config.js`**. Không cần chạy lại SQL, trừ khi có thông báo đổi cơ sở dữ liệu.

**Thêm module mới:** thêm 1 dòng vào bảng `modules` (Table Editor). `id` phải khớp với id module trong portal.

**Đăng nhập bằng tài khoản Microsoft công ty (sau này):** Supabase hỗ trợ provider *Azure (Microsoft Entra ID)*. Cần IT tạo App Registration, sau đó thêm nút "Đăng nhập bằng Microsoft" vào portal.
