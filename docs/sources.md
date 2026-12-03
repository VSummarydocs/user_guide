# Nguồn và phạm vi xác minh

Tài liệu được cập nhật ngày **03/12/2026** từ:

1. Khảo sát trực tiếp ứng dụng VFaceIn Mobile `v1.2.10+105` trên iPhone ngày 03/12/2026, máy chủ môi trường dev, lần lượt bằng ba tài khoản demo vai trò Nhân viên, Trưởng phòng và Quản trị viên. Đã mở các tab, bảng chi tiết, bộ lọc và form tạo/sửa để ghi trường và nút; không gửi đơn, không lưu thay đổi, không ghi nhận lượt chấm công. Lúc khảo sát không có đơn chờ duyệt nên chưa chụp được nút duyệt/từ chối trên Mobile.
2. Khảo sát trực tiếp giao diện Web Portal của dự án này ngày 03/12/2026: 22 màn, gồm đăng nhập, trang chủ, thống kê, dữ liệu nhân sự, chấm công và đơn từ. Phiên bản đang hiển thị là `v0.33.0`. Các form tạo, sửa, lọc, báo cáo và xác nhận xóa được mở để kiểm tra trường/nút; không gửi dữ liệu.
3. [Swagger API của môi trường dev](https://dev.vwork.vfast.dev/api/docs), dùng để đối chiếu tên nghiệp vụ; API không thay thế việc xác minh các nút trên giao diện.
4. [Nhật ký sản phẩm](https://dev.vwork.vfast.dev/changelog) để đối chiếu thay đổi `v0.26.0`–`v0.33.0`.

Các trang Web hướng dẫn **đường đi và các nút đã quan sát**. Khảo sát chưa thực hiện gửi đơn, tạo/xóa bản ghi, phê duyệt, chốt công hoặc gửi mã đặt lại mật khẩu trên dữ liệu thật. Vì thế tài liệu không khẳng định kết quả lưu của các bước này. Nếu một nút không có trong phiên bản hiện tại, làm theo chức năng đang hiển thị và liên hệ quản trị viên khi cần.

Ứng dụng Mobile được khảo sát trên môi trường dev; môi trường sản phẩm có thể dùng địa chỉ máy chủ khác, hãy dùng địa chỉ do đơn vị quản trị cung cấp. Tài liệu này không chứa tài khoản, mật khẩu, dữ liệu cá nhân hoặc ảnh chấm công thật.

**Nguồn ảnh:** ảnh Mobile được chụp mới từ iPhone chạy `v1.2.10+105`; ảnh đại diện, tên nhân sự, số điện thoại, email, địa chỉ và tọa độ được làm mờ trước khi lưu. Ảnh Web và popup được chụp mới từ Web Portal `v0.33.0`. Dữ liệu trong bảng, giá trị điền sẵn và tọa độ trong form được che khi chụp. Khung đánh số được tạo bằng lớp giao diện trong `assets/guide.js`, không sửa ảnh gốc. Số liệu và tên mẫu trong ảnh Mobile là dữ liệu demo, không phải dữ liệu của người đọc. Xem [ghi chú tài sản ảnh](../assets/images/README.md).
