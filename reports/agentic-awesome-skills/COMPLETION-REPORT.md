# Completion Report · Chuyển ACS sang AAS

Ngày 11/12/2026. Đã chuyển đổi trên hồ sơ Codex Windows và xác minh bằng CLI cùng endpoint App Server của bản Codex đi kèm VS Code. Còn một phép kiểm tra trực tiếp trong giao diện IDE.

## Cấu trúc và số lượng

| Thành phần | Trước | Sau |
| --- | --- | --- |
| Thư viện chung | `C:\Users\ADMIN\.codex\skills\codex\`, 880 ACS đang nạp | `global/skill-library/aas/source.git`, catalog Git bare với 3.434 SKILL.md ở cây chính, nằm ngoài cây nạp |
| Global Skills | `global/skills/`, 11 skill trên đĩa. Junction hồ sơ thiếu | `.agents\skills` trong hồ sơ ADMIN trỏ tới `global/skills`. 11 skill đã nạp |
| Global Agents | `global/agents/`, chưa có đường nạp hồ sơ | `.codex\agents` trỏ tới thư mục hiện có. Xác minh hash cả ba TOML và gọi thử đủ ba vai trò |
| GeoCare | 0 Project Skills | `projects/GeoCare/.agents/skills/` chứa 2 skill |
| System và plugin | 6 System và 8 plugin trong baseline CLI | 6 System và 8 plugin cùng đường dẫn, tên và trạng thái |
| Backup | Chưa có backup cho lần chuyển đổi | `C:\Users\ADMIN\.codex\migration-backups\acs-to-aas-20261211\`, gồm cây `ACS`, `config.toml` và `baseline.json` |

| Phạm vi chạy `skills/list` | Bật trước | Bật sau |
| --- | ---: | ---: |
| Workspace | 894 | 25 |
| GeoCare | 894 | 27 |

[Đang bật, gồm tên và path](active-skills.csv) · [Runtime trước](runtime-before-migration.json) · [Runtime sau](runtime-after-migration.json) · [880 mục ACS đã gỡ](acs-retirement.csv)

Kiểm tra các gốc hồ sơ, workspace và dự án liên quan đến ACS. Thư mục ACS ban đầu là thư mục thường, cây backup được kiểm tra không có junction/symlink và hồ sơ không có selector ACS trỏ trực tiếp trong cấu hình được kiểm tra. Cấu hình gốc đã được sao lưu và đối chiếu SHA-256. Cây ACS được chuyển nguyên trạng trên cùng ổ đĩa ra khỏi loader, giữ 1.130 tệp kể cả metadata Git. Đích cũ đã biến mất, và mọi hash trong backup khớp manifest. Hai junction mới trỏ đúng thư mục Global hiện có. Thao tác thực hiện bằng tài khoản Windows hiện tại, không nâng quyền administrator.

Byte nội dung của Global Skills, Global Agents và cấu hình Codex khớp baseline. Các thư mục mã nguồn Web và Mobile không có diff. `source.git` chứa object Git, không có bản checkout của 3.434 skill và không được Codex nạp.

## Skill đã chọn và nguồn

| Skill AAS | Phạm vi và kiểm tra |
| --- | --- |
| `fixing-accessibility` | GeoCare Web. Kiểm tra hướng dẫn form, bàn phím, dialog, tên truy cập và focus. Kho gốc cũ đã chuyển nội dung. So sánh với `ibelick/skills` tại `9cbc21ecaadc099e4ba6478b051b615cbe9d066a` và lưu MIT LICENSE với bản chọn. Bản AAS thêm metadata, ví dụ sửa label và phân biệt tab stop của widget kết hợp. Nhãn `critical` trên index được đối chiếu với nội dung, chỉ toàn Markdown và ví dụ HTML |
| `react-native-skills` | GeoCare Mobile. Kiểm tra entry và các rule về render, list, animation và điều kiện tương thích. So sánh với `vercel-labs/agent-skills` tại `18e8440f8e9eebe072fe1617bf19af957e942a97`. Upstream khai báo MIT trong frontmatter và README. Bản AAS dùng tên khác upstream, tách rule Markdown và nhắc kiểm tra API theo Expo/RN hiện có |

40 blob Markdown của hai thư mục đã được đối chiếu, gồm 22 tệp trùng byte và 18 tệp khác upstream. Hai gói đang nạp gồm Markdown, notice và tệp giấy phép. Không thêm script, dependency, connector, hook hoặc quyền. Các ví dụ trong rule Mobile có thư viện tùy chọn, và tiếp tục phải phù hợp package dự án khi áp dụng. `upgrading-expo` chỉ được thử tìm và đọc từ catalog.

[Hash từng tệp](selected-provenance.csv) · [AAS commit đã ghim](https://github.com/sickn33/agentic-awesome-skills/tree/73a0b07d7b048b69e27705f4c619abbd3b17fcb0) · [Upstream accessibility](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/fixing-accessibility) · [Upstream React Native](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-native-skills)

## Năng lực giữ lại và khoảng trống

- Tạo và cài skill giữ ở System. Lập kế hoạch giữ ở `planner`. Rà soát thay đổi giữ ở Global `code-review` và `reviewer`, với `code-review-mattpocock` cho review theo spec và chuẩn repo. Các mục này có mục tiêu kích hoạt riêng.
- Kiểm tra giao diện tương tác còn qua công cụ trình duyệt và computer-use. Trình chạy Playwright và helper ACS đã rời loader. AAS `webapp-testing` để tra cứu khi có yêu cầu; cần duyệt phần thực thi và tương thích Windows trước khi dùng. Thiết kế GeoCare giữ hướng dẫn Global và tài liệu dự án; các quy trình dựng canvas và bộ brand mẫu riêng của ACS đã rời loader.
- Quy trình tự động xử lý PR comment, sửa CI và chạy lại pipeline chưa có bản thay thế hoạt động đã xác nhận. `github-actions-debugger` và `gh-review-requests` là ứng viên theo nhu cầu. `file-organizer` trong AAS vẫn tra cứu được, và cần so lại chính sách di chuyển/xóa trước khi kích hoạt.
- 832 hướng dẫn Composio khỏi cây nạp, gồm 22 cặp alias cùng dịch vụ. Các plugin và connector hiện có được giữ. Phạm vi theo dịch vụ, như Google Maps, Sentry, Datadog, Notion và Linear, cần so OAuth, thao tác riêng và workflow trước khi thêm bản thay thế. Những skill độc lập chưa có bản tương đương hoạt động được ghi từng dòng trong [bảng ACS đã gỡ](acs-retirement.csv).

## AAS Core

Core cung cấp truy vấn catalog, đọc nội dung, compose/validate stack và tạo preview từ các ID agent chọn. Xác thực stack kiểm tra cấu trúc và danh tính catalog. Khả năng vận hành của skill và quyền thực tế vẫn cần được đánh giá riêng. Hướng dẫn Core mô tả thiết lập MCP cho Windows, trong đó configure có thể ghi cấu hình host và runtime cache. Apply và recovery còn ở chế độ thử nghiệm.

Đã chọn tìm kiếm cục bộ, chỉ đọc bằng `skills_index.json` và Git object trong commit đã ghim. Kiểm thử chọn theo ID cho cả hai skill GeoCare và `upgrading-expo` đạt. Chưa chạy AAS Core hoặc quy trình apply. Nếu cần preview stack tự động về sau, kiểm tra release và dependency của Core trước khi chọn một cấu hình chỉ đọc. [Cách tra cứu hiện tại](../../global/skill-library/aas/README.md) · [Tài liệu AAS Core](https://github.com/sickn33/agentic-awesome-skills/blob/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/docs/users/aas-core.md)

## Kết quả kiểm thử

| Phép thử | Kết quả |
| --- | --- |
| Global và Project discovery | Đạt qua `skills/list` có `forceReload`, đúng hai CWD. 11 Global ở cả hai nơi và 2 Project chỉ trong GeoCare |
| Tìm, chọn AAS theo ID | Đạt với `fixing-accessibility`, `react-native-skills`, `upgrading-expo`. Catalog không được nạp hàng loạt |
| Va chạm tên và alias | Đạt khi chuẩn hóa chữ hoa/thường và dấu gạch. 0 tên trùng ở hai CWD. Hai bản System giữ đúng một mục mỗi tên. 22 cặp alias ACS đã rời loader. Đối chiếu chức năng thủ công cho nhóm ảnh hưởng GeoCare trong báo cáo kiểm toán |
| Planner → Developer → Reviewer | Đạt qua CLI ephemeral, sandbox chỉ đọc, với bài toán giả giới hạn số nguyên về 0–10. Có ba lượt spawn và wait theo thứ tự. Reviewer xác nhận ba đầu vào mẫu |
| Rollback | Đạt khi khôi phục cây ACS và bỏ các đường nạp vừa thêm, đưa danh sách runtime trở lại đúng baseline của cả hai CWD. Đã áp dụng lại chuyển đổi và kiểm tra trạng thái cuối |
| Codex IDE | Backend của extension VS Code đã được thử bằng đúng executable kèm extension và lệnh App Server. Kiểm tra giao diện của phiên VS Code đang mở còn thiếu, vì phiên này không có runtime Computer Use `node_repl` để tương tác UI |

[Bằng chứng ba agent](agent-smoke.json) · [Bằng chứng rollback](runtime-rollback-rehearsal.json) · [Kiểm toán chức năng và rủi ro](README.md)

Agents dùng trong smoke test gồm `planner`, `developer`, `reviewer`. Skills dùng trong chuyển đổi gồm `skill-installer` để đối chiếu cài đặt và `computer-use` để kiểm tra khả năng xác minh giao diện. Hai skill AAS được kiểm tra nội dung và khả năng nạp, chưa dùng để chỉnh giao diện dự án.

## Rollback

Thực hiện khi các phiên Codex đã ngừng thao tác skill. Backup nằm trong hồ sơ ADMIN và có manifest hash. Trước khi đổi, so lại hash của `ACS` với mục `acs` trong `baseline.json`. Chỉ thực hiện nếu đường đích ACS trống và cả hai junction vẫn đúng đích ghi dưới đây.

1. Chuyển hai thư mục project skill `fixing-accessibility` và `react-native-skills` ra dưới `global/skill-library/aas/` hoặc một thư mục khác ngoài loader. Giữ các mục project được thêm sau chuyển đổi.
2. Bỏ hai junction do lần chuyển đổi tạo bằng thao tác xóa liên kết thư mục **không đệ quy**. `C:\Users\ADMIN\.agents\skills` phải trỏ tới `<workspace>\global\skills`. `C:\Users\ADMIN\.codex\agents` phải trỏ tới `<workspace>\global\agents`. Dùng `[IO.Directory]::Delete(<đường dẫn junction>, $false)` sau khi xác minh `LinkType` và `Target`. Hai thư mục đích phải còn nguyên.
3. Chuyển nguyên thư mục `ACS` từ backup về `C:\Users\ADMIN\.codex\skills\codex`, ví dụ dùng `[IO.Directory]::Move(<đường dẫn backup ACS>, <đường dẫn ACS cũ>)`. Bản cấu hình gốc chưa được sửa trong lần chuyển đổi này. Chỉ phục hồi `config.toml` từ backup nếu cần trả lại cấu hình cũ sau một thay đổi khác đã được đánh giá.
4. Mở phiên mới, đối chiếu `skills/list` trong workspace và GeoCare với snapshot trước chuyển đổi. Lần diễn tập trả lại 894 mục bật ở cả hai nơi. Catalog AAS có thể nằm ngoài loader trong lúc rollback.
