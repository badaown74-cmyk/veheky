BUOC 49 — ĐỒNG BỘ NGOẠI HÌNH NHÂN VẬT MULTIPLAYER

Mục tiêu
- Mỗi người chơi trực tuyến hiển thị ngoại hình riêng thay vì dùng ngoại hình của người đang xem.
- Đồng bộ ngoại hình qua heartbeat /api/rooms/presence và danh sách người chơi.
- Dùng id người chơi để loại bản ghi trùng trong dữ liệu nhận từ WebSocket và polling.
- Giới hạn dữ liệu ngoại hình theo bảng màu và phụ kiện hợp lệ để không nhận CSS/giá trị tùy ý.

Thay đổi
- server.js: chuẩn hóa và xác thực look; đưa look vào roomSnapshot và API room roster.
- index.html: gửi G.p.look trong presence; vẽ người chơi khác bằng rp.look; khử trùng roster theo id.
- test-account-ui.cjs và test-multiplayer-api.cjs: thêm kiểm thử cho đồng bộ ngoại hình, từ chối màu không hợp lệ và dedupe.

Tương thích ngược
- Người chơi cũ chưa gửi look vẫn được chấp nhận; phía client dùng G.p.look làm fallback tạm thời.
- Không thay đổi schema bản lưu tài khoản hoặc tiến trình chơi.
- Thành viên phòng hiện hữu chưa có look sẽ tiếp tục hoạt động bình thường.

Kiểm thử
- npm test: PASS toàn bộ 10 nhóm kiểm thử.
- Chưa xác nhận bằng trình duyệt thật hoặc bằng deploy Render mới. Cần triển khai bản cập nhật và kiểm tra 2 tài khoản trong cùng phòng.
