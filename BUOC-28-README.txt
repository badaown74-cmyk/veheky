VIA HE KY – BUOC 28: HOAT ANH NPC TREN BAN DO

Da lam:
- Them drawMapActor() lam lop chuyen tiep giua renderer ban do hien tai va VHKActionSprites.
- Co Lan (NPC id lan): chon idle/walk/action theo trang thai di chuyen va hoi thoai.
- Nhan vien duoc hien thi trong SE: chon walk khi dang di chuyen, action khi dang lam viec.
- Khach hang: walk khi den/roi quan, action khi o trang thai wait (tu the an phở), idle khi con lai.
- Neu sprite chua tai xong, role khong ho tro, hoac loi tai anh, renderer tu dong dung drawChar pixel-art cu.
- Khong sua save schema, lich NPC, pathfinding, kinh te hay he thong luu.

Kiem thu:
- test-map-action-integration.cjs: PASS
- test-character-action-atlas.cjs: PASS
- test-character-sprites.cjs: PASS
- test-art-audio-fx.cjs: PASS
- Node syntax check: inline game script va cac FX module PASS.
- Chromium headless screenshot: khong hoan tat do browser process timeout trong moi truong; chua xac nhan visual E2E.

Luu y:
- Sprite moi co phong cach minh hoa khac pixel-art hien tai. Hien chi ap dung cho Lan, nhan vien va khach hang, o kich thuoc nho (16x30) va co fallback pixel-art.
- Anh owner chua duoc ap vao nhan vat nguoi choi de tranh ghi de tuy chinh ngoai hinh.
- Chua thay the toan bo NPC trong pho; cac NPC khac van dung drawChar cu.
