---
name: backend-development
description: "Xây dựng hoặc sửa backend và REST API, bao gồm hợp đồng endpoint, xác thực đầu vào và lưu trữ dữ liệu."
---

# Phát triển backend và REST API

## Mục đích

Thay đổi luồng xử lý phía máy chủ với hợp đồng rõ ràng và hành vi nhất quán khi có lỗi.

## Quy trình

1. Xác định bên gọi, định dạng đầu vào và đầu ra, mã trạng thái, quyền truy cập và các ràng buộc dữ liệu.
2. Lần theo tuyến xử lý hiện có từ endpoint đến nơi lưu dữ liệu. Dùng chung cơ chế xác thực, phân quyền và định dạng lỗi của project.
3. Kiểm tra luồng thành công, dữ liệu sai và truy cập thiếu quyền. Với thao tác ghi, xem xét việc chạy lại hoặc chạy đồng thời khi có thể làm dữ liệu sai lệch.

## Nguyên tắc

- Giữ tương thích với bên gọi hiện có trừ khi yêu cầu cho phép thay đổi hợp đồng.
- Dùng giao dịch khi nhiều thao tác ghi cần thành công hoặc thất bại cùng nhau. Giữ bí mật và dữ liệu nhạy cảm ngoài phản hồi lỗi và nhật ký.
