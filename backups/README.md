# Bản sao lưu Codex

| Mục | Nguồn và thời điểm |
|---|---|
| `historical/backup-global-audit-20261201-013008-547375/` | Snapshot chuẩn hóa ngày 2026-12-01, giữ manifest nguồn và toàn bộ dữ liệu lịch sử theo byte |
| `historical/frontend-development-global-original/` | Bản Global được lưu ở đầu đợt audit hậu Migration |
| `historical/legacy-frontend-development/` | Bản frontend legacy từng lưu từ workspace D, có mục Ràng buộc |
| `historical/legacy-D-README.md` | README của workspace D trước khi cập nhật đường dẫn trong bản C |
| `historical/workspace-codex-archive/` | Quy tắc, config và agent TOML của lớp workspace cũ |
| `historical/pre-centralization-20261201/` | Hai thư mục Global gốc ngay trước khi đổi sang junction, kèm đối chiếu với manifest trước thay đổi trong reports |
| `latest-stable/` | Snapshot ngày 2026-12-01 sau khi sửa hai skill và chạy kiểm thử, gồm 7 skill, 3 agent, AGENTS.md, config.toml và SHA256.json |

[Nhóm tệp trùng SHA-256](../reports/historical-duplicate-sha256.json) giữ đường dẫn của mọi bản trùng để truy nguyên. [Bảng di chuyển](../reports/workspace-moves.json) ghi đường dẫn cũ và mới. Hai kho bản lưu nằm ngoài cây nạp skill và agent. Snapshot mới chỉ chứa các tệp Global trong manifest. Config đã được kiểm tra và chỉ chứa thiết lập Windows.

## Cập nhật ngày 2026-12-01

Đồng bộ Global AGENTS.md để lưu quy tắc báo cáo sau mỗi nhiệm vụ triển khai hoặc chỉnh sửa mã nguồn trong mục Completion Report. Đã cập nhật SHA-256 của AGENTS.md trong manifest.

Bản AGENTS.md trước khi đồng bộ được lưu tại [historical/pre-completion-report-20261201/AGENTS.md](historical/pre-completion-report-20261201/AGENTS.md), với SHA-256 `2245fdfc4f85825ce5ca924fabf549be8d6e7dc6fa90743b9888b577aa9207c5`.

## Khôi phục latest-stable

1. Xác minh từng tệp snapshot theo `latest-stable/SHA256.json`. Tạm dừng các phiên Codex đang ghi và lưu một bản chụp hiện trạng vào `historical/`.
2. Xác minh hai junction vẫn trỏ tới `global/skills` và `global/agents`. Nếu muốn khôi phục toàn bộ tập ổn định, giữ các thư mục đang hoạt động dưới tên tạm, sao chép hai cây snapshot vào đúng vị trí đích và so lại hash. Chỉ dọn tên tạm sau khi xác minh và được phép.
3. Giữ hai tệp hồ sơ mặc định nếu hash vẫn trùng. Nếu chúng khác, xem diff và chỉ khôi phục phần đã được duyệt, đặc biệt là thiết lập quyền trong config.
4. Mở phiên mới, chạy `skills/list`, `config/read` và gọi các vai trò cần dùng. Dùng bản chụp trước phục hồi nếu kiểm tra thất bại.

## Rollback về thư mục mặc định

Xác minh bản gốc trong `historical/pre-centralization-20261201` so với [manifest trước thay đổi](../reports/global-sha256-before.json). Xác minh kiểu Junction và đích của cả hai đường dẫn mặc định. Gỡ riêng từng mục junction bằng thao tác bỏ liên kết thư mục không đệ quy. Sau đó sao chép hai thư mục gốc đã đối chiếu về `$HOME\.agents\skills` và `$HOME\.codex\agents`. Giữ bản tập trung để đối chiếu. Mở phiên mới và kiểm tra lại phát hiện skill, agent và config. Nếu cần hoàn tác vị trí tài liệu, dùng bảng di chuyển để đảo từng bước và khôi phục liên kết tương đối.

