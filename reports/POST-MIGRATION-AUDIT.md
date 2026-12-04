# Post-Migration Audit — 2026-12-01

## Phạm vi và cấu trúc

Workspace quản lý nằm tại `C:\Users\ADMIN\Downloads\C++ newplayer\Codex`. Các project C++ có sẵn nằm bên cạnh thư mục này, tại cấp `C++ newplayer`.

```text
C++ newplayer/
├── (11 mục có sẵn, gồm .vscode và các project C++)
└── Codex/
    ├── .agents/
    │   └── skills/                          [rỗng]
    ├── .codex/
    │   ├── AGENTS.md
    │   ├── config.toml
    │   └── agents/                          [3 bản workspace]
    ├── backup-global-audit-20261201-013008-547375/
    ├── projects/                           [rỗng]
    ├── README.md
    └── POST-MIGRATION-AUDIT.md
```

Mã và dữ liệu kiểm thử tổng hợp nằm riêng tại `D:\CODE\codex-post-migration-lab`. Audit sử dụng Codex mặc định, không đặt CODEX_HOME, không tạo Symbolic Link/Junction, không cài dependency và không sửa project thật, Global Skill, agent hay cấu hình. Trình duyệt dùng profile thử nghiệm riêng. Các API chỉ bind loopback.

## Kiểm tra tĩnh và nhận diện

| Kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| Vị trí dữ liệu | PASS | projects, README và snapshot backup nằm trong Codex theo cấu trúc đã chốt. |
| SHA-256 và cây thư mục | PASS | .codex (6 mục) và snapshot backup (48 mục) khớp với D:. Hai thư mục projects đều rỗng. |
| Đối chiếu .agents giữa nguồn và đích | FAIL | Nguồn D: có thêm .agents/skills/frontend-development/SKILL.md. File khác SHA-256 với bản Global. Mốc tạo hoặc sửa chưa được xác định. Không sao chép đè. |
| Tham chiếu đường dẫn | PASS | README hiện hành dùng đường dẫn mới và liên kết backup tồn tại. Hai tham chiếu D:\Codex trong README của snapshot là dữ liệu lịch sử giữ nguyên byte. |
| Project C++ có sẵn | PASS | Đối chiếu cây và SHA-256 trước/sau audit cho 11 mục ngoài Codex tại đích. |
| Global Skills | PASS | App-server skills/list trả đúng 7 skill bật, mỗi tên xuất hiện một lần, scope user, đường dẫn bên dưới $HOME\.agents\skills. Kiểm tra từ workspace Codex mới, thư mục cha, thư mục tạm độc lập trên C: và lab trên D:. |
| Skill hệ thống | PASS | skills/list nhận diện và bật skill-creator và skill-installer ở mọi nơi đã thử. Không chạy trình cài đặt. |
| YAML và references | PASS | 7 name/description khớp thư mục, CLI nạp YAML không lỗi. LICENSE.txt của frontend-design và details.md/advanced-patterns.md của Node.js đều tồn tại. |
| Backup được phát hiện | PASS | Không có skill nào trỏ vào snapshot. Snapshot không nằm ở đường dẫn agent mà Codex quét. Lớp .codex trực tiếp của workspace mới có trạng thái disabled trong config/read. |
| Tên trùng tại workspace cũ | FAIL | skills/list ở D:\Codex trả hai frontend-development: một repo và một user. Các vị trí mới không có trùng lặp skill. |
| Global Agents | PASS | TOML planner/developer/reviewer có tên, mô tả và hướng dẫn hợp lệ. Định nghĩa Global nằm trong $HOME\.codex\agents. Ba file .codex/agents tại workspace mới đều khớp hash với bản Global, xem rủi ro bên dưới. |
| Global AGENTS.md | PASS | codex debug prompt-input tại workspace mới chứa Skill Conflict Resolution và Context and Token Efficiency. |
| Cấu hình, đăng nhập và bản sửa bảo mật | PASS | Hash trước/sau khớp cho Global skills, agent TOML, AGENTS.md, config.toml và auth.json nếu tồn tại. Hash của các file trong cả bốn skill có nguồn bên thứ ba khớp biên bản sau audit trước. Không đổi thiết lập sandbox hoặc quyền truy cập. |

**Skill nhận diện:** backend-development, backend-patterns, code-review, code-review-mattpocock, frontend-design, frontend-development, nodejs-backend-patterns. **Agent Global:** planner, developer, reviewer. [Tài liệu Codex về skill](https://developers.openai.com/codex/skills) · [Tài liệu subagent](https://developers.openai.com/codex/subagents)

## Kiểm thử chức năng

| Ca | Kết quả | Bằng chứng |
|---|---|---|
| Thiết kế landing page với frontend-design | PASS | Agent developer triển khai brief thư viện dụng cụ giả với CTA tới phần mượn, màu và bố cục phù hợp. [index.html](/D:/CODE/codex-post-migration-lab/index.html) |
| Triển khai giao diện với frontend-development | PASS | Developer tạo file rồi chỉnh riêng để thêm liên kết bỏ qua điều hướng. Reviewer xác nhận landmark, CTA và focus. |
| Chrome Desktop và Mobile | PASS | DevTools đo viewport thực 1440×900 và 390×844. Bố cục 2 cột và 1 cột, không tràn ngang, Tab tới CTA với viền solid và anchor tồn tại. [Desktop](/D:/CODE/codex-post-migration-lab/desktop.png) · [Mobile](/D:/CODE/codex-post-migration-lab/mobile.png) |
| REST API với backend-development | PASS | 3/3 request TCP/HTTP loopback: /health và /health?fixture=1 trả 200, /unknown trả 404. Đối chiếu JSON, content type và byte length. [api.py](/D:/CODE/codex-post-migration-lab/api.py) |
| Node.js API | PASS | Phiên model được nhắc trực tiếp dùng nodejs-backend-patterns. Bản node:http đã đọc trước khi chạy, dùng Node 24.22.1 có sẵn trong VS Code. 3/3 request HTTP loopback đạt trên cổng tạm. Log phiên không có thao tác đọc lại SKILL.md, nên ca này xác nhận hành vi API và lời nhắc trực tiếp. [node-fixture.cjs](/D:/CODE/codex-post-migration-lab/node-fixture.cjs) |
| Danh sách trường và DTO công khai | PASS | Câu SQL trích từ skill chạy trên SQLite bộ nhớ. Đổi name, giữ email/role/password, DTO chỉ có id/name/email, ID vắng trả rỗng. Schema strict và safeParse được kiểm tra tĩnh. |
| Retry và cache | PASS | Thân mẫu chạy trên Node sau khi bỏ kiểu TypeScript. Lỗi vĩnh viễn thử 1 lần, lỗi tạm thời thành công lần 2. Redis mô phỏng từ chối prefix sai, đi qua hai cursor, chia UNLINK 100/100/5. [security-fixture.cjs](/D:/CODE/codex-post-migration-lab/security-fixture.cjs) |
| CORS, loopback, SQL error và queue | PASS | Kiểm tra tĩnh xác nhận allowlist CORS, mặc định loopback, mã lỗi SQL cố định và giới hạn queue trong bộ nhớ được giữ theo hash. Không dùng kết quả này làm bằng chứng tích hợp. |
| Tích hợp Express/Fastify, Zod, Redis và PostgreSQL | BLOCKED | Chưa có bộ phụ thuộc và dịch vụ thử nghiệm trong lab. Ca Node stdlib, SQLite và Redis mô phỏng không kiểm tra cách middleware hoặc dịch vụ thật hoạt động. |
| code-review | PASS | Phiên model review riêng unstaged, phát hiện biên 100 ở unstaged.py. Runtime của phiên xác nhận lỗi. [Log](/D:/CODE/codex-post-migration-lab/review-general.jsonl) |
| code-review-mattpocock | PASS | Phiên model dùng local SPEC.md, báo riêng Standards/Spec và tìm đúng ba phạm vi committed/staged/unstaged. Git status giữ nguyên sau review. [Log](/D:/CODE/codex-post-migration-lab/review-two-axis.jsonl) |
| planner → developer → reviewer | PASS | Ba vai trò chạy theo thứ tự trong phiên model audit. Planner lập tiêu chí và chỉ đọc. Developer tạo index.html, api.py và chỉnh index.html qua thao tác riêng. Reviewer chỉ đọc và báo kết quả. Các bước ghi dùng workspace D: vốn đã được cấp quyền. |
| C++17 đơn giản | PASS | Phiên model không có sự kiện gọi tool hoặc mở skill. Mã sinh ra biên dịch bằng g++, đạt 3/3 ca dữ liệu giả. [sum.cpp](/D:/CODE/codex-post-migration-lab/sum.cpp) |

## Vấn đề và phương án xử lý

| Mức độ | Vấn đề | Phương án |
|---|---|---|
| Trung bình | D:\Codex còn một frontend-development có nội dung khác bản Global và hiện cùng tên khi mở workspace cũ. | Đối chiếu nội dung và xác định bản cần giữ trước khi lưu trữ hoặc dọn. Trong lúc chờ, dùng workspace mới. |
| Thấp | .codex trực tiếp trong workspace mới còn ba agent và cấu hình từ cây cũ. Lớp config hiện disabled. Sau khi thay đổi trust, các tệp có thể trở thành cấu hình phạm vi project. | Nếu chỉ cần lưu trữ, sau khi xác nhận hãy đưa .codex cũ vào một thư mục archive ngoài đường dẫn tự nạp. |
| Thấp | API Python mẫu dùng urlsplit. Reviewer ghi nhận request target sai định dạng có thể ném ValueError. Ca HTTP hợp lệ trong audit đều đạt. | Với fixture nếu cần mở rộng, xử lý lỗi phân tích URL thành JSON 400 và thêm test tương ứng. |
| Thấp | Chưa chạy tích hợp backend với Express/Fastify, Zod, PostgreSQL hoặc Redis thật. | Chạy trong môi trường thử nghiệm đã có các phụ thuộc phù hợp khi được phép. |

## Dọn ổ D sau khi có xác nhận

- Có thể dọn sau khi duyệt: D:\Codex\projects (rỗng), D:\Codex\.codex (khớp hash), D:\Codex\backup-global-audit-20261201-013008-547375 (khớp hash) và D:\Codex\README.md (đã có bản cập nhật tại đích).
- Giữ lại để đối chiếu: D:\Codex\.agents, đặc biệt frontend-development có nội dung khác. Chưa nên dọn nguyên thư mục D:\Codex.
- Lab D:\CODE\codex-post-migration-lab chứa fixture, log và ảnh bằng chứng của audit. Các bản gốc và mọi bản sao lưu vẫn được giữ.
