# Lịch làm việc

**Đường dẫn:** `/admin/work-calendar` · **Vai trò:** Admin; Manager thấy màn theo menu được cấp.

[[fig:web-calendar]]

*Lịch tháng hiện hành, gồm ngày làm việc/nghỉ và nút tạo lịch.*

Trang hiển thị lịch theo tháng. Dùng **Năm trước / Năm sau** và các tháng để di chuyển, rồi chọn **Xem chi tiết** để kiểm tra ngày làm việc, ca và phạm vi áp dụng.

## Tạo hoặc sửa lịch

1. Nếu có quyền, chọn **Tạo lịch mới**; form gồm bốn bước **Đối tượng → Tháng → Giờ mặc định → Tạo lịch**. Ở bản đã quan sát, đối tượng **Công ty** dùng được; lựa chọn **Phòng ban** ghi “Sắp ra mắt”.
2. Điền các thông tin ngày/ca theo form đang hiển thị, kiểm tra trùng lịch trước khi lưu.
3. Với lịch có sẵn, chọn **Chỉnh sửa lịch Tháng...** hoặc **Thao tác với Tháng...** ở đúng tháng. Đọc lại tháng/năm trong hộp thoại trước khi xác nhận.
4. Chọn [[btn:Tải lại|refresh]] và mở chi tiết tháng để kiểm tra kết quả.

> Hộp thoại tạo, sửa và menu thao tác đã được quan sát. Quy tắc chồng lịch và kết quả lưu chưa được xác minh; không tự suy ra Manager có quyền sửa chỉ vì thấy lịch.

## Nút và popup theo tháng

| Thành phần | Cách dùng |
|---|---|
| [[btn:Năm trước|calendar]] / [[btn:Năm sau|calendar]] | Đổi năm đang xem; chọn tháng trên lịch để xem ngày và ca. |
| [[btn:Tạo lịch mới|add]] | Mở trình tạo bốn bước. Chọn đối tượng Công ty, tháng và giờ mặc định; kiểm tra bản xem trước khi tạo. |
| [[btn:Xem chi tiết|view]] | Mở thông tin tháng; đối chiếu ngày làm việc và phạm vi áp dụng. |
| [[btn:Chỉnh sửa lịch|edit]] | Mở popup sửa đúng tháng; kiểm tra tháng/năm trước khi lưu. |
| [[btn:Thao tác với tháng|menu]] | Mở menu thao tác của tháng; chỉ chọn lệnh khi đã đối chiếu năm và tháng. |
| [[btn:Tải lại|refresh]] | Lấy cấu hình lịch mới nhất. |

[[fig:form-calendar]]

*Lựa chọn Phòng ban đang ở trạng thái Sắp ra mắt trong bản `v0.33.0`.*
