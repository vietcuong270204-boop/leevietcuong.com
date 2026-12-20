# Nhật ký phiên bản website leevietcuong.com

- **Tên miền chính (bản mới nhất):** https://leevietcuong.com
- **Quy ước tên miền theo phiên bản:** `https://v<số>.leevietcuong.com` (ví dụ: `v1.leevietcuong.com`, `v2.leevietcuong.com`, `v3.leevietcuong.com`...)
- **Kho mã nguồn GitHub:** https://github.com/vietcuong270204-boop/leevietcuong.com

## Danh sách các phiên bản

| Phiên bản | Tên miền riêng | Trạng thái | Ngày cập nhật | Commit / Nhánh | Tóm tắt thay đổi |
|---|---|---|---|---|---|
| **v1** | `https://v1.leevietcuong.com` *(chưa gắn subdomain, đang chạy tại bản chính `https://leevietcuong.com`)* | Đang chạy chính | 2026-12-20 | `main` (`19bf491`) | Bản đầu tiên: giao diện Dark mode thương hiệu cá nhân Lê Việt Cường (6 phần: Hero, Câu chuyện, Dấu ấn, Góc nhìn, Hợp tác chọn lọc, Kết nối), auto-deploy GitHub -> Cloudflare Workers (`leevietcuong-com`), ép HTTPS 301 + HSTS, `sitemap.xml`, `robots.txt`, GA4 (`G-516LYC78EL`), xác minh Google Search Console. |

## Quy ước mỗi lần nâng cấp phiên bản mới

1. **Đóng băng bản cũ:** Trước khi sửa lớn sang `v2`, lưu nguyên bản `v1` vào thư mục `versions/v1/` (hoặc tạo tag/nhánh Git `v1`) để không bị mất giao diện cũ.
2. **Mở tên miền phụ riêng cho version:**
   - Định tuyến trong `worker.js`: `v1.leevietcuong.com` phục vụ từ `versions/v1/`, `v2.leevietcuong.com` phục vụ từ `versions/v2/`, còn `leevietcuong.com` luôn chạy bản mới nhất.
   - Gắn Custom Domain `v1.leevietcuong.com`, `v2.leevietcuong.com`... trên Cloudflare Worker `leevietcuong-com` (chỉ mất vài giây vì tên miền `leevietcuong.com` đã nằm sẵn trên Cloudflare).
3. **Cập nhật bảng này:** Thêm 1 dòng mới với số phiên bản, tên miền phụ, ngày, commit GitHub và mô tả ngắn các điểm đã sửa để anh dễ mở so sánh trực tiếp giữa các phiên bản.
