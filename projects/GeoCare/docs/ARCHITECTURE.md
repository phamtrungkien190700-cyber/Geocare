# Kiến trúc GeoCare

GeoCare dùng một monorepo theo thư mục. Ba package Web, Mobile và Backend có manifest và lockfile riêng để có thể cài và chạy độc lập.

| Thư mục | Phạm vi |
| --- | --- |
| `frontend/` | Web React/Vite đang dùng dữ liệu mô phỏng |
| `mobile/` | Mobile React Native, JavaScript và Expo hiện có |
| `server/` | Modular Monolith với REST API Express, JavaScript ESM và MySQL |
| `database/` | Điểm đặt DDL, seed và migration sau khi duyệt schema |

## Luồng xử lý

`Client → Route → Middleware hoặc Validator → Controller → Service → Model → MySQL`

Routes ánh xạ phương thức và đường dẫn. Controller chuyển kết quả nghiệp vụ thành HTTP response. Service điều phối nghiệp vụ. Model truy cập MySQL qua pool `mysql2/promise`. Cấu hình đọc môi trường qua dotenv. Middleware cuối chuỗi chuyển endpoint không tồn tại và lỗi sang JSON. Khi thêm API có dữ liệu đầu vào, đặt validator ở trước controller.

`src/app.js` tạo Express app và nhận phụ thuộc phục vụ kiểm thử. `server.js` nạp cấu hình, tạo pool và mở cổng HTTP. Hai health endpoint tách trạng thái tiến trình khỏi trạng thái kết nối MySQL. Database health kiểm tra kết nối bằng truy vấn hằng `SELECT 1`, có thể chạy trước migration trên database đã cấu hình. Vì chưa có chức năng lưu vị trí, phần foundation chưa xử lý dữ liệu định vị người dùng.

ERD và tài liệu Word trong [thư mục lược đồ](<Lược đồ quan hệ - liên kết/>) là nguồn đối chiếu dữ liệu. Chúng mô tả tám quan hệ. Chưa có DDL MySQL chính thức trong dự án. [Ghi chú migration](../database/migrations/README.md)
