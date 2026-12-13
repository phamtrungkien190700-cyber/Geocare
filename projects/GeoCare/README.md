# GeoCare

GeoCare là hệ thống an sinh xã hội dùng định vị và mạng lưới bảo lãnh tin cậy để kết nối người cần hỗ trợ với tình nguyện viên cộng đồng. Dự án hướng tới việc tìm tình nguyện viên ở gần có kỹ năng phù hợp, theo dõi quá trình hỗ trợ và ghi nhận đánh giá để xây dựng uy tín.

## Cấu trúc thư mục

| Đường dẫn | Vai trò |
| --- | --- |
| `frontend/` | Ứng dụng Web React/Vite hiện có. |
| `mobile/` | Ứng dụng Mobile React Native/Expo hiện có. |
| `server/` | Backend JavaScript/Express, cài và chạy độc lập. |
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
| `database/` | Điểm đặt SQL schema, seed và migration sau khi DDL chính thức được duyệt. |
| `docs/` | Tài liệu dự án. |
| `docs/requirements/` | Tài liệu yêu cầu và báo cáo. |
| `docs/Lược đồ quan hệ - liên kết/` | Sơ đồ và tài liệu phụ thuộc hàm, khóa của GeoCare. |
| `docs/design/` | Tài liệu UI/UX và thiết kế giao diện trong tương lai. |
| `server/tests/` | Kiểm thử HTTP cho nền tảng Backend. |

## Thứ tự phát triển

Frontend hiện có bốn màn hình từ [thiết kế Figma GeoCare](https://www.figma.com/design/xJlNSBGL22wHp2SIk1A8yo?node-id=0-1). Luồng mô phỏng đi từ trang chủ và bản đồ đến tạo yêu cầu, điều phối và đánh giá. Backend hiện cung cấp hai health endpoint. Tích hợp ứng dụng khách được triển khai theo [roadmap](docs/ROADMAP.md). Kết quả triển khai và kiểm thử nằm trong [báo cáo hoàn thành](docs/BACKEND-COMPLETION-REPORT.md).

## Chạy Backend

Từ thư mục dự án `projects/GeoCare`, dùng Node.js 20 trở lên và PowerShell.

```powershell
cd server
npm ci
if (!(Test-Path -LiteralPath '.env')) {
  Copy-Item -LiteralPath '.env.example' -Destination '.env'
}
npm run dev
```

Chỉ tạo `.env` nếu chưa có. Điền thông tin MySQL của môi trường trong tệp cục bộ này nếu cần kiểm tra kết nối. Mặc định server chạy tại `http://127.0.0.1:3000`. Dùng `npm start` để chạy không theo dõi thay đổi và `npm test` để chạy kiểm thử HTTP.

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/health
Invoke-RestMethod http://127.0.0.1:3000/api/health/database
```

Endpoint đầu kiểm tra tiến trình Backend. Endpoint database trả `503` khi chưa có cấu hình kết nối hoặc MySQL không sẵn sàng. Xem [API](docs/API.md) và [kiến trúc](docs/ARCHITECTURE.md).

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

- Hợp đồng API nghiệp vụ và cơ chế xác thực.
- Cấu hình triển khai MySQL, DDL chính thức, bản đồ và định vị.
- Cách đối chiếu báo cáo với sơ đồ và lược đồ quan hệ trước khi triển khai dữ liệu. Báo cáo mô tả bảy thực thể và gắn thông tin hỗ trợ với địa chỉ. Sơ đồ và lược đồ thể hiện tám quan hệ, gồm bảo lãnh tin cậy, và lược đồ lưu tọa độ cùng địa chỉ sự vụ trực tiếp trong yêu cầu hỗ trợ.

Tài liệu nguồn hiện có nằm trong [thư mục lược đồ](<docs/Lược đồ quan hệ - liên kết/>).
