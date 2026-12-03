# Trưởng phòng · Theo dõi phòng ban và duyệt đơn

**Màn:** tab **Phòng ban** · tab **Đơn từ** → **Cần bạn duyệt** · **Vai trò:** Trưởng phòng (Manager), trong phạm vi phòng ban được giao.

Trưởng phòng có đủ chức năng cá nhân như Nhân viên: [chấm công](/docs/mobile/check-in.md), [gửi đơn](/docs/mobile/requests.md), [lịch sử](/docs/mobile/history-notifications.md) và [cài đặt](/docs/mobile/profile.md). Thanh tab có thêm **Phòng ban**.

## Theo dõi chấm công hôm nay

[[fig:mob-mgr-dept]]

*Tab Phòng ban, chế độ Hôm nay; tên nhân sự đã làm mờ.*

1. Mở tab **Phòng ban**. Tên phòng ban đang phụ trách hiện ở đầu trang.
2. Giữ chế độ **Hôm nay**. Dòng ngày cho biết số nhân sự trong phòng.
3. Biểu đồ tròn cho biết số người **đúng giờ** trên tổng số. Bên cạnh là số **Đúng giờ**, **Đi muộn**, **Vắng mặt**, **Lý do khác**.
4. Mục **Cần xử lý hôm nay** liệt kê nhân viên kèm trạng thái. Chọn [[btn:Xem tất cả|view]] để mở toàn bộ danh sách.

## Xem kỳ báo cáo

[[fig:mob-mgr-period]]

*Kỳ báo cáo: nhân viên có vấn đề chấm công trong khoảng thời gian đã chọn.*

1. Chọn **Kỳ báo cáo**.
2. Chạm thanh bộ lọc (khoảng ngày · phòng ban) để đổi kỳ.
3. Danh sách **Cần xử lý** cho biết mỗi nhân viên có bao nhiêu vấn đề và loại vấn đề, ví dụ **Đi muộn (1) - Quên chấm ra (1) - Vắng (2)**.

[[fig:mob-mgr-filter]]

*Bộ lọc kỳ báo cáo của Trưởng phòng chỉ có phòng ban được giao.*

Trong **Bộ lọc kỳ báo cáo**, chọn nhanh **Hôm nay**, **7 ngày qua**, **Tháng này**, **Tháng trước**, hoặc đặt **Từ ngày**/**Đến ngày**. Chọn [[btn:Áp dụng|check]] để lọc, [[btn:Đặt lại|refresh]] để về mặc định.

## Danh sách nhân viên

[[fig:mob-mgr-staff]]

*Danh sách nhân viên; tên, ảnh, số điện thoại và email đã làm mờ.*

1. Ở tab **Phòng ban**, chọn **Danh sách nhân viên**.
2. Nhập tên vào ô **Tìm kiếm nhân viên...** rồi chọn [[btn:Tìm kiếm|search]]. Dòng đầu cho biết số nhân viên đang hiển thị.
3. Mỗi thẻ có tên, mã, số điện thoại, email và nhãn vai trò (**Nhân viên**, **Giám đốc**…). Chạm thẻ để xem chi tiết.

[[fig:mob-mgr-staff-detail]]

*Chi tiết nhân viên: thông tin cá nhân và công việc.*

Màn chi tiết có nhóm **Cá nhân** (email, số điện thoại, ngày sinh, địa chỉ, giới tính) và **Công việc** (phòng ban, vai trò). Chọn [[btn:Chỉnh sửa|edit]] ở góc phải để sửa họ tên, số điện thoại, địa chỉ, giới tính. Quay lại mà không lưu nếu chỉ cần xem.

## Thêm nhân viên mới

[[fig:mob-mgr-staff-add]]

*Form thêm nhân viên chia hai nhóm: vị trí công việc và thông tin cá nhân.*

1. Ở tab **Phòng ban**, chọn **Thêm nhân viên mới**.
2. Ở **Thông tin vị trí công việc**, chọn **Vai trò**, kiểm tra **Mã nhân viên** (tạo theo quy tắc của từng phòng ban) và chọn **Phòng ban**.
3. Ở **Thông tin cá nhân**, nhập họ tên, email, số điện thoại, ngày sinh, địa chỉ, thông tin liên hệ khác và giới tính.
4. Kiểm tra lại rồi chọn [[btn:Thêm nhân viên mới|add]] ở cuối form.

## Duyệt đơn

[[fig:mob-mgr-requests]]

*Tab Đơn từ của người duyệt: khu vực Cần bạn duyệt ở trên, đơn của chính bạn ở dưới.*

1. Mở tab **Đơn từ**. Khu vực **Cần bạn duyệt** liệt kê đơn nhân viên gửi tới bạn. Khi không còn đơn chờ, ứng dụng hiện **Bạn đã xử lý hết đơn**.
2. Chạm một đơn chờ duyệt, đọc người gửi, loại đơn, thời gian và lý do.
3. Duyệt hoặc từ chối theo quy trình của đơn vị; nhập lý do khi ứng dụng yêu cầu. Bạn sẽ nhận thông báo khi có đơn mới.
4. Chọn [[btn:Xem đơn đã xử lý|view]] để xem lại các đơn đã duyệt/từ chối.

[[fig:mob-mgr-processed]]

*Đơn đã xử lý, lọc theo trạng thái và loại đơn.*

Trong **Đơn đã xử lý**, lọc **Tất cả**, **Đã duyệt**, **Từ chối / Huỷ** và theo loại đơn. Mỗi dòng có tên người gửi, thời gian và trạng thái.

[[fig:mob-mgr-processed-detail]]

*Chi tiết đơn đã xử lý có thêm thông tin người gửi.*

## Các nút của tab Phòng ban và Duyệt đơn

| Nút | Cách dùng |
|---|---|
| [[btn:Hôm nay|calendar]] / [[btn:Kỳ báo cáo|calendar]] | Chuyển giữa số liệu hôm nay và theo kỳ. |
| [[btn:Danh sách nhân viên|view]] | Tìm và xem nhân viên trong phạm vi được giao. |
| [[btn:Thêm nhân viên mới|add]] | Mở form tạo nhân viên. |
| [[btn:Xem tất cả|view]] | Mở toàn bộ danh sách nhân viên theo trạng thái. |
| [[btn:Áp dụng|check]] / [[btn:Đặt lại|refresh]] | Áp dụng hoặc xoá bộ lọc kỳ báo cáo. |
| [[btn:Xem đơn đã xử lý|view]] | Xem lịch sử đơn bạn đã duyệt hoặc từ chối. |

> Lúc khảo sát không có đơn chờ duyệt, nên tài liệu chưa chụp được nút duyệt/từ chối trên Mobile. Khảo sát cũng không lưu thay đổi nhân viên hay tạo nhân viên mới. Thao tác duyệt, sửa và thêm nhân viên đều thay đổi dữ liệu thật; kiểm tra kỹ trước khi xác nhận. Xem thêm [Đơn từ trên Web](/docs/web/requests.md).
