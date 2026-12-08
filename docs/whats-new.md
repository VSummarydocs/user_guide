# Tính năng mới theo phiên bản

Web Portal dev đang hiển thị **`v0.33.0`** khi kiểm tra ngày 03/12/2026. Ứng dụng Mobile trên iPhone hiển thị **`v1.2.10+105`**. Ảnh Web được chụp từ `v0.33.0`; ảnh Mobile được chụp mới từ `v1.2.10+105`.

## Mobile `v1.2.10+105` · Giao diện mới

- Thanh tab mới: **Trang chủ**, **Lịch sử**, **Đơn từ**, **Cài đặt**; Trưởng phòng có thêm **Phòng ban**, Quản trị viên có thêm **Công ty**.
- Trang chủ có hàng **Tạo đơn nhanh** và chuỗi chấm công đúng giờ.
- Tạo đơn qua một bảng chọn chung cho Nghỉ phép, Chấm công bổ sung, Công tác, Đăng ký remote, Tăng ca; mỗi form có lý do gợi ý.
- Tab **Lịch sử** tổng hợp công thực tế/công chuẩn, ngày bất thường và mục **Cần xử lý**.
- **Thông báo** chia ba tab Chấm công, Hoạt động, Khác.
- Người duyệt xem đơn chờ ở khu vực **Cần bạn duyệt** trong tab Đơn từ.

Xem [Hướng dẫn Mobile](/docs/mobile/README.md).

## Web `v0.33.0` · Địa điểm chấm công

- Địa điểm mới có thể dùng ngay sau khi Admin tạo; màn danh sách không còn tab hoặc cột trạng thái duyệt.
- Admin sửa mọi địa điểm; thay đổi vị trí hoặc bán kính áp dụng ngay cho lần chấm công tiếp theo.
- Manager và Phó giám đốc có quyền xem theo phạm vi, không có nút tạo/sửa/xóa.
- Khi nâng cấp bản này, các địa điểm từng **chờ duyệt** hoặc **bị từ chối** bị xóa; kiểm tra lại danh sách nếu không thấy địa điểm cũ.

Xem [Địa điểm chấm công](/docs/web/work-location.md).

## Web `v0.32.0` · Thông tin đăng nhập một lần

Sau khi tạo nhân viên, Admin hoặc Phó giám đốc, hệ thống có thể hiện email đăng nhập và mật khẩu ban đầu **một lần**. Hộp thoại có lệnh sao chép từng trường hoặc tất cả và chỉ đóng bằng nút **Đóng**. Tài khoản nhập qua Excel không hiện mật khẩu trong hộp thoại này. Chuyển thông tin cho người dùng qua kênh được đơn vị cho phép.

Xem [Nhân viên](/docs/web/staff.md) và [Tài khoản quản trị](/docs/web/admin-user.md).

## Web `v0.31.0` · Bảng công

- Có ô tìm theo tên/mã nhân viên, kể cả khi gõ không dấu. Tổng cộng tính trên các dòng đang hiện; từ khóa giữ khi đổi sang tab **Bảng OT**.
- Tệp Excel xuất đủ danh sách, không chỉ các dòng được lọc tại màn hình.
- Ngày vắng tô đỏ; ngày thiếu checkout nhưng có chấm công và 0 giờ tô vàng. Hôm nay và ngày tương lai chưa được tính vắng.
- Ký hiệu phép: **AL** có lương, **UL** không lương, **SK** nghỉ ốm; nửa ngày có dạng **AL/2**. Chú giải có trên màn hình và trong tệp Excel.

Xem [Bảng công trên màn Chấm công hôm nay](/docs/web/attendance-today.md?id=bảng-công) và [màn Chốt công](/docs/web/closed-periods.md).

## Những thay đổi liên quan khác

| Phiên bản | Chức năng cần biết |
|---|---|
| `v0.29.0` | Admin có thể xóa đơn nghỉ phép, công tác, tăng ca, làm từ xa và bổ sung công ở mọi trạng thái; đơn thuộc kỳ đã khóa không xóa được. Xóa là vĩnh viễn và cần nhập mã/tên nhân viên để xác nhận. |
| `v0.27.0` | Phép năm và phép thâm niên có tùy chọn tính tự động theo ngày chính thức; cập nhật hàng loạt có **Giữ nguyên**, **Tính tự động**, **Nhập số**. |
| `v0.26.0` | Form nhân viên gồm bốn bước; **Thêm nhanh** dùng form gọn; giấy tờ PDF tối đa 10 tệp, 10 MB mỗi tệp. |

Nguồn: [Nhật ký sản phẩm trên Web Portal](https://dev.vwork.vfast.dev/changelog), kiểm tra ngày 03/12/2026. Các mô tả là hướng dẫn phiên bản; kết quả ghi dữ liệu trên môi trường dev chưa được chạy trong đợt biên soạn tài liệu.
