# GameHaiVL Play Together — GitHub Pages bản giống gốc

Bản này được dựng lại từ HTML WordPress/Flatsome gốc nhưng đã fix để chạy ổn trên GitHub Pages.

## Cách dùng

1. Giải nén file ZIP.
2. Upload toàn bộ file trong thư mục này lên GitHub repository.
3. Vào Settings → Pages → Deploy from branch → chọn branch `main` và thư mục `/root`.
4. Mở link GitHub Pages sau khi deploy.

## Bản này đã sửa gì?

- Giữ cấu trúc HTML gốc của Flatsome để giao diện giống bản gốc nhất.
- Giữ CSS Flatsome/child theme từ `gamehaivl.com` để không vỡ layout.
- Xóa WordPress admin bar, nút edit block, script runtime/plugin không chạy được trên GitHub.
- Fix ảnh/icon `/wp-content/...` thành URL đầy đủ `https://gamehaivl.com/wp-content/...`.
- Thêm JS tĩnh cho menu mobile, tab sidebar, nút tải và cuộn mượt.
- Thêm `.nojekyll` để GitHub Pages không xử lý sai file.

## Lưu ý quan trọng

Để giống bản gốc, file vẫn dùng CSS/ảnh từ domain `gamehaivl.com`. Nếu domain gốc chặn hotlink hoặc đổi đường dẫn ảnh/CSS thì cần tải assets về local.
