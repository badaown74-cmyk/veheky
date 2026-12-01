VIA HE KY - BUOC 47: QUAN LY NHAN SU CHUYEN SAU

Tinh nang:
- Xem ho so nhan vien: vai tro, tinh cach, the luc, tam trang, ky nang va cac ca duoc phan cong.
- Chu phong co the phan lich cho tung nhan vien theo ca sang/trua/toi.
- Thuong co dinh 5.000d: tru tu quy quan, tang 10 diem tam trang (toi da 100). May chu tu xac dinh so tien, khong nhan gia tri tuy y tu client.
- Sa thai nhan vien; neu nhan vien do duoc danh dau quan ly thi huy lien ket quan ly.
- Kiem tra quyen chu phong, nhan vien ton tai, lich ca hop le va so du truoc khi cap nhat.
- Cac thay doi duoc luu vao du lieu phong va phat su kien WebSocket.

API:
GET /api/rooms/shop/staff
POST /api/rooms/shop/staff/manage
  {"action":"schedule","staffId":"...","workShifts":["morning","evening"]}
  {"action":"bonus","staffId":"..."}
  {"action":"dismiss","staffId":"..."}

Gioi han:
- Thuong hien la muc co dinh 5.000d moi lan, chua co he thong de xuat tang luong/nghi viec tu dong.
- Day la mo phong hanh vi theo luat server, khong phai tac nhan AI lien tuc.
- Van can chay server Node.js de dong bo nhieu nguoi choi; file HTML rieng khong tu cung cap server online.
