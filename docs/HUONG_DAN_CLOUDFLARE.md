# LeanElevate – Đưa lên Cloudflare Pages

Gói này gồm:

```
leanelevate-site.zip  ← file kéo thả lên Cloudflare (nội dung giống site-v3/)
site-v3/              ← thư mục upload lên Cloudflare (LeanElevate V3 + đăng nhập Supabase)
  index.html
  config.js           ← điền URL + khóa anon Supabase (để trống = chạy mở, không đăng nhập)
  vendor/supabase.min.js
  _headers            ← header bảo mật + cache cho Cloudflare
supabase/             ← schema.sql, powerbi_reader.sql (giống gói trước)
HUONG_DAN_TRIEN_KHAI.md  ← phần Supabase + admin (bước 1–3, 6–11 vẫn dùng nguyên)
```

Cloudflare Pages miễn phí cho site tĩnh, tự có HTTPS, và chạy được với tên miền riêng.

---

## Cách A – Upload trực tiếp (nhanh nhất, không cần GitHub)

1. (Nếu dùng đăng nhập) điền `site-v3/config.js` trước khi upload. Nếu chưa làm Supabase thì để trống, portal chạy chế độ mở.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → tab **Pages** → **Upload assets** (Direct Upload).
   (Giao diện mới có thể gộp vào **Create application**; chọn mục **Pages / Upload your static files**.)
3. Đặt **Project name**, ví dụ `leanelevate` → **Create project**.
4. Kéo thả file **`leanelevate-site.zip`** (hoặc thư mục `site-v3`) → **Deploy site**. File zip đã để `index.html` ở ngay gốc, đúng yêu cầu của Cloudflare.
5. Xong: portal chạy tại `https://leanelevate.pages.dev`.

**Lưu ý:** project tạo bằng upload trực tiếp **không chuyển sang nối GitHub được**. Muốn tự deploy từ GitHub thì tạo project mới theo cách B.

**Cập nhật lần sau:** vào project → **Create deployment** → kéo thả lại thư mục. Nhớ giữ `config.js` đã điền.

## Cách B – Nối với GitHub (tự deploy mỗi khi push)

1. Đưa nội dung `site-v3/` lên repo GitHub (ví dụ `Bill1206-HBT/Bill-Le`).
2. **Workers & Pages → Create → Pages → Connect to Git** → chọn repo.
3. **Framework preset:** None · **Build command:** để trống · **Build output directory:** `/` (hoặc tên thư mục chứa `index.html`).
4. **Save and Deploy**. Từ đó mỗi lần push lên `main`, Cloudflare tự cập nhật.

Lưu ý: repo công khai thì `config.js` cũng công khai. Khóa **anon** công khai được (RLS bảo vệ), nhưng **không bao giờ** đưa khóa `service_role` lên.

---

## Gắn tên miền riêng

Nếu tên miền đã quản lý DNS trên Cloudflare:

1. Project Pages → **Custom domains** → **Set up a custom domain**.
2. Nhập `tenmien.vn` (hoặc `learn.tenmien.vn`) → Cloudflare tự tạo bản ghi DNS và cấp SSL.
3. Chờ trạng thái **Active** (thường vài phút).

Nếu tên miền mua ở nơi khác: hoặc chuyển nameserver về Cloudflare (khuyên dùng), hoặc tạo bản ghi **CNAME** `learn` → `leanelevate.pages.dev` tại nhà cung cấp tên miền.

## Cập nhật Supabase cho đúng địa chỉ mới

Supabase → **Authentication → URL Configuration**:

- **Site URL:** `https://tenmien.vn` (hoặc `https://leanelevate.pages.dev` nếu chưa có tên miền)
- **Redirect URLs:** thêm cả hai:
  `https://tenmien.vn/*` và `https://leanelevate.pages.dev/*`

Thiếu bước này thì link xác nhận email và đặt lại mật khẩu sẽ quay về sai địa chỉ.

## Kiểm tra sau khi deploy

- [ ] Mở `https://…pages.dev` → thấy LeanElevate (hoặc màn Đăng nhập nếu đã điền `config.js`).
- [ ] Mở thử một module, một game, đổi EN/VI.
- [ ] (Có đăng nhập) Đăng ký thử → email xác nhận dẫn về đúng tên miền → admin duyệt được.
