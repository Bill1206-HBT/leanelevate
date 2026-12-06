/* =========================================================
   Lean Portal · cấu hình kết nối Supabase
   Lấy 2 giá trị dưới đây trong Supabase:
   Project Settings > API (hoặc Data API / API Keys)
   - Project URL            -> supabaseUrl
   - anon / publishable key -> supabaseAnonKey
   Khóa "anon/publishable" được phép để công khai trong trang web.
   TUYỆT ĐỐI KHÔNG dán khóa "service_role" / "secret" vào đây.
   Để trống cả hai = portal chạy chế độ mở, không cần đăng nhập.
   ========================================================= */
window.LP_CONFIG = {
  supabaseUrl: "https://dkyjmsvyfgjjgwrwzwpp.supabase.co",
  supabaseAnonKey: "sb_publishable_6xwcaY6QQRgnRf8Brhvh-g_5yQ2h8YB"
};
