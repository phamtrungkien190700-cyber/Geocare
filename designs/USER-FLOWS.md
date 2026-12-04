# Luồng người dùng GeoCare Mobile

Bốn frame Figma mô tả chuỗi Home và bản đồ → tạo yêu cầu → điều phối → hoàn tất và đánh giá. Plugin API trả 0 prototype reaction và 0 flow start point trên Page 1. Chuỗi bên dưới là ánh xạ từ nội dung frame và các route đã có của frontend Web.

| Luồng | Bước chính | Trạng thái |
|---|---|---|
| Khởi động và onboarding | Splash → mục đích → gửi/tìm hỗ trợ → mạng tin cậy → Đăng nhập. Bỏ qua về Đăng nhập. | Thiết kế ưu tiên |
| Đăng nhập | Email/số điện thoại và mật khẩu → validation, đang gửi hoặc lỗi → Trang chủ. | Thiết kế mô phỏng |
| Đăng ký | Thông tin tối thiểu → điều khoản → đăng ký → Đăng nhập. Cách gán vai trò chờ xác nhận. | Thiết kế mô phỏng |
| Quên mật khẩu | Nhập thông tin liên hệ → xác minh bằng mã mô phỏng → mật khẩu mới → thành công → Đăng nhập. | Thiết kế mô phỏng |
| Trang chủ | “Tôi cần hỗ trợ” mở tạo yêu cầu. “Tôi muốn hỗ trợ” mở danh sách theo quyền nghiệp vụ. Từ tab truy cập bản đồ, yêu cầu, thông báo và cá nhân. | Thiết kế ưu tiên |
| Tạo và tìm yêu cầu | Chọn loại, tiêu đề, mô tả, mức khẩn cấp và khu vực sự vụ → gửi → theo dõi. Tìm từ tab Yêu cầu hoặc bản đồ. | Tạo và bản đồ ưu tiên. Chi tiết đầy đủ Pending |
| Tiếp nhận nhiệm vụ | Danh sách/chi tiết điều phối → kiểm tra khả năng hỗ trợ → nhận nhiệm vụ → trạng thái đang đến. | Proposed. Chi tiết tiếp nhận Pending |
| Theo dõi và hoàn thành | Tìm TNV → đã nhận → đang đến → hoàn tất. Sau hoàn tất chuyển sang đánh giá. | Kế thừa Figma. Luồng xác nhận hai phía Pending |
| Đánh giá | Chọn sao và nhận xét → gửi. Bảo lãnh là lựa chọn độc lập. Lịch sử và chiều đánh giá còn lại Pending. | Thiết kế ưu tiên cho một chiều |
| Hồ sơ và cài đặt | Cá nhân → trạng thái xác thực/uy tín, mạng lưới và lịch sử → Cài đặt. Quyền vị trí có đường quay lại khi từ chối. | Hồ sơ và cài đặt ưu tiên |
| Mạng lưới tin cậy | Xem danh sách → yêu cầu bảo lãnh → bên nhận phản hồi → theo dõi trạng thái. | Proposed. Màn hình chi tiết Pending |

## Đối chiếu dữ liệu

| Quan hệ | Nơi xuất hiện |
|---|---|
| NGUOI_DUNG | Auth, hồ sơ, vai trò, xác thực, uy tín, sẵn sàng và bán kính |
| VI_TRI_NGUOI_DUNG | Vị trí minh họa và quyền vị trí trên bản đồ |
| BAO_LANH_TIN_CAY | Hồ sơ, mạng lưới và lựa chọn sau đánh giá |
| KY_NANG_TNV | Thẻ tình nguyện viên và hồ sơ |
| LOAI_HO_TRO | Danh mục, bộ lọc và chọn loại khi tạo yêu cầu |
| YEU_CAU_HO_TRO | Tạo, danh sách, chi tiết và trạng thái yêu cầu |
| DIEU_PHOI_HO_TRO | Tiếp nhận, tiến trình và hoàn tất nhiệm vụ |
| DANH_GIA | Sao, nhận xét, uy tín và lịch sử |

## Riêng tư và phạm vi mô phỏng

- Các ảnh PNG trong references/figma là xuất trực tiếp để đối chiếu nội bộ. Màn mới chỉ dùng khu vực mô phỏng. Bản đồ và chi tiết công khai chỉ hiển thị vị trí theo vùng, không ghim chính xác hoặc hiển thị địa chỉ riêng. Quyền chia sẻ chi tiết sau khi phân công vẫn chờ xác nhận. Hồ sơ công khai loại trừ CCCD và địa chỉ riêng.
- Tất cả các màn hình mô phỏng bằng dữ liệu giả. GPS, bản đồ trực tuyến, OTP, cuộc gọi, tin nhắn, thông tin đăng nhập thật và push notification nằm ngoài giai đoạn này.
- Danh sách tình nguyện viên, hồ sơ chuyên sâu, thao tác thay đổi trạng thái sẵn sàng, danh sách nhiệm vụ, lịch sử đánh giá và mạng lưới bảo lãnh đầy đủ được đề xuất cho đợt thiết kế sau.

## Quyết định chờ xác nhận

- Báo cáo nghiệp vụ liệt kê bảy thực thể và liên kết sự vụ với địa chỉ. Sơ đồ và lược đồ có tám quan hệ, gồm BAO_LANH_TIN_CAY, và YEU_CAU_HO_TRO mang vị trí sự vụ. Dùng lược đồ để định danh trường trên bản thiết kế. Cần thống nhất tài liệu trước khi thiết kế lưu trữ.
- Lược đồ hiện có email và số điện thoại ở NGUOI_DUNG. Mật khẩu, mã xác minh, thông báo và lifecycle xác thực là hành vi mô phỏng của thiết kế. Cách lưu và kiểm tra các dữ liệu này chờ quyết định ở giai đoạn sau.
- Figma ghi ETA, điểm uy tín cộng thêm và liên kết bảo lãnh ở màn hoàn tất. Đây là nội dung demo. Cần xác nhận công thức điểm, quyền nhận việc, ngưỡng hiển thị vị trí và cách hai bên xác nhận hoàn tất.
- Frontend hiện có dùng React, TypeScript, Vite và React Router cho bốn màn hình Web. Phương án sau duyệt là giữ `frontend/` và bổ sung module `mobile/` riêng bằng React Native, TypeScript và Expo. Cùng chia sẻ nhận diện, khái niệm dữ liệu và nội dung. Các component DOM/CSS và React Router cần cách triển khai native tương ứng. Quyết định kiến trúc chờ bạn phê duyệt.

