# Quản trị viên · Thống kê công ty và duyệt đơn

**Màn:** tab **Công ty** · tab **Đơn từ** → **Cần bạn duyệt** · **Vai trò:** Quản trị viên (Admin).

Quản trị viên có đủ chức năng cá nhân như Nhân viên. Thanh tab có thêm **Công ty**, hoạt động giống tab **Phòng ban** của Trưởng phòng nhưng phạm vi là toàn công ty, và có thể xem/sửa thông tin công ty.

## Thống kê toàn công ty

[[fig:mob-admin-company]]

*Tab Công ty, chế độ Hôm nay; tên nhân sự đã làm mờ.*

1. Mở tab **Công ty**. Dòng ngày cho biết tổng nhân sự toàn công ty.
2. Ở **Hôm nay**, đọc số người đúng giờ trên tổng và các số **Đúng giờ**, **Đi muộn**, **Vắng mặt**, **Lý do khác**.
3. Mục **Cần xử lý hôm nay** liệt kê nhân viên cần chú ý. Chọn [[btn:Xem tất cả|view]] để mở toàn bộ.
4. Chọn **Kỳ báo cáo** để xem nhân viên có vấn đề chấm công trong một khoảng thời gian, giống [Kỳ báo cáo của Trưởng phòng](/docs/mobile/manager.md).

[[fig:mob-admin-filter]]

*Bộ lọc của Quản trị viên có thể chọn mọi phòng ban.*

Trong **Bộ lọc kỳ báo cáo**, chọn khoảng thời gian rồi chọn **Tất cả phòng ban** hoặc một phòng ban cụ thể. Kéo xuống cuối và chọn [[btn:Áp dụng|check]].

**Danh sách nhân viên** và **Thêm nhân viên mới** dùng giống phần [Trưởng phòng](/docs/mobile/manager.md), nhưng áp dụng cho toàn công ty.

## Xem và sửa thông tin công ty

[[fig:mob-admin-info]]

*Chi tiết công ty; tọa độ và địa chỉ đã làm mờ.*

1. Ở tab **Công ty**, chạm tên công ty ở đầu trang để mở **Chi tiết công ty**.
2. Màn chi tiết có ba nhóm: **Thông tin chung** (tên, địa chỉ, số điện thoại, email), **Vị trí địa lý** (vĩ độ/kinh độ và địa chỉ chấm công), **Quy định chung** (thời gian châm chước đi muộn, bán kính chấm công, giờ vào muộn nhất buổi sáng, giờ ra sớm nhất buổi chiều).
3. Chọn [[btn:Chỉnh sửa|edit]] (biểu tượng bút) ở góc phải để mở form sửa.

[[fig:mob-admin-edit]]

*Form sửa thông tin công ty.*

Sửa các trường cần thiết. Ở **Vị trí địa lý**, chạm ô địa chỉ (**Chạm để thay đổi vị trí**) để chọn lại vị trí trên bản đồ. Kéo xuống cuối và chọn [[btn:Lưu thay đổi|check]]. Bán kính và giờ quy định ảnh hưởng trực tiếp tới việc tính đúng giờ/đi muộn của toàn công ty.

## Duyệt đơn

Tab **Đơn từ** của Quản trị viên giống của Trưởng phòng: khu vực **Cần bạn duyệt** ở trên và **Đơn của tôi** ở dưới. Xem các bước ở [Trưởng phòng · Duyệt đơn](/docs/mobile/manager.md?id=duyệt-đơn). Chọn [[btn:Xem đơn đã xử lý|view]] để xem lại các đơn đã xử lý.

## Các nút của tab Công ty

| Nút | Cách dùng |
|---|---|
| [[btn:Hôm nay|calendar]] / [[btn:Kỳ báo cáo|calendar]] | Chuyển giữa số liệu hôm nay và theo kỳ. |
| [[btn:Tất cả phòng ban|filter]] | Xem toàn công ty hoặc chọn một phòng ban trong bộ lọc. |
| [[btn:Danh sách nhân viên|view]] / [[btn:Thêm nhân viên mới|add]] | Tìm, xem, thêm nhân viên. |
| [[btn:Chỉnh sửa|edit]] | Mở form sửa thông tin công ty. |
| [[btn:Lưu thay đổi|check]] | Lưu thông tin và quy định công ty. |

> Khảo sát chỉ mở form sửa công ty và bộ lọc, không lưu thay đổi. Lúc khảo sát cũng không có đơn chờ duyệt. Cấu hình chi tiết địa điểm, lịch làm việc, thiết bị và quy trình duyệt được hướng dẫn ở phần [Web Portal](/docs/getting-started.md).
