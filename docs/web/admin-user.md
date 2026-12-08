# Tài khoản quản trị

**Đường dẫn:** `/admin/admin-user` · **Vai trò:** Admin.

[[fig:web-admin-user]]

*Danh sách Phó giám đốc; dữ liệu dòng đã được làm mờ.*

Màn này quản lý tài khoản có quyền quản trị và phó giám đốc. Dùng tìm kiếm, **Lọc nâng cao** và **Tải lại** để xác định đúng người trước khi thao tác.

## Thao tác trên tài khoản

- **Nâng từ nhân viên:** chọn nhân viên hiện có và kiểm tra vai trò mới trong hộp thoại.
- **Thêm phó giám đốc:** nhập các trường được yêu cầu, xác minh đúng người và phạm vi quyền.
- **Chỉnh sửa / Xoá:** mở ở đúng dòng, đọc kỹ thông báo xác nhận và tác động quyền truy cập.

Sau khi tạo hoặc nâng quyền, kiểm tra vai trò bằng tài khoản có thẩm quyền. Nếu xuất hiện thông tin đăng nhập dùng một lần, chuyển qua kênh an toàn và không lưu trong ảnh chụp màn hình công khai.

> Các hộp thoại tạo/nâng quyền đã được quan sát; thay đổi quyền và xóa chưa được thực hiện trong khảo sát. Manager không được mở trang này.

## Nút và popup quản trị

| Nút | Cách dùng |
|---|---|
| [[btn:Nâng từ nhân viên|add]] | Mở popup chọn nhân viên hiện có; đọc lại người và vai trò trước xác nhận. |
| [[btn:Thêm phó giám đốc|add]] | Mở popup thêm tài khoản; nhập trường bắt buộc và kiểm tra phạm vi truy cập. |
| [[btn:Lọc nâng cao|filter]] | Lọc theo điều kiện trong popup; dùng [[btn:Áp dụng|check]] hoặc [[btn:Đặt lại|refresh]]. |
| [[btn:More (1)|menu]] / [[btn:Hành động|menu]] | Mở lệnh của đúng dòng. [[btn:Chỉnh sửa|edit]] sửa tài khoản; [[btn:Xoá|delete]] mở xác nhận xóa. |
| [[btn:Tải lại|refresh]] | Lấy danh sách mới sau thao tác. |

### Popup Lọc nâng cao

[[fig:form-admin-filter]]

Chọn Trạng thái hoạt động (khung 1) rồi [[btn:Áp dụng|check]] (khung 2); [[btn:Đặt lại|refresh]] bỏ điều kiện đang chọn.

### Popup Thêm phó giám đốc

[[fig:form-admin-create]]

Chọn Phòng ban phụ trách (khung 1), nhập Họ và tên (khung 2) và Email (khung 3). Mã, số điện thoại, ngày sinh, địa chỉ và ảnh đại diện là các trường bổ sung đang hiển thị. Kiểm tra phạm vi quyền rồi chọn [[btn:Tạo mới|add]] (khung 4) hoặc [[btn:Hủy|close]].

### Popup Nâng từ nhân viên

[[fig:form-admin-promote]]

Lọc theo phòng ban (khung 1), chọn đúng nhân viên (khung 2), đặt Phòng ban phụ trách (khung 3), rồi chọn [[btn:Nâng lên phó giám đốc|arrow]] (khung 4). [[btn:Hủy|close]] giữ nguyên vai trò hiện tại.

> Popup tạo và nâng quyền đã được quan sát. Kết quả ghi dữ liệu và xác nhận xóa chưa được thử trên tài khoản thật.
