# Địa điểm chấm công

**Đường dẫn:** `/admin/work-location` · **Vai trò:** Admin xem/tạo/sửa/xóa; Manager xem trong menu được cấp.

[[fig:web-location]]

*Màn hiện hành đã bỏ cột và bộ lọc trạng thái duyệt; dữ liệu dòng được làm mờ.*

## Xem địa điểm

Mở **Địa điểm chấm công**. Dùng tìm kiếm, **Lọc nâng cao** hoặc **Xem chi tiết** để kiểm tra tên, vị trí và phạm vi áp dụng. Chọn **Tải lại** khi cần dữ liệu mới.

## Cấu hình địa điểm

1. Admin chọn **Tạo địa điểm**, nhập **Tên địa điểm** (tối đa 50 ký tự). Chọn vị trí bằng cách dán link Google Maps, dùng vị trí hiện tại hoặc nhập tọa độ thủ công.
2. Chọn **Bán kính cho phép** bằng thanh trượt, từ **100 m đến 1 km** (mặc định 500 m). Trước khi lưu, kiểm tra điểm và bán kính phù hợp với nơi chấm công thực tế.
3. Để sửa hoặc xóa, mở **menu hành động** ở đúng địa điểm; chọn **Chỉnh sửa** hoặc **Xoá**, đọc lại thông tin trong hộp thoại rồi xác nhận.

[[fig:form-location]]

*Form Tạo địa điểm ở bản `v0.33.0`; không còn bước duyệt sau khi tạo.*

Ở Web `v0.33.0`, địa điểm không còn bước duyệt trạng thái như phiên bản cũ. Manager đã quan sát chỉ có quyền xem; nếu cần chỉnh sửa, đề nghị Admin thực hiện.

> Form tạo/chi tiết/bộ lọc và menu hành động đã được quan sát; việc lưu/xóa chưa được xác minh.

## Popup bộ lọc và thao tác dòng

1. Chọn [[btn:Lọc nâng cao|filter]], chọn Phòng ban rồi [[btn:Áp dụng|check]]; [[btn:Đặt lại|refresh]] bỏ lọc.
2. Chọn [[btn:Tạo địa điểm|add]] để nhập tên, nguồn tọa độ và bán kính. Kiểm tra vị trí trên bản đồ rồi chọn [[btn:Tạo địa điểm|add]] trong form hoặc [[btn:Hủy|close]].
3. Ở đúng dòng chọn [[btn:Xem chi tiết|view]] để đọc thông tin. [[btn:Mở menu hành động|menu]] hiển thị các lệnh được cấp; [[btn:Chỉnh sửa|edit]] mở form sửa, [[btn:Xoá|delete]] mở xác nhận.
4. Sau khi thao tác, chọn [[btn:Tải lại|refresh]] và tìm lại địa điểm.

[[fig:form-location-filter]]

### Popup Chi tiết địa điểm

[[fig:form-location-detail]]

Khung 1 hiển thị tên, bán kính và vị trí đã che trong ảnh; dùng [[btn:Mở Google Maps|arrow]] (khung 2) để kiểm tra bản đồ nếu cần. Kiểm tra người tạo/ngày tạo theo phạm vi quyền rồi chọn [[btn:Đóng|close]] (khung 3). Popup này chỉ đọc, không lưu thay đổi.
