VIA HE KY - BUOC 42: DONG BO CUA HANG VA GIAO DICH

Phien ban: 0.42.0

NOI DUNG
- Trang thai mo/dong cua hang chung theo phong; chi chu phong duoc thay doi.
- API GET /api/rooms/shop doc trang thai cua hang.
- API POST /api/rooms/shop/open doi trang thai mo cua (host-only).
- API POST /api/rooms/shop/order tao don phở chung: so luong 1-5, gia 45.000 VND/to do may chu quy dinh.
- May chu kiem tra cua hang dang mo va ton kho truoc khi ghi don; tru ton kho, cong doanh thu va luu lich su 50 don gan nhat.
- WebSocket shop_state va shop_order thong bao cho thanh vien trong phong.
- Du lieu shop duoc luu cung du lieu phong va tuong thich phong cu bang gia tri mac dinh.

GIOI HAN CAN LUU Y
- Day la mo hinh giao dich thu nghiem cap phong, khong phai he thong thanh toan that.
- Don hang chua tru tien tu so du ca nhan, chua ket noi nguyen lieu/kho hang chi tiet cua tung tai khoan va chua co co che hoan tien/huy don.
- Ton kho khoi tao 20 to phở cho moi phong de kiem thu. Khong co API tu y nap lai kho.
- Gia 45.000 VND/to la gia mau hard-code phia may chu.
- Chua xac minh ket noi nhieu thiet bi qua Internet cong khai; can HTTPS va trien khai may chu that rieng.

KIEM THU
Chay: npm test
Kiem tra cu phap: node --check server.js
