# Công ty

**Đường dẫn:** `/admin/company` · **Vai trò:** Admin.

[[fig:web-company]]

*Ảnh chụp Web `v0.33.0`; bấm vào khung đánh số để xem nút tương ứng. Dữ liệu dòng đã được làm mờ.*

## Xem và tìm công ty

1. Chọn [[btn:Công ty|menu]] từ menu hoặc thẻ Trang chủ.
2. Xem bảng thông tin công ty: tên, liên hệ, địa chỉ và các thiết lập chấm công hiển thị.
3. Nhập tên vào ô [[btn:Tìm kiếm theo tên công ty|search]] rồi nhấn Enter. Chọn [[btn:Xóa nội dung tìm kiếm|close]] để xem lại toàn bộ.
4. Chọn [[btn:Tải lại|refresh]] để cập nhật danh sách.

## Chỉnh sửa thông tin

Trong dòng công ty cần sửa, mở [[btn:Chỉnh sửa|edit]], kiểm tra các trường đang có, thay giá trị cần thiết và đọc lại trước khi chọn [[btn:Cập nhật|check]]. Nếu cần hủy, chọn [[btn:Hủy|close]] hoặc đóng hộp thoại. Sau khi lưu, chọn [[btn:Tải lại|refresh]] và kiểm tra giá trị mới.

[[fig:form-company-edit]]

Trong popup **Cập nhật công ty**, kiểm tra tên (khung 1), email/số điện thoại/địa chỉ (khung 2), vị trí chấm công và tọa độ (khung 3). Có thể thay logo nếu tệp đúng định dạng hiển thị. Khung 4 là nút [[btn:Cập nhật|check]]; [[btn:Hủy|close]] đóng form mà không lưu.

| Nút hoặc popup | Cách sử dụng |
|---|---|
| [[btn:Hành động|menu]] | Mở menu của dòng công ty để xem lệnh được cấp. |
| [[btn:Chỉnh sửa|edit]] | Mở form sửa thông tin; kiểm tra tên công ty trước khi lưu. |
| [[btn:Xóa nội dung tìm kiếm|close]] | Bỏ từ khóa, hiện lại danh sách. |
| [[btn:Tải lại|refresh]] | Lấy dữ liệu mới mà không thay đổi bản ghi. |

> Giao diện đã khảo sát có hộp thoại **Chỉnh sửa**. Không thấy nút **Tạo công ty** hoặc **Xóa công ty** trên màn danh sách; không dùng Swagger API như hướng dẫn thao tác UI. Manager không được mở trang này, kể cả qua URL trực tiếp.
