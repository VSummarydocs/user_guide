# Thiết bị

**Đường dẫn:** `/admin/device` · **Vai trò:** Admin.

[[fig:web-device]]

*Danh sách Thiết bị; dữ liệu dòng đã được làm mờ.*

Mở **Thiết bị** để xem danh sách. Dùng tìm kiếm, **Lọc nâng cao** và **Tải lại** để xác định đúng thiết bị; kiểm tra tên/mã, địa điểm và trạng thái đang hiển thị trước khi thay đổi.

## Tạo hoặc xóa

1. Chọn **Tạo thiết bị mới**; nhập **Tên thiết bị**, **Mã thiết bị**, **Vị trí lắp đặt**, chọn **Công ty** và tải tệp thông tin storage dạng **JSON** (tối đa 10 MB). Các trường này đều được đánh dấu bắt buộc trên form.
2. Chọn [[btn:Tạo mới|add]] nếu thông tin đã đúng; sau đó tìm lại thiết bị.
3. Với nút **Xoá** trên đúng dòng, đọc kỹ tên thiết bị và cảnh báo trước khi xác nhận. Nếu thiết bị còn dùng để chấm công, trao đổi với người quản trị vận hành trước khi xóa.

[[fig:form-device]]

*Form tạo thiết bị ở trạng thái chưa nhập dữ liệu.*

> Hộp thoại tạo, lọc và xác nhận xóa đã được quan sát; kết quả tạo/xóa thực tế chưa được xác minh. Manager không được mở trang này, kể cả qua URL trực tiếp.

## Nút và popup của màn Thiết bị

1. Chọn [[btn:Lọc nâng cao|filter]], nhập Mã thiết bị trong popup rồi [[btn:Áp dụng|check]]; [[btn:Đặt lại|refresh]] bỏ mã.
2. Chọn [[btn:Tạo thiết bị mới|add]], nhập tên, mã, vị trí, công ty và chọn tệp storage JSON; dùng [[btn:Tạo mới|add]] sau khi kiểm tra hoặc [[btn:Hủy|close]] để đóng.
3. Chọn [[btn:Hành động|menu]] ở đúng dòng để xem lệnh; [[btn:Xoá|delete]] mở xác nhận. Đọc lại thiết bị trước khi xác nhận.
4. Chọn [[btn:Tải lại|refresh]] và tìm thiết bị để kiểm tra.

[[fig:form-device-filter]]

### Popup Xoá thiết bị

[[fig:form-device-delete]]

Cảnh báo nêu tên thiết bị và tác động tới dữ liệu liên quan. Nhập lại đúng tên thiết bị vào ô xác nhận (khung 1) để mở khóa [[btn:Xóa|delete]] (khung 2), hoặc [[btn:Hủy|close]] để giữ thiết bị. Ảnh che tên/mã thiết bị thật.
