# Quyền truy cập

Web Portal đã được khảo sát với tài khoản **Administrator** và **Manager**. Menu Manager hiển thị ít chức năng hơn. Người dùng xác nhận Manager **không được mở trực tiếp** các trang quản trị bị ẩn; nếu vẫn thấy khung trang, không xem đó là quyền sử dụng.

| Chức năng Web | Administrator | Manager |
|---|---|---|
| Trang chủ, thống kê, bộ phận, nhân viên, định mức phép | Có | Có trong menu đã quan sát |
| Chấm công hôm nay, địa điểm, lịch làm việc, sáu danh sách đơn từ | Có | Có trong menu đã quan sát |
| Công ty, quy trình duyệt, thiết bị, chốt công, tài khoản quản trị | Có | Không có trong menu; không được mở trực tiếp |
| Ngày lễ | Có qua thẻ ở Trang chủ | Quyền chưa xác nhận; hỏi quản trị viên khi cần |

Manager có thể **xem** địa điểm chấm công trên Web. Ở phiên bản Web `v0.33.0` đã quan sát, nút tạo/sửa/xóa địa điểm chỉ dành cho Admin. Các quyền chi tiết khác phụ thuộc cấu hình; không suy ra quyền sửa chỉ từ việc nhìn thấy danh sách.

Trên Mobile, giao diện mở thêm chức năng theo vai trò: Employee dùng chức năng cá nhân; Manager theo dõi phòng ban và duyệt đơn; Admin xem tổng công ty và xử lý yêu cầu. Xem [Mobile Manager](/docs/mobile/manager.md) và [Mobile Admin](/docs/mobile/admin.md).

> Nếu xuất hiện thông báo **403 / Không có quyền**, quay lại menu và liên hệ người quản trị để kiểm tra phân quyền. Không sử dụng URL trực tiếp để vượt qua menu.
