# Tài liệu hướng dẫn sử dụng VFaceIn

Tài liệu tiếng Việt cho Web Portal và ứng dụng di động, chia theo vai trò và từng màn hình. Mở `index.html` qua một máy chủ tĩnh để xem tại máy; đường dẫn GitHub Pages sẽ hoạt động dưới cả domain gốc lẫn đường dẫn repository.

## Xem tại máy

Từ thư mục `user_manual`, chạy:

```powershell
python -m http.server 8080
```

Mở `http://localhost:8080/`. Cần Internet để tải thư viện Docsify qua jsDelivr. Nội dung Markdown được lưu ngay trong thư mục này.

Trước khi phát hành, chạy `python validate.py` để kiểm tra liên kết nội bộ và mục menu.

## Đưa lên GitHub Pages

Repository đích: [VSummarydocs/user_guide](https://github.com/VSummarydocs/user_guide). Thư mục `user_manual` là repository Git riêng, có nhánh `main` và remote `origin` trỏ tới địa chỉ này.

1. Từ thư mục `user_manual`, đẩy commit lên GitHub bằng `git push -u origin main` sau khi đăng nhập GitHub trên máy hoặc kết nối GitHub với công cụ đang dùng.
2. Trong **Settings → Pages → Build and deployment** của repository GitHub, chọn **Source: GitHub Actions**. Cần bật Pages trước khi workflow đầu tiên có thể triển khai.
3. Mở tab **Actions**, kiểm tra workflow `Deploy user manual to GitHub Pages` chạy thành công. Workflow sẽ kiểm tra liên kết/ảnh rồi xuất bản nội dung repository.
4. URL dự kiến sau khi Pages hoạt động: `https://vsummarydocs.github.io/user_guide/`. Kiểm tra trang, menu, tìm kiếm và ảnh ở URL thực tế trước khi chia sẻ.

Không đặt tài khoản, mật khẩu, token, dữ liệu nhân sự thật hoặc ảnh chấm công lên GitHub Pages công khai.

## Biên tập

- Menu: `_sidebar.md`.
- Nội dung: `docs/**/*.md`.
- Ảnh minh họa: `assets/images/`; nguồn ảnh và cách cập nhật nằm trong `assets/images/README.md`.
- Giao diện: `assets/manual.css`.
- Điểm nhấn trên ảnh và biểu tượng nút: `assets/guide.js`. Dùng `[[fig:web-company]]` để chèn ảnh đã đánh số, `[[btn:Tải lại|refresh]]` để hiện biểu tượng nút trong bước hướng dẫn. Khai báo nguồn ảnh và tọa độ phần trăm của các khung trong `figures`; kiểm tra khung ở desktop và điện thoại sau khi thay ảnh.
- Trang vào: `index.html`; `manual.html` chuyển tiếp để giữ URL cũ có hash.
- Tìm kiếm: tự viết trong `assets/guide.js` (không dùng plugin search của Docsify) để gõ không dấu vẫn ra kết quả. Chỉ mục lấy từ các trang có trong `_sidebar.md`, chia theo tiêu đề.
- Bộ nhớ đệm: `index.html` gắn `?v=<mã bản dựng>` vào CSS, JS và ảnh; workflow Pages thay `__BUILD__` bằng mã commit, chạy tại máy thì luôn tải bản mới. Docsify được ghim bản `4.13.1`, pagination `2.10.1`; muốn nâng bản thì sửa trong `index.html` và kiểm tra lại.
- Phiên bản hiển thị ở đầu mỗi trang Web/Mobile lấy từ hằng `versions` trong `assets/guide.js`; cập nhật cùng `docs/whats-new.md`.

Mỗi trang cần có tên màn, đường dẫn, vai trò, các bước thao tác và ghi chú khi chức năng chưa được xác minh. Khi thay đổi giao diện, cập nhật [nguồn và phạm vi xác minh](docs/sources.md).

Ảnh Web hiện tại chụp từ `v0.33.0` với dữ liệu dòng và giá trị có sẵn trong form được làm mờ. Ảnh Mobile chụp từ iPhone chạy `v1.2.10+105`, đã làm mờ ảnh đại diện, tên nhân sự, liên hệ, địa chỉ và tọa độ. Trước khi thay ảnh, kiểm tra phiên bản trên ứng dụng/Web, chụp lại màn thay đổi, rà dữ liệu nhạy cảm và chạy `python validate.py`.
