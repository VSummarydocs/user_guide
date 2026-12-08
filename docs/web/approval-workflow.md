# Quy trình duyệt

**Đường dẫn:** `/admin/approval-workflow` · **Vai trò:** Admin.

[[fig:web-approval]]

*Các bước duyệt đang cấu hình cho từng loại đơn.*

Trang hiển thị luồng duyệt cho **nghỉ phép**, **công tác**, **chấm công bổ sung**, **làm thêm giờ** và **làm việc từ xa**. Với từng loại, chọn **Xem luồng duyệt...** để đọc thứ tự người/nhóm duyệt hiện có.

Màn hiện hành còn hiển thị luồng **Chốt công** ở chế độ **Chỉ xem** do hệ thống thiết lập.

## Chỉnh sửa luồng

1. Chọn **Chỉnh sửa quy trình...** của đúng loại đơn.
2. Kiểm tra các bước duyệt, người được gán và thứ tự trên form. Nếu thay đổi, đọc lại toàn bộ luồng trước khi lưu.
3. Sau khi lưu, chọn **Tải lại** rồi **Xem luồng duyệt...** để kiểm tra cấu hình.

Thay đổi quy trình có thể ảnh hưởng đơn mới và các đơn đang chờ; thống nhất với người chịu trách nhiệm nghiệp vụ trước khi sửa.

> Hộp thoại xem và chỉnh sửa của năm loại đơn đã được quan sát, nhưng kết quả lưu chưa được xác minh. Manager không được mở trang này.

## Popup xem luồng và sửa quy trình

1. Ở đúng loại đơn, chọn [[btn:Xem luồng duyệt...|view]]. Trong popup, chọn Nhân viên gửi đơn để thấy người duyệt theo từng bước; dùng [[btn:Đóng|close]] để quay lại hoặc [[btn:Chỉnh sửa|edit]] nếu được cấp quyền.
2. Chọn [[btn:Chỉnh sửa quy trình...|edit]]. Đặt Tên bước và loại người duyệt: Trưởng phòng, PGĐ phụ trách, Theo chức vụ hoặc Người cụ thể.
3. Khi cần, chọn [[btn:Thêm người duyệt phụ|add]] hoặc [[btn:Thêm bước duyệt|add]]. Dùng biểu tượng mũi tên để đổi thứ tự; biểu tượng thùng rác bỏ bước đang chọn.
4. Kiểm tra lại thứ tự rồi chọn [[btn:Lưu thay đổi|check]]; [[btn:Hủy|close]] đóng popup. Dùng [[btn:Tải lại|refresh]] và mở luồng lần nữa để kiểm tra.

[[fig:form-approval-view]]

[[fig:form-approval-edit]]

> Luồng Chốt công hiển thị ở chế độ chỉ xem trong bản đã khảo sát.
