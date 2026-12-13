# Roadmap Backend GeoCare

## Giai đoạn 1 Nền tảng Backend

Đợt hiện tại triển khai Express, cấu hình MySQL pool, xử lý lỗi, health API và kiểm thử HTTP. Tiếp theo, thống nhất SQL schema, migration và seed. Sau đó định nghĩa REST API nghiệp vụ, triển khai CRUD, kiểm tra đầu vào, xác thực, phân quyền và các ca kiểm thử phù hợp.

## Giai đoạn 2 Vị trí và ghép nối

Thêm API cập nhật vị trí khi người dùng đồng ý, bán kính hoạt động và trạng thái sẵn sàng của tình nguyện viên. Đo khoảng cách bằng `ST_Distance_Sphere()` hoặc Haversine, tìm yêu cầu trong bán kính và lọc tình nguyện viên theo kỹ năng và trạng thái. Xây dựng ghép nối, vòng đời yêu cầu và cập nhật bằng transaction để xử lý nhiều tình nguyện viên cùng nhận một yêu cầu. Giữ tọa độ cá nhân ngoài nhật ký.

## Giai đoạn 3 Tích hợp Mobile

Tích hợp REST API với ứng dụng React Native/Expo hiện có. Khi đến giai đoạn này, xem xét Expo Router, Expo Location, quyền định vị, GPS, React Native Maps và marker Google Maps.

## Giai đoạn 4 Realtime

Đánh giá Socket.IO cho vị trí và trạng thái theo thời gian thực, push notification, và Redis Geospatial khi có số liệu cho thấy cần tối ưu.
