# Nhân viên

**Đường dẫn:** `/admin/staff` · **Vai trò:** Admin, Manager trong phạm vi được cấp.

[[fig:web-staff]]

*Danh sách Nhân viên; dữ liệu dòng đã được làm mờ.*

## Tìm nhân viên

Mở **Nhân viên**, dùng tìm kiếm hoặc **Lọc nâng cao**. Các nút trạng thái đã quan sát gồm **Tất cả**, **Đang làm việc**, **Nghỉ việc**, **Nghỉ thai sản**, **Nghỉ dài hạn**. Có thể chọn **Cấu hình cột hiển thị** để xem các trường cần dùng và **Tải lại** khi dữ liệu thay đổi.

## Thêm nhân viên

1. Chọn **Thêm nhanh** khi chỉ cần họ tên, email, bộ phận và ngày bắt đầu (bắt buộc); mã nhân viên để trống sẽ được hệ thống sinh, chức danh là tùy chọn. Form có liên kết **Mở form đầy đủ**. Chọn **Thêm nhân viên** để vào form đầy đủ ngay.
2. Form đầy đủ có bốn bước: **Thông tin cá nhân**, **Công việc**, **Giấy tờ & học vấn**, **Lương & gia đình**. Ở bước đầu, nhập **Họ và tên** và **Email** (bắt buộc); **Mã nhân viên** có thể để trống để hệ thống sinh mã. Ảnh nhận diện cần rõ mặt, định dạng JPG/PNG/WEBP, tối đa 5 MB. Chọn **Tiếp tục** để sang bước sau.
3. Sau khi lưu, tìm lại nhân viên theo thông tin duy nhất để kiểm tra bản ghi.

[[fig:form-staff]]

*Bước Thông tin cá nhân của form đầy đủ.*

[[fig:form-staff-quick]]

*Form Thêm nhanh có nút Mở form đầy đủ và mặc định ngày bắt đầu là hôm nay.*

## Chỉnh sửa và tài khoản mới

Mở **Chỉnh sửa** từ đúng dòng nhân viên, chọn tab thông tin cần cập nhật rồi lưu. Khi đóng form đang có thay đổi, hệ thống có hộp thoại xác nhận hủy; đọc kỹ trước khi bỏ dữ liệu chưa lưu. Theo thay đổi phiên bản `v0.32.0`, việc tạo tài khoản có thể mở hộp thoại thông tin đăng nhập một lần; chỉ chuyển thông tin qua kênh an toàn của đơn vị.

Giấy tờ đính kèm nhận PDF, tối đa **10 tệp** và **10 MB mỗi tệp** theo [nhật ký phiên bản](https://dev.vwork.vfast.dev/changelog). Tài khoản thêm bằng Excel không hiện mật khẩu trong hộp thoại một lần.

> Khảo sát chưa thấy nút xóa nhân viên rõ ràng trên danh sách. Không thử xóa bằng URL hoặc API từ tài liệu này. Các bước lưu chưa được xác minh trên dữ liệu thật.

## Nút, bộ lọc và các hộp thoại

1. Chọn [[btn:Thêm nhanh|add]] để mở form ngắn; nhập họ tên, email, bộ phận và ngày bắt đầu, rồi chọn [[btn:Lưu|check]]. Muốn nhập đủ bốn bước, chọn [[btn:Mở form đầy đủ|arrow]].
2. Chọn [[btn:Thêm nhân viên|add]] để mở form đầy đủ. Dùng [[btn:Tiếp tục|arrow]] sau mỗi bước và kiểm tra thông tin trước nút lưu cuối cùng.
3. Chọn [[btn:Lọc nâng cao|filter]], đặt Bộ phận, Loại nhân viên, Trạng thái làm việc và Trạng thái tài khoản; chọn [[btn:Áp dụng|check]]. [[btn:Đặt lại|refresh]] trả bộ lọc về mặc định.
4. Chọn [[btn:Cấu hình cột hiển thị|menu]] để chọn các cột cần xem; [[btn:Tải lại|refresh]] cập nhật dữ liệu. Các tab [[btn:Đang làm việc|filter]], [[btn:Nghỉ việc|filter]], [[btn:Nghỉ thai sản|filter]] và [[btn:Nghỉ dài hạn|filter]] đổi nhóm trạng thái.
5. Ở đúng dòng, chọn [[btn:Hành động|menu]] rồi [[btn:Chỉnh sửa|edit]]. Nếu form báo có thay đổi chưa lưu khi đóng, chọn tiếp tục sửa hoặc xác nhận bỏ thay đổi theo ý định.

[[fig:form-staff-filter]]

### Popup Sửa nhân viên

[[fig:form-staff-edit]]

Chọn tab Thông tin cá nhân, Công việc, Giấy tờ & học vấn hoặc Lương & gia đình (khung 1). Ở tab đầu, kiểm tra Họ và tên (khung 2), Email và mã nhân viên (khung 3); các trường có dấu `*` là bắt buộc. Chỉ chọn [[btn:Lưu thay đổi|check]] (khung 4) sau khi đã đối chiếu đúng nhân viên. [[btn:Hủy|close]] đóng form; nếu có thay đổi, đọc hộp thoại hỏi bỏ thay đổi trước khi xác nhận.

> Khảo sát chưa xác nhận thao tác xóa nhân viên trên giao diện; chỉ hướng dẫn thao tác thấy được.
