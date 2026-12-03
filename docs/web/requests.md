# Xử lý đơn từ trên Web

**Vai trò:** Admin, Manager theo phạm vi được cấp. Mở nhóm **Đơn từ** trong menu trái rồi chọn loại đơn.

[[fig:web-trip]]

*Các trạng thái và bộ lọc của một màn đơn từ; dữ liệu dòng đã được làm mờ.*

| Loại đơn | Hướng dẫn |
|---|---|
| Nghỉ phép | [Đơn nghỉ phép](/docs/web/leave-request.md) |
| Công tác | [Đơn công tác](/docs/web/business-trip.md) |
| Làm việc từ xa | [Đơn làm việc từ xa](/docs/web/remote-work-request.md) |
| Ca gãy | [Đơn ca gãy](/docs/web/split-shift-request.md) |
| Chấm công bổ sung | [Đơn bổ sung công](/docs/web/time-track-request.md) |
| Làm thêm giờ | [Đơn tăng ca](/docs/web/ot-request.md) |

## Quy trình chung

1. Chọn **Chờ duyệt** hoặc bộ lọc tương ứng; dùng **Chọn nhân viên** / **Lọc nâng cao** khi cần.
2. Mở đúng đơn, kiểm tra người gửi, khoảng thời gian, loại đơn, lý do và bằng chứng đính kèm nếu có.
3. Nếu có quyền quyết định, chọn **Phê duyệt** hoặc **Từ chối** theo chính sách của đơn vị; nhập lý do khi giao diện yêu cầu.
4. Sau khi xác nhận, tải lại và kiểm tra trạng thái. Không xử lý lặp lại khi chưa rõ kết quả của lần trước.

> Khảo sát Web xác nhận màn danh sách và nhiều bộ lọc; các nút quyết định và kết quả duyệt cần kiểm tra theo quyền/phiên bản thực tế. Tài liệu không khẳng định tất cả loại đơn đều có cùng nút duyệt.

## Xóa đơn khi được cấp quyền

Từ `v0.29.0`, **Quản trị viên công ty** và **Quản trị hệ thống** có thể xóa đơn **nghỉ phép**, **công tác**, **làm thêm giờ**, **làm việc từ xa** và **chấm công bổ sung** ở cột **Hành động**. Đơn nằm trong kỳ công đã khóa không xóa được. Hộp xác nhận yêu cầu nhập **mã hoặc tên nhân viên**; xóa đơn là vĩnh viễn và xóa cả lịch sử duyệt. Xóa đơn đã duyệt có thể tính lại công, hoàn ngày phép hoặc xóa lượt chấm công tạo từ đơn. Đọc toàn bộ cảnh báo trước khi xác nhận. Chức năng này không được mô tả cho **Ca gãy** trong nhật ký `v0.29.0`; dùng nút trên màn Ca gãy theo quyền hiện tại.
