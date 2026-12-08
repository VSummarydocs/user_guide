(function () {
  'use strict';

  const icons = {
    add: '<path d="M12 5v14M5 12h14"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.1 5.4M20 4v7h-7"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    edit: '<path d="m4 20 4-.8L19 8l-3-3L5 16zM14 7l3 3"/>',
    delete: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/>',
    view: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 18v3h16v-3"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    close: '<path d="M5 5l14 14M19 5 5 19"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    click: '<path d="M8 3v9m0 0 4-3 2 3 3-1 4 5-6 5H9l-4-5-2-2 2-2z"/>'
  };

  const knownButtons = {
    'Đăng nhập':'arrow', 'Hiện mật khẩu':'view', 'Quên mật khẩu?':'arrow',
    'Gửi mã xác thực':'arrow', 'Quay lại đăng nhập':'arrow',
    'Tải lại':'refresh', 'Làm mới dữ liệu':'refresh', 'Xóa nội dung tìm kiếm':'close',
    'Tìm kiếm theo tên công ty...':'search', 'Tìm kiếm theo tên bộ phận...':'search',
    'Lọc nâng cao':'filter', 'Đặt lại':'refresh', 'Áp dụng':'check',
    'Hành động':'menu', 'Mở menu hành động':'menu', 'More (1)':'menu', 'Công cụ':'menu',
    'Chỉnh sửa':'edit', 'Chỉnh sửa quy trình...':'edit', 'Xoá':'delete', 'Xóa':'delete',
    'Hủy':'close', 'Huỷ':'close', 'Đóng':'close', 'Lưu':'check', 'Lưu thay đổi':'check',
    'Tạo bộ phận mới':'add', 'Tạo bộ phận':'add', 'Sao chép token':'check',
    'Thêm nhanh':'add', 'Thêm nhân viên':'add', 'Cấu hình cột hiển thị':'menu',
    'Mở form đầy đủ':'arrow', 'Tiếp tục':'arrow', 'Cập nhật hàng loạt':'edit',
    'Báo cáo phép':'view', 'Cập nhật':'check', 'Chốt công':'check',
    'Báo cáo chấm công':'view', 'Xem báo cáo':'view', 'Xem bảng công':'view',
    'Tạo địa điểm':'add', 'Xem chi tiết':'view', 'Tạo lịch mới':'add',
    'Năm trước':'calendar', 'Năm sau':'calendar', 'Tạo thiết bị mới':'add',
    'Nâng từ nhân viên':'add', 'Thêm phó giám đốc':'add', 'Thêm ngày lễ':'add',
    'Tổng quan':'view', 'Danh sách đơn':'view', 'Xóa lựa chọn':'close',
    'Chọn nhân viên':'search', 'Tất cả phòng ban':'filter',
    'Tất cả':'filter', 'Đang làm việc':'filter', 'Nghỉ việc':'filter',
    'Nghỉ thai sản':'filter', 'Nghỉ dài hạn':'filter', 'Đúng giờ':'filter',
    'Đi muộn':'filter', 'Về sớm':'filter', 'Nghỉ phép':'filter',
    'Vắng mặt':'filter', 'Công tác':'filter', 'Chờ duyệt':'filter',
    'Đã duyệt':'filter', 'Từ chối':'close', 'Đã huỷ':'filter',
    'Nghỉ có lương':'filter', 'Nghỉ không lương':'filter',
    'Nghỉ ốm/BHXH':'filter', 'Phân ca gãy':'add',
    'Xuất báo cáo':'download', 'Tạo ngày lễ':'add', 'Tạo mới':'add',
    'Xem luồng duyệt...':'view', 'Thêm bước duyệt':'add',
    'Dùng số này':'check', 'Phê duyệt':'check',
    'Chỉnh sửa lịch Tháng...':'edit', 'Thao tác với Tháng...':'menu',
    'Năm trước / Năm sau':'calendar', 'Quản lý Ngày lễ':'arrow',
    'menu hành động':'menu', 'xem bảng công':'view'
  };

  // The rectangles use percentages of each original screenshot. They are HTML
  // overlays, so the source images stay intact and the highlights scale on phones.
  const figures = {
    'web-login': { src: 'assets/images/web/login.png', alt: 'Màn đăng nhập Web', marks: [[1,61.5,58.5,26.8,7.2,'Nhập email'],[2,61.5,70.5,26.8,7.2,'Nhập mật khẩu'],[3,61.5,79.8,26.8,6.2,'Chọn Đăng nhập']] },
    'web-reset': { src: 'assets/images/web/reset-password.png', alt: 'Màn quên mật khẩu Web', marks: [[1,61.8,59.0,26.4,6.2,'Nhập email'],[2,61.8,67.6,26.4,5.8,'Gửi mã xác thực','tr'],[3,67.5,76.2,15.0,4.4,'Quay lại đăng nhập']] },
    'web-home': { src: 'assets/images/web/home.png', alt: 'Trang chủ Admin', marks: [[1,2,41,96,8,'Chọn nhóm đơn chờ duyệt'],[2,2,52,23,18,'Chọn loại đơn'],[3,76,9,21,22,'Xem phiên bản']] },
    'web-dashboard': { src: 'assets/images/web/dashboard.png', alt: 'Thống kê chấm công', marks: [[1,3.5,25.5,43.0,16.5,'Kiểm tra kỳ và phạm vi'],[2,82.0,26.0,15.2,16.5,'Lọc nâng cao'],[3,85.6,6.5,12.4,15.0,'Xuất báo cáo']] },
    'web-company': { src: 'assets/images/web/company.png', alt: 'Danh sách công ty', marks: [[1,3.5,15.0,44.0,6.8,'Tìm công ty'],[2,89.8,3.5,8.4,7.5,'Tải lại'],[3,88.5,30.0,6.0,8.0,'Mở hành động dòng']] },
    'web-department': { src: 'assets/images/web/department.png', alt: 'Danh sách bộ phận', marks: [[1,3.5,15.0,44.0,6.8,'Tìm bộ phận'],[2,75.5,3.5,13.6,7.5,'Tạo bộ phận'],[3,89.8,3.5,8.4,7.5,'Tải lại']] },
    'web-staff': { src: 'assets/images/web/staff.png', alt: 'Danh sách nhân viên', marks: [[1,3.5,15.0,44.0,6.8,'Tìm nhân viên'],[2,62.7,3.5,12.1,7.5,'Thêm nhanh'],[3,75.6,3.5,13.6,7.5,'Thêm nhân viên'],[4,55.8,15.0,13.2,6.8,'Lọc nâng cao','tr']] },
    'web-entitlement': { src: 'assets/images/web/leave-entitlement.png', alt: 'Danh sách định mức phép', marks: [[1,3.5,15.0,44.0,6.8,'Tìm nhân viên'],[2,73.2,3.5,15.8,7.5,'Cập nhật hàng loạt'],[3,89.8,3.5,8.4,7.5,'Tải lại']] },
    'web-approval': { src: 'assets/images/web/approval-workflow.png', alt: 'Quy trình duyệt', marks: [[1,9,28,40,16,'Chọn loại đơn'],[2,89.2,30.5,3.6,11.5,'Sửa quy trình'],[3,93.4,30.5,3.6,11.5,'Xem luồng duyệt']] },
    'web-attendance': { src: 'assets/images/web/attendance.png', alt: 'Chấm công hôm nay', marks: [[1,3.8,15.2,14.2,6.6,'Chọn ngày'],[2,18.8,15.2,41.2,6.6,'Chọn phòng ban'],[3,3.8,22.8,68.4,5.7,'Lọc trạng thái'],[4,80.6,16.5,16.9,7.0,'Báo cáo chấm công']] },
    'web-closed': { src: 'assets/images/web/closed-periods.png', alt: 'Danh sách chốt công', marks: [[1,77.8,3.5,11.4,7.5,'Chốt công'],[2,89.8,3.5,8.4,7.5,'Tải lại'],[3,85.5,24.5,10.0,7.5,'Mở kỳ đã chốt']] },
    'web-location': { src: 'assets/images/web/work-location.png', alt: 'Địa điểm chấm công', marks: [[1,3.5,15.0,44.0,6.8,'Tìm địa điểm'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,76.5,3.5,12.7,7.5,'Tạo địa điểm'],[4,88.0,30.0,8.5,8.0,'Xem và thao tác dòng']] },
    'web-calendar': { src: 'assets/images/web/work-calendar.png', alt: 'Lịch làm việc', marks: [[1,77.0,3.5,12.2,7.5,'Tạo lịch mới'],[2,46.5,25.5,49.3,51.0,'Chọn ngày trên lịch'],[3,92.8,16.5,4.0,6.5,'Chỉnh sửa lịch']] },
    'web-device': { src: 'assets/images/web/device.png', alt: 'Danh sách thiết bị', marks: [[1,3.5,15.0,44.0,6.8,'Tìm thiết bị'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,75.8,3.5,13.4,7.5,'Tạo thiết bị mới']] },
    'web-holiday': { src: 'assets/images/web/holiday.png', alt: 'Danh sách ngày lễ', marks: [[1,3.5,15.0,44.0,6.8,'Chọn năm'],[2,76.2,3.5,13.0,7.5,'Thêm ngày lễ'],[3,89.8,3.5,8.4,7.5,'Tải lại']] },
    'web-admin-user': { src: 'assets/images/web/admin-user.png', alt: 'Tài khoản quản trị', marks: [[1,3.5,15.0,44.0,6.8,'Tìm tài khoản'],[2,57.5,3.5,15.2,7.5,'Nâng từ nhân viên'],[3,73.5,3.5,15.7,7.5,'Thêm phó giám đốc'],[4,48.3,15.0,13.5,6.8,'Lọc nâng cao']] },
    'web-leave': { src: 'assets/images/web/leave-request.png', alt: 'Đơn nghỉ phép', marks: [[1,3,12,21,8,'Chọn Tổng quan hoặc Danh sách đơn'],[2,3,20,28,7,'Chọn năm và phòng ban'],[3,3,29,44,6,'Chọn loại nghỉ']] },
    'web-trip': { src: 'assets/images/web/business-trip.png', alt: 'Đơn công tác', marks: [[1,3.5,15.0,44.0,6.8,'Chọn nhân viên'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,3.5,22.5,39.0,6.0,'Chọn trạng thái']] },
    'web-remote': { src: 'assets/images/web/remote-work-request.png', alt: 'Đơn làm từ xa', marks: [[1,3.5,15.0,44.0,6.8,'Chọn nhân viên'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,3.5,22.5,39.0,6.0,'Chọn trạng thái']] },
    'web-split': { src: 'assets/images/web/split-shift-request.png', alt: 'Đơn ca gãy', marks: [[1,3.5,15.0,44.0,6.8,'Chọn nhân viên'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,77.2,3.5,12.0,7.5,'Phân ca gãy']] },
    'web-time': { src: 'assets/images/web/time-track-request.png', alt: 'Đơn bổ sung công', marks: [[1,3.5,15.0,44.0,6.8,'Chọn nhân viên'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,3.5,22.5,39.0,6.0,'Chọn trạng thái']] },
    'web-ot': { src: 'assets/images/web/ot-request.png', alt: 'Đơn tăng ca', marks: [[1,3.5,15.0,44.0,6.8,'Chọn nhân viên'],[2,48.3,15.0,13.5,6.8,'Lọc nâng cao'],[3,3.5,22.5,39.0,6.0,'Chọn trạng thái']] },
    'form-department': { src: 'assets/images/web/forms/department.png', alt: 'Form tạo bộ phận', kind: 'form', marks: [[1,6.8,24.0,56.4,10.8,'Tên bộ phận'],[2,64.8,24.0,28.4,10.8,'Mã bộ phận'],[3,6.8,38.5,86.4,10.0,'Trưởng bộ phận'],[4,74.0,90.8,22.8,6.2,'Tạo bộ phận']] },
    'form-staff': { src: 'assets/images/web/forms/staff.png', alt: 'Form thêm nhân viên', kind: 'form', marks: [[1,3.0,8.0,94.0,6.5,'Bốn bước nhập'],[2,25.0,30.0,70.8,6.8,'Họ và tên'],[3,25.0,40.0,33.5,6.8,'Email'],[4,80.6,92.5,16.4,5.0,'Tiếp tục']] },
    'form-staff-quick': { src: 'assets/images/web/forms/staff-quick.png', alt: 'Form thêm nhanh nhân viên', kind: 'form', marks: [[1,6.8,26.2,86.4,6.8,'Họ và tên'],[2,6.8,38.5,42.7,6.7,'Email'],[3,6.8,64.0,42.7,7.0,'Bộ phận'],[4,79.6,91.2,17.2,6.3,'Lưu']] },
    'form-entitlement': { src: 'assets/images/web/forms/leave-entitlement-bulk.png', alt: 'Cập nhật định mức hàng loạt', kind: 'form', marks: [[1,5.0,15.0,90.0,7.2,'Chọn nhân viên'],[2,5.0,27.0,90.0,6.8,'Chọn năm'],[3,5.0,39.2,90.0,7.3,'Chọn cách tính Phép năm'],[4,80.2,90.8,16.3,5.4,'Cập nhật']] },
    'form-attendance-report': { src: 'assets/images/web/forms/attendance-report.png', alt: 'Xuất báo cáo tính công', kind: 'form', marks: [[1,8.0,17.5,84.0,6.7,'Chọn phạm vi'],[2,8.0,42.8,84.0,5.4,'Chọn loại nhân viên'],[3,8.0,73.5,84.0,8.0,'Chọn thời gian'],[4,76.5,91.5,19.3,5.3,'Xem báo cáo']] },
    'form-closed': { src: 'assets/images/web/forms/closed-periods.png', alt: 'Chọn tháng chốt công', kind: 'form', marks: [[1,5.5,42.0,41.0,13.5,'Chọn tháng'],[2,52.5,42.0,42.0,13.5,'Chọn năm'],[3,67.0,75.0,28.5,13.5,'Xem bảng công']] },
    'form-location': { src: 'assets/images/web/forms/work-location.png', alt: 'Tạo địa điểm chấm công', kind: 'form', marks: [[1,6,22,88,7,'Tên địa điểm'],[2,6,44,88,7,'Tọa độ'],[3,7,72,88,8,'Bán kính'],[4,76,92,20,6,'Tạo địa điểm']] },
    'form-calendar': { src: 'assets/images/web/forms/work-calendar.png', alt: 'Tạo lịch làm việc', kind: 'form', marks: [[1,11.0,15.0,78.0,13.5,'Các bước tạo lịch'],[2,5.5,43.5,43.3,33.5,'Chọn Công ty'],[3,71.2,86.8,24.0,7.7,'Tiếp theo']] },
    'form-device': { src: 'assets/images/web/forms/device.png', alt: 'Tạo thiết bị', kind: 'form', marks: [[1,4.8,24.0,44.2,8.0,'Tên thiết bị'],[2,51.5,24.0,43.7,8.0,'Mã thiết bị'],[3,4.8,67.0,90.4,17.5,'Tệp storage JSON'],[4,88.5,88.0,9.0,7.8,'Tạo mới']] },
    'form-holiday': { src: 'assets/images/web/forms/holiday.png', alt: 'Thêm ngày lễ', kind: 'form', marks: [[1,5.0,10.5,90.0,51.0,'Chọn ngày'],[2,5.0,70.0,90.0,5.8,'Tên ngày lễ'],[3,79.5,91.5,17.3,5.2,'Tạo ngày lễ']] },
    'form-staff-filter': { src: 'assets/images/web/forms/staff-filter.png', alt: 'Bộ lọc nhân viên', kind: 'form', marks: [[1,5.5,22.0,89.0,7.5,'Bộ phận'],[2,5.5,42.2,89.0,7.6,'Loại nhân viên'],[3,5.5,60.8,89.0,7.4,'Trạng thái làm việc'],[4,76.5,90.5,20.0,6.7,'Áp dụng']] },
    'form-entitlement-filter': { src: 'assets/images/web/forms/entitlement-filter.png', alt: 'Bộ lọc định mức phép', kind: 'form', marks: [[1,8.5,35.5,86.0,11.0,'Năm'],[2,8.5,64.5,86.0,11.0,'Phòng ban'],[3,65.0,85.0,29.5,11.5,'Áp dụng']] },
    'form-entitlement-report': { src: 'assets/images/web/forms/entitlement-report.png', alt: 'Bộ lọc báo cáo phép', kind: 'form', marks: [[1,7.2,28.0,85.6,10.0,'Tháng'],[2,7.2,50.5,85.6,10.0,'Năm'],[3,7.2,72.0,85.6,10.0,'Phòng ban'],[4,68.5,85.5,26.0,9.0,'Tạo báo cáo']] },
    'form-approval-view': { src: 'assets/images/web/forms/approval-view.png', alt: 'Xem luồng duyệt', kind: 'form', marks: [[1,5.0,30.0,54.5,11.0,'Chọn nhân viên gửi đơn'],[2,79.5,85.5,16.7,9.0,'Chỉnh sửa']] },
    'form-approval-edit': { src: 'assets/images/web/forms/approval-edit.png', alt: 'Chỉnh sửa quy trình duyệt', kind: 'form', marks: [[1,5.0,32.5,90.0,7.0,'Tên bước'],[2,5.0,47.0,90.0,7.0,'Chọn người duyệt'],[3,5.0,57.0,25.0,6.0,'Thêm người duyệt phụ'],[4,5.0,77.5,90.0,7.0,'Thêm bước duyệt'],[5,86.5,89.5,11.0,7.0,'Lưu thay đổi']] },
    'form-location-filter': { src: 'assets/images/web/forms/location-filter.png', alt: 'Bộ lọc địa điểm chấm công', kind: 'form', marks: [[1,8.5,53.0,86.0,15.0,'Phòng ban'],[2,65.5,83.0,29.0,13.0,'Áp dụng']] },
    'form-device-filter': { src: 'assets/images/web/forms/device-filter.png', alt: 'Bộ lọc thiết bị', kind: 'form', marks: [[1,8.5,53.0,86.0,15.0,'Mã thiết bị'],[2,65.5,81.5,29.0,14.0,'Áp dụng']] },
    'form-trip-filter': { src: 'assets/images/web/forms/trip-filter.png', alt: 'Bộ lọc đơn từ', kind: 'form', marks: [[1,9.0,29.5,86.0,9.0,'Trạng thái'],[2,9.0,55.5,86.0,9.0,'Từ ngày'],[3,9.0,72.5,86.0,9.0,'Đến ngày'],[4,65.5,89.0,29.0,8.5,'Áp dụng']] },
    'form-company-edit': { src: 'assets/images/web/forms/company-edit.png', alt: 'Hộp thoại cập nhật công ty', kind: 'form', marks: [[1,20.0,17.0,74.2,7.5,'Tên công ty'],[2,20.0,26.5,74.2,22.5,'Liên hệ và địa chỉ'],[3,6.0,60.0,88.2,10.5,'Vị trí chấm công'],[4,80.2,91.8,17.0,6.0,'Cập nhật']] },
    'form-department-edit': { src: 'assets/images/web/forms/department-edit.png', alt: 'Hộp thoại cập nhật bộ phận', kind: 'form', marks: [[1,6.0,27.0,56.0,9.0,'Tên bộ phận'],[2,6.0,43.0,87.5,9.5,'Trạng thái'],[3,76.5,72.0,17.0,9.0,'Dán mã'],[4,74.5,90.5,22.3,6.5,'Lưu thay đổi']] },
    'form-department-delete': { src: 'assets/images/web/forms/department-delete.png', alt: 'Hộp thoại xác nhận xóa bộ phận', kind: 'form', marks: [[1,5.0,48.5,89.5,11.0,'Nhập tên hoặc mã xác nhận'],[2,83.0,79.0,12.2,12.0,'Xóa sau khi đối chiếu']] },
    'form-admin-create': { src: 'assets/images/web/forms/admin-user-create.png', alt: 'Hộp thoại thêm phó giám đốc', kind: 'form', marks: [[1,5.0,18.2,86.5,6.6,'Phòng ban phụ trách'],[2,5.0,34.0,42.5,6.5,'Họ và tên'],[3,5.0,45.5,42.5,6.5,'Email'],[4,88.0,91.0,9.5,5.8,'Tạo mới']] },
    'form-admin-promote': { src: 'assets/images/web/forms/admin-user-promote.png', alt: 'Hộp thoại nâng nhân viên lên phó giám đốc', kind: 'form', marks: [[1,6.0,34.0,88.0,9.0,'Lọc theo phòng ban'],[2,6.0,53.0,88.0,9.0,'Chọn nhân viên'],[3,6.0,72.0,88.0,9.0,'Phòng ban phụ trách'],[4,62.5,85.5,33.0,9.3,'Nâng lên phó giám đốc']] },
    'form-split-create': { src: 'assets/images/web/forms/split-create.png', alt: 'Hộp thoại phân ca gãy hàng loạt', kind: 'form', marks: [[1,5.0,13.5,90.0,46.5,'Chọn ngày trên lịch'],[2,6.8,72.5,86.4,8.0,'Chọn phòng ban'],[3,6.8,83.5,86.4,7.5,'Chọn nhân viên'],[4,73.0,91.5,23.2,5.7,'Chọn nhân viên & ngày']] },
    'form-dashboard-filter': { src: 'assets/images/web/forms/dashboard-filter.png', alt: 'Bộ lọc thống kê', kind: 'form', marks: [[1,6,34,90,13,'Chọn phạm vi'],[2,6,67,90,13,'Chọn thời gian'],[3,78,86,20,11,'Áp dụng']] },
    'form-admin-filter': { src: 'assets/images/web/forms/admin-user-filter.png', alt: 'Bộ lọc tài khoản quản trị', kind: 'form', marks: [[1,8.5,54.5,86.0,14.5,'Trạng thái hoạt động'],[2,65.5,82.5,29.0,13.5,'Áp dụng']] },
    'form-staff-edit': { src: 'assets/images/web/forms/staff-edit.png', alt: 'Hộp thoại sửa nhân viên', kind: 'form', marks: [[1,3.0,11.0,90.0,6.0,'Chọn nhóm thông tin'],[2,25.0,31.0,70.5,7.5,'Họ và tên'],[3,25.0,42.0,70.5,7.8,'Email và mã'],[4,79.0,92.2,18.0,5.3,'Lưu thay đổi']] },
    'form-location-detail': { src: 'assets/images/web/forms/location-detail.png', alt: 'Chi tiết địa điểm chấm công', kind: 'form', marks: [[1,4,20,92,28,'Tên, bán kính và tọa độ'],[2,35,40,25,8,'Mở Google Maps'],[3,85,87,11,9,'Đóng']] },
    'form-holiday-edit': { src: 'assets/images/web/forms/holiday-edit.png', alt: 'Hộp thoại cập nhật ngày lễ', kind: 'form', marks: [[1,5.0,12.5,90.0,46.5,'Chọn lại các ngày'],[2,5.0,78.5,90.0,9.0,'Tên ngày lễ'],[3,83.0,91.5,13.8,5.3,'Cập nhật']] },
    'form-holiday-delete': { src: 'assets/images/web/forms/holiday-delete.png', alt: 'Xác nhận xóa ngày lễ', kind: 'form', marks: [[1,5.0,47.5,89.5,15.5,'Nhập tên ngày lễ'],[2,83.2,78.5,12.3,13.0,'Xóa']] },
    'form-device-delete': { src: 'assets/images/web/forms/device-delete.png', alt: 'Xác nhận xóa thiết bị', kind: 'form', marks: [[1,5.0,49.5,89.5,14.0,'Nhập tên thiết bị'],[2,83.2,78.5,12.3,13.0,'Xóa']] },
    'form-time-detail': { src: 'assets/images/web/forms/time-detail.png', alt: 'Chi tiết đơn chấm công bổ sung', kind: 'form', marks: [[1,6.8,18.0,86.4,14.0,'Lý do xin bù'],[2,6.8,46.5,86.4,8.0,'Thời gian xin bù'],[3,3.5,60.5,93.0,36.5,'Tiến trình duyệt']] },
    'mob-login': { src: 'assets/images/mobile/login.png', alt: 'Màn đăng nhập VFaceIn Mobile', kind: 'phone', marks: [[1,8.1,37.0,83.7,4.9,'Nhập tài khoản/email'],[2,8.1,47.1,83.7,5.6,'Nhập mật khẩu'],[3,8.1,54.6,83.7,8.9,'Địa chỉ máy chủ (host), quét QR'],[4,8.1,70.1,68.4,5.6,'Đăng nhập'],[5,79.6,70.1,12.2,5.6,'Đăng nhập bằng khuôn mặt']] },
    'mob-login-quick': { src: 'assets/images/mobile/login-quick.png', alt: 'Màn đăng nhập nhanh của tài khoản vừa dùng', kind: 'phone', marks: [[1,8.1,47.1,83.7,5.6,'Nhập mật khẩu'],[2,7.1,57.9,23.4,3.8,'Tài khoản khác'],[3,66.9,57.9,26.0,3.8,'Quên mật khẩu?'],[4,8.1,63.5,68.4,5.6,'Đăng nhập'],[5,79.6,63.5,12.2,5.6,'Đăng nhập bằng khuôn mặt']] },
    'mob-forgot': { src: 'assets/images/mobile/forgot-password.png', alt: 'Màn quên mật khẩu', kind: 'phone', marks: [[1,4.1,22.4,91.9,4.9,'Nhập email'],[2,4.1,32.0,91.9,5.6,'HomeServer'],[3,4.1,83.8,91.9,5.6,'Tiếp tục']] },
    'mob-logout': { src: 'assets/images/mobile/logout-confirm.png', alt: 'Hộp thoại xác nhận đăng xuất', kind: 'phone', marks: [[1,6.1,87.1,42.2,6.1,'Ở lại'],[2,51.4,87.1,42.2,6.1,'Đồng ý']] },
    'mob-home': { src: 'assets/images/mobile/home.png', alt: 'Trang chủ VFaceIn Mobile', kind: 'phone', marks: [[1,52.9,7.9,18.3,5.2,'Chuỗi chấm công đúng giờ'],[2,73.5,8.1,10.2,4.7,'Thông báo'],[3,23.2,29.6,53.7,24.9,'Check In'],[4,24.2,55.4,51.7,4.8,'Chấm công bằng QR'],[5,0.0,69.7,100.0,8.2,'Giờ vào, giờ ra, tổng giờ'],[6,2.0,79.1,95.9,9.6,'Tạo đơn nhanh'],[7,0.0,89.6,100.0,6.3,'Thanh tab']] },
    'mob-checkin': { src: 'assets/images/mobile/check-in-face.png', alt: 'Màn chấm công bằng khuôn mặt', kind: 'phone', marks: [[1,11.7,21.4,76.8,35.9,'Khung nhận diện khuôn mặt'],[2,15.3,62.9,69.7,3.5,'Người chấm công'],[3,17.8,73.5,64.6,5.9,'Trạng thái vùng chấm công'],[4,42.2,83.9,15.3,7.0,'Đóng']] },
    'mob-qr': { src: 'assets/images/mobile/check-in-qr.png', alt: 'Màn quét mã QR chấm công', kind: 'phone', marks: [[1,1.0,7.4,12.2,5.6,'Quay lại'],[2,87.8,7.4,12.2,5.6,'Đổi camera'],[3,33.8,80.3,31.8,5.6,'Tải ảnh QR']] },
    'mob-streak': { src: 'assets/images/mobile/streak.png', alt: 'Chuỗi chấm công đúng giờ', kind: 'phone', marks: [[1,6.1,70.4,87.8,6.8,'Số ngày đúng giờ liên tiếp'],[2,6.1,78.4,87.8,3.3,'Mốc tiếp theo'],[3,6.1,87.1,87.8,6.1,'Đóng']] },
    'mob-requests': { src: 'assets/images/mobile/requests.png', alt: 'Tab Đơn từ của nhân viên', kind: 'phone', marks: [[1,4.1,20.7,91.9,41.3,'Đơn của tôi'],[2,78.4,16.3,17.3,3.8,'Lịch sử'],[3,65.6,81.0,30.0,6.6,'Tạo đơn']] },
    'mob-create-menu': { src: 'assets/images/mobile/request-types.png', alt: 'Chọn loại đơn cần gửi', kind: 'phone', marks: [[1,4.1,56.8,91.9,8.0,'Nghỉ phép'],[2,4.1,64.9,91.9,8.0,'Chấm công bổ sung'],[3,4.1,73.0,91.9,8.0,'Công tác'],[4,4.1,81.1,91.9,8.0,'Đăng ký remote'],[5,4.1,89.2,91.9,8.0,'Tăng ca']] },
    'mob-form-leave': { src: 'assets/images/mobile/form-leave.png', alt: 'Form tạo đơn nghỉ phép', kind: 'phone', marks: [[1,3.1,11.7,43.3,3.5,'Quỹ phép còn lại'],[2,8.4,22.3,83.2,5.2,'Hình thức nghỉ'],[3,8.4,35.4,83.2,5.2,'Ngày nghỉ'],[4,8.4,48.6,83.2,20.9,'Lý do nghỉ và gợi ý'],[5,8.4,72.3,83.2,14.6,'Người duyệt, đồng nghiệp cần báo'],[6,4.1,88.0,91.9,6.1,'Gửi đơn']] },
    'mob-form-timetrack': { src: 'assets/images/mobile/form-time-track.png', alt: 'Form chấm công bổ sung', kind: 'phone', marks: [[1,8.4,26.3,83.2,5.2,'Ngày chấm công'],[2,8.4,40.8,78.6,5.2,'Giờ vào, giờ ra hoặc Khác'],[3,8.4,55.4,83.2,17.1,'Lý do và gợi ý'],[4,4.1,75.9,91.9,8.7,'Người duyệt'],[5,4.1,88.0,91.9,6.1,'Gửi yêu cầu']] },
    'mob-form-trip': { src: 'assets/images/mobile/form-business-trip.png', alt: 'Form đơn công tác', kind: 'phone', marks: [[1,8.4,21.8,83.2,5.4,'Địa điểm công tác'],[2,8.4,34.7,83.2,5.2,'Ngày công tác'],[3,8.4,47.4,83.2,23.2,'Lý do và gợi ý'],[4,8.4,73.9,83.2,12.9,'Người duyệt, đồng nghiệp cần báo'],[5,4.1,88.0,91.9,6.1,'Gửi yêu cầu']] },
    'mob-form-remote': { src: 'assets/images/mobile/form-remote.png', alt: 'Form đăng ký làm việc từ xa', kind: 'phone', marks: [[1,9.4,25.5,81.2,5.2,'Ngày làm việc từ xa'],[2,9.4,41.4,81.2,7.3,'Địa điểm làm việc'],[3,9.4,59.5,81.2,25.8,'Lý do và gợi ý'],[4,4.1,88.0,91.9,6.1,'Gửi đơn đăng ký']] },
    'mob-form-ot': { src: 'assets/images/mobile/form-overtime.png', alt: 'Form đơn tăng ca', kind: 'phone', marks: [[1,8.4,22.8,83.2,5.2,'Ngày tăng ca'],[2,8.4,37.3,83.0,8.0,'Giờ bắt đầu, giờ kết thúc'],[3,8.4,46.7,83.2,5.2,'Tổng thời gian tăng ca'],[4,8.4,61.3,83.2,23.2,'Lý do và gợi ý'],[5,4.1,88.0,91.9,6.1,'Gửi yêu cầu']] },
    'mob-request-detail': { src: 'assets/images/mobile/request-detail.png', alt: 'Chi tiết một đơn đã gửi', kind: 'phone', marks: [[1,75.3,62.2,20.4,3.8,'Trạng thái'],[2,4.1,66.4,91.9,4.0,'Thời gian'],[3,7.1,72.3,86.5,17.6,'Lý do, người duyệt, thời điểm gửi'],[4,4.1,92.5,91.9,4.7,'Đóng']] },
    'mob-request-history': { src: 'assets/images/mobile/request-history.png', alt: 'Lịch sử đơn có bộ lọc', kind: 'phone', marks: [[1,4.1,14.4,95.7,4.7,'Lọc theo trạng thái'],[2,4.1,20.1,95.7,4.7,'Lọc theo loại đơn'],[3,4.1,29.3,91.9,69.2,'Danh sách đơn']] },
    'mob-discard': { src: 'assets/images/mobile/request-discard.png', alt: 'Hộp thoại khi đóng form đang nhập', kind: 'phone', marks: [[1,12.2,52.8,75.6,5.6,'Bỏ đơn'],[2,12.2,59.9,75.6,5.6,'Tiếp tục nhập']] },
    'mob-history': { src: 'assets/images/mobile/history.png', alt: 'Tab Lịch sử chấm công', kind: 'phone', marks: [[1,4.1,8.6,91.9,5.6,'Tháng và nút chuyển tháng'],[2,4.1,16.4,91.9,16.0,'Công thực tế / công chuẩn'],[3,4.1,33.1,91.9,7.0,'Bất thường, ngày nghỉ, công tác'],[4,4.1,43.2,91.9,14.3,'Cần xử lý'],[5,4.1,58.9,91.9,15.5,'Lịch tuần, Xem cả tháng'],[6,4.1,75.6,91.9,13.8,'Lọc và danh sách ngày']] },
    'mob-history-day': { src: 'assets/images/mobile/history-day.png', alt: 'Chi tiết chấm công của một ngày', kind: 'phone', marks: [[1,7.1,82.2,63.6,4.2,'Ngày và trạng thái'],[2,7.1,86.6,73.8,6.6,'Giờ vào, giờ ra, tổng giờ']] },
    'mob-noti': { src: 'assets/images/mobile/notifications.png', alt: 'Thông báo chấm công', kind: 'phone', marks: [[1,0.0,13.5,100.0,4.1,'Tab Chấm công, Hoạt động, Khác'],[2,88.8,8.3,8.1,3.8,'Đánh dấu đã đọc'],[3,17.8,18.8,80.4,22.3,'Lượt chấm công theo ngày']] },
    'mob-noti-activity': { src: 'assets/images/mobile/notifications-activity.png', alt: 'Thông báo hoạt động đơn từ', kind: 'phone', marks: [[1,33.3,13.5,33.3,4.1,'Tab Hoạt động'],[2,18.1,18.7,80.4,10.3,'Kết quả duyệt đơn']] },
    'mob-settings': { src: 'assets/images/mobile/settings.png', alt: 'Tab Cài đặt', kind: 'phone', marks: [[1,50.9,11.6,9.4,4.3,'Đổi ảnh đại diện'],[2,0.0,28.8,100.0,6.6,'Ngôn ngữ'],[3,0.0,40.0,100.0,6.6,'Hồ sơ cá nhân'],[4,0.0,46.6,100.0,6.6,'Thay đổi mật khẩu'],[5,0.0,54.2,100.0,8.5,'Cải thiện nhận diện khuôn mặt'],[6,0.0,63.5,100.0,6.6,'Đăng nhập bằng sinh trắc học']] },
    'mob-password': { src: 'assets/images/mobile/change-password.png', alt: 'Màn thay đổi mật khẩu', kind: 'phone', marks: [[1,4.1,15.4,91.9,8.0,'Mật khẩu hiện tại'],[2,4.1,25.2,91.9,12.9,'Quy tắc mật khẩu mới'],[3,4.1,40.4,91.9,17.8,'Mật khẩu mới và xác nhận'],[4,4.1,87.8,91.9,6.3,'Thay đổi']] },
    'mob-face-improve': { src: 'assets/images/mobile/face-improve.png', alt: 'Màn cải thiện nhận diện khuôn mặt', kind: 'phone', marks: [[1,11.7,13.0,76.8,34.6,'Khung camera'],[2,7.1,64.3,86.0,10.1,'Ô ảnh bổ sung, tối đa 3'],[3,13.2,86.0,13.2,6.1,'Huỷ'],[4,43.3,86.0,13.2,6.1,'Chụp'],[5,73.5,86.0,13.2,6.1,'Lưu']] },
    'mob-mgr-dept': { src: 'assets/images/mobile/manager-department.png', alt: 'Tab Phòng ban của Trưởng phòng', kind: 'phone', marks: [[1,4.1,7.9,91.9,6.6,'Phòng ban đang xem'],[2,5.1,15.8,89.6,4.7,'Hôm nay, Kỳ báo cáo'],[3,4.1,22.9,95.7,5.2,'Danh sách, thêm nhân viên'],[4,4.1,34.3,91.9,21.8,'Tổng hợp trạng thái'],[5,76.3,59.3,19.3,5.2,'Xem tất cả'],[6,4.3,65.7,91.3,23.8,'Nhân viên cần xử lý']] },
    'mob-mgr-period': { src: 'assets/images/mobile/manager-period.png', alt: 'Kỳ báo cáo của phòng ban', kind: 'phone', marks: [[1,4.1,29.9,91.9,6.1,'Bộ lọc kỳ báo cáo'],[2,76.3,38.8,19.3,5.2,'Xem tất cả'],[3,4.3,47.5,91.3,41.9,'Nhân viên có vấn đề chấm công']] },
    'mob-mgr-filter': { src: 'assets/images/mobile/manager-period-filter.png', alt: 'Bộ lọc kỳ báo cáo', kind: 'phone', marks: [[1,4.1,46.7,77.4,10.3,'Khoảng thời gian nhanh'],[2,4.1,58.5,91.9,7.0,'Từ ngày, đến ngày'],[3,4.1,67.4,91.9,9.4,'Phòng ban'],[4,4.1,79.6,91.9,6.1,'Áp dụng'],[5,4.1,87.1,91.9,6.1,'Đặt lại']] },
    'mob-mgr-staff': { src: 'assets/images/mobile/staff-list.png', alt: 'Danh sách nhân viên', kind: 'phone', marks: [[1,4.1,14.4,65.1,4.7,'Ô tìm kiếm'],[2,70.2,14.4,25.7,4.7,'Tìm kiếm'],[3,4.1,22.9,91.9,75.1,'Thẻ nhân viên và vai trò']] },
    'mob-mgr-staff-detail': { src: 'assets/images/mobile/staff-detail.png', alt: 'Chi tiết nhân viên', kind: 'phone', marks: [[1,87.8,7.4,12.2,5.6,'Sửa thông tin'],[2,9.2,47.5,81.7,29.9,'Thông tin cá nhân'],[3,9.2,84.5,81.7,13.1,'Công việc']] },
    'mob-mgr-staff-add': { src: 'assets/images/mobile/staff-add.png', alt: 'Form thêm nhân viên mới', kind: 'phone', marks: [[1,4.1,15.4,91.9,34.0,'Vai trò, mã nhân viên, phòng ban'],[2,4.1,51.2,91.9,48.1,'Thông tin cá nhân']] },
    'mob-mgr-requests': { src: 'assets/images/mobile/approver-requests.png', alt: 'Tab Đơn từ của người duyệt', kind: 'phone', marks: [[1,4.1,16.3,91.9,34.3,'Cần bạn duyệt'],[2,32.6,43.2,34.6,4.0,'Xem đơn đã xử lý'],[3,4.1,53.4,91.9,36.0,'Đơn của tôi'],[4,65.6,81.0,30.0,6.6,'Tạo đơn']] },
    'mob-mgr-processed': { src: 'assets/images/mobile/approver-processed.png', alt: 'Danh sách đơn đã xử lý', kind: 'phone', marks: [[1,4.1,14.4,79.4,4.7,'Lọc theo trạng thái'],[2,4.1,20.1,95.7,4.7,'Lọc theo loại đơn'],[3,4.1,29.3,91.9,69.2,'Đơn của nhân viên']] },
    'mob-mgr-processed-detail': { src: 'assets/images/mobile/approver-request-detail.png', alt: 'Chi tiết đơn người duyệt xem', kind: 'phone', marks: [[1,7.1,66.7,53.4,5.4,'Người gửi'],[2,7.1,72.5,53.4,5.4,'Lý do'],[3,7.1,78.4,53.4,11.3,'Người duyệt, thời điểm gửi']] },
    'mob-admin-company': { src: 'assets/images/mobile/admin-company.png', alt: 'Tab Công ty của Quản trị viên', kind: 'phone', marks: [[1,4.1,7.9,91.9,6.6,'Mở chi tiết công ty'],[2,5.1,15.8,89.6,4.7,'Hôm nay, Kỳ báo cáo'],[3,4.1,22.9,95.7,5.2,'Danh sách, thêm nhân viên'],[4,4.1,34.3,91.9,21.8,'Tổng hợp trạng thái toàn công ty'],[5,4.3,65.7,91.3,23.8,'Nhân viên cần xử lý']] },
    'mob-admin-info': { src: 'assets/images/mobile/admin-company-info.png', alt: 'Chi tiết công ty', kind: 'phone', marks: [[1,88.8,7.7,10.2,4.7,'Sửa'],[2,4.1,12.7,91.9,20.0,'Thông tin chung'],[3,4.1,35.2,91.9,21.8,'Vị trí địa lý'],[4,4.1,61.6,91.9,37.8,'Quy định chung']] },
    'mob-admin-edit': { src: 'assets/images/mobile/admin-company-edit.png', alt: 'Form sửa thông tin công ty', kind: 'phone', marks: [[1,4.1,29.3,91.9,41.8,'Thông tin chung'],[2,4.1,73.5,91.9,12.2,'Chạm để đổi vị trí'],[3,4.1,88.0,91.9,12.0,'Quy định chung']] },
    'mob-admin-filter': { src: 'assets/images/mobile/admin-period-filter.png', alt: 'Bộ lọc kỳ báo cáo toàn công ty', kind: 'phone', marks: [[1,4.1,9.4,91.9,13.8,'Khoảng thời gian'],[2,4.1,24.2,91.9,7.5,'Từ ngày, đến ngày'],[3,4.1,33.1,91.9,59.4,'Chọn phòng ban']] },
    'web-hdsd-entry': { src: 'assets/images/web/hdsd-entry.png', alt: 'Trang chủ Web Portal với mục Hướng dẫn', marks: [[1,40.8,2.2,7.2,5.6,'Chọn Hướng dẫn để mở trang cài đặt Mobile'],[2,74.3,2.2,7.2,5.6,'Đăng nhập Web Portal']] },
    'web-hdsd-host': { src: 'assets/images/web/hdsd-host.png', alt: 'Trang Hướng dẫn cài đặt và lấy địa chỉ máy chủ (/hdsd)', marks: [[1,31.2,28.8,31.4,15.6,'Quét QR hoặc mở cửa hàng để tải app'],[2,29.3,48.4,62.5,18.2,'Mở ứng dụng và cho phép camera'],[3,31.4,79.6,14.2,15.4,'Mã QR kết nối máy chủ công ty'],[4,47.0,84.4,42.8,4.9,'Địa chỉ máy chủ (Host) và nút Sao chép']] }
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function button(label, iconName) {
    const icon = icons[iconName] || icons.click;
    return '<span class="manual-button" role="img" aria-label="Nút ' + escapeHTML(label) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon + '</svg><span>' + escapeHTML(label) + '</span></span>';
  }

  const openGroups = new Set();
  // Phiên bản đã đối chiếu khi viết hướng dẫn; cập nhật cùng lúc với docs/whats-new.md.
  const versions = { web: 'v0.33.0', mobile: 'v1.2.10+105', checked: '03/12/2026' };

  // ---------- Tìm kiếm không phân biệt dấu ----------
  // Thay plugin search của Docsify (chỉ khớp đúng dấu): gõ "cham cong" vẫn ra "Chấm công".
  // Chỉ mục dựng một lần từ các trang trong _sidebar.md, chia theo tiêu đề để dẫn thẳng tới mục.
  const fold = text => String(text).normalize('NFC').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  // Cùng quy tắc slug với Docsify 4 để link ?id= trỏ đúng tiêu đề.
  const slugify = text => text.trim().replace(/[A-Z]+/g, s => s.toLowerCase()).replace(/<[^>]+>/g, '')
    .replace(/[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
    .replace(/\s/g, '-').replace(/-+/g, '-').replace(/^(\d)/, '_$1');
  const plain = md => md
    .replace(/\[\[btn:([^|\]]+)(?:\|[^\]]+)?\]\]/g, '$1').replace(/\[\[fig:[^\]]+\]\]/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#|]/g, ' ').replace(/^\s*-{3,}\s*$/gm, ' ').replace(/\s+/g, ' ').trim();
  let searchIndex = null;
  function buildIndex() {
    if (searchIndex) return searchIndex;
    const base = new URL('./', document.baseURI).href;
    const opts = { cache: 'no-cache' };
    searchIndex = fetch(base + '_sidebar.md', opts).then(r => r.text()).then(sidebar => {
      const routes = [...new Set((sidebar.match(/\]\((\/docs\/[^)\s]+\.md)\)/g) || []).map(m => m.slice(2, -1)))];
      // Tải tối đa 6 trang cùng lúc, thử lại một lần: máy chủ tĩnh nhỏ (python http.server) rớt kết nối khi bị gọi dồn.
      const load = route => fetch(base + route.slice(1), opts).then(r => r.ok ? r.text() : '')
        .catch(() => fetch(base + route.slice(1), opts).then(r => r.ok ? r.text() : ''));
      const texts = new Array(routes.length);
      let next = 0;
      const worker = () => next < routes.length ? (i => load(routes[i]).catch(() => '').then(t => { texts[i] = t; return worker(); }))(next++) : Promise.resolve();
      return Promise.all(Array.from({ length: 6 }, worker)).then(() => routes.map((route, i) => {
        const md = texts[i] || '';
        const sections = [];
        const seen = {};
        let page = route, current = null;
        const start = (heading, id) => { current = { route, heading, id, raw: '' }; sections.push(current); };
        md.replace(/\r/g, '').split('\n').forEach(line => {
          const h = /^(#{1,3})\s+(.+?)\s*#*$/.exec(line);
          if (!h) { if (!current) start('', ''); current.raw += '\n' + line; return; }
          const title = plain(h[2]);
          if (h[1] === '#') { page = title; start('', ''); return; }
          let id = slugify(title);
          seen[id] = (seen[id] || 0) + 1;
          if (seen[id] > 1) id += '-' + (seen[id] - 1);
          start(title, id);
        });
        sections.forEach(s => {
          s.page = page;
          s.text = plain(s.raw);
          s.f = { head: fold(s.heading), page: fold(page), text: fold(s.text) };
          s.l = { head: s.heading.normalize('NFC').toLowerCase(), page: page.normalize('NFC').toLowerCase(), text: s.text.normalize('NFC').toLowerCase() };
          s.text = s.text.normalize('NFC');
        });
        return sections;
      })).then(lists => [].concat(...lists));
    }).catch(() => { searchIndex = null; return []; });
    return searchIndex;
  }
  // Vị trí từ khớp ở đầu một từ (tránh "c" khớp giữa "tổng"), -1 nếu không có.
  const isWordChar = ch => !!ch && /[a-z0-9\u00c0-\u024f\u1e00-\u1eff]/i.test(ch);
  function findWord(hay, w, from) {
    // Từ ngắn (1–2 ký tự) phải khớp trọn từ: "bi" không khớp "biểu"; từ dài hơn khớp phần đầu để gõ dở vẫn ra.
    const whole = w.length < 3;
    let i = hay.indexOf(w, from || 0);
    while (i >= 0 && (isWordChar(hay[i - 1]) || (whole && isWordChar(hay[i + w.length])))) i = hay.indexOf(w, i + 1);
    return i;
  }
  // Đoạn trích quanh từ khớp; fold() giữ nguyên độ dài chuỗi tiếng Việt (NFC) nên vị trí dùng chung được.
  function snippet(section, words, key) {
    const text = section.text, hay = section[key].text;
    let at = -1;
    words.forEach(w => { const i = findWord(hay, w); if (i >= 0 && (at < 0 || i < at)) at = i; });
    let start = Math.max(0, at - 50), end = Math.min(text.length, Math.max(at, 0) + 130);
    // Cắt ở ranh giới từ để không ra "chấm c …".
    if (start > 0) { const sp = text.indexOf(' ', start); start = sp >= 0 && sp < (at < 0 ? end : at) ? sp + 1 : start; }
    if (end < text.length) { const sp = text.lastIndexOf(' ', end); if (sp > Math.max(at, start)) end = sp; }
    const marks = [];
    words.forEach(w => { let i = findWord(hay, w, start); while (i >= 0 && i < end) { marks.push([i, i + w.length]); i = findWord(hay, w, i + w.length); } });
    let out = '', last = start;
    marks.sort((a, b) => a[0] - b[0]).forEach(([a, b]) => {
      if (a < last) return;
      out += escapeHTML(text.slice(last, a)) + '<mark>' + escapeHTML(text.slice(a, Math.min(b, end))) + '</mark>';
      last = Math.min(b, end);
    });
    out += escapeHTML(text.slice(last, end));
    return (start > 0 ? '… ' : '') + out + (end < text.length ? ' …' : '');
  }
  function runSearch(query, panel, sidebar) {
    const raw = query.normalize('NFC').toLowerCase().trim();
    // Gõ có dấu thì khớp đúng dấu ("chấm" không ra "chạm"); gõ không dấu thì bỏ dấu cả hai phía.
    const key = fold(raw) === raw ? 'f' : 'l';
    const words = (key === 'f' ? fold(raw) : raw).split(/\s+/).filter(Boolean);
    const phrase = words.join(' ');
    sidebar.classList.toggle('is-searching', words.length > 0);
    if (!words.length) { panel.innerHTML = ''; panel.classList.remove('show'); return; }
    buildIndex().then(index => {
      const hits = index.map(s => {
        const f = s[key];
        const has = (field, w) => findWord(field, w) >= 0;
        if (!words.every(w => has(f.head, w) || has(f.page, w) || has(f.text, w))) return null;
        let score = 0;
        words.forEach(w => { if (has(f.head, w)) score += 6; if (has(f.page, w)) score += 3; if (has(f.text, w)) score += 1; });
        // Ưu tiên cụm từ đứng liền nhau và trang có tên khớp (kết quả trang đứng trước các mục con).
        if (words.length > 1) { if (has(f.head, phrase)) score += 20; if (has(f.page, phrase)) score += 12; if (has(f.text, phrase)) score += 4; }
        if (!s.heading && words.every(w => has(f.page, w))) score += 15 + (f.page === phrase ? 40 : 0);
        return { s, score };
      }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 15);
      panel.classList.add('show');
      if (!hits.length) { panel.innerHTML = '<p class="empty">Không tìm thấy hướng dẫn phù hợp.</p>'; return; }
      panel.innerHTML = hits.map(({ s }) => {
        const href = '#' + s.route.replace(/\.md$/, '') + (s.id ? '?id=' + encodeURIComponent(s.id) : '');
        const title = escapeHTML(s.page) + (s.heading ? ' <span>› ' + escapeHTML(s.heading) + '</span>' : '');
        return '<div class="matching-post"><a href="' + href + '"><h2>' + title + '</h2><p>' + snippet(s, words, key) + '</p></a></div>';
      }).join('');
    });
  }

  // Xem ảnh lớn kèm số khung đánh dấu (khung dùng tỉ lệ % nên co giãn theo ảnh).
  function openLightbox(stage, opener) {
    const img = stage.querySelector('img');
    const ratio = img && img.naturalWidth ? img.naturalWidth / img.naturalHeight : 1;
    const overlay = document.createElement('div');
    overlay.className = 'manual-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', img ? img.alt : 'Ảnh phóng to');
    const big = stage.cloneNode(true);
    big.style.setProperty('--ar', ratio);
    big.querySelectorAll('button').forEach(b => { b.tabIndex = -1; b.classList.remove('is-active', 'is-hover'); });
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'manual-lightbox-close';
    close.setAttribute('aria-label', 'Đóng ảnh phóng to');
    close.textContent = '×';
    overlay.append(big, close);
    const shut = () => {
      if (!overlay.isConnected) return;
      window.removeEventListener('hashchange', shut);
      overlay.remove();
      document.removeEventListener('keydown', onKey, true);
      document.documentElement.classList.remove('lightbox-open');
      if (opener && opener.isConnected) opener.focus();
    };
    const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); shut(); } else if (e.key === 'Tab') { e.preventDefault(); close.focus(); } };
    overlay.addEventListener('click', e => { if (!big.contains(e.target) || e.target === close) shut(); });
    close.addEventListener('click', shut);
    document.addEventListener('keydown', onKey, true);
    // Chuyển trang (Back, bấm menu) thì đóng ảnh phóng to, tránh lớp phủ bị kẹt trên trang mới.
    window.addEventListener('hashchange', shut, { once: true });
    document.documentElement.classList.add('lightbox-open');
    document.body.appendChild(overlay);
    close.focus();
  }
  window.manualGuide = {
    figures,
    // Ô tìm kiếm đặt đầu sidebar, giữ các class của plugin search cũ để dùng lại CSS.
    mountSearch() {
      const sidebar = document.querySelector('.sidebar');
      if (!sidebar || sidebar.querySelector('.search')) return;
      const box = document.createElement('div');
      box.className = 'search';
      box.setAttribute('role', 'search');
      box.innerHTML = '<div class="input-wrap"><input type="search" id="manual-search" name="q" placeholder="Tìm chức năng hoặc thao tác..." aria-label="Tìm kiếm hướng dẫn (gõ có dấu hoặc không dấu)" autocomplete="off"></div><div class="results-panel" aria-live="polite"></div>';
      sidebar.insertBefore(box, sidebar.firstChild);
      const input = box.querySelector('input'), panel = box.querySelector('.results-panel');
      let timer = 0;
      input.addEventListener('focus', () => buildIndex(), { once: true });
      input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => runSearch(input.value, panel, sidebar), 120); });
      input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { input.value = ''; runSearch('', panel, sidebar); }
        if (e.key === 'Enter') { const first = panel.querySelector('a'); if (first) first.click(); }
      });
      panel.addEventListener('click', e => {
        if (!e.target.closest('a')) return;
        input.value = '';
        runSearch('', panel, sidebar);
        if (window.innerWidth <= 768) document.body.classList.remove('close');
      });
    },
    // Gắn nhãn phiên bản vào dòng "Đường dẫn · Vai trò" đầu trang.
    decorateLead() {
      const lead = document.querySelector('.markdown-section h1 + p');
      if (!lead || lead.querySelector('.manual-meta')) return;
      const route = decodeURIComponent(location.hash);
      const label = route.includes('/docs/web/') ? 'Web ' + versions.web : route.includes('/docs/mobile/') ? 'Mobile ' + versions.mobile : '';
      if (!label || lead.textContent.includes(label.split(' ')[1])) return;
      const meta = document.createElement('span');
      meta.className = 'manual-meta';
      meta.innerHTML = '<span class="manual-meta-chip">Áp dụng ' + escapeHTML(label) + '</span><span class="manual-meta-date">Đối chiếu ' + escapeHTML(versions.checked) + '</span>';
      lead.appendChild(meta);
    },
    beforeEach(markdown) {
      return markdown
        .replace(/\[\[btn:([^|\]]+)(?:\|([^\]]+))?\]\]/g, (_, label, icon) => button(label.trim(), icon && icon.trim()))
        .replace(/\[\[fig:([a-z0-9-]+)\]\]/g, (_, key) => '<div class="manual-figure" data-guide-figure="' + key + '"></div>')
        .replace(/\*\*([^*\n]+)\*\*/g, (whole, label) => Object.prototype.hasOwnProperty.call(knownButtons, label) ? button(label, knownButtons[label]) : whole);
    },
    // Docsify chuyển class "active" sang mục con (đang ẩn) khi cuộn, làm mất highlight
    // của trang hiện tại, nên tự đánh dấu mục sidebar theo đường dẫn trang.
    markCurrent() {
      const norm = href => decodeURIComponent((href || '').replace(/^#/, '').split('?')[0]).replace(/\.md$/, '').replace(/\/$/, '') || '/';
      const current = norm(location.hash) === '/' ? '/docs/overview' : norm(location.hash);
      document.querySelectorAll('.sidebar-nav li.is-current').forEach(li => li.classList.remove('is-current'));
      document.querySelectorAll('.sidebar-nav > ul > li > ul > li > a[href]').forEach(a => {
        if (norm(a.getAttribute('href')) === current) a.parentNode.classList.add('is-current');
      });
    },
    // Nhóm sidebar thu gọn được; nhóm chứa trang hiện tại luôn tự mở.
    // Trạng thái mở/đóng giữ trong openGroups vì Docsify dựng lại sidebar sau mỗi lần chuyển trang.
    syncGroups() {
      const groups = document.querySelectorAll('.sidebar-nav > ul > li');
      groups.forEach(li => {
        const title = li.querySelector(':scope > strong');
        if (!title) return;
        const name = title.textContent.trim();
        if (li.querySelector('li.is-current')) openGroups.add(name);
        const open = openGroups.has(name);
        li.classList.add('is-group');
        li.classList.toggle('is-collapsed', !open);
        title.setAttribute('role', 'button');
        title.setAttribute('tabindex', '0');
        title.setAttribute('aria-expanded', String(open));
      });
    },
    toggleGroup(title) {
      const li = title.parentNode, name = title.textContent.trim();
      const open = li.classList.contains('is-collapsed');
      if (open) openGroups.add(name); else openGroups.delete(name);
      li.classList.toggle('is-collapsed', !open);
      title.setAttribute('aria-expanded', String(open));
    },
    render() {
      this.markCurrent();
      this.syncGroups();
      this.decorateLead();
      this.revealCurrent();
      document.querySelectorAll('[data-guide-figure]').forEach(container => {
        const key = container.getAttribute('data-guide-figure');
        const data = figures[key];
        if (!data) { container.textContent = 'Không tìm thấy ảnh hướng dẫn: ' + key; return; }
        const figure = document.createElement('figure');
        figure.className = 'manual-figure-content' + (data.kind === 'form' ? ' is-form' : '') + (data.kind === 'phone' ? ' is-phone' : '');
        const stage = document.createElement('div');
        stage.className = 'manual-figure-stage';
        const img = document.createElement('img');
        img.src = new URL('./' + data.src + (window.MANUAL_BUILD ? '?v=' + window.MANUAL_BUILD : ''), document.baseURI).href;
        img.alt = data.alt;
        img.loading = 'lazy';
        stage.appendChild(img);
        const list = document.createElement('ol');
        list.className = 'manual-figure-legend';
        data.marks.forEach(mark => {
          // Phần tử thứ 7 (tuỳ chọn) đặt huy hiệu số ở góc khác: 'tr' trên-phải, 'bl' dưới-trái, 'br' dưới-phải.
          const [number, x, y, width, height, label, corner] = mark;
          const hotspot = document.createElement('button');
          hotspot.type = 'button';
          hotspot.className = 'manual-figure-hotspot' + (corner ? ' badge-' + corner : '');
          hotspot.style.cssText = `left:${x}%;top:${y}%;width:${width}%;height:${height}%`;
          hotspot.setAttribute('aria-label', `Bước ${number}: ${label}`);
          hotspot.innerHTML = `<span>${number}</span>`;
          const item = document.createElement('li');
          item.innerHTML = `<strong>${number}</strong> ${escapeHTML(label)}`;
          hotspot.addEventListener('click', () => {
            stage.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
            list.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
            hotspot.classList.add('is-active');
            item.classList.add('is-active');
          });
          item.addEventListener('click', () => hotspot.click());
          item.addEventListener('mouseenter', () => hotspot.classList.add('is-hover'));
          item.addEventListener('mouseleave', () => hotspot.classList.remove('is-hover'));
          stage.appendChild(hotspot);
          list.appendChild(item);
        });
        const zoom = document.createElement('button');
        zoom.type = 'button';
        zoom.className = 'manual-figure-zoom';
        zoom.setAttribute('aria-label', 'Phóng to ảnh: ' + data.alt);
        zoom.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>Phóng to';
        zoom.addEventListener('click', () => openLightbox(stage, zoom));
        img.addEventListener('click', () => openLightbox(stage, zoom));
        figure.appendChild(zoom);
        figure.appendChild(stage);
        figure.appendChild(list);
        container.replaceChildren(figure);
        const next = container.nextElementSibling;
        if (next && next.tagName === 'P' && next.children.length === 1 && next.firstElementChild.tagName === 'EM' &&
            next.textContent.trim() === next.firstElementChild.textContent.trim()) {
          const caption = document.createElement('figcaption');
          caption.className = 'manual-figure-caption';
          caption.textContent = next.textContent.trim();
          figure.insertBefore(caption, list);
          next.remove();
        }
      });
    }
  };
  window.addEventListener('hashchange', () => { window.manualGuide.markCurrent(); window.manualGuide.syncGroups(); });

  // ---------- Điều hướng trong trang ----------
  const headingId = href => { const m = /[?&]id=([^&]+)/.exec(href || ''); return m ? decodeURIComponent(m[1]) : ''; };
  const headingEl = id => id && document.querySelector('.markdown-section [id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
  Object.assign(window.manualGuide, {
    // Mở trang kèm ?id= khi ảnh phía trên chưa tải thì Docsify cuộn thiếu: tải ngay các ảnh đứng trước
    // tiêu đề đích rồi cuộn lại khi đã đủ ảnh (bỏ qua nếu người dùng đã tự cuộn).
    settleScroll() {
      const target = headingEl(headingId(location.hash));
      if (!target) return;
      const pending = [...document.querySelectorAll('.markdown-section img')].filter(img =>
        !img.complete && (img.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING));
      if (!pending.length) return;
      const started = Date.now();
      let userScrolled = false;
      const onUser = () => { userScrolled = true; };
      ['wheel', 'touchmove', 'keydown'].forEach(t => window.addEventListener(t, onUser, { once: true, passive: true }));
      pending.forEach(img => { img.loading = 'eager'; });
      const land = () => { if (!userScrolled && target.isConnected && Date.now() - started < 8000) target.scrollIntoView({ block: 'start' }); };
      Promise.all(pending.map(img => img.decode ? img.decode().catch(() => {}) : new Promise(r => { img.onload = img.onerror = r; })))
        // Docsify còn đang cuộn mượt tới vị trí cũ khoảng 1 giây, nên cuộn lại thêm một lần sau đó.
        .then(() => { requestAnimationFrame(land); setTimeout(land, 1300); });
    },
    // Đưa mục trang hiện tại vào vùng nhìn của sidebar khi nó đang khuất (ví dụ mở từ kết quả tìm kiếm).
    revealCurrent() {
      const sidebar = document.querySelector('.sidebar');
      const li = sidebar && sidebar.querySelector('li.is-current');
      if (!li || !sidebar.clientHeight) return;
      const r = li.getBoundingClientRect(), s = sidebar.getBoundingClientRect();
      if (r.top < s.top + 40 || r.top > s.bottom - 80) sidebar.scrollTop += r.top - s.top - s.height / 3;
    },
    // Đánh dấu tiêu đề đang đọc trong mục lục con theo vị trí cuộn (thay phần theo dõi của Docsify,
    // vốn không khớp được id tiếng Việt có dấu).
    spy() {
      const links = [...document.querySelectorAll('.sidebar li.is-current > ul.app-sub-sidebar a[href]')];
      if (!links.length) return;
      const ids = links.map(a => headingId(a.getAttribute('href')));
      let current = '';
      ids.forEach(id => { const h = headingEl(id); if (h && h.getBoundingClientRect().top <= 110) current = id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      links.forEach((a, i) => a.parentNode.classList.toggle('is-reading', ids[i] === current));
    }
  });
  let spyQueued = false;
  window.addEventListener('scroll', () => {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(() => { spyQueued = false; window.manualGuide.spy(); });
  }, { passive: true });
  // Bấm lại tiêu đề con đang chọn: URL không đổi nên Docsify không cuộn, tự cuộn tới tiêu đề.
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('.sidebar ul.app-sub-sidebar a[href]');
    if (!a) return;
    const id = headingId(a.getAttribute('href'));
    if (id && id === headingId(location.hash)) {
      const h = headingEl(id);
      if (h) { e.preventDefault(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  });
  const groupTitle = e => e.target.closest && e.target.closest('.sidebar-nav > ul > li.is-group > strong');
  document.addEventListener('click', e => { const t = groupTitle(e); if (t) window.manualGuide.toggleGroup(t); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = groupTitle(e); if (t) { e.preventDefault(); window.manualGuide.toggleGroup(t); }
  });
}());
