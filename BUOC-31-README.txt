VIA HE KY - BUOC 31: KHO NGUYEN LIEU + PLAYTEST HTTP SERVER

KHO NGUYEN LIEU PHO
- Them kho nguyen lieu rieng trong save game: banh pho, thit bo, thit bo chin, xuong bo, hanh, rau thom, gia vi, bo vien.
- Moi lan nhap tao mot lo co so luong, gia nhap, nha cung cap va han su dung.
- Don phở kiem tra du nguyen lieu truoc khi ban; neu thieu hoac lo da het han thi tu choi giao dich, khong tru tien va khong tru kho hang quầy.
- Khi ban thanh cong, nguyen lieu bi tru theo cong thuc va FIFO (lo het han som duoc dung truoc).
- Save cu duoc migrate them kho rong; khong xoa hay ghi de cac truong save cu.
- UI quan ly nguyen lieu xuat hien trong chi tiet quay Pho Bo.

MAY CHU CHOI THU
- server.js dung Node.js core, khong can npm install va khong can dich vu tra phi.
- Chay Windows: nhan dup start-server.bat.
- Chay macOS/Linux: ./start-server.sh (hoac node server.js).
- Mo http://localhost:8080 tren may chay server.
- Thiet bi khac cung Wi-Fi mo http://IP-MAY-TINH:8080.
- Health check: /health.
- May chu nay phuc vu game va assets; tien trinh game van luu trong trinh duyet theo co che localStorage hien co.

GIOI HAN
- Day la HTTP playtest server cho mot nguoi/mang LAN, chua phai backend MMORPG: chua co tai khoan, xac thuc, co so du lieu trung tam, dong bo save giua thiet bi, phong choi hay dong bo multiplayer realtime.
- Khong dua may chu nay len Internet cong khai neu chua bo sung HTTPS, xac thuc, phan quyen va API luu du lieu an toan.
