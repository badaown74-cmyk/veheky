VIA HE KY - BUOC 34: DONG BO NGUOI CHOI TRONG KHU PHO

MOI BO SUNG
- Client gui heartbeat vi tri nhan vat len /api/rooms/presence khi dang o trong game va co token dang nhap.
- Client lay danh sach thanh vien /api/rooms/players theo chu ky khoang 2.2 giay.
- Nguoi choi khac duoc ve truc tiep trong hang doi sap xep do sau cua ban do, co ten tren dau.
- Khi roi phong/dang xuat hoac mat ket noi lau, danh sach nhan vat tu xa duoc xoa khoi man hinh.
- Server tiep tuc tu loai thanh vien het heartbeat qua 45 giay.
- Phong gioi han 8 thanh vien nhu buoc 32; vi tri duoc kiem tra so huu phong va gioi han toa do.

KIEM THU
- npm test: 10 nhom kiem thu deu PASS.
- Test API bo sung: heartbeat cap nhat dung toa do; roi phong thi thanh vien bien mat khoi roster.
- node --check server.js va JavaScript inline deu PASS.
- Chua co browser E2E tren Safari iPhone va chua kiem thu hai thiet bi that tren mang Internet.

GIOI HAN / CAN BIET
- Dong bo la polling HTTP, khong phai WebSocket; do tre thuong 2-3 giay va phu thuoc mang.
- Chi hien thi nhan vat + ten nguoi choi khac; chua co dong bo hoat anh, huong di chuyen, chat, tuong tac, kinh te hay va cham server-authoritative.
- Room va presence van nam trong RAM may chu; restart server se mat phong.
- Muon choi cung nhau, tat ca thiet bi phai mo cung mot dia chi may chu co the truy cap. Chua co server cong khai/HTTPS.
- Choi don van hoat dong khi khong dang nhap hoac khong co phong.
