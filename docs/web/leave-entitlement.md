# Định mức phép

**Đường dẫn:** `/admin/leave-entitlement` · **Vai trò:** Admin, Manager theo quyền được cấp.

[[fig:web-entitlement]]

*Danh sách Định mức phép; dữ liệu dòng đã được làm mờ.*

Trang này dùng xem định mức và số dư phép của nhân viên. Trước khi thay đổi, chọn đúng nhân viên, năm và bộ lọc đang hiển thị.

1. Dùng ô tìm kiếm hoặc **Lọc nâng cao** để thu hẹp danh sách; chọn **Tải lại** khi cần đồng bộ.
2. Chọn **Cập nhật hàng loạt** nếu được cấp quyền. Đọc phạm vi nhân viên và các giá trị trước khi xác nhận; thay đổi hàng loạt có thể ảnh hưởng nhiều người.
3. Chọn **Báo cáo phép** để xem tùy chọn báo cáo. Kiểm tra phạm vi và năm trước khi xuất hoặc chia sẻ.

Theo thay đổi từ `v0.27.0`, phép năm và phép thâm niên có thể **tính tự động theo ngày chính thức**. Trong cập nhật hàng loạt có các lựa chọn **Giữ nguyên**, **Tính tự động** hoặc **Nhập số**; ô để trống giữ nguyên giá trị cũ. Khi sửa một người, nút **Dùng số này** đưa giá trị về số tự tính. Kiểm tra ngày chính thức và tổng phép trước khi xác nhận vì các định mức cũ không tự chuyển sang chế độ mới.

[[fig:form-entitlement]]

*Chọn nhân viên, năm và cách tính cho Phép năm/Phép thâm niên; Phép cộng thêm và Ghi chú có thể giữ nguyên khi để trống.*

> Hộp thoại **Cập nhật hàng loạt**, **Lọc nâng cao**, **Báo cáo phép** đã được quan sát. Kết quả cập nhật và tệp báo cáo chưa được xác minh.

## Nút và hộp thoại chi tiết

1. Chọn [[btn:Lọc nâng cao|filter]], chọn Năm và Phòng ban; nhấn [[btn:Áp dụng|check]]. [[btn:Đặt lại|refresh]] bỏ điều kiện lọc.
2. Chọn [[btn:Cập nhật hàng loạt|edit]], chọn nhân viên và năm; với Phép năm/Phép thâm niên chọn Giữ nguyên, Tính tự động hoặc Nhập số. Kiểm tra phạm vi rồi chọn [[btn:Cập nhật|check]] hoặc [[btn:Hủy|close]].
3. Chọn [[btn:Báo cáo phép|view]] trong [[btn:Công cụ|menu]], đặt Tháng, Năm, Phòng ban và chọn [[btn:Tạo báo cáo|download]]. [[btn:Hủy|close]] đóng popup.
4. Dùng [[btn:Tải lại|refresh]] sau khi cập nhật để kiểm tra số dư. Với một người, mở [[btn:Hành động|menu]] để xem lệnh được cấp cho dòng.

[[fig:form-entitlement-filter]]

[[fig:form-entitlement-report]]
