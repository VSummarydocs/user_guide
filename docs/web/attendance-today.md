# Chấm công hôm nay

**Đường dẫn:** `/admin/attendance` · **Vai trò:** Admin, Manager theo phạm vi được cấp.

[[fig:web-attendance]]

## Thao tác theo ảnh

1. Chọn ngày (khung 1), sau đó chọn phòng ban (khung 2).
2. Chọn tab **Tất cả**, **Đúng giờ**, **Đi muộn**, **Về sớm**, **Nghỉ phép**, **Vắng mặt** hoặc **Công tác** (khung 3) để lọc trạng thái.
3. Đọc giờ vào/ra trên dòng nhân viên. Chọn [[btn:Tải lại|refresh]] nếu dữ liệu mới vừa phát sinh.
4. Chọn [[btn:Báo cáo chấm công|view]] (khung 4) để mở popup báo cáo.

## Popup Xuất báo cáo tính công

[[fig:form-attendance-report]]

1. Chọn phạm vi **Phòng ban** hoặc **Cả công ty** (khung 1). Nếu chọn phòng ban, chọn phòng cụ thể.
2. Chọn loại nhân viên **Tất cả / Toàn thời gian / Ca gãy** (khung 2).
3. Chọn **Theo ngày** hoặc **Theo tháng** và **Năm** (khung 3).
4. Chọn [[btn:Xem báo cáo|view]] (khung 4), kiểm tra bảng công, rồi mới dùng lệnh xuất nếu có. Chọn [[btn:Hủy|close]] để đóng mà không tạo báo cáo.

Nút **Chốt công** trong luồng báo cáo chỉ xuất hiện khi phạm vi **Cả công ty**, loại **Tất cả** và xem **Theo tháng**. Xem [màn Chốt công](/docs/web/closed-periods.md).

## Bảng công

Sau khi chọn [[btn:Xem báo cáo|view]], màn **xem bảng công** (bản `v0.31.0` trở lên) có các điểm cần lưu ý:

- Tìm nhân viên theo tên hoặc mã, kể cả khi gõ không dấu. Từ khóa được giữ khi chuyển sang tab **Bảng OT**.
- Dòng **Tổng cộng** chỉ tính các nhân viên đang hiển thị; tệp Excel vẫn xuất toàn bộ danh sách.
- Ký hiệu phép: **AL** nghỉ có lương, **UL** không lương, **SK** nghỉ ốm; `/2` là nửa ngày (ví dụ **AL/2**).
- Ngày vắng tô đỏ, ngày thiếu checkout tô vàng. Hôm nay và ngày tương lai chưa được tính vắng.
