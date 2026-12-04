---
name: frontend-development
description: "Triển khai hoặc sửa giao diện web, thành phần tương tác và luồng người dùng bằng HTML/CSS/JavaScript, React, Vue hoặc framework frontend của dự án."
---

# Phát triển giao diện web

Triển khai giao diện theo yêu cầu, nhất quán với các thành phần và quy ước của dự án. Dùng `frontend-design` khi cần định hướng thị giác và `code-review` khi cần rà soát thay đổi độc lập.

## Quy trình

1. Xác định màn hình, thao tác chính, trạng thái dữ liệu và hành vi cần giữ. Tìm thành phần, kiểu dáng, design token và cách quản lý trạng thái sẵn có.
2. Triển khai tại điểm người dùng thực sự thao tác. Với tác vụ bất đồng bộ, xử lý các trạng thái tải, rỗng, lỗi và thành công khi có thể xảy ra.
3. Kiểm tra luồng chính ngay trong giao diện. Dùng trình duyệt và bộ kiểm thử của dự án theo phạm vi thay đổi. Thêm kiểm thử cho hành vi mới hoặc lỗi cần ngăn tái diễn. Kiểm tra kết quả người dùng quan sát được và ghi rõ phần chưa xác minh.

## Nguyên tắc triển khai

- **Mã sạch và dễ bảo trì.** Đặt tên theo vai trò, giữ trạng thái ở phạm vi nhỏ nhất và suy ra dữ liệu từ nguồn hiện có khi có thể. Tái sử dụng thành phần và design token. Tách logic khi việc tách giúp dễ đọc, tái sử dụng hoặc kiểm thử.
- **Responsive.** Dùng bố cục linh hoạt và chọn điểm ngắt theo nội dung. Kiểm tra ở bề rộng hẹp, rộng và quanh điểm ngắt. Thử nội dung dài để phát hiện tràn ngang hoặc thao tác bị che khuất.
- **Accessibility.** Ưu tiên HTML ngữ nghĩa và điều khiển gốc. Đặt nhãn rõ ràng, giữ thứ tự focus hợp lý và focus dễ thấy, kiểm tra độ tương phản. Thử thao tác chính bằng bàn phím.
- **Hiệu năng.** Hạn chế tải tài nguyên và chạy mã chưa cần thiết. Đặt kích thước cho ảnh để giữ ổn định bố cục. Khi có dấu hiệu chậm, đo luồng bị ảnh hưởng trước và sau khi tối ưu.

## Bảo mật

- Giữ secret, API key riêng tư và dữ liệu nhạy cảm ngoài bundle và cấu hình công khai của trình duyệt.
- Xem dữ liệu từ người dùng hoặc nguồn bên ngoài là không tin cậy. Hiển thị dưới dạng văn bản theo mặc định. Nếu sản phẩm cần HTML, dùng cơ chế làm sạch được dự án chấp nhận.
- Dùng xác thực phía trình duyệt để phản hồi sớm. Việc xác thực dữ liệu và phân quyền bắt buộc thuộc backend. Giữ hợp đồng API hiện có trừ khi thay đổi đã được thống nhất.

## Ràng buộc

- Không tự ý thay đổi framework hoặc kiến trúc.
- Không thêm dependency không cần thiết.
- Không thay đổi API contract khi chưa thống nhất.
- Không chỉnh sửa ngoài phạm vi nhiệm vụ.
- Giữ tương thích với chức năng hiện có.
