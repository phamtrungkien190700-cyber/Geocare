# GeoCare · Completion Report giai đoạn A

**Trạng thái: bộ thiết kế ưu tiên chờ duyệt.** Đã lưu 27 PNG Mobile riêng biệt gồm 4 màn chuyển từ Figma, 21 màn hoặc trạng thái bổ sung và 2 tờ component. [Xem từng PNG trong bảng ánh xạ](DESIGN-MAPPING.md)

## Figma Analysis

| Frame đã đọc | ID | PNG xuất gốc |
|---|---|---|
| 01 · GeoCare — Home & map | 4:2 | [home-map.png](references/figma/home-map.png) |
| 02 · GeoCare — Create support request | 4:213 | [create-support-request.png](references/figma/create-support-request.png) |
| 03 · GeoCare — Live dispatch | 4:431 | [live-dispatch.png](references/figma/live-dispatch.png) |
| 04 · GeoCare — Completion & rating | 4:636 | [completion-rating.png](references/figma/completion-rating.png) |

Figma MCP xác nhận file có một page với bốn frame cấp màn hình, đều 393 × 852. Đã đọc metadata, PNG và thuộc tính lớp qua plugin API chỉ đọc. Xác định Inter, teal/coral/evergreen, khiên có dấu cộng, map pastel, sheet trắng bo góc, vị trí CTA, bóng, spacing và lưới thủ công. Không phát hiện bộ biến cục bộ, component/instance trong bốn frame, prototype reaction hoặc điểm bắt đầu luồng. Các route Web và nội dung của từng frame cung cấp bằng chứng về chuỗi luồng. [Figma gốc](https://www.figma.com/design/xJlNSBGL22wHp2SIk1A8yo?node-id=0-1) · [Thông số thiết kế](DESIGN-SYSTEM.md)

Đã đọc báo cáo nghiệp vụ, hình E‑R, lược đồ DOCX, hướng dẫn Global và project, README, khai báo frontend, route và CSS liên quan. Khác biệt bảy thực thể trong báo cáo và tám quan hệ trong lược đồ được ghi trong tài liệu luồng. Giữ Frontend Web là phương án đề xuất, và module Mobile riêng chờ quyết định ở giai đoạn B. [USER-FLOWS.md](USER-FLOWS.md)

## Skills Usage

| Skill đã đọc | Áp dụng và kết quả |
|---|---|
| [frontend-design](../../../global/skills/frontend-design/SKILL.md) | Bám brief và nhận diện hiện hữu, phân bậc thị giác theo nhóm hành động, tiết chế cảnh nền, ưu tiên chữ đọc được. Kết quả thể hiện trong Design System và bố cục Home. |
| [imagegen-frontend-mobile](../../../global/skills/imagegen-frontend-mobile/SKILL.md) | Một ảnh dọc cho mỗi màn/trạng thái, bố cục native, safe area, kiểm tra typography, tiết tấu onboarding, nhất quán ở điều hướng. Kết quả lưu trong mobile/. |
| [imagegen](</C:/Users/ADMIN/.codex/skills/.system/imagegen/SKILL.md>) | Dùng công cụ tích hợp cho từng ảnh, đính kèm file Figma làm tham chiếu hình, xem lại và sao chép PNG đã chọn vào dự án. Với bản chỉnh, dùng ảnh màn đó làm đích chỉnh hoặc màn gốc làm đích tạo trạng thái. |
| [figma-use](</C:/Users/ADMIN/.codex/plugins/cache/openai-curated-remote/figma/22.0.0/skills/figma-use/SKILL.md>) | Truy vấn chỉ đọc font, hình học, radius, bóng, biến và prototype. Kết quả ghi trong Design System và User Flows. |

## Agents Usage

Reviewer `geocare_review` rà soát Design System và User Flows theo lược đồ. Đề xuất ghi rõ quyền chia sẻ vị trí, dữ liệu công khai, đơn vị vùng chạm và phạm vi màn nghiệp vụ còn thiếu. Các điểm này đã được cập nhật trong tài liệu. Reviewer chỉ đọc.

## Image Generation và điều chỉnh

Công cụ tích hợp ImageGen đã nhận ảnh tham chiếu theo đường dẫn tệp. Mỗi lượt tạo dùng trực tiếp một trong bốn PNG Figma. Các chỉnh sửa tiếp theo dùng PNG nháp hoặc màn gốc và PNG Figma làm tham chiếu thứ hai. Prompt chung yêu cầu một màn dọc, giữ tổ hợp teal/coral/mint, chữ evergreen kiểu Inter, safe area, nhãn tiếng Việt, dữ liệu giả và vị trí theo vùng. Mỗi prompt thêm nội dung tương ứng với dòng màn ở [bảng ánh xạ](DESIGN-MAPPING.md).

Các chỉnh có tác động đến bản cuối gồm bỏ thanh tab và chỉ dấu phiên sau đăng nhập khỏi Authentication, sửa nội dung xác minh tài khoản, đưa trạng thái lỗi/tải về cùng bố cục đăng nhập, bổ sung đăng ký lỗi, bỏ CTA chưa có yêu cầu ở bản đồ trống, chỉnh dải component, chuẩn hóa lựa chọn lọc thông báo, bổ sung avatar và hoạt động cộng đồng ở Home, thay avatar người trong các màn nghiệp vụ bằng minh họa và đặt nhãn vị trí chung. Home và Map tách vai trò, nhưng cùng kế thừa nguồn Home & map. Các ảnh ban đầu được sinh theo nhóm đồng thời sau khi đã đọc ảnh Figma, với Home được dùng làm bản thử đầu tiên.

## File Changes và Validation

- Tạo `designs/references/figma/`, sáu nhóm trong `designs/mobile/` và bốn tài liệu trong `designs/`. Toàn bộ 31 PNG gồm 4 nguồn và 27 PNG thiết kế. Bảng ánh xạ liệt kê đường dẫn riêng của từng ảnh.
- Đã đọc ảnh nguồn và ảnh sinh, kiểm tra kích thước, bố cục, tiếng Việt, trạng thái hiển thị, vùng vị trí, điểm giống/khác và mở được các đường dẫn. Kiểm tra ảnh tĩnh và tương phản từ cặp màu gốc. Các ảnh sinh xấp xỉ tỷ lệ 390 × 844, với bản xuất 851–853 × 1844–1847.
- Mã Web, tài liệu nguồn, file Figma gốc và cấu hình Codex giữ nguyên. Ảnh tĩnh dùng khung điện thoại tham chiếu chung. Safe Area, vùng chạm, thứ tự focus, độ tương phản của từng pixel ảnh sinh, điều hướng native và VoiceOver/TalkBack vẫn **UNVERIFIED**. Giai đoạn này chưa có build hoặc kiểm thử app.
- **Pending:** Chi tiết và vòng đời đầy đủ của yêu cầu, danh sách/hồ sơ TNV, quản lý kỹ năng, tiếp nhận nhiệm vụ, màn chi tiết bảo lãnh, lịch sử đánh giá và chiều đánh giá còn lại. Header, khung máy và nét icon có khác biệt nhỏ giữa một số ảnh sinh. Khi duyệt, đối chiếu logo chuẩn và các component theo [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).
- Figma có dòng hướng dẫn tình huống nguy hiểm tính mạng ở Home nguồn. Vị trí và câu chữ của thông tin này trong bản Mobile chờ xác nhận. Quyền chia sẻ vị trí chi tiết, gán vai trò và công thức điểm tin cậy cũng chờ thống nhất.

Giai đoạn B chờ bạn phê duyệt bộ thiết kế và yêu cầu triển khai.


## Bổ sung công cụ xem trước

Mở [Design Preview](preview/index.html) trực tiếp từ máy để xem 27 PNG, lọc theo nhóm, phóng to và đối chiếu bốn cặp Figma–Mobile. Nội dung kế thừa và điều chỉnh lấy từ bảng ánh xạ. Nhóm Trust Network ghi trạng thái chờ thiết kế vì chưa có ảnh riêng.

- Tạo `preview/index.html` bằng HTML, CSS và JavaScript thuần. Dữ liệu màn hình được nhúng và ảnh dùng đường dẫn tương đối.
- Skill đã dùng: [frontend-design](../../../global/skills/frontend-design/SKILL.md) cho phân cấp nội dung và palette GeoCare, [frontend-development](../../../global/skills/frontend-development/SKILL.md) cho bố cục responsive, bộ lọc và hộp thoại có khôi phục focus.
- Agent: None.
- Kiểm thử Chrome: mở trực tiếp qua file local, kiểm tra 360 × 800, 390 × 844, 430 × 932, 768 × 1024 và 1440 × 900. Xác nhận 27 mục, 12 nút lọc, 4 cặp đối chiếu, 31 PNG local, phóng to và khôi phục focus. Các cặp giữ hai cột, không tràn ngang.
- Kiểm thử trình đọc màn hình hoặc trình duyệt khác: chưa chạy.
