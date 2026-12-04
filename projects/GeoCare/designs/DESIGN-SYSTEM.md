# GeoCare Mobile Design System

## Nguồn và nhận diện

Bốn frame Figma 393 × 852 tại Page 1 được xuất vào [references/figma](references/figma). Nhận diện kế thừa biểu tượng khiên viền có dấu cộng trên nền teal, chữ GeoCare đậm, bản đồ phố nhạt, thẻ trắng/mint bo góc và icon nét đơn giản. Giữ coral cho hành động yêu cầu hỗ trợ và mức khẩn cấp. Hổ phách dành cho sao đánh giá. Giữ cách phối cảnh bản đồ với bottom sheet và chỉ dùng ảnh đại diện minh họa. Figma dùng Inter Regular, Medium, Semi Bold và Bold. Mẫu tiêu đề ở 19–24 px, nút chính 15 px Semi Bold, nội dung và nhãn thường 11–14 px. Một số metadata map dùng 7–10 px. Web đã có font Inter nhúng.

| Vai trò | Giá trị | Bằng chứng |
|---|---|---|
| Teal thương hiệu và xác thực | #087F6A | Pixel ở điều phối và đánh giá, token Web |
| Coral hành động yêu cầu | #CE4937 | Pixel ở Home và tạo yêu cầu, token Web |
| Chữ chính evergreen | #173B35 | Pixel ở đánh giá và token Web |
| Chữ phụ | #63776F | Token Web |
| Nền mint và trắng | #E9F6F0, #FFFFFF | Pixel trong nhiều frame |
| Nền trường và viền | #F7F9F7, #E3EBE6 | Pixel ở tạo yêu cầu |
| Nền bản đồ | #EDF1ED | Pixel ở Home và điều phối |

Các màu là giá trị quan sát từ PNG hoặc token đối chiếu từ Web. Figma trả về 0 bộ biến cục bộ và 0 component/instance trong bốn frame được quét. Bốn frame dùng bố cục thủ công, không gắn layout grid. Home có lưới bốn biểu tượng và điều phối có hàng bước ngang. Sheet gốc bo 30 ở hai góc trên, CTA cao 49–54 px và bo 14–16, tay nắm 41 × 4 bo 2. Các sheet mẫu dùng bóng y −5 đến −6, blur 24 và alpha 0.08–0.13. Nhãn vị trí 101 × 27 bo 13, bóng y +2, blur 8 và alpha 0.10. Các layer này là mẫu cho component dùng lại. Giá trị số dưới đây là đề xuất Mobile.

## Quy tắc Mobile đề xuất

- Khung tham chiếu 390 × 844 hoặc tỷ lệ tương đương. Dùng một cột co giãn, lề 20–24, nhịp 4/8 và khoảng nhóm 16–24. Chừa Safe Area ở hai đầu. Các form cuộn được khi bàn phím che phần dưới.
- Giữ Inter nếu có thể. Dùng 24–28 cho tiêu đề màn hình, 16 cho nội dung, 14 cho nhãn và nút phụ, 12 cho metadata phụ. Trạng thái quan trọng luôn có chữ hoặc icon đi cùng màu.
- Dùng bo 12 cho trường, 16 cho thẻ, khoảng 28 cho mép trên sheet và bo tròn cho badge. Ưu tiên viền và tương phản nền, bóng nhẹ khi cần phân lớp.
- Vùng chạm mục tiêu tối thiểu 48 × 48 dp trên Android và 48 × 48 pt trên iOS. Nút chính ở vùng dễ với ngón cái. Thứ tự đọc từ header qua nội dung đến thanh điều hướng. Hỗ trợ tăng cỡ chữ và nhãn đọc màn hình khi triển khai.
- So màu theo WCAG từ token, chữ chính/white 12.26:1, teal/white 4.94:1, coral/white 4.53:1, chữ phụ/white 4.77:1. Các số chỉ áp dụng cho cặp màu gốc. Cần đo lại với nền biến thể, trạng thái nhạt và khi triển khai. Tránh chữ phụ nhỏ trên nền mint khi chưa kiểm tra.
- Tab chính dùng **Trang chủ, Bản đồ, Yêu cầu, Thông báo, Cá nhân**. “Yêu cầu” là nhãn ngắn để vừa năm tab. Dùng nền mint, icon và nhãn đậm cho tab hiện tại. Auth và tác vụ chi tiết dùng quay lại hoặc đóng sheet.

## Component và trạng thái

| Mẫu | Hành vi và trạng thái thiết kế |
|---|---|
| Primary, secondary, icon button | Teal cho tác vụ thông thường, coral cho yêu cầu trợ giúp. Secondary mint hoặc viền nhẹ. Idle, pressed, focus, loading và disabled. Icon button có nhãn ngữ nghĩa. |
| Text input, password, search | Nhãn cố định, hint riêng, viền focus, lỗi kèm văn bản, mật khẩu có nút hiện/ẩn. Search phù hợp cho danh sách yêu cầu. |
| Checkbox, radio, select | Checkbox cho điều khoản hoặc lựa chọn tin cậy, radio cho một mức khẩn cấp, select cho loại hỗ trợ. Dùng dấu chọn kèm màu. |
| Card, badge, avatar | Support Request Card có loại, tiêu đề và trạng thái. Volunteer Card có avatar giả, kỹ năng, xác thực và uy tín. Badge ngắn. |
| Header, tab bar, marker | Header gồm tiêu đề và ngữ cảnh ngắn. Marker khác hình theo loại, có trạng thái được chọn. Bản đồ là dữ liệu minh họa và vị trí công khai ở mức khu vực. |
| Modal, bottom sheet | Modal cho xác nhận riêng. Sheet có tay nắm, tiêu đề và nút đóng hoặc quay lại. Bản đồ vẫn có ngữ cảnh khi sheet mở. |
| Toast, alert và phản hồi | Toast xác nhận hành động nhẹ. Alert chặn với lý do và hướng xử lý. Loading có văn bản, skeleton giữ bố cục. Empty state cho hành động tiếp theo, lỗi có thử lại, success có đích tiếp theo, disabled vẫn đọc được. |

PNG là mẫu thị giác. Chưa xác minh tương tác, VoiceOver/TalkBack hay vùng chạm thực tế.

