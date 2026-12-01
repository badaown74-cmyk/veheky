VIA HE KY - BUOC 32: NEN TANG API TAI KHOAN / LUU / PHONG
========================================================

Da them vao server Node.js hien co (khong can cai them package):
- Dang ky: POST /api/register {"username":"...","password":"..."}
- Dang nhap: POST /api/login {"username":"...","password":"..."}
- Tai khoan hien tai: GET /api/me
- Dang xuat: POST /api/logout
- Tai ban luu: GET /api/save
- Ghi ban luu: PUT /api/save {"game":{...}}
- Tao phong: POST /api/rooms {"name":"Quan Pho"}
- Vao phong: POST /api/rooms/join {"code":"ABC123"}
- Roi phong: POST /api/rooms/leave
- Phong hien tai: GET /api/rooms/current
- Cap nhat vi tri: POST /api/rooms/presence {"x":10,"y":20}
- Danh sach nguoi choi: GET /api/rooms/players

Cac API can header Authorization: Bearer <token> sau khi dang nhap.
Tai khoan duoc bam mat khau bang scrypt + salt ngau nhien; token phien ngau nhien;
ban luu gan voi tai khoan; ma phong ngau nhien; gioi han 8 nguoi/phong.
Du lieu tai khoan duoc luu trong server-data/accounts.json. Hay sao luu thu muc nay.

CHAY THU:
- Can may tinh/may chu co Node.js >=18 de chay server.js.
- Windows: nhap start-server.bat
- macOS/Linux: ./start-server.sh
- Mac dinh: http://localhost:8080 (co the doi PORT)
- Cung Wi-Fi: mo IP LAN cua may chu tren iPhone.

GIOI HAN QUAN TRONG:
- Day la API MVP de thu nghiem, KHONG phai he thong production.
- Chua co HTTPS, email verification, reset password, database managed, rate limiting,
  chong brute-force, dong bo realtime WebSocket, tu dong don phong khi mat ket noi,
  giao dich kinh te server-authoritative hoac anti-cheat day du.
- Danh sach nguoi choi duoc lay bang polling; phong chi ton tai trong bo nho server
  va se mat khi server khoi dong lai.
- API luu du lieu game da co, nhung giao dien game hien tai chua duoc noi vao API nay.
  Tinh nang choi don va localStorage cu van hoat dong nhu truoc.
- Khong dua server nay len Internet cong khai de dung that truoc khi bo sung HTTPS,
  CSDL, gioi han dang nhap, backup va kiem thu bao mat.

KIEM THU:
Chay npm test. Bo test bao gom API dang ky/dang nhap, tu choi tai khoan trung,
luu/tai ban luu, tao/tham gia phong, hien thi nguoi choi va chan truy cap chua dang nhap.
