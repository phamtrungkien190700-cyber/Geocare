# Centralized Workspace Audit

Ngày 2026-12-01, giờ Asia/Saigon. Codex CLI 0.171.0-alpha.13.2.

## Cây thư mục thực tế

```text
Codex/
├── .agents/skills/                         [trống]
├── global/
│   ├── agents/
│   │   ├── developer.toml
│   │   ├── planner.toml
│   │   └── reviewer.toml
│   └── skills/
│       ├── backend-development/
│       ├── backend-patterns/
│       ├── code-review/
│       ├── code-review-mattpocock/
│       ├── frontend-design/
│       ├── frontend-development/
│       └── nodejs-backend-patterns/
├── projects/                               [trống]
├── backups/
│   ├── historical/
│   │   ├── backup-global-audit-20261201-013008-547375/
│   │   ├── frontend-development-global-original/
│   │   ├── legacy-frontend-development/
│   │   ├── pre-centralization-20261201/
│   │   ├── workspace-codex-archive/
│   │   └── legacy-D-README.md
│   ├── latest-stable/
│   │   ├── agents/
│   │   ├── skills/
│   │   ├── AGENTS.md
│   │   ├── config.toml
│   │   └── SHA256.json
│   └── README.md
├── reports/
│   ├── CENTRALIZED-WORKSPACE-AUDIT.md
│   ├── FINAL-INTEGRITY-AUDIT.md
│   ├── POST-MIGRATION-AUDIT.md
│   ├── global-sha256-before.json
│   ├── global-sha256-after.json
│   ├── global-skill-changes.diff
│   ├── historical-duplicate-sha256.json
│   └── workspace-moves.json
└── README.md
```

## Đường dẫn hoạt động

| Đường dẫn | Loại | Đích |
|---|---|---|
| `C:\Users\ADMIN\.agents\skills` | Directory Junction | `C:\Users\ADMIN\Downloads\C++ newplayer\Codex\global\skills` |
| `C:\Users\ADMIN\.codex\agents` | Directory Junction | `C:\Users\ADMIN\Downloads\C++ newplayer\Codex\global\agents` |
| `C:\Users\ADMIN\.codex\AGENTS.md` | Tệp thật | Vị trí mặc định |
| `C:\Users\ADMIN\.codex\config.toml` | Tệp thật | Vị trí mặc định |

Hai đích là thư mục thật, chứa 11 tệp thuộc 7 skill và 3 TOML agent. Hai đầu junction phân giải tới đích trực tiếp. Hai nguồn trước khi di chuyển nằm trong `backups/historical/pre-centralization-20261201`. Mọi đường dẫn nạp mới đều nằm trên C. System skills, tài khoản, lịch sử phiên, sandbox và quyền truy cập giữ như trước.

## Di chuyển và đối chiếu

- Tạo manifest từ bản Global đang hoạt động trước khi sao chép. Sau khi sao chép vào đích và trước khi sửa nội dung, tất cả hash khớp. Hai cây nguồn được đổi tên vào kho rollback trước khi tạo junction.
- Sau hai chỉnh sửa, 9/11 tệp skill, 3/3 tệp agent và 2/2 tệp Global tại hồ sơ khớp byte. Hai khác biệt là `frontend-development/SKILL.md` thêm năm ràng buộc, và `backend-patterns/SKILL.md` giới hạn 100 job chờ, báo HTTP 503 khi đầy và giữ FIFO. Retry, idempotency, cảnh báo mất hàng đợi khi restart và mọi mẫu khác giữ nguyên. [Manifest trước](global-sha256-before.json) · [Manifest sau](global-sha256-after.json) · [Diff hai skill](global-skill-changes.diff)
- Bảy đường dẫn lưu trữ và báo cáo đã được chuyển sau đối chiếu byte. Hai báo cáo lịch sử giữ nội dung, với các liên kết tương đối được cập nhật ở nơi cần thiết. Tìm được 14 nhóm tệp lịch sử trùng byte và giữ toàn bộ bản lưu. [Bảng di chuyển](workspace-moves.json) · [Nhóm trùng](historical-duplicate-sha256.json)
- `latest-stable` được tạo sau khi kiểm thử. Hash của 16 tệp dữ liệu snapshot khớp manifest sau thay đổi. Config chỉ chứa thiết lập Windows, và snapshot giới hạn theo danh sách tệp. [Hướng dẫn backup và rollback](../backups/README.md)

## Kiểm thử

| Ca | Kết quả thực tế |
|---|---|
| Junction trong lab trước khi đổi hệ thống | Tạo hai junction thử, đối chiếu đích vật lý. Datasource skill giả được CLI nhận ở scope repo qua junction. Thử mô phỏng scope user bằng biến hồ sơ tiến trình không chuyển được hồ sơ Windows, nên scope user được xác minh ngay sau lần đổi thật với rollback sẵn sàng. |
| Phạm vi user sau khi đổi thật | Trước và sau sửa nội dung, `skills/list` trả đúng 7 skill bật, mỗi tên một lần, scope user và đích dưới `global/skills`. Ba vị trí là workspace, lab Temp C và lab độc lập `D:\CODE\codex-post-migration-lab`. Cả ba trả thành công `config/read`. |
| System skills | `skill-installer` và `skill-creator` đều bật, scope system, tại ba vị trí. |
| Installer và đích thật | Script cài hỗ trợ `--dest`. Dùng chính hàm lưu `_copy_skill` của installer với fixture cục bộ, truyền đường dẫn qua junction lab. Tệp xuất hiện tại `real/skills/integrity-probe/SKILL.md` và khớp byte nguồn. Junction thật đã phân giải đúng `global/skills`. Luồng tải GitHub chưa chạy. |
| Agent và rollback | Đủ 3 TOML thật, parse đúng tên, hash khớp bản trước. Phiên chạy Planner → Developer → Reviewer. Developer tạo rồi sửa fixture Python trong Temp, developer và reviewer đều đạt 7/7. Đối chiếu hash của bản rollback thành công. |
| Gọi skill và lựa chọn theo yêu cầu | Reviewer được chỉ định đọc `frontend-development` qua junction thật và xác nhận năm ràng buộc. Agent ở lượt riêng tự chọn cùng skill từ yêu cầu frontend không nêu tên. |
| Frontend | Chrome chạy lại fixture tại viewport iframe 1440×900 và 390×844. Bố cục 2/1 cột, không tràn ngang, focus lập trình có outline và CTA có đích. |
| Backend queue | Chạy TypeScript trích từ skill bằng Node sẵn có. Kiểm tra 100 job chờ, từ chối job vượt ngưỡng, FIFO, HTTP 503 và nhận việc lại khi có chỗ. HTTP handler dùng NextResponse giả lập. |
| C++17 | Biên dịch và chạy lại chương trình sum, 3/3. Agent xử lý yêu cầu tính kết quả C++ đơn giản mà không mở skill mới. Ca agent này chạy trong ngữ cảnh có phần frontend trước đó, chưa đo lại trong một phiên Codex mới tách riêng. |

## Quản lý và việc chưa xác minh

Hướng dẫn thêm skill, agent và chỉ định đích cho installer nằm ở [README](../README.md). Cách phục hồi snapshot hoặc quay lại hai thư mục mặc định nằm trong [hướng dẫn backup](../backups/README.md).

Tích hợp trực tiếp với Next.js và các dịch vụ backend thật vẫn chưa chạy. Chưa đo thử tải GitHub qua installer hoặc hành vi định tuyến trong từng phiên Codex sạch. Audit đã chạy các ca lưu vật lý, nhận diện, thực thi mẫu và hồi quy theo mô tả trong bảng. Các tệp trên ổ D chỉ được dùng làm nguồn đọc cho những ca đã nêu.

