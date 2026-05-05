# TruyenHayPhaiDoc — Frontend

Giao diện web đọc truyện. HTML/CSS/JS thuần, không cần build.

## Cách chạy

```bash
# Clone repo
git clone <url-repo-này>
cd baocaofe

# Mở trực tiếp trong trình duyệt
# Double click vào index.html
```

Hoặc dùng Live Server (VS Code extension) để tránh lỗi CORS.

## Lưu ý

- Khi chạy trên `localhost`: tự động kết nối backend tại `http://localhost:5000`
- Khi deploy lên web: tự động kết nối backend production tại `https://truyen-backend.onrender.com`
- Backend phải đang chạy thì mới lấy được dữ liệu: https://github.com/mytrick169-dot/truyen-backend

## Cấu trúc

```
index.html      Trang chủ
login.html      Đăng nhập / Đăng ký
detail.html     Chi tiết truyện
read.html       Đọc chương
profile.html    Trang cá nhân
admin.html      Quản trị (cần tài khoản admin)
assets/
  css/          Style
  js/           Logic (api.js, app.js, auth.js, data.js)
  images/       Ảnh tĩnh
```
