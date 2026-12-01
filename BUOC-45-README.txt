VIA HE KY - BUOC 45: NHAN VIEN TU DONG LAM VIEC VA CHOT LUONG

Noi dung:
- Chu phong co the dieu phoi nhan vien tu dong xu ly mot buoc cua don hang moi lan bam.
- Nhan vien bep xu ly don cho nau -> dang nau -> san sang.
- Nhan vien phuc vu/thu ngan xu ly don san sang -> da phuc vu.
- May chu kiem tra vai tro nhan vien, khong nhan vai tro tu client.
- Chu phong chot luong theo ngay tang dan; luong lay tu muc wage da luu tren nhan vien.
- Chot luong idempotent: cung mot ngay khong the bi tru tien lan hai.
- Neu quy quan khong du, may chu tu choi va khong cap nhat ngay da thanh toan.
- Trang thai ngay/da tra luong duoc luu cung du lieu phong va khoi phuc.
- WebSocket phat su kien ca lam va bang luong den thanh vien phong.

API:
POST /api/rooms/shop/shift/work  (chi chu phong)
POST /api/rooms/shop/shift/close {"day": 1} (chi chu phong)
GET  /api/rooms/shop (tra ve shop.shift)

Gioi han:
- Day la mo phong dieu phoi theo lan kich hoat cua chu phong, chua phai AI tu chay theo dong ho thoi gian thuc.
- Chua co lich ca sang/trua/toi, cham cong, the luc/tam trang/kinh nghiem nhan vien.
- Luong dang la muc tham chieu hien co, chua co he thong hop dong hoac tuy chinh luong.
- Chua trien khai public server.

Kiem thu:
npm test
node --check server.js
