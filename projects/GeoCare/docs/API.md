# API kiểm tra trạng thái GeoCare

Địa chỉ mặc định là `http://127.0.0.1:3000`. `HOST` và `PORT` cấu hình địa chỉ lắng nghe.

| Method | Endpoint | HTTP | JSON |
| --- | --- | --- | --- |
| GET | `/api/health` | 200 | `{"status":"ok"}` |
| GET | `/api/health/database` | 200 | `{"status":"ok"}` |
| GET | `/api/health/database` | 503 | `{"status":"error"}` |

`/api/health` cho biết tiến trình HTTP phản hồi được. `/api/health/database` thực hiện `SELECT 1` qua MySQL pool. Kết quả `200` xác nhận kết nối và truy vấn kiểm tra. Lỗi cấu hình hoặc lỗi MySQL trả `503`. Phản hồi không chứa chuỗi kết nối, thông tin xác thực, stack trace hoặc lỗi thô của driver.

Endpoint chưa khai báo trả `404`. JSON không hợp lệ trả `400`. Các phản hồi lỗi chung dùng cấu trúc `{"error":{"code":"...","message":"..."}}`.
