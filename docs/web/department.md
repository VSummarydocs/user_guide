# Bộ phận

**Đường dẫn:** `/admin/department` · **Vai trò:** Admin; Manager thấy màn trong menu nhưng quyền sửa phụ thuộc cấu hình.

[[fig:web-department]]

*Danh sách Bộ phận; dữ liệu dòng đã được làm mờ.*

## Danh sách và tìm kiếm

Mở **Bộ phận**, xem mã, tên, công ty, quản lý và thông tin liên hệ trong bảng. Nhập tên vào **Tìm kiếm theo tên bộ phận...**, nhấn Enter; chọn [[btn:Xóa nội dung tìm kiếm|close]] hoặc [[btn:Tải lại|refresh]] để quay lại danh sách.

## Tạo bộ phận

1. Nếu được cấp quyền, chọn **Tạo bộ phận mới**.
2. Nhập **Tên bộ phận** (tối đa 50 ký tự), **Mã bộ phận** nếu cần (tối đa 10 ký tự), chọn **Trưởng bộ phận** và kiểm tra **Mã xác thực chấm công** nếu đơn vị dùng Base. Quản trị viên và Phó giám đốc không thể làm trưởng bộ phận trong form đã quan sát.
3. Chọn [[btn:Tạo bộ phận|add]] trong hộp thoại. Dùng [[btn:Tải lại|refresh]] và tìm bộ phận vừa tạo.

## Sửa hoặc xóa

Mở **Chỉnh sửa** trên đúng dòng, thay thông tin rồi xác nhận. Với **Xoá**, đọc tên bộ phận trong hộp thoại xác nhận; chỉ tiếp tục nếu đúng đối tượng. Nếu chỉ muốn xem, chọn hủy/đóng. Có nút **Sao chép token** trên màn; lưu token theo quy định bảo mật của đơn vị, không gửi lên tài liệu công khai.

> Hộp thoại tạo, sửa và xóa đã được mở trong khảo sát; kết quả ghi dữ liệu chưa được xác minh.

## Nút và hộp thoại trên màn Bộ phận

| Thành phần | Hướng dẫn |
|---|---|
| [[btn:Tạo bộ phận mới|add]] | Mở form tạo bên dưới. Nhập tên bắt buộc, mã nếu có và chọn trưởng bộ phận; dùng [[btn:Tạo bộ phận|add]] để gửi form, hoặc [[btn:Hủy|close]] để bỏ. |
| [[btn:Chỉnh sửa|edit]] | Mở hộp thoại ở đúng dòng; kiểm tra tên, mã, trạng thái và token trước khi [[btn:Lưu thay đổi|check]]. |
| [[btn:Xoá|delete]] | Mở xác nhận xóa; đối chiếu đúng tên/mã bộ phận, nhập tên hoặc mã vào ô xác nhận rồi mới chọn [[btn:Xóa|delete]]. [[btn:Hủy|close]] đóng mà không xóa. |
| [[btn:Sao chép token|check]] | Sao chép mã xác thực chấm công để đưa vào nơi lưu được đơn vị cho phép. |
| [[btn:Hành động|menu]] và [[btn:Tải lại|refresh]] | Mở thao tác của dòng; tải lại sau khi sửa để xác nhận kết quả. |

[[fig:form-department]]

*Form tạo Bộ phận ở trạng thái chưa nhập dữ liệu.*

### Popup Chỉnh sửa

[[fig:form-department-edit]]

Khung 1 là tên, khung 2 là trạng thái. Kiểm tra mã và mã xác thực chấm công; [[btn:Dán mã|click]] dùng khi cần đưa mã từ bộ nhớ tạm. Chọn [[btn:Lưu thay đổi|check]] sau khi soát các trường, hoặc [[btn:Hủy|close]] để giữ dữ liệu cũ.

### Popup Xoá

[[fig:form-department-delete]]

Hộp thoại nêu tên/mã và cảnh báo dữ liệu liên quan. Nhập đúng tên hoặc mã ở khung 1 để mở khóa [[btn:Xóa|delete]] ở khung 2. Chọn [[btn:Hủy|close]] nếu sai bộ phận hoặc chưa có kế hoạch xử lý dữ liệu liên quan.
