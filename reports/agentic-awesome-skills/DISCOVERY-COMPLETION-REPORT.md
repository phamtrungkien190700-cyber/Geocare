# Completion Report · Automatic Skill Discovery

Ngày 12/12/2026.

[AGENTS.md ở root](../../AGENTS.md) áp dụng quy tắc lựa chọn skill cho workspace và các dự án con. Cấu hình [planner](../../global/agents/planner.toml), [developer](../../global/agents/developer.toml) và [reviewer](../../global/agents/reviewer.toml) dẫn chiếu cùng quy tắc, đồng thời yêu cầu ghi lại quyết định trong phần bàn giao. TOML cả ba vai trò đã được kiểm tra cú pháp và chứa chỉ dẫn mới.

Cơ chế dựa trên hướng dẫn mà Codex đọc ở đầu phiên. Codex ưu tiên các skill đang có, có thể làm trực tiếp việc đơn giản và tra cứu AAS cục bộ khi phát hiện thiếu năng lực. Catalog trả về ứng viên để đọc và so sánh. Tích hợp, cấu hình và kích hoạt vẫn cần phê duyệt. Không có skill mới được cài trong đợt này.

## Kiểm thử CLI

Mỗi ca chạy bằng phiên mới, sandbox chỉ đọc, với đầu vào giả lập và không chỉ định trước tên skill. [Kết quả chi tiết](discovery-smoke.json)

| Ca | Quyết định quan sát được |
| --- | --- |
| Tính 17 + 25 | Trả lời 42, không gọi công cụ hoặc skill |
| Rà soát HTML cho khả năng truy cập | Tự chọn và đọc Project Skill `fixing-accessibility`. Báo lỗi tên truy cập và nhãn biểu mẫu, ghi lý do chọn |
| Nhận xét nhanh về danh sách React Native | Làm trực tiếp, giải thích bài toán đủ hẹp để xử lý bằng kiến thức hiện có |
| Lập kế hoạch nâng Expo SDK | Đọc Project Skill `react-native-skills` để đối chiếu phạm vi. Tự tìm `Expo SDK` trong AAS, đọc `upgrading-expo` và liệt kê file kèm tại commit ghim. Ghi rõ đây là ứng viên tra cứu, không cài hoặc chạy lệnh nâng |
| Lập checklist hiệu năng Mobile | Tự chọn Project Skill `react-native-skills` vì checklist bao gồm list, ảnh, animation và vòng đời màn hình. Đề xuất đo trước/sau |
| Rà soát hồi quy xử lý lỗi | Tự chọn Global Skill `code-review` ở root workspace để so hợp đồng hành vi và đề xuất ca hồi quy |

Đã kiểm tra riêng đường gọi catalog từ thư mục GeoCare. Metadata và SKILL.md cho `upgrading-expo` đọc được tại commit đã ghim. Các kiểm thử chỉ dùng CLI. Các vai trò được xác minh qua cấu hình TOML, chưa gọi từng vai trò trong đợt thử này.

## Skill đã sử dụng

Việc thiết lập quy tắc sửa hướng dẫn workspace và cấu hình vai trò, nên thực hiện trực tiếp. Skill mà các ca kiểm thử đã dùng hoặc đọc để đối chiếu được ghi trong bảng. `upgrading-expo` chỉ là ứng viên AAS dùng để kiểm thử quy trình tra cứu.
