VỈA HÈ KÝ — BƯỚC 35: TƯƠNG TÁC NHIỀU NGƯỜI CHƠI

NỘI DUNG
- Đồng bộ vị trí, hướng nhìn (4 hướng) và trạng thái di chuyển của người chơi trong cùng phòng.
- Nhân vật từ xa được vẽ theo hướng và trạng thái di chuyển nhận từ máy chủ.
- Chạm vào nhân vật người chơi khác để xem tên và vai trò chủ phòng/thành viên.
- Chat phòng: gửi/nhận tin nhắn, giới hạn 240 ký tự mỗi tin và lưu tối đa 50 tin nhắn gần nhất trong bộ nhớ phòng.
- Kết bạn: gửi lời mời theo tên tài khoản, xem lời mời đến và chấp nhận qua API.
- Tự thử kết nối lại theo chu kỳ heartbeat/polling khi mạng bị gián đoạn; trạng thái nhân vật từ xa được ẩn khi lỗi kéo dài.
- Giữ chế độ chơi đơn khi chưa đăng nhập hoặc không ở trong phòng.

API MỚI
- POST /api/rooms/presence: x, y, dir (0–3), moving (boolean).
- GET/POST /api/rooms/chat: lịch sử và gửi tin nhắn trong phòng.
- GET /api/friends; POST /api/friends/request; POST /api/friends/accept.

GIỚI HẠN
- Đây là multiplayer thử nghiệm qua HTTP polling, chưa phải WebSocket; trạng thái được làm mới khoảng 2,2 giây/lần.
- Chat và phòng đang lưu trong RAM máy chủ; khởi động lại máy chủ sẽ mất phòng và lịch sử chat.
- Danh sách bạn bè/lời mời được lưu trong accounts.json; chưa có chặn người dùng, báo cáo, thông báo đẩy hoặc chống spam nâng cao.
- Kết bạn hiện qua API và giao diện quản lý ở màn hình tiêu đề; chưa có cửa sổ chấp nhận lời mời ngay trong game.
- Chạm nhân vật chỉ hiển thị thông tin nhanh; chưa có giao dịch, mời nhóm hay tương tác nhân vật trực tiếp.
- Chưa triển khai máy chủ công khai/HTTPS. Hai thiết bị chỉ chơi cùng nhau khi truy cập cùng một máy chủ đã được triển khai và có thể kết nối mạng.
- Chưa kiểm thử trực tiếp trên Safari iPhone hoặc hai thiết bị thật.

CHẠY THỬ TRÊN MÁY CÓ NODE.JS 18+
  npm start
Mở http://localhost:8080

KIỂM THỬ
  npm test
