# Workspace Codex trên Windows

## Cấu hình dùng chung

Chạy Codex với hồ sơ mặc định của Windows.

- $HOME\.codex\AGENTS.md chứa quy tắc chung và định tuyến.
- $HOME\.codexgents chứa planner, developer và reviewer.
- $HOME\.agents\skills là nơi chỉnh sửa chính thức cho backend-development, backend-patterns, code-review, code-review-mattpocock, frontend-design, frontend-development và nodejs-backend-patterns.
- D:\Codex\projects là nơi đặt các project riêng. Mỗi project có thể có AGENTS.md, .codex/agents và .agents/skills riêng theo phạm vi của repo.

## Sử dụng

Mở Codex từ thư mục project. Gọi skill bằng tên có tiền tố $, ví dụ $frontend-design hoặc $code-review-mattpocock. Với yêu cầu nhiều bước, có thể chỉ định planner, developer hoặc reviewer theo nhiệm vụ. Dùng /skills để kiểm tra danh mục.

Khi cần tạo project, tạo một thư mục trong projects, khởi tạo Git nếu phù hợp và đặt AGENTS.md ở gốc project. Giữ cấu hình riêng của project trong .codex/config.toml khi project được tin cậy.

## Nguồn và bản sao lưu

Biên bản nguồn, hash SHA-256 của bản gốc và bản Global sau chỉnh nằm trong [backup-global-audit-20261201-013008-547375/skill-provenance.json](backup-global-audit-20261201-013008-547375/skill-provenance.json). Các skill bên thứ ba được cài từ nhánh main trước đây. Lần cài cũ không ghi SHA commit, nên dùng hash của từng tệp để đối chiếu snapshot. Khi cập nhật, chọn commit cụ thể và so sánh với thay đổi đã chỉnh cục bộ trước khi áp dụng.

[Tài liệu Skills](https://developers.openai.com/codex/skills) · [Tài liệu Agents](https://developers.openai.com/codex/subagents)
