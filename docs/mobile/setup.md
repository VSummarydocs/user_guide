# Cài đặt và đăng nhập ứng dụng di động

**Màn:** Trang `/hdsd` trên Web Portal · Đăng nhập · Quên mật khẩu · Đăng xuất · **Vai trò:** Nhân viên, Trưởng phòng, Quản trị viên.

## 1. Mở trang Hướng dẫn để tải app và lấy Host

Mỗi công ty có một **địa chỉ máy chủ (Host)** riêng. Cách nhanh nhất để tải ứng dụng và lấy đúng Host là mở trang **Hướng dẫn** ngay trên Web Portal của công ty *(nên mở trên máy tính để dùng điện thoại quét mã QR)*.

[[fig:web-hdsd-entry]]

*Trên trang chủ Web Portal của công ty, chọn Hướng dẫn ở thanh menu trên cùng (hoặc truy cập trực tiếp đường dẫn `/hdsd`).*

Trang **Cài đặt VFaceIn trên điện thoại** (`/hdsd`) hướng dẫn 3 bước:

[[fig:web-hdsd-host]]

*Trang `/hdsd` cung cấp mã QR tải ứng dụng, mã QR kết nối máy chủ và ô sao chép Địa chỉ máy chủ (ảnh chụp từ môi trường thử nghiệm; địa chỉ và mã QR đã được làm mờ).*

1. **Tải ứng dụng VFaceIn:** quét mã QR ở mục **1** bằng camera điện thoại, hoặc bấm [[btn:Mở Google Play|download]] *(hoặc App Store nếu đơn vị đã cấu hình)*.
2. **Mở ứng dụng và cho phép camera:** khi điện thoại hỏi quyền **camera** và **vị trí**, chọn **Cho phép**. Camera dùng để quét mã kết nối ở bước 3 và nhận diện khuôn mặt khi chấm công.
3. **Kết nối với máy chủ công ty *(Bắt buộc)*:**
   - **Cách nhanh (quét mã QR):** trên màn Đăng nhập ở điện thoại, chạm **Địa chỉ máy chủ (host)** → chọn [[btn:Quét mã QR máy chủ|search]] → hướng camera vào mã QR ở mục **3** trên trang web.
   - **Cách nhập tay:** nếu không quét được mã, chọn [[btn:Sao chép|check]] ở ô **Địa chỉ máy chủ** (hoặc gõ đúng tên miền hiển thị ở mục **3**) rồi nhập vào ô **Địa chỉ máy chủ (host)** trên điện thoại.

> Nếu không quét được mã QR, lỡ bấm từ chối quyền camera hoặc kết nối máy chủ thất bại, kéo xuống mục **Gặp sự cố?** ngay dưới bước 3 trên trang `/hdsd` để xem cách xử lý và thông tin liên hệ kỹ thuật.

## 2. Đăng nhập

[[fig:mob-login]]

*Màn Đăng nhập với ô địa chỉ máy chủ đã mở.*

1. Nhập **Tài khoản/ Email** được cấp.
2. Nhập **Mật khẩu**. Chọn [[btn:Hiện mật khẩu|view]] để kiểm tra ký tự đã nhập.
3. Chọn **Địa chỉ máy chủ (host)** để mở ô máy chủ, kiểm tra địa chỉ đã lấy từ bước 1 (hoặc chọn [[btn:Quét mã QR máy chủ|search]] để quét mã QR ở mục 3 trên trang `/hdsd`).
4. Chọn **Đăng nhập**. Nếu đã bật sinh trắc học trên máy, có thể dùng [[btn:Đăng nhập bằng khuôn mặt|click]].

Màn đăng nhập có liên kết **Đăng ký ngay** để tạo tài khoản mới với email, HomeServer và mật khẩu. Chỉ dùng khi đơn vị cho phép tự đăng ký. Liên hệ hỗ trợ được ghi ở cuối màn, kèm phiên bản ứng dụng.

## 3. Đăng nhập lại tài khoản vừa dùng

[[fig:mob-login-quick]]

*Sau khi đăng xuất, ứng dụng nhớ tên tài khoản gần nhất.*

Màn **Xin chào** chỉ yêu cầu nhập mật khẩu. Chọn **Tài khoản khác** để quay về màn đăng nhập đầy đủ khi cần dùng email khác hoặc đổi máy chủ.

## 4. Quên mật khẩu

[[fig:mob-forgot]]

*Ứng dụng gửi mã xác thực qua email.*

1. Chọn **Quên mật khẩu ?** trên màn đăng nhập.
2. Nhập **Tài khoản/ Email**, kiểm tra ô **HomeServer**.
3. Chọn **Tiếp tục** và làm theo mã xác thực gửi về email.

## 5. Đăng xuất

[[fig:mob-logout]]

*Đăng xuất từ cuối tab Cài đặt.*

Mở tab **Cài đặt**, kéo xuống cuối và chọn **Đăng xuất**. Chọn [[btn:Đồng ý|check]] để thoát hoặc [[btn:Ở lại|close]] để huỷ.

## Các nút của màn Cài đặt và Đăng nhập

| Nút | Cách dùng |
|---|---|
| [[btn:Hướng dẫn|view]] | Mở trang `/hdsd` từ thanh menu Web Portal để tải app và lấy Host. |
| [[btn:Mở Google Play|download]] | Mở liên kết tải ứng dụng VFaceIn trên cửa hàng ứng dụng. |
| [[btn:Sao chép|check]] | Sao chép **Địa chỉ máy chủ** trên trang `/hdsd` khi cần nhập tay. |
| [[btn:Quét mã QR máy chủ|search]] | Quét mã QR ở bước 3 trang `/hdsd` để điền tự động ô máy chủ. |
| [[btn:Đăng nhập|arrow]] | Đăng nhập bằng email, mật khẩu và máy chủ đang chọn. |
| [[btn:Hiện mật khẩu|view]] | Hiện hoặc ẩn mật khẩu đang nhập. |
| [[btn:Đăng nhập bằng khuôn mặt|click]] | Đăng nhập bằng Face ID/sinh trắc học đã bật trong Cài đặt. |
| [[btn:Tài khoản khác|arrow]] | Rời màn Xin chào để đăng nhập tài khoản khác. |
| [[btn:Quên mật khẩu ?|arrow]] | Nhận mã xác thực để đặt lại mật khẩu. |

> Không gửi mật khẩu hoặc mã xác thực qua nhóm chat. Nếu không đăng nhập được, kiểm tra lại **Địa chỉ máy chủ (host)** khớp với trang `/hdsd` của công ty trước khi thử đặt lại mật khẩu.
