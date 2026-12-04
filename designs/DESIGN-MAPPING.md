# Ánh xạ thiết kế GeoCare Mobile

Nguồn [GeoCare Figma, Page 1](https://www.figma.com/design/xJlNSBGL22wHp2SIk1A8yo?node-id=0-1). Bốn frame gốc đã có tỷ lệ điện thoại. Các ảnh mới ở tỷ lệ gần 390 × 844. Tất cả ảnh Mobile là bản đề xuất chờ duyệt. ID ở dòng Newly Designed chỉ vai trò tham chiếu nhận diện.

## Chuyển đổi từ Figma

| Màn hình | Frame và PNG tham chiếu | Ảnh Mobile | Kế thừa và điều chỉnh | Mức bám | Trạng thái |
|---|---|---|---|---|---|
| Bản đồ | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/main/map.png) | Giữ bản đồ nền, marker và sheet. Bổ sung bộ lọc và điều hướng tab, dùng vùng mô phỏng. | Bố cục và nhận diện | Converted from Figma · Chờ duyệt |
| Tạo yêu cầu hỗ trợ | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/support-requests/create-support-request.png) | Giữ sheet, trường mô tả, mức khẩn cấp và CTA coral. Hiển thị khu vực mô phỏng. | Bố cục và nhận diện | Converted from Figma · Chờ duyệt |
| Theo dõi hỗ trợ | [4:431 · Live dispatch](references/figma/live-dispatch.png) | [PNG](mobile/coordination/live-dispatch.png) | Giữ tuyến, ETA, các bước, thẻ TNV và hai hành động liên hệ mô phỏng. | Bố cục và nhận diện | Converted from Figma · Chờ duyệt |
| Hoàn tất và đánh giá | [4:636 · Completion & rating](references/figma/completion-rating.png) | [PNG](mobile/reviews/completion-rating.png) | Giữ dấu hoàn tất, sao hổ phách, nhận xét và lựa chọn bảo lãnh độc lập. | Bố cục và nhận diện | Converted from Figma · Chờ duyệt |

## Authentication

| Màn hình | Frame và PNG tham chiếu | Ảnh Mobile | Kế thừa và điều chỉnh | Mức bám | Trạng thái |
|---|---|---|---|---|---|
| Khởi động | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/auth/splash.png) | Khiên và wordmark; trạng thái khởi động. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Onboarding 1 · Mục đích | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/auth/onboarding-01.png) | Minh họa khu phố và nhịp tiến trình. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Onboarding 2 · Kết nối | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/auth/onboarding-02.png) | Kế thừa bản đồ và marker bằng minh họa. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Onboarding 3 · Mạng tin cậy | [4:636 · Completion & rating](references/figma/completion-rating.png) | [PNG](mobile/auth/onboarding-03.png) | Kế thừa dấu khiên và ngôn ngữ cộng đồng. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đăng nhập | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/auth/login.png) | Trường hai loại định danh và mật khẩu, có đường tới đăng ký và quên mật khẩu. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đăng ký | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/auth/register.png) | Thêm form, điều khoản và đường đăng nhập. Cách gán vai trò chờ xác nhận. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đăng ký · xác nhận chưa khớp | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/auth/register-validation.png) | Giữ form gốc và thêm lỗi ngay dưới trường xác nhận. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Quên mật khẩu | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/auth/forgot-password.png) | Bước đầu của luồng mô phỏng. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Xác minh mã | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/auth/verify-code.png) | Bước thứ hai, ô mã minh họa. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đặt mật khẩu mới | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/auth/reset-password.png) | Hai trường mật khẩu và nút lưu. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đặt lại thành công | [4:636 · Completion & rating](references/figma/completion-rating.png) | [PNG](mobile/auth/reset-success.png) | Kế thừa trạng thái thành công của Figma, quay về đăng nhập. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đăng nhập · lỗi nhập | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/auth/login-error.png) | Màu coral và văn bản chỉ rõ lỗi trường. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Đăng nhập · đang gửi | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/auth/login-loading.png) | Nút tải có nhãn và dấu hiệu tiến trình. | Nhận diện và component | Newly Designed · Chờ duyệt |

## Giao diện chung

| Màn hình | Frame và PNG tham chiếu | Ảnh Mobile | Kế thừa và điều chỉnh | Mức bám | Trạng thái |
|---|---|---|---|---|---|
| Trang chủ | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/main/home.png) | Kế thừa khiên, màu và nhóm hỗ trợ. Tách Home định hướng hành động khỏi tab bản đồ. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Thông báo | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/main/notifications.png) | Gom thông báo theo trạng thái đã đọc và chưa đọc. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Cá nhân | [4:431 · Live dispatch](references/figma/live-dispatch.png) | [PNG](mobile/main/profile.png) | Kế thừa thẻ xác thực và uy tín. Thêm thông tin hoạt động và đường dẫn hồ sơ. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Cài đặt | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/main/settings.png) | Nhóm tài khoản, quyền, bảo mật và đăng xuất. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Danh sách yêu cầu | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/support-requests/request-list.png) | Thẻ mobile, tìm kiếm và phân tách Gần bạn/Của tôi. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Bản đồ khi chưa bật vị trí | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/main/map-location-disabled.png) | Giữ bản đồ và sheet, thêm cách chọn khu vực thủ công. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Bản đồ khi không có yêu cầu | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/main/map-empty.png) | Giữ bộ lọc và cung cấp cách xóa bộ lọc. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Thông báo trống | [4:2 · Home & map](references/figma/home-map.png) | [PNG](mobile/main/notifications-empty.png) | Giữ tab và heading, minh họa trạng thái trống. | Nhận diện và component | Newly Designed · Chờ duyệt |

## Component

| Màn hình | Frame và PNG tham chiếu | Ảnh Mobile | Kế thừa và điều chỉnh | Mức bám | Trạng thái |
|---|---|---|---|---|---|
| Component · điều khiển | [4:213 · Create support request](references/figma/create-support-request.png) | [PNG](mobile/components/controls.png) | Mẫu hình ảnh nhóm điều khiển, thẻ, marker và trạng thái chọn. | Nhận diện và component | Newly Designed · Chờ duyệt |
| Component · phản hồi | [4:636 · Completion & rating](references/figma/completion-rating.png) | [PNG](mobile/components/feedback.png) | Mẫu sheet, modal, toast, alert, loading, skeleton, trống, lỗi, thành công và disabled. | Nhận diện và component | Newly Designed · Chờ duyệt |

## Pending

Chi tiết yêu cầu và theo dõi đầy đủ của tôi, danh sách và hồ sơ TNV, kỹ năng, hoạt động, danh sách nhiệm vụ và xác nhận tiếp nhận/hoàn thành, danh sách và trạng thái bảo lãnh, lịch sử đánh giá. Đây là các màn mở rộng đề xuất cho đợt sau. Approved hiện có 0 màn.

Các frame chuyển đổi giữ nghiệp vụ chính và chuyển định danh vị trí sang vùng mô phỏng. Ảnh sinh tự động có thể khác nhẹ về hình icon, nét logo và nền minh họa. Asset logo của Figma là chuẩn thị giác để đối chiếu khi duyệt.

