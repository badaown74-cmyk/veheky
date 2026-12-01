VIA HE KY - BUOC 33: GIAO DIEN TAI KHOAN / LUU MAY CHU / PHONG
================================================================

DA NOI GIAO DIEN GAME VOI API BUOC 32:
- O tai khoan xuat hien ngay man hinh tieu de.
- Dang ky / dang nhap / dang xuat bang API cung domain.
- Token phien duoc luu tren thiet bi de giu dang nhap sau khi tai lai trang.
- Sau dang nhap, neu tai khoan co save thi hoi nguoi choi co muon tai ve thay save hien tai.
- Neu tai khoan chua co save va game dang mo, thu tu dong day ban luu len may chu.
- Nut luu len tai khoan va tai ban luu tren may chu.
- Tao phong, nhap ma de vao phong, roi phong.
- Bao loi API ngay tren giao dien.
- Save localStorage cu van duoc giu; khong xoa save cu khi dang nhap.

API can duoc phuc vu cung origin voi index.html (server.js buoc 32).
Khong mo index.html bang file:// neu muon dang nhap; phai mo qua dia chi HTTP cua server.

CHAY THU:
- Node.js >=18 tren may chu/server.
- npm start
- Mo http://localhost:8080 tren may chu.
- iPhone va may chu cung Wi-Fi: mo http://DIA-CHI-LAN-MAY-CHU:8080 tren iPhone.

GIOI HAN:
- Chua co may chu cong khai, HTTPS, database managed, email verify, reset password.
- Token dang luu trong localStorage; chi dung cho MVP thu nghiem tren may chu tin cay.
- Room hien chi tao/vao/roi; hien thi nguoi choi va dong bo vi tri chua duoc noi vao gameplay.
- Phong van nam trong RAM va mat khi server restart.
- Chua co WebSocket/realtime, heartbeat, server-authoritative kinh te, rate limit, brute-force protection.
- Khong dung tai khoan that / mat khau quan trong tren ban thu nghiem nay.

KIEM THU:
- npm test: 10 nhom kiem thu (account UI, multiplayer API va cac test game hien co).
- Node --check cho JavaScript inline.
- Chua co browser E2E test tren Safari iPhone.
