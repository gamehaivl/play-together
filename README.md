# GameHaiVL Play Together - GitHub Pages Static

Bộ code này được build lại từ file HTML WordPress/Flatsome gốc để chạy ổn định trên GitHub Pages.

## Cấu trúc

```text
.
├── index.html
├── 404.html
├── robots.txt
├── .nojekyll
└── assets
    ├── css/style.css
    └── js/main.js
```

## Cách deploy lên GitHub Pages

1. Giải nén file ZIP.
2. Upload toàn bộ file/thư mục bên trong lên repository GitHub.
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**.
5. Chọn branch `main` và thư mục `/root`.
6. Lưu lại rồi mở link GitHub Pages.

## Các lỗi WordPress đã được xử lý

- Bỏ `wp-adminbar`, `wpDiscuz`, `admin-ajax.php`, script Flatsome động và script WordPress không chạy trên GitHub.
- Fix toàn bộ ảnh `/wp-content/...` thành URL đầy đủ `https://gamehaivl.com/wp-content/...`.
- Chuyển nút tải Ajax động thành CTA tĩnh trỏ về bài gốc để không lỗi CORS/backend.
- Giữ meta SEO, Open Graph, Twitter Card, favicon và Schema JSON-LD.
- Giữ nội dung bài viết, bảng thông tin APK, mục lục, FAQ, author box, game phổ biến/liên quan và sidebar.
- Tối ưu CSS/JS local, không phụ thuộc WordPress runtime.

## Lưu ý

Canonical hiện vẫn trỏ về bài gốc: `https://gamehaivl.com/play-together/` để tránh trùng lặp SEO khi deploy bản mirror lên GitHub Pages.
