VỈA HÈ KÝ — BƯỚC 36: CỦNG CỐ MÁY CHỦ MULTIPLAYER

NỘI DUNG
- Lưu trạng thái phòng, danh sách thành viên, chủ phòng và tối đa 50 tin nhắn gần nhất vào accounts.json bằng cơ chế ghi file tạm rồi đổi tên.
- Khôi phục phòng sau khi máy chủ khởi động lại; người chơi cần đăng nhập lại vì phiên đăng nhập không được ghi ra đĩa.
- Khi khôi phục, trạng thái hiện diện cũ được đánh dấu hết hạn theo chu kỳ dọn người chơi mất kết nối (45 giây).
- Đăng xuất thu hồi token hiện tại và rời phòng; nếu chủ phòng rời đi, quyền chủ phòng chuyển cho thành viên còn lại.
- Từ chối tin nhắn dài hơn 240 ký tự thay vì âm thầm cắt nội dung; giới hạn nhịp gửi chat tối thiểu 700 ms/tài khoản.
- Giới hạn nhịp gửi lời mời kết bạn 1 giây/tài khoản và tối đa 100 lời mời đang chờ trên một tài khoản nhận.
- Giữ nguyên cấu trúc users và bản lưu game; trường rooms được bổ sung theo kiểu mở rộng tương thích ngược.

KIỂM THỬ
- Bổ sung kiểm thử tích hợp: tin nhắn vượt giới hạn bị từ chối, phòng/chat tồn tại sau khi restart, phiên cũ bị thu hồi/không còn hợp lệ.
- Chạy npm test để kiểm tra toàn bộ hệ thống.

GIỚI HẠN VÀ AN TOÀN
- Dữ liệu phòng/chat hiện được lưu chung trong accounts.json; chưa phải cơ sở dữ liệu đa máy chủ, chưa có backup tự động hoặc migration framework.
- Phiên đăng nhập lưu trong RAM, thời hạn 7 ngày; sau restart cần đăng nhập lại. Token không được lưu dạng rõ trên đĩa.
- Phòng được lưu bền vững nhưng vị trí cũ sẽ hết hạn sau khi máy chủ khởi động lại và dọn người chơi không heartbeat.
- Rate limit hiện ở RAM từng tiến trình; khi chạy nhiều instance cần Redis hoặc cơ chế giới hạn tập trung.
- Chưa có WebSocket, HTTPS/TLS cấu hình tự động, chống DDoS, báo cáo/chặn người chơi hoặc kiểm thử tải.
- Đây vẫn là gói máy chủ local/playtest. Chưa có máy chủ Internet công khai và chưa thể khẳng định hai iPhone khác mạng đã kết nối được.

CHẠY THỬ
  npm start
Mặc định http://localhost:8080

KIỂM THỬ
  npm test
