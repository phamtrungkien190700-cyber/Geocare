# Hướng dẫn làm việc với GeoCare

- Kế thừa hướng dẫn trong AGENTS.md cấp Global.
- Sử dụng Global Skills và Global Agents hiện có. Không sao chép chúng vào GeoCare.
- Ưu tiên phát triển Frontend khi có yêu cầu triển khai.
- Sử dụng React Functional Components, TypeScript và Vite cho Frontend. Dùng React Router để điều hướng giữa các màn hình.
- Tổ chức mã theo nghiệp vụ. Ưu tiên CSS thuần hoặc CSS Modules, tái sử dụng component và design token, bám sát Figma đã cung cấp.
- Thiết kế Mobile First. Ưu tiên thao tác cảm ứng, vùng bấm dễ dùng, luồng điều hướng và cuộn tự nhiên khi nhập liệu bằng bàn phím ảo. Xử lý nội dung dài và kiểm tra tràn ngang trước khi mở rộng bố cục cho Tablet và Desktop.
- Kiểm tra giao diện và tương tác bằng trình duyệt ở 360 × 800, 390 × 844, 430 × 932, 768 × 1024 và 1440 × 900 khi sửa bố cục.
- Tách dữ liệu mô phỏng khỏi component, dùng dữ liệu giả khi kiểm thử và khai báo kiểu dữ liệu bám sát lược đồ GeoCare.
- Chỉ dùng `frontend-design` khi có yêu cầu thiết kế giao diện.
- Chỉ dùng `frontend-development` khi có yêu cầu triển khai giao diện.
- Chỉ triển khai Backend hoặc Database khi người dùng yêu cầu.
- Có thể dùng dữ liệu giả trong giai đoạn phát triển Frontend sau này.
- Bám sát các nghiệp vụ và lược đồ quan hệ đã cung cấp. Trao đổi với người dùng nếu tài liệu có khác biệt.
- Chỉ thay đổi thiết kế cơ sở dữ liệu khi đã thống nhất với người dùng.
- Chỉ bổ sung hoặc thay đổi công nghệ đã thống nhất khi có xác nhận của người dùng.
- Giới hạn mọi chỉnh sửa trong phạm vi GeoCare.
