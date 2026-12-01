VIA HE KY - BUOC 46: AI HANH VI NHAN VIEN VA LICH LAM VIEC
Version: 0.46.0

NOI DUNG MOI
- Nhân viên mới có tính cách, độ chăm chỉ, thể lực, tâm trạng, XP, cấp kỹ năng, lịch làm ba ca và trạng thái nghỉ.
- Dữ liệu nhân viên cũ được bổ sung giá trị mặc định khi khôi phục phòng, không làm mất nhân viên hiện có.
- Chủ phòng chuyển ca theo đúng thứ tự: sáng -> trưa -> tối -> sáng (ngày tiếp theo).
- Mỗi lần chuyển ca, máy chủ tự tính nhân viên làm/nghỉ, tiêu hao hoặc hồi thể lực, cập nhật tâm trạng và XP.
- Nhân viên phù hợp vai trò có thể tự xử lý một bước đơn hàng trong lần chuyển ca.
- Chủ phòng có thể đào tạo nhân viên với phí cố định 20.000đ; máy chủ tự kiểm tra quỹ, giới hạn kỹ năng tối đa cấp 10.
- Hệ thống tự lưu lịch ca và thuộc tính nhân viên; đồng bộ trạng thái qua WebSocket.
- Nút chọn ca sáng/trưa/tối đã được thêm vào khu Chat khu phố/quản lý quán.

API MỚI
POST /api/rooms/shop/shift/advance {"shift":"morning|noon|evening"}
POST /api/rooms/shop/staff/train {"staffId":"..."}
Chỉ chủ phòng được chuyển ca và đào tạo. Máy chủ không nhận chỉ số thể lực/XP/kỹ năng do client gửi.

LƯU Ý
Đây là AI hành vi mô phỏng theo luật và thuộc tính, không phải mô hình ngôn ngữ hay tác nhân tự chạy liên tục theo thời gian thực. Chủ phòng kích hoạt từng lần chuyển ca; mỗi lần chuyển ca là một lượt mô phỏng.

KIỂM THỬ
- npm test: PASS toàn bộ 10 nhóm kiểm thử.
- node --check server.js: PASS.
- Kiểm thử bao gồm quyền chủ phòng, trình tự ca, chỉ số do máy chủ tính, đào tạo, trả lương và lưu/khôi phục dữ liệu.

CHẠY SERVER
Yêu cầu Node.js >= 18.
1. Giải nén gói ZIP.
2. Chạy: npm start
3. Mở: http://localhost:8080

Bước 46 không tự triển khai máy chủ công khai và không thay thế cấu hình HTTPS/hosting.
