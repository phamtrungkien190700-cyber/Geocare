# Workspace Codex trên Windows

`D:\Codex\projects` là nơi đặt các project. `D:\Codex\.codex` và `D:\Codex\.agents` lưu bản sao cấu hình, agent và skill của workspace.

## Thiết lập dùng chung

Mở PowerShell mới và chạy `codex`. Codex dùng `$HOME\.codex\AGENTS.md` và `$HOME\.codex\config.toml` cho hướng dẫn và cấu hình cá nhân, `$HOME\.codex\agents` cho agent dùng chung, và `$HOME\.agents\skills` cho skill dùng chung. Chỉnh sửa các tệp dưới `$HOME` khi muốn áp dụng thay đổi cho mọi project. Nếu PowerShell hoặc IDE cũ còn trỏ đến hồ sơ trước đây, hãy mở lại từ Start để sử dụng môi trường mặc định.

## Tạo project

```powershell
Set-Location 'D:\Codex\projects'
New-Item -ItemType Directory -Name 'ten-project'
Set-Location 'ten-project'
git init
codex
```

Đặt `AGENTS.md` ở gốc project, `.codex/config.toml` và `.codex/agents/` cho cấu hình và agent riêng của project được tin cậy, và `.agents/skills/<ten-skill>/SKILL.md` cho skill riêng.

## Gọi agent và skill

- Yêu cầu rõ vai trò, ví dụ “Dùng planner để lập kế hoạch, developer để triển khai và reviewer để rà soát”.
- Gọi `$frontend-development`, `$backend-development` hoặc `$code-review` trong lời nhắc. Dùng `/skills` để xem danh sách.
- Khi gọi `$skill-creator`, chỉ rõ đích `$HOME\.agents\skills` nếu muốn tạo skill dùng chung. Khi gọi `$skill-installer`, yêu cầu đích đó qua tùy chọn `--dest`.

[Tài liệu cấu hình](https://developers.openai.com/codex/config-basic) · [Tài liệu agent](https://developers.openai.com/codex/subagents) · [Tài liệu skill](https://developers.openai.com/codex/skills)
