# Chấm công hôm nay và chốt công

**Màn:** `/admin/attendance` (Admin, Manager), `/admin/attendance/closed-periods` (Admin).

[[fig:web-attendance]]

*Bộ lọc ngày, phòng ban và trạng thái; dữ liệu dòng đã được làm mờ.*

## Chấm công hôm nay

1. Mở **Chấm công → Chấm công hôm nay**.
2. Chọn ngày và phòng ban cần xem. Các trạng thái đã quan sát gồm **Tất cả**, **Đúng giờ**, **Đi muộn**, **Về sớm**, **Nghỉ phép**, **Vắng mặt**, **Công tác**.
3. Chọn một dòng để đối chiếu giờ vào/ra và trạng thái. Nếu không thấy dữ liệu, xóa ngày hoặc bộ lọc rồi chọn **Tải lại**.
4. Chọn **Báo cáo chấm công** để mở form **Xuất báo cáo tính công**. Chọn phạm vi **Phòng ban** hoặc **Cả công ty**, loại nhân viên **Tất cả / Toàn thời gian / Ca gãy**, rồi chọn **Theo ngày** hoặc **Theo tháng** và năm. Chọn **Xem báo cáo** để rà soát trước khi xuất. Nút **Chốt công** trong luồng này chỉ có khi phạm vi là **Cả công ty**, loại nhân viên **Tất cả** và xem **Theo tháng**.

[[fig:form-attendance-report]]

*Điều kiện hiển thị nút Chốt công được ghi ngay trong form báo cáo.*

Trên màn **xem bảng công** của bản `v0.31.0` trở lên, có thể tìm nhân viên theo tên/mã (kể cả không dấu), chuyển sang tab **Bảng OT** mà vẫn giữ từ khóa. Dòng **Tổng cộng** chỉ tính các nhân viên đang hiển thị; tệp Excel vẫn xuất toàn bộ danh sách. Ký hiệu **AL** là nghỉ có lương, **UL** không lương, **SK** nghỉ ốm; `/2` là nửa ngày. Ngày vắng tô đỏ, ngày thiếu checkout tô vàng. Hôm nay và ngày tương lai chưa được tính vắng.

## Chốt công

Admin mở **Chấm công → Chốt công** để xem kỳ đã chốt ở `/admin/attendance/closed-periods`. Chọn **Chốt công**, chọn **Tháng** và **Năm**, rồi chọn **Xem bảng công** để rà soát trước khi chốt. Kiểm tra công ty, kỳ chốt, số lượng nhân viên và cảnh báo trên bước xác nhận tiếp theo. Sau thao tác, tải lại và kiểm tra kỳ xuất hiện trong danh sách.

[[fig:web-closed]]

*Danh sách kỳ chốt; dữ liệu dòng đã được làm mờ.*

[[fig:form-closed]]

*Hộp thoại Chốt công mở đầu bằng bước Xem bảng công.*

> Hộp thoại **Báo cáo chấm công** và **Chốt công** đã được mở, nhưng thao tác xuất/chốt thực tế chưa được thực hiện. Manager không được mở trang chốt công.
