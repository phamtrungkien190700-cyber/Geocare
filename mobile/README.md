# GeoCare Mobile

Ứng dụng xem thử Giai đoạn B dùng React Native, JavaScript và Expo SDK 58. Module nằm riêng với frontend Vite. [Bộ ảnh đã duyệt](../designs/DESIGN-MAPPING.md) và [Design System](../designs/DESIGN-SYSTEM.md) là tài liệu đối chiếu. Màn hình dùng component native, Inter, token GeoCare và minh họa SVG.

## Chạy bản mô phỏng

Từ thư mục này, dùng Node 22.13+, 24.3+ hoặc 26+ theo nhánh Expo hỗ trợ và chạy:

```powershell
npm ci
npx expo start --go --lan --clear
```

Mở bằng Expo Go tương thích SDK 58 hoặc môi trường phát triển native đã cài đặt. Với máy có giả lập Android, dùng `npm run android`. Với môi trường macOS có simulator iOS, dùng `npm run ios`.

Dùng dữ liệu minh họa như `demo@example.test` và mật khẩu dạng `geocare-demo` để vào Trang chủ. Đăng ký và đặt lại mật khẩu chỉ mô phỏng biểu mẫu. Luồng khôi phục hiển thị mã minh họa ngay trên màn xác minh. Dữ liệu phiên được giữ trong bộ nhớ và được đặt lại khi đăng xuất.

## Nhóm kiểm tra theo thứ tự

| Nhóm | Luồng xem thử |
|---|---|
| Design System | Logo khiên, Inter, màu, trường nhập, nút, thẻ, lựa chọn, trạng thái lỗi và điều hướng. |
| Authentication | Khởi động, ba bước onboarding, đăng nhập, lỗi trường, đang tải, đăng ký, xác minh mô phỏng và đặt lại mật khẩu. |
| Home | Hai hành động chính, danh mục, yêu cầu gần đây, thông báo và liên kết cộng đồng. |
| Bản đồ và yêu cầu | Vùng giả, trạng thái chưa bật vị trí và trống, lọc, tìm, yêu cầu của tôi, tạo và xem tiến độ mô phỏng. |
| Điều phối và đánh giá | Từ yêu cầu của tôi, chọn mô phỏng tình nguyện viên đang đến rồi mở màn hoàn tất. Có chọn sao, nhận xét, phản hồi gửi thành công và lựa chọn quan tâm đến bảo lãnh. |
| Thông báo, Hồ sơ và Cài đặt | Lọc thông báo chưa đọc, đánh dấu đã đọc, xem hồ sơ mẫu, mở danh mục cài đặt và đăng xuất. |

Chi tiết yêu cầu công khai, quyền nhận việc, bảo lãnh, công thức uy tín, quy tắc chia sẻ vị trí chi tiết, vòng đời xác thực và các trang con cài đặt chưa có nghiệp vụ đã duyệt. Các mục tương ứng hiển thị thông báo chờ xác nhận. Bản đồ, gọi điện, tin nhắn và mã xác minh dùng dữ liệu giả. Minh họa onboarding và bản đồ được dựng lại bằng SVG native nên nét hình có thể khác ảnh tham chiếu.

## Kiểm tra kỹ thuật

```powershell
npm test
npx expo install --check
npx expo-doctor
npx expo export --platform android --platform ios
```

Lệnh export tạo bundle JavaScript cho hai nền tảng. Đánh giá trên thiết bị thật cần xác nhận lại độ khớp ảnh, bàn phím, vùng an toàn, cỡ chữ động, thứ tự focus và TalkBack/VoiceOver.

