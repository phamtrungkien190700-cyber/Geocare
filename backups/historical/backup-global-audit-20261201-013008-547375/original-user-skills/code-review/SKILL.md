---
name: code-review
description: "Rà soát mã, diff hoặc pull request để phát hiện lỗi chức năng, hồi quy, thiếu kiểm thử và vấn đề bảo trì."
---

# Rà soát mã

## Mục đích

Báo cáo các vấn đề có thể ảnh hưởng đến người dùng hoặc khả năng bảo trì.

## Quy trình

1. Xác định phạm vi review và hành vi mong muốn. Đọc diff cùng mã gọi, cấu hình và kiểm thử liên quan để hiểu đường chạy thực tế.
2. Đối chiếu với yêu cầu và tìm lỗi chức năng, hồi quy, thiếu kiểm tra quyền hoặc thiếu kiểm thử cho hành vi quan trọng.
3. Sắp xếp phát hiện theo mức độ. Mỗi phát hiện cần có vị trí tệp và dòng, điều kiện xảy ra, ảnh hưởng và hướng sửa nếu có đủ bằng chứng.

## Nguyên tắc

- Phân biệt lỗi đã có bằng chứng với điểm cần xác minh. Chỉ nêu vấn đề phong cách khi có hậu quả cụ thể.
- Giữ review ở chế độ chỉ đọc trừ khi người dùng yêu cầu sửa.
