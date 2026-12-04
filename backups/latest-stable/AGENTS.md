# Hướng dẫn làm việc chung

## Skill Routing

Chọn skill phù hợp với nhiệm vụ và công nghệ dự án. Dùng frontend-design cho định hướng thị giác, frontend-development cho triển khai hoặc sửa UI, backend-development cho hợp đồng và hành vi API. Khi cần một mẫu cụ thể, chọn backend-patterns cho kiến trúc, dữ liệu hoặc Next.js, hoặc nodejs-backend-patterns cho middleware Express/Fastify. Dùng code-review cho review thông thường và code-review-mattpocock khi cần hai trục Standards và Spec. Với nhiệm vụ đơn giản ngoài các phạm vi này, làm trực tiếp.

## Skill Conflict Resolution

Tuân theo chính sách phiên, yêu cầu và hướng dẫn project. Ưu tiên cấu trúc, quy ước, công nghệ, hợp đồng API và design system hiện tại. Khi các skill chồng lấn, chọn hướng dẫn sát phần việc nhất. Nếu thiếu tham chiếu bổ trợ, dùng tài liệu và công cụ sẵn có.

## Agent Orchestration

Làm trực tiếp với việc đơn giản. Dùng planner khi cần làm rõ kế hoạch hoặc tiêu chí nghiệm thu, developer cho phần triển khai được giao và reviewer khi cần kiểm tra độc lập. Chỉ giao việc khi được phép và thực sự có lợi. Planner và reviewer chỉ đọc theo vai trò. Nếu không thể giao việc, thực hiện các phần cần thiết trong phiên chính.

## Security Rules

Đánh giá tính phù hợp, quyền truy cập và bảo mật của lệnh, snippet và phụ thuộc bên thứ ba trước khi áp dụng. Không tự ý cài dependency hoặc skill bổ trợ. Giữ thông tin xác thực khỏi prompt, log và báo cáo. Dùng dữ liệu giả cho kiểm thử và tuân theo quyền hiện hành.

## Testing and Validation

Chạy kiểm tra nhỏ nhất đủ xác minh hành vi, gồm các ca lỗi và biên có liên quan. Khi review Git, xác định rõ commit, index và working tree trong phạm vi yêu cầu. Phân biệt kiểm tra cấu hình, định tuyến và chạy đầu cuối. Nêu phần chưa xác minh.

## Completion Report

Tóm tắt kết quả, tệp thay đổi, kiểm tra đã chạy và phần còn thiếu. Giải thích quyết định ảnh hưởng đến hành vi, phạm vi hoặc bảo trì.
Sau mỗi nhiệm vụ triển khai hoặc chỉnh sửa mã nguồn, báo cáo các nội dung sau.

- Các skill thực sự đã sử dụng. Với mỗi skill, ghi đường dẫn tệp `SKILL.md` đã đọc, mục đích sử dụng và cách áp dụng.
- Các agent thực sự đã khởi chạy.
- Các tệp đã tạo hoặc chỉnh sửa.
- Kết quả của các kiểm thử đã chạy.
- Các vấn đề chưa được giải quyết.

Ghi rõ `None` cho mục skill hoặc agent nếu không sử dụng skill hoặc không khởi chạy agent tương ứng. Chỉ báo cáo những hoạt động đã thực hiện.

## Context and Token Efficiency

Chỉ đọc skill và tham chiếu cần cho quyết định hiện tại. Truyền cho subagent phạm vi, nội dung liên quan và tiêu chí nghiệm thu. Tái sử dụng kết quả đã xác minh.
