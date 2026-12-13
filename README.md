# Workspace Codex trên Windows

Workspace quản lý chứa dữ liệu Global trong `global/`, project riêng trong `projects/`, bản lưu trong `backups/` và bằng chứng kiểm thử trong `reports/`. Các project C++ có sẵn nằm ngoài workspace này.

| Thành phần | Đường dẫn chỉnh sửa |
|---|---|
| Global Skills | `global/skills/<tên>/SKILL.md` |
| Global Agents | `global/agents/<tên>.toml` |
| Automatic Skill Discovery | [AGENTS.md](AGENTS.md) |
| Thư viện AAS | [global/skill-library/aas/](global/skill-library/aas/README.md) |
| Project Skills GeoCare | `projects/GeoCare/.agents/skills/` |
| Quy tắc Global | `$HOME\.codex\AGENTS.md` |
| Cấu hình Global | `$HOME\.codex\config.toml` |
| Backup và rollback | [backups/README.md](backups/README.md) |
| Hiện trạng và kiểm thử | [CENTRALIZED-WORKSPACE-AUDIT.md](reports/CENTRALIZED-WORKSPACE-AUDIT.md) |

Codex dùng hồ sơ Windows mặc định. Hai junction `$HOME\.agents\skills` và `$HOME\.codex\agents` lần lượt trỏ tới `global/skills` và `global/agents` trong workspace này. AAS là catalog chung để tra cứu theo nhu cầu. Chỉ hai skill đã chọn cho GeoCare nằm trong cây nạp của dự án. [Báo cáo chuyển đổi và rollback](reports/agentic-awesome-skills/COMPLETION-REPORT.md)

## Thêm skill hoặc agent

- Với skill viết tại chỗ, thêm một thư mục có `SKILL.md` bên dưới `global/skills`, đặt `name` riêng và `description` mô tả khi nào áp dụng.
- Khi dùng `$skill-installer`, yêu cầu truyền rõ `--dest "$HOME\.agents\skills"` cho script cài. Tham số này đưa file qua junction vào `global/skills`. Kiểm tra `global/skills/<tên>/SKILL.md` tồn tại và phiên mới thấy đúng một mục scope `user`. Đích mặc định của script là `$HOME\.codex\skills`.
- Với agent, thêm một TOML trong `global/agents` chứa `name`, `description` và `developer_instructions`. Kiểm tra bằng cách gọi vai trò trong phiên mới.
- Đặt cấu hình riêng của từng project trong thư mục project theo quy ước của Codex. Giữ các gói sao lưu dưới `backups/`.

[Tài liệu Skills](https://learn.chatgpt.com/docs/build-skills) · [Tài liệu Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

