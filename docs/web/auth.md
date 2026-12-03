# Đăng nhập và đặt lại mật khẩu

**Màn:** `/login`, `/reset-password` · **Vai trò:** mọi tài khoản được cấp.

[[fig:web-login]]

*Màn đăng nhập Web; ảnh được chụp trước khi nhập thông tin tài khoản.*

## Đăng nhập

1. Mở Web Portal và nhập email vào ô **Email**.
2. Nhập mật khẩu. Dùng nút **Hiện mật khẩu** nếu cần kiểm tra ký tự vừa gõ.
3. Chọn **Đăng nhập**. Khi thành công, hệ thống mở trang `/admin`; menu sẽ theo vai trò của tài khoản.

## Quên mật khẩu

Từ màn đăng nhập, chọn **Quên mật khẩu?** để mở `/reset-password`, nhập email đăng ký và làm theo các bước xác thực hiển thị. Kiểm tra hộp thư và thư rác. Nếu không nhận được mã, liên hệ quản trị viên; đừng chia sẻ mã xác thực cho người khác.

> Luồng gửi mã và đặt lại mật khẩu chưa được thực hiện trong khảo sát Web. Tên bước tiếp theo có thể khác theo phiên bản triển khai.
