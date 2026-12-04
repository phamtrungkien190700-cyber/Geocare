# GeoCare Mobile · UI/UX Treatment

Ngày 2026-12-02. Phạm vi gồm luồng mở app, xác thực và Trang chủ của bản React Native + Expo 58 bằng JavaScript/JSX. Manifest Web hiện vẫn khai báo TypeScript và Vite. Baseline là [lượt review Auth/Home](../../.unslop-anything/visits/2026-12-02-1343-auth-home.md), đối chiếu lại với mã hiện tại trước khi sửa. Đã xem frame Figma Home & map, ảnh duyệt Home và Đăng nhập, cùng Design System, Design Mapping và User Flows. Ảnh nguồn không dùng làm bằng chứng về app đang chạy.

## Hướng xử lý

- Sản phẩm giúp người dùng thử luồng hỗ trợ cộng đồng và theo dõi yêu cầu mô phỏng.
- Giảm việc nhập lại trên điện thoại và giúp người dùng tìm trường cần sửa khi bàn phím mở.
- Giữ cách diễn đạt rõ ràng, bình tĩnh và gần gũi.
- Giữ điểm nhấn coral cho yêu cầu hỗ trợ. Màu teal tiếp tục dành cho thao tác chính và trạng thái.
- Giữ nhóm khiên, vị trí minh họa và hai hành động cộng đồng làm dấu hiệu nhận diện của GeoCare.

Ưu tiên sửa luồng tác vụ đã được xác nhận, với token, hình ảnh, vị trí nút và cấu trúc điều hướng hiện có.

## Thay đổi đã xác nhận

| Trước | Sau | Tệp |
|---|---|---|
| Đổi màn làm mất email/số điện thoại. | Quên mật khẩu được điền từ Đăng nhập. Quay lại Đăng nhập khôi phục bản nháp ban đầu, còn quay lại từ Xác minh giữ bản nháp khôi phục riêng. Mật khẩu không được giữ khi đổi màn. | `src/auth.jsx` |
| Đăng ký hợp lệ chuyển màn mà chưa phản hồi. | Đăng nhập hiển thị xác nhận đăng ký mô phỏng và bước tiếp theo. Điều khoản mô phỏng vẫn phải được chọn. | `src/auth.jsx` |
| Form hiện lỗi cạnh trường, người dùng phải tự tìm. | Khi gửi, form yêu cầu focus vào trường đầu tiên không hợp lệ theo thứ tự hiển thị. Field dùng chung ghép lỗi vào nhãn truy cập và giữ lỗi cạnh trường. | `src/auth.jsx`, `src/ui.jsx` |
| Chuông Home chỉ có nhãn chung dù có thông báo mới. | Huy hiệu số và nhãn đọc màn hình lấy từ cùng dữ liệu chưa đọc của màn Thông báo. Khi số về 0, huy hiệu biến mất. | `App.jsx`, `src/home.jsx` |

## Follow-up

Điểm review tĩnh **14 → 17/24**. Đây là đánh giá theo rubric của skill. Detector không tính điểm UI.

| Tiêu chí | Trước → Sau | Căn cứ |
|---|---:|---|
| Luồng tác vụ | 2 → 3 | Giữ được bản nháp ở đường đi đã thử. |
| Tính rõ ràng | 2 → 3 | Thông báo hoàn tất đăng ký mô phỏng và số chưa đọc. |
| Phù hợp native | ~2 → ~2 | Dùng focus của TextInput và cấu trúc điều hướng cũ. Cử chỉ trên thiết bị chưa đo. |
| Trạng thái và nhập liệu | ~3 → ~3 | Đã thêm phản hồi. Bàn phím và tự cuộn trên thiết bị chưa đo. |
| Khả năng tiếp cận | ~2 → ~3 | Nhãn lỗi rõ hơn, yêu cầu focus và số chưa đọc có nhãn. Trình đọc màn hình chưa đo. |
| Bản sắc | 3 → 3 | Giữ Inter, logo, màu, bản đồ minh họa và các nút chính. |

Detector trước và sau quét 10 tệp, đều có một cảnh báo `status-dot`. Giữ dấu chấm onboarding vì có nghĩa tiến trình và đi cùng số bước có nhãn. Thay đổi chỉ thêm một phản hồi có điều kiện và một huy hiệu có số. Khả năng với tới nút bằng một tay và độ khớp thị giác chưa được đo. Hiệu năng chưa profiling.

## Kiểm thử

- Babel parse các tệp JS/JSX và Metro giải quyết import/export khi xuất bundle Android/iOS.
- Node test hiện có đạt 4/4. Harness JavaScript gọi handler của form và xác minh focus được yêu cầu, hai bản nháp riêng, mật khẩu được xóa khi đổi màn, kiểm tra điều khoản và xác nhận đăng ký. Harness dùng component giả lập, nên kết quả không đại diện cho hành vi hiển thị native.
- Expo dependency check đạt. Expo Doctor đạt 20/20. Bundle Android và iOS đều thành công.
- Reviewer độc lập đối chiếu việc chuyển màn, form được tạo lại theo key, ref của các trường theo đúng thứ tự và nguồn dữ liệu huy hiệu. Không có phát hiện chặn.
- Mobile chưa cấu hình ESLint. Không có simulator/thiết bị native khả dụng cho lượt này. Chưa có ảnh trước/sau, chưa kiểm tra light/dark, chữ lớn, hình học vùng chạm, cuộn khi focus, VoiceOver/TalkBack hoặc runtime native.

## Skill và agent

- `global/skills/unslop-anything/SKILL.md` cho treatment, detector và so sánh trước/sau.
- `global/skills/frontend-design/SKILL.md` để bám thứ bậc thông tin và thương hiệu từ các ảnh đã duyệt.
- `global/skills/frontend-development/SKILL.md` để tái sử dụng Field, state có phạm vi rõ và kiểm tra luồng hiện tại.
- `global/skills/code-review/SKILL.md` để kiểm tra mã gọi, trạng thái và hồi quy.
- Reviewer `geo_treatment_review` đã rà mã nguồn độc lập.

Các thay đổi kiến trúc, nghiệp vụ tiếp nhận hỗ trợ, bản Web và bộ ảnh duyệt nằm ngoài lượt sửa.

