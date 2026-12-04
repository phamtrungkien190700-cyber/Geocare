# Hướng dẫn đóng góp vào kho mã

## Cấu trúc dự án

Thư mục làm việc hiện chỉ có tài liệu này. Khi thêm dự án đầu tiên, hãy tổ chức mã nguồn theo quy ước của ngôn ngữ hoặc framework đã chọn. Đặt tệp khởi chạy ở vị trí dễ tìm, đặt tệp kiểm thử ở nơi công cụ có thể tự phát hiện và lưu tài nguyên trong thư mục mà framework dùng để phục vụ hoặc đóng gói chúng. Cập nhật mục này bằng các đường dẫn thực tế khi có.

## Phát triển, xây dựng và kiểm thử

Khi thêm mã nguồn đầu tiên, hãy ghi lại các lệnh cài đặt thư viện phụ thuộc, chạy dự án trên máy, xây dựng và kiểm thử. Nêu rõ các công cụ cần cài trước và cung cấp lệnh có thể chạy từ thư mục gốc. Sau khi khởi tạo Git, hãy xác minh từng lệnh trên một bản sao sạch của kho mã. Dùng giá trị mẫu để minh họa cấu hình cục bộ và giữ thông tin xác thực ngoài các tệp được Git theo dõi.

## Phong cách mã và quy ước kiểm thử

Tuân theo quy ước định dạng và đặt tên của ngôn ngữ đã chọn. Nếu dùng công cụ định dạng hoặc kiểm tra mã, hãy đưa cấu hình vào kho mã và ghi rõ cách chạy. Đặt tên và lưu tệp kiểm thử theo quy tắc phát hiện của công cụ kiểm thử. Thêm bài kiểm thử cho hành vi mới và các lỗi đã sửa, rồi chạy bộ kiểm thử liên quan trước khi gửi thay đổi. Ghi rõ ngưỡng độ bao phủ kiểm thử nếu dự án áp dụng.

## Commit và pull request

Kho mã chưa có lịch sử Git để xác định quy ước viết commit. Hãy dùng tiêu đề ngắn, bắt đầu bằng động từ và mô tả thay đổi, ví dụ `Thêm kiểm tra cấu hình`. Trong pull request, tóm tắt thay đổi và cách bạn đã kiểm tra. Đính kèm liên kết đến issue liên quan nếu có và thêm ảnh chụp màn hình khi thay đổi giao diện. Tách các thay đổi không liên quan thành các pull request riêng.
