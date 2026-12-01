VIA HE KY - BUOC 41: HOAT DONG KHU PHO DUNG CHUNG

Noi dung:
- Them API GET/POST /api/rooms/activity, yeu cau dang nhap va la thanh vien phong.
- Whitelist hanh dong: shop_visit, npc_greet, community_help; may chu tu gan targetId.
- May chu cap nhat bo dem dung chung: shopVisits, npcGreetings, communityHelps; luu 20 hoat dong gan nhat.
- Gioi han toc do 1 hoat dong / 1.5 giay / tai khoan.
- Phat WebSocket world_activity; client co nut Ghe quan, Chao NPC, Don pho va hien thi bo dem dong bo.
- Trang thai duoc luu cung phong va phuc hoi sau khi khoi dong lai may chu.
- Khong chap nhan tien, vat pham, phan thuong tu client; cac bo dem nay chi la thong ke hoat dong, chua kich hoat doanh thu/NPC AI/gameplay reward.

Kiem thu:
- node --check server.js
- node test-multiplayer-api.cjs
- npm test

Pham vi:
Day la dong bo hoat dong khu pho o muc API va thong ke chung. Chua phai mo phong kinh te authoritative, khong tu dong cap nhat ton kho/doanh thu, va chua co test E2E tren Safari/iPhone hay server cong khai.
