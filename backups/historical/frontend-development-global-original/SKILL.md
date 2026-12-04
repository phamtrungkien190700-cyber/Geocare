---
name: frontend-development
description: "Xây dựng hoặc sửa giao diện web, thành phần tương tác và luồng người dùng trong ứng dụng frontend."
---

# Phát triển giao diện web

## Mục đích

Triển khai giao diện theo yêu cầu và nhất quán với các thành phần đang dùng trong project.

## Quy trình

1. Xác định màn hình, thao tác chính và các trạng thái dữ liệu cần hiển thị. Tìm thành phần, kiểu dáng và cách quản lý trạng thái hiện có trước khi thêm mới.
2. Triển khai thay đổi tại điểm vào thực tế. Với thao tác bất đồng bộ, xử lý trạng thái tải, lỗi, rỗng hoặc thành công khi chúng có thể xảy ra.
3. Kiểm tra luồng chính, kích thước màn hình phù hợp và thao tác bàn phím. Dùng trình duyệt hoặc kiểm thử hiện có tùy phạm vi thay đổi.

## Nguyên tắc

- Ưu tiên HTML ngữ nghĩa, nhãn rõ ràng và trạng thái focus dễ nhận biết.
- Tái sử dụng thành phần và design token hiện có. Giữ trạng thái ở phạm vi nhỏ nhất có thể.
