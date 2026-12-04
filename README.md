# GeoCare

GeoCare là hệ thống an sinh xã hội dùng định vị và mạng lưới bảo lãnh tin cậy để kết nối người cần hỗ trợ với tình nguyện viên cộng đồng. Dự án hướng tới việc tìm tình nguyện viên ở gần có kỹ năng phù hợp, theo dõi quá trình hỗ trợ và ghi nhận đánh giá để xây dựng uy tín.

## Cấu trúc thư mục

| Đường dẫn | Vai trò |
| --- | --- |
| `frontend/` | Phần giao diện của dự án. |
| `frontend/public/` | Tài nguyên tĩnh công khai. |
| `frontend/src/` | Nơi đặt mã nguồn Frontend trong giai đoạn triển khai. |
| `frontend/src/assets/` | Tài nguyên do mã nguồn Frontend sử dụng. |
| `frontend/src/assets/images/` | Hình ảnh. |
| `frontend/src/assets/icons/` | Biểu tượng. |
| `frontend/src/assets/fonts/` | Phông chữ. |
| `frontend/src/components/` | Thành phần giao diện dùng lại. |
| `frontend/src/components/common/` | Thành phần dùng chung giữa các luồng. |
| `frontend/src/components/ui/` | Thành phần giao diện cơ sở. |
| `frontend/src/layouts/` | Bố cục dùng chung giữa các trang. |
| `frontend/src/pages/` | Các trang của ứng dụng. |
| `frontend/src/features/` | Các mô-đun Frontend theo nghiệp vụ. |
| `frontend/src/features/auth/` | Xác thực người dùng. |
| `frontend/src/features/users/` | Quản lý người dùng. |
| `frontend/src/features/volunteers/` | Quản lý tình nguyện viên và kỹ năng. |
| `frontend/src/features/locations/` | Quản lý vị trí địa lý. |
| `frontend/src/features/trust-network/` | Mạng lưới bảo lãnh tin cậy. |
| `frontend/src/features/support-types/` | Danh mục loại hỗ trợ. |
| `frontend/src/features/support-requests/` | Yêu cầu hỗ trợ. |
| `frontend/src/features/coordination/` | Điều phối hỗ trợ. |
| `frontend/src/features/reviews/` | Đánh giá và điểm uy tín. |
| `frontend/src/routes/` | Khai báo và tổ chức điều hướng. |
| `frontend/src/services/` | Tích hợp dữ liệu và dịch vụ. |
| `frontend/src/hooks/` | Logic giao diện dùng lại theo cơ chế hook nếu công nghệ đã chọn hỗ trợ. |
| `frontend/src/contexts/` | Ngữ cảnh dùng chung trong giao diện. |
| `frontend/src/mocks/` | Dữ liệu giả phục vụ phát triển Frontend khi được yêu cầu. |
| `frontend/src/utils/` | Tiện ích dùng chung. |
| `frontend/src/constants/` | Hằng số dùng chung. |
| `frontend/src/types/` | Định nghĩa kiểu dữ liệu dùng chung. |
| `frontend/src/styles/` | Kiểu trình bày dùng chung. |
| `backend/` | Dành cho Backend ở giai đoạn sau. |
| `database/` | Dành cho triển khai cơ sở dữ liệu ở giai đoạn sau. |
| `docs/` | Tài liệu dự án. |
| `docs/requirements/` | Tài liệu yêu cầu và báo cáo. |
| `docs/diagrams/` | Sơ đồ thực thể liên kết và sơ đồ hệ thống. |
| `docs/database/` | Lược đồ quan hệ và tài liệu thiết kế cơ sở dữ liệu. |
| `docs/design/` | Tài liệu UI/UX và thiết kế giao diện trong tương lai. |
| `tests/` | Dành cho kiểm thử trong các giai đoạn sau. |

## Thứ tự phát triển

Frontend hiện có bốn màn hình từ [thiết kế Figma GeoCare](https://www.figma.com/design/xJlNSBGL22wHp2SIk1A8yo?node-id=0-1). Luồng mô phỏng đi từ trang chủ và bản đồ đến tạo yêu cầu, điều phối và đánh giá. Backend và cơ sở dữ liệu dành cho các giai đoạn sau theo yêu cầu riêng.

## Công nghệ Frontend

- React Functional Components, TypeScript và Vite. CSS thuần giữ bố cục Figma và tập trung các màu lặp lại thành design token.
- React Router dùng định tuyến hash để có thể mở các màn hình trên máy chủ tĩnh.
- `frontend/src/mocks/` chứa dữ liệu mô phỏng, `frontend/src/types/` chứa kiểu dữ liệu bám sát lược đồ quan hệ. Trạng thái mô phỏng nằm trong bộ nhớ của phiên.
- Bản đồ, vị trí, điều phối và liên hệ dùng dữ liệu minh họa. Luồng chạy với dữ liệu giả và không kết nối API.

## Chạy Frontend

Vite yêu cầu Node.js 20.19+ trong nhánh 20 hoặc 22.12+.

```powershell
cd frontend
npm ci
npm run dev
```

Dùng `npm run typecheck` để kiểm tra TypeScript, `npm run build` để tạo bản build và `npm run preview` để mở bản build cục bộ.

## Quyết định chờ xác nhận

- Nền tảng Backend, hợp đồng API và cơ chế xác thực.
- Hệ quản trị cơ sở dữ liệu, giải pháp bản đồ và định vị.
- Cách đối chiếu báo cáo với sơ đồ và lược đồ quan hệ trước khi triển khai dữ liệu. Báo cáo mô tả bảy thực thể và gắn thông tin hỗ trợ với địa chỉ. Sơ đồ và lược đồ thể hiện tám quan hệ, gồm bảo lãnh tin cậy, và lược đồ lưu tọa độ cùng địa chỉ sự vụ trực tiếp trong yêu cầu hỗ trợ.

Tài liệu nguồn được cung cấp nằm tại thư mục cha `projects/`.
