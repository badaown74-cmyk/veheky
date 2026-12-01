VỈA HÈ KÝ — BƯỚC 38: WEBSOCKET MULTIPLAYER
Phiên bản: 0.38.0

NÂNG CẤP
- Máy chủ HTTP nâng cấp kết nối /ws theo WebSocket RFC 6455 (handshake, frame text, ping/pong, close).
- Client xác thực WebSocket bằng thông điệp auth chứa token hiện có; token không đặt trên URL.
- Máy chủ đẩy snapshot người chơi khi client xác thực và đẩy cập nhật roster khi presence thay đổi.
- Máy chủ đẩy tin nhắn chat đến các thành viên cùng phòng.
- Client tự kết nối lại sau khi socket đóng; HTTP polling 6 giây vẫn làm đường dự phòng và tiếp tục đồng bộ trạng thái vị trí.
- Rời phòng/đăng xuất đóng socket ở client.

KIỂM THỬ
- npm test: 10 nhóm kiểm thử đạt.
- node --check server.js: đạt.
- WebSocket handshake được kiểm tra qua TCP integration test.
- Kiểm tra cú pháp script trong index.html.
- Kiểm tra ZIP sau khi đóng gói.

GIỚI HẠN
- Đây là WebSocket tối giản tích hợp Node.js, chưa có TLS độc lập; triển khai Internet cần reverse proxy HTTPS/WSS.
- Chưa có Redis/pub-sub, multi-process scale-out, authoritative movement/physics, chống gian lận hoặc tải kiểm thử nhiều thiết bị/mạng thật.
- HTTP polling vẫn được giữ để tương thích và dự phòng; không tuyên bố đây là hạ tầng production.
- Phòng vẫn lưu qua file JSON cục bộ; không phải cơ sở dữ liệu phân tán.
- Chưa xác minh chạy trên Safari iPhone thực tế hoặc hai thiết bị ở hai mạng Internet.

CHẠY THỬ CỤC BỘ
- Cài Node.js 18 trở lên trên máy tính.
- Chạy npm test để kiểm tra.
- Chạy npm start để mở máy chủ cục bộ.
- Muốn người chơi từ Internet kết nối: cần triển khai máy chủ lên hosting hỗ trợ WebSocket và cấu hình HTTPS/WSS, biến VHK_REQUIRE_HTTPS=1 và VHK_TRUST_PROXY=1 khi reverse proxy cung cấp x-forwarded-proto chính xác.
