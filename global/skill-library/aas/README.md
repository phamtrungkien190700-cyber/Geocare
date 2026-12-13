# Thư viện skill Agentic Awesome Skills

Catalog nằm ngoài các cây nạp skill của Codex. `catalog.json` cố định commit nguồn. `source.git` là kho Git bare cục bộ để đọc cây, index và nội dung skill theo nhu cầu. Git workspace bỏ qua kho bare. Nếu mở một bản checkout workspace khác, tạo lại kho bằng Git với URL và commit trong manifest.

Chạy từ root workspace:

```powershell
.\global\skill-library\aas\Find-AasSkill.ps1 -Query 'accessibility' -Limit 10
.\global\skill-library\aas\Find-AasSkill.ps1 -Id 'fixing-accessibility'
```

Kết quả là metadata và nội dung thô để đánh giá. Đối chiếu nguồn, giấy phép, file kèm, quyền và phạm vi dự án trước khi chọn skill. Hai bản dành cho GeoCare nằm ở `projects/GeoCare/.agents/skills/`. Giữ các skill chỉ có nhu cầu dự án ở phạm vi này.

Codex tự tra catalog khi [quy tắc workspace](../../../AGENTS.md) xác định còn thiếu năng lực. Chạy script từ root hoặc gọi bằng đường dẫn tuyệt đối nếu đang ở dự án con. Sau khi đọc ứng viên bằng `-Id`, có thể kiểm tra cây file ở commit đã ghim bằng `git ls-tree` và đọc tài liệu kèm bằng `git show` trong kho bare. Tìm kiếm là phép lọc văn bản, nên thử từng cụm từ hoặc biến thể như `Expo SDK` và `upgrading-expo`. ID và metadata là đầu mối để rà soát, còn quyết định dựa trên nội dung và quyền thực tế.

AAS Core có thể thêm tìm kiếm MCP, xác thực stack và bản xem trước kế hoạch. Phương án hiện tại dùng index cục bộ và không cấu hình MCP hay cấp quyền mới. [Báo cáo chuyển đổi](../../../reports/agentic-awesome-skills/COMPLETION-REPORT.md)
