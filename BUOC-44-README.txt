VIA HE KY — BUOC 44: NHAN VIEN VA QUY TRINH PHUC VU

Phien ban: 0.44.0

MOI BO SUNG
- Chu phong tuyen toi da 5 nhan vien; cac vi tri: cook, server, cashier.
- Phi tuyen dung co dinh 5.000 VND/nhan vien, tru tu quy quan phia may chu.
- Luong tham chieu duoc gan theo vi tri trong ho so nhan vien; buoc nay chua co chu ky tra luong tu dong.
- Don hang moi co trang thai pending.
- Quy trinh hop le: pending -> cooking (cook), cooking -> ready (cook), ready -> served (server/cashier).
- May chu kiem tra ma don, nhan vien, vai tro va buoc chuyen trang thai; luu va phat WebSocket sau khi xac nhan.
- Du lieu nhan vien va trang thai don duoc luu cung phong, tuong thich phong cu (nhan vien rong, don cu mac dinh pending).

KIEM THU
- npm test: 10/10 nhom kiem thu dat.
- node --check server.js va test-multiplayer-api.cjs: dat.
- Kiem tra cu phap JavaScript inline trong index.html: thuc hien khi dong goi.

GIOI HAN
- Nhan vien hien la ho so NPC/role cua phong, chua co AI tu dong di chuyen, hoat anh thao tac hoac tu phuc vu.
- Luong hien la muc tham chieu, chua bi tru theo ngay/ca.
- Thanh vien trong phong co the yeu cau cap nhat don, nhung may chu bat buoc dung staffId va vai tro hop le.
- Day la ban playtest local; chua deploy public, chua kiem thu ket noi Internet nhieu mang hoac E2E Safari iPhone.

CHAY LOCAL
1. Cai Node.js >= 18.
2. Mo terminal trong thu muc du an.
3. Chay: npm test
4. Chay: npm start
5. Mo: http://localhost:8080
