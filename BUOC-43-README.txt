VỈA HÈ KÝ – BƯỚC 43: KHO NGUYÊN LIỆU VÀ BẾP DÙNG CHUNG

Tính năng:
- Kho nguyên liệu chung của phòng: nước dùng, bánh phở, thịt bò.
- Nhập nguyên liệu theo bảng giá máy chủ: nước dùng 10.000đ, bánh phở 5.000đ, thịt bò 15.000đ mỗi đơn vị.
- Máy chủ trừ tiền quỹ quán, tăng đúng nguyên liệu và lưu lịch sử nhập hàng (50 giao dịch gần nhất).
- Nấu 1–20 tô mỗi lượt; mỗi tô tiêu thụ một đơn vị của cả ba nguyên liệu.
- Chỉ khi đủ nguyên liệu và kho món còn chỗ, máy chủ mới xác nhận nấu và tăng số tô phở sẵn sàng.
- WebSocket phát cập nhật nhập hàng và nấu món cho thành viên trong phòng.
- Giao diện phòng có nút nhập từng nguyên liệu và nấu một tô.
- Dữ liệu phòng cũ được khôi phục tương thích; nguyên liệu mới mặc định bằng 0.

Giới hạn:
- Đây là mô hình kinh tế thử nghiệm dùng chung trong phòng, chưa phải ví cá nhân hay thanh toán thật.
- Giá và công thức hiện là giá/công thức mẫu cố định ở máy chủ.
- Chưa có thời gian nấu, nhân viên bếp, nhà cung cấp NPC hoặc nhiều món ăn.
- Chưa xác minh thử nghiệm nhiều thiết bị qua mạng công cộng hoặc triển khai máy chủ Internet.

Chạy thử:
1. Cài Node.js phiên bản 18 trở lên.
2. Chạy npm test để kiểm tra.
3. Chạy npm start để mở máy chủ thử nghiệm.
