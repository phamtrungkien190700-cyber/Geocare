# Migration MySQL cho GeoCare

Thêm migration khởi tạo sau khi thống nhất DDL MySQL từ [ERD](<../../docs/Lược đồ quan hệ - liên kết/MoHinhLK.drawio.png>) và [tài liệu phụ thuộc hàm và khóa](<../../docs/Lược đồ quan hệ - liên kết/GeoCare_Buoc3_PhuThuocHam_Va_Khoa_v6.docx>). Giữ tên bảng, thuộc tính, khóa và quan hệ đã thống nhất.

Cần xác nhận khóa ứng viên của `LOAI_HO_TRO` và các ràng buộc được thể hiện khác nhau giữa tài liệu Word và ERD. Hai tệp `schema.sql` và `seed.sql` hiện là ghi chú chờ DDL và dữ liệu giả được duyệt. Chưa có quy trình chạy migration.
