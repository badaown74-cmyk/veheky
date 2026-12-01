VỈA HÈ KÝ — BƯỚC 37: CỦNG CỐ VÀ CHUẨN BỊ TRIỂN KHAI MÁY CHỦ

NỘI DUNG
- Bổ sung các header bảo vệ phản hồi HTTP: nosniff, chống nhúng iframe, giới hạn quyền camera/microphone/vị trí và same-origin resource policy.
- Bổ sung giới hạn thử đăng nhập/đăng ký: tối đa 12 yêu cầu xác thực/phút theo địa chỉ IP trong một tiến trình; trả HTTP 429 khi vượt giới hạn.
- Bổ sung chế độ yêu cầu HTTPS bằng VHK_REQUIRE_HTTPS=1.
- Chỉ chấp nhận x-forwarded-proto=https khi quản trị viên chủ động bật VHK_TRUST_PROXY=1 sau một reverse proxy đáng tin cậy.
- Health endpoint cung cấp uptime, số phòng và trạng thái yêu cầu HTTPS.
- Xử lý SIGTERM/SIGINT để lưu trạng thái phòng trước khi máy chủ đóng; có timeout thoát an toàn.
- Nâng phiên bản package lên 0.37.0.

CẤU HÌNH
- PORT=8080 (mặc định)
- HOST=0.0.0.0 (mặc định)
- VHK_DATA_DIR=./server-data (mặc định)
- VHK_REQUIRE_HTTPS=1 để từ chối API qua HTTP.
- VHK_TRUST_PROXY=1 chỉ khi đặt sau reverse proxy HTTPS đáng tin cậy đã cấu hình đúng.

KIỂM THỬ
- npm test
- node --check server.js
- Kiểm thử API xác nhận header bảo vệ và giới hạn xác thực trả HTTP 429.

GIỚI HẠN
- Đây vẫn là máy chủ Node.js đơn tiến trình để thử nghiệm; chưa được triển khai lên Internet công khai.
- Chưa có WebSocket, Redis, database đa instance, tự động backup, giám sát, chống DDoS hoặc kiểm thử tải.
- Rate limit lưu trong RAM và có thể bị vượt qua khi chạy nhiều instance; production cần rate limiter tập trung.
- HTTPS phải được cấp chứng chỉ và kết thúc TLS tại nền tảng/reverse proxy; ứng dụng không tự cấp chứng chỉ.
- Không được bật VHK_TRUST_PROXY nếu proxy phía trước không đáng tin cậy.
- Chưa xác minh kết nối hai iPhone qua Internet.

CHẠY LOCAL
  npm start
  npm test
