# Kiểm toán Agentic Awesome Skills cho GeoCare

Ngày 11/12/2026. Trạng thái **chờ phê duyệt**.

Đây là bản kiểm toán trước chuyển đổi. Xem [Completion Report](COMPLETION-REPORT.md) để biết trạng thái đã triển khai và kết quả nghiệm thu.

## Quyết định đề xuất

Ưu tiên hai skill phạm vi dự án là **`fixing-accessibility`** cho Web và **`react-native-skills`** cho Mobile. Giữ **`upgrading-expo`** làm ứng viên gọi theo yêu cầu nâng SDK. Giải quyết hai tên đang bật trùng, đối chiếu 22 cặp alias Composio và xác minh lại đường nạp Global trước khi bổ sung bất kỳ skill nào.

Chỉ tạo báo cáo và dữ liệu đối chiếu. Các skill, trạng thái bật/tắt, cấu hình Codex và mã nguồn GeoCare chưa được sửa. Repository nguồn được tải vào đường dẫn tạm, đọc trực tiếp từ object Git. Không chạy script, cài dependency, checkout plugin hoặc gọi dịch vụ do repository đề xuất.

## Phạm vi và phiên bản

| Nguồn | Phiên bản hoặc đường dẫn | Kết quả |
| --- | --- | --- |
| Agentic Awesome Skills (AAS) | Git commit `73a0b07d7b048b69e27705f4c619abbd3b17fcb0` | 3.434 tệp trong `skills/`, 7.493 tệp ngoài cây này, trong đó 6.703 trùng byte với ít nhất một tệp trong cây chính |
| Awesome Codex Skills (ACS) | `.codex/skills/codex`, commit `0930e1373789d2eda449039f7ac154b33031de89` | 880 tệp |
| Global Skills | `global/skills/` | 11 tệp trong workspace. Truy vấn runtime không trả về các đường dẫn này |
| Project Skills | Workspace và `projects/GeoCare` | 0 phát hiện; cả hai kết quả runtime đều không có scope repo |
| System và plugin | Hồ sơ Windows và cache plugin | 7 tệp system trên đĩa, 64 tệp cache. Runtime CLI trả về 6 system và 8 plugin |
| Backup | `backups/`, `projects/GeoCare/backups/` | Loại khỏi tập đối chiếu đang dùng. Các bản lưu vẫn phục vụ khôi phục |

[Commit AAS](https://github.com/sickn33/agentic-awesome-skills/tree/73a0b07d7b048b69e27705f4c619abbd3b17fcb0) · [Commit ACS](https://github.com/composio-community/awesome-codex-skills/tree/0930e1373789d2eda449039f7ac154b33031de89) · [Cơ chế nạp skill của Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

Truy vấn chỉ đọc `skills/list` trên hồ sơ ADMIN, với cả hai thư mục làm việc, trả về **894 mục bật** mỗi nơi, gồm 880 ACS, 8 plugin và 6 system, cùng 0 lỗi do endpoint báo cáo. README workspace mô tả junction `.agents/skills` nhưng kết quả runtime hiện tại chưa xác nhận đường nạp đó. Cache chứa nhiều phiên bản, ví dụ hai bản `visualize`; kết quả CLI chỉ nạp một. Catalog plugin được cung cấp trong phiên IDE có thể khác runtime CLI, nên giai đoạn nghiệm thu phải kiểm tra cả hai. [Kết quả runtime](runtime-skills.json) · [README workspace](../../README.md)

## Trùng tên

Tên lấy từ frontmatter `name` và so không phân biệt hoa/thường. So thêm tên chuẩn hóa và tên thư mục để phát hiện cách đặt tên khác. 14 tên trùng trực tiếp trong cây `skills/` của AAS:

| Bản hiện có | Các tên trùng | Đề xuất |
| --- | --- | --- |
| Global workspace | `code-review`, `frontend-design`, `nodejs-backend-patterns` | Ưu tiên bản Global sau khi xác minh đường nạp |
| ACS | `brand-guidelines`, `canvas-design`, `file-organizer`, `helium-mcp`, `internal-comms`, `mcp-builder`, `slack-gif-creator`, `theme-factory`, `webapp-testing` | Không thêm bản AAS vào đợt tích hợp |
| ACS và System | `skill-creator`, `skill-installer` | Giữ bản System. Trình phê duyệt tắt riêng đường dẫn ACS của mỗi skill |

Có 16 cặp khớp tên giữa cây chính AAS và hệ hiện tại: hai tên khớp với cả ACS lẫn System. Tính cả các bản đóng gói AAS, bảng có 64 cặp khớp tên và 90 gợi ý từ văn bản. Hai tập AAS và hệ hiện tại không có cặp trùng byte hoặc trùng hash phần thân sau chuẩn hóa khoảng trắng trong phép đo này.

Các file đóng gói plugin và alias được liệt kê chi tiết trong [bảng đối chiếu đầy đủ](matches.csv). Output runtime xác nhận hai nhóm System/ACS xuất hiện hai lần theo tên, nên điều kiện một bản bật **chưa đạt**. Ngoài hai tên trùng trực tiếp, **22 nhóm alias Composio** khác dấu gạch dưới/gạch nối cũng có hai bản bật theo đường dẫn runtime. Phần thân Markdown khác nhau trong cả 22 nhóm. Ví dụ Google Maps và Docker Hub cùng mô tả thao tác trên một dịch vụ nhưng khác chi tiết workflow, nên cần so quyền connector và thao tác riêng trước khi chọn bản. [Danh sách bản chuẩn dự kiến](activation-plan.csv). Hai bản `visualize` trong cache là trường hợp khác: bản runtime CLI quan sát được chỉ có một. [Va chạm tên trên đĩa](local-collisions.csv) · [Kết quả runtime](runtime-skills.json)

## Trùng chức năng, nội dung và chất lượng

Dùng SHA-256 cho nội dung nguyên byte, thêm hash phần thân đã chuẩn hóa khoảng trắng để phát hiện bản sao khác frontmatter. Gợi ý chức năng dùng TF-IDF/cosine trên tên, slug, mô tả và 11.000 ký tự đầu SKILL.md. Điểm cao là tín hiệu để đọc đối chiếu. Hướng dẫn khác ngôn ngữ hoặc mô tả ngắn có thể bị xếp hạng thấp. Bảng dưới ghi những nhóm liên quan GeoCare đã được đối chiếu định tính. Rubric gồm phạm vi/kích hoạt, quy trình và ví dụ, bước kiểm chứng, rào chắn vận hành và tương thích môi trường. Số từ trong inventory dùng để định vị, chất lượng dựa trên các tiêu chí trên.

| AAS | Bản địa gần nhất | Chất lượng và quyết định |
| --- | --- | --- |
| `frontend-design`, `design-system` | Global `frontend-design`, `frontend-development`, plugin Figma | Bản AAS trùng tên có checklist, ví dụ và kiểm tra tính khả thi, nhưng nhiều đầu ra quy trình hơn. Global có hướng dẫn thị giác chi tiết và quy trình critique; GeoCare đã có design system và ánh xạ màn hình. Giữ bản Global và plugin Figma cho thao tác trên file |
| `figma`, `figma-designer`, `figma-automation` | Figma plugin, Global `image-to-code` | Chồng lấn lấy bối cảnh thiết kế, tạo hoặc ánh xạ thiết kế. Ưu tiên plugin kết nối Figma và dùng Global khi đầu vào là ảnh. Connector bên thứ ba cần một phê duyệt riêng về tài khoản và quyền |
| `code-review` | Global `code-review`, `code-review-mattpocock`, System `review-agent`, ACS `pr-review-ci-fix` | AAS có taxonomy, quy trình phản biện trước khi báo lỗi và báo cáo có bằng chứng, chi tiết hơn Global. Một số workflow tăng độ phức tạp, gồm phân công review. Giữ Global cho review chung, chuyên gia Matt Pocock khi cần đối chiếu spec và chuẩn repo |
| `nodejs-backend-patterns` | Global cùng tên, `backend-patterns`, `backend-development` | AAS ngắn và thiên về tóm tắt. Bản Global có tài liệu ví dụ sâu hơn. Các skill backend có giao nhau về API, middleware và xác thực; giữ `backend-development` làm điểm vào chung và chỉ gọi skill Node.js khi triển khai đã chọn stack |
| `webapp-testing`, `playwright-skill` | ACS `webapp-testing`, plugin thao tác trình duyệt | AAS `webapp-testing` làm rõ giới hạn Windows, định danh server và dữ liệu thử. `playwright-skill` thêm executor Node với hướng dẫn responsive và trace nhưng địa bàn công việc trùng lớn. Giữ ACS; nếu cần kiểm thử tự động lâu dài, đánh giá test runner trong dự án riêng |
| `concise-planning` | ACS `create-plan` | Cùng chuyển yêu cầu thành checklist triển khai. Điểm văn bản 0,521. Giữ ACS cho lập kế hoạch thông thường |
| `internal-comms-community`, `internal-comms-anthropic`, `brand-guidelines-community`, `brand-guidelines-anthropic` | ACS `internal-comms`, `brand-guidelines` | Các biến thể chồng lấn soạn bản cập nhật nội bộ hoặc áp dụng style thương hiệu. Tên thương hiệu, tài sản và audience có thể khác; giữ bản đã dùng, chưa có mục tiêu GeoCare cho các biến thể |
| `activecampaign-automation`, `cal-com-automation` | ACS `active-campaign-automation`, `cal-automation` | Chồng lấn theo đúng dịch vụ, ưu tiên một connector khi có nhu cầu thật. Ngược lại, điểm giữa Google Sheets và Excel hoặc Google Analytics và Google Ads phản ánh từ vựng chung; API và dữ liệu riêng nên giữ nhận diện riêng |
| `file-organizer` | ACS cùng tên | ACS có bước kiểm tra trùng và xác nhận trước khi xóa. AAS có thể dùng làm nguồn đối chiếu; giữ bản hiện có |
| `skill-creator`, `skill-installer` | System và ACS cùng tên | System tích hợp với Codex và có quy trình kiểm tra, đích cài mặc định và bất biến vận hành rõ hơn cho môi trường này. Đề xuất chọn System |
| `pdf-official`, `xlsx-official` và alias `pdf`, `xlsx` | Plugin `pdf:pdf`, `spreadsheets:Spreadsheets`, ACS `Excel Automation` | Plugin đã bao phủ xử lý artifact; Excel Automation chủ yếu thao tác dịch vụ qua connector. Không thêm bản tài liệu của AAS. Hai alias nguồn là symlink Git |
| `fixing-accessibility`, `better-accessibility`, `accessibility-compliance-accessibility-audit` | Global `frontend-development`, `unslop-anything`, ACS `webapp-testing` | Các baseline có kiểm tra giao diện chung. `fixing-accessibility` thêm quy trình sửa HTML/ARIA, focus và lỗi biểu mẫu đủ cụ thể; chọn một trong ba. Dùng plugin test để kiểm chứng bằng trình duyệt |
| `react-native-skills`, `react-native-architecture` | Global `unslop-anything`, `imagegen-frontend-mobile` | Global mạnh về chất lượng UI và ảnh. `react-native-skills` có bộ quy tắc riêng về chi phí render, list, animation và kiểm tra phiên bản trước khi áp dụng snippet. `react-native-architecture` ngắn hơn và có phần tổng quát trùng. Chọn một |
| `geospatial-python` | ACS Google Maps, Geoapify và Geocodio Automation | Chức năng xử lý dữ liệu không gian khác connector tra cứu địa chỉ. GeoCare hiện dùng dữ liệu minh họa; chưa có yêu cầu pipeline Python. Để sau khi có đầu vào và mục tiêu dữ liệu cụ thể |

Các công cụ so sánh tự động không xác nhận tương đương ngữ nghĩa hoặc rằng một skill chạy tốt trên Windows. Bảng [cặp khớp](matches.csv) chứa mọi cặp tên/hash được bắt và các gợi ý văn bản có điểm từ 0,36 trong ba kết quả gần nhất, bao gồm cả các bản đóng gói. [Ba hàng xóm văn bản](nearest.csv) giữ kết quả yếu để tra cứu năng lực không trùng tên. [Danh mục SKILL.md](inventory.csv) chứa đường dẫn, nguồn khai báo, dấu hiệu rủi ro, độ dài và hash.

## Năng lực nên bổ sung

| Ưu tiên | Skill và nguồn khai báo | Lợi ích với GeoCare | Điều kiện phê duyệt |
| --- | --- | --- | --- |
| 1 | [`fixing-accessibility`](https://github.com/sickn33/agentic-awesome-skills/tree/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/skills/fixing-accessibility), [ibelick/ui-skills](https://github.com/ibelick/ui-skills), MIT khai báo | Web React/Vite. Kiểm tra và sửa label, focus, điều hướng bàn phím, dialog, tương phản và lỗi form | Chỉ thị Markdown, không có script đi kèm tại cây này. Dùng dữ liệu mẫu và đo trực tiếp trên các viewport dự án yêu cầu |
| 2 | [`react-native-skills`](https://github.com/sickn33/agentic-awesome-skills/tree/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/skills/react-native-skills), [Vercel Labs agent-skills](https://github.com/vercel-labs/agent-skills) | Mobile đang khai báo Expo ~58.1.0 và React Native ^0.88.1. Bổ sung hướng dẫn đo render, list và animation. Đọc cùng quy trình UI hiện tại | Nhập bộ tài liệu và rule Markdown đã duyệt. Kiểm tra license phiên bản upstream và API với package hiện có. Không thêm Reanimated, FlashList hoặc Expo Router như hệ quả mặc định |
| 3 | [`upgrading-expo`](https://github.com/sickn33/agentic-awesome-skills/tree/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/skills/upgrading-expo), [Expo Skills](https://github.com/expo/skills), MIT khai báo | Quy trình pin phiên bản, tương thích dependency, kiểm tra bằng Expo Doctor và test export. Khác tư vấn UI hoặc hiệu năng RN | Chỉ dùng khi có yêu cầu nâng SDK đã được duyệt. Xác minh các lệnh thay dependency, dọn cache và prebuild trên nhánh thử nghiệm |
| Chờ nhu cầu | `expo-dev-client` và `vitest-skill` | Dev client có giá trị nếu Expo Go thiếu native module. Vitest bổ sung chiến lược test Web khi đã quyết định thêm framework; Mobile đã có `node --test` | Cần quyết định về Profile EAS, signing và chi phí cho dev client hoặc chọn test runner cho Web. Giữ dev client và Vitest ngoài đợt đầu |

[Manifest Web](../../projects/GeoCare/frontend/package.json) · [Manifest Mobile](../../projects/GeoCare/mobile/package.json) · [Hướng dẫn GeoCare](../../projects/GeoCare/AGENTS.md)

## Nguồn gốc, mã đi kèm và quyền truy cập

- Commit nguồn đã được cố định. Git báo trạng thái chữ ký `N` cho commit HEAD đã tải, tức không có chữ ký commit để xác minh trong phép kiểm tra này. Repository phân biệt MIT cho mã/tooling với CC BY 4.0 cho văn bản gốc và quy định ngoại lệ upstream. Trước khi sao chép, đối chiếu từng ứng viên với upstream tại commit cụ thể, so diff, giữ attribution và license cần thiết. Dòng `source` là khai báo của bản đóng gói. [License nội dung](https://github.com/sickn33/agentic-awesome-skills/blob/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/LICENSE-CONTENT) · [Bảng nguồn](https://github.com/sickn33/agentic-awesome-skills/blob/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/docs/sources/sources.md)
- Trong 3.434 tệp cây chính, 237 mục có tệp kèm thuộc nhóm script, mã, dependency hoặc executable theo bộ lọc. Dấu hiệu văn bản gồm 2.452 mục có URL/từ khóa mạng, 1.384 nhắc credential, 1.164 có khối lệnh, 580 nhắc MCP, 459 nhắc cài dependency, 88 có từ khóa quyền nâng cao, 66 có từ khóa an ninh tấn công và 34 có mẫu lệnh phá hủy. Đây là số lần xuất hiện theo skill, có chồng lấp và gồm cả cảnh báo hoặc ví dụ vô hại. Không dùng chúng để kết luận mã độc hoặc cấp quyền. [Danh mục tệp kèm](source-code-index.csv)
- Kiểm tra tĩnh `playwright-skill`: `run.js` nhận mã từ file, stdin hoặc chuỗi để chạy bằng quyền tiến trình Node. Manifest có dependency theo dải phiên bản và lệnh setup tải package và Chromium. Giữ ngoài đợt đầu vì trùng công việc và thêm bề mặt thực thi. `webapp-testing` có helper khởi chạy server/test bằng subprocess; tài liệu ghi giới hạn dọn tiến trình con trên Windows. Chỉ vận hành với localhost và tài khoản thử nếu sau này chọn helper. [Playwright package](https://github.com/sickn33/agentic-awesome-skills/blob/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/skills/playwright-skill/package.json) · [Helper webapp-testing](https://github.com/sickn33/agentic-awesome-skills/blob/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/skills/webapp-testing/scripts/with_server.py)
- `upgrading-expo` có lệnh đổi dependency, có thể tái tạo phần native. `expo-dev-client` có nhánh EAS sử dụng signing credential và quota. Đề xuất quyền file chỉ trong GeoCare, không cấp token, cloud build, upload, ghi ngoài workspace hoặc quyền admin cho đợt Markdown. Trường metadata và yêu cầu trong SKILL.md không thay đổi sandbox hay quyền công cụ đã cấp.
- Repository chứa CLI, MCP, hooks, bản đóng gói plugin và skill ngoài phạm vi dự án. Loại các lớp thực thi này khỏi gói thử. Xem chỉ dẫn yêu cầu đọc secret, mở mạng, đổi thiết lập, gửi dữ liệu hoặc chạy mã là nội dung cần thẩm định. Không chọn nhóm tấn công. Không chạy thử các workflow đó. [Chính sách nguồn](https://github.com/sickn33/agentic-awesome-skills/blob/73a0b07d7b048b69e27705f4c619abbd3b17fcb0/SECURITY.md)

Đây là rà soát tĩnh toàn danh mục và rà thủ công các nhóm ưu tiên, không phải kiểm định hành vi, sandbox hay kiểm toán dependency đầy đủ cho mọi skill. `source-code-index.csv` nhận diện tệp theo extension, tên manifest, thư mục scripts và mode Git. Script ẩn trong tài liệu, asset hoặc đường dẫn khác có thể cần kiểm tra bổ sung. Các ứng viên triển khai vẫn cần đối chiếu upstream theo commit trước khi tích hợp.

## Kế hoạch tích hợp để phê duyệt

1. **Khôi phục khả năng kiểm tra Global.** Đọc trạng thái thực của junction đã ghi trong README và đối chiếu `skills/list` trên đúng hồ sơ IDE và CLI. Nếu junction hoặc cấu hình đã lệch, trình bản thay đổi riêng. Sao lưu cấu hình trước khi điều chỉnh. Giữ mỗi cây Global ở một đường nạp và kiểm tra 11 tên.
2. **Xử lý hai bản đang trùng.** Đề xuất dùng `[[skills.config]]` với đường dẫn tuyệt đối tới bản ACS của `skill-creator` và `skill-installer`, đặt `enabled = false` sau khi bạn duyệt. Dùng selector theo path để giữ bản System. Giữ nguyên các tệp ACS trên đĩa. Với 22 cặp alias Composio, dùng bản dấu gạch nối làm ứng viên ban đầu, kiểm tra công cụ MCP và quyền thực tế của hai bản rồi trình phê duyệt từng path. Nếu bản còn lại có thao tác riêng cần thiết, giữ quyết định mở đến khi chọn được một bản bao phủ yêu cầu. Không gộp hai phiên bản cache chỉ vì chúng có cùng tên nếu runtime chỉ nạp một. [Cấu hình bật/tắt từng skill](https://learn.chatgpt.com/docs/build-skills#enable-or-disable-local-codex-skills)
3. **Chốt gói thử theo dự án.** Duyệt riêng `fixing-accessibility` và `react-native-skills`. Ghim upstream commit và SHA-256; chỉ chọn thư mục tài liệu cần thiết. Trình danh sách từng tệp, license, quyền và mọi diff so với upstream. Đích đề xuất là `projects/GeoCare/.agents/skills/`, với một thư mục cho mỗi skill. Dành `upgrading-expo` cho yêu cầu nâng cấp cụ thể.
4. **Nghiệm thu.** Trước thay đổi, ghi lại baseline cả Web/Mobile và kết quả runtime. Sau thay đổi được duyệt, truy vấn từ root workspace và GeoCare trong IDE/CLI. Đếm theo tên chuẩn hóa, alias đã xác nhận và đường dẫn thực; mỗi nhóm được chọn phải có đúng một mục bật. Xác minh hai ứng viên chỉ có trong scope GeoCare và không làm tăng xung đột. Kiểm tra Web bằng bàn phím, dialog/form và Mobile bằng luồng Auth/Home hoặc review list với dữ liệu giả. Không tự gửi dữ liệu hoặc bật connector.
5. **Hoàn tác.** Dùng bản sao cấu hình và danh sách tệp để đảo đúng phần tích hợp. Có thể tắt ứng viên bằng selector chính xác nếu cần dừng sử dụng trước khi quyết định dọn file. Chạy lại `skills/list` và đối chiếu baseline.

Các nhóm có mục tiêu khác nhau có thể cùng tồn tại nếu mô tả kích hoạt rõ ràng, chẳng hạn review thông thường và review theo spec, hoặc tài liệu Excel cục bộ và connector Excel Online. Tiêu chí “một bản” áp dụng cho cùng identity, alias thực hoặc cùng workflow đã xác nhận tương đương.

## Tệp kèm

- [inventory.csv](inventory.csv) — các SKILL.md nguồn và cục bộ, cùng thuộc tính, hash, origin và dấu hiệu rủi ro.
- [matches.csv](matches.csv) — cặp trùng tên, tên chuẩn hóa/slug, hash và gợi ý gần nội dung.
- [nearest.csv](nearest.csv) — tối đa ba kết quả gần nhất cho mỗi tệp nguồn để kiểm tra bổ sung.
- [activation-plan.csv](activation-plan.csv) — 25 nhóm cục bộ, số bản bật quan sát được và đường dẫn ứng viên để phê duyệt.
- [local-collisions.csv](local-collisions.csv) — nhóm tên chuẩn hóa trùng trong tập tệp cục bộ.
- [source-code-index.csv](source-code-index.csv) — đường dẫn Git và object ID cho tệp cần kiểm tra quyền hoặc thực thi.
- [runtime-skills.json](runtime-skills.json) — kết quả bật/tắt quan sát được từ hai thư mục làm việc trên hồ sơ Windows.
