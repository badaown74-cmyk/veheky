VIA HE KY - BUOC 40: DONG BO HOAT DONG KHU PHO

NOI DUNG
- Them API POST /api/rooms/event cho cac su kien: emote, interact, shop_visit, customer_service, community_action.
- Them API GET /api/rooms/events?after=<timestamp> de tai lich su su kien trong phong.
- Moi su kien duoc server gan ID, username, actorId va timestamp; targetId phai theo whitelist ky tu.
- Gioi han toc do gui moi nguoi choi; luu toi da 50 su kien/phong va phat qua WebSocket world_event.
- Su kien duoc luu cung du lieu phong va tuong thich voi phong cu chua co truong events.
- Client hien thong bao khi nguoi choi khac phat sinh su kien.

API
POST /api/rooms/event
Body: {"type":"emote","targetId":"wave"}
Loai hop le: emote, interact, shop_visit, customer_service, community_action.
GET /api/rooms/events
GET /api/rooms/events?after=UNIX_MILLISECONDS

GIOI HAN
Day la lop dong bo va phat su kien da kiem tra, chua phai mo phong the gioi authoritative hoan chinh.
Cac su kien khong tu thay doi tien, hang ton, vat pham, danh tieng, NPC, khach hang hay doanh thu.
Chua co co che xac thuc va phan giai hieu ung gameplay cua tung loai tuong tac.
Van la goi playtest local; chua trien khai may chu cong khai va chua kiem thu multiplayer qua mang Internet thuc te.

KIEM THU
- node --check server.js
- node --check test-multiplayer-api.cjs
- npm test (10 nhom kiem thu)
