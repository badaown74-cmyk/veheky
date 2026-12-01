VIA HE KY – BUOC 27: TACH SPRITE VA TICH HOP CHAN DUNG CO LAN

DA LAM
- Tach bang 4x4 thanh 16 PNG rieng: owner, lan, helper, customer x idle, walk-a, walk-b, action.
- Giu nguyen alpha RGBA cua nguon; kiem tra tung frame co pixel trong suot va pixel khong trong suot.
- Them assets/fx/vhk-character-actions.js: tai 16 sprite, chon frame idle/walk/action, ve theo khung co giu ti le.
- Nap runtime moi trong index.html.
- Chan dung hoi thoai va the NPC cua Co Lan se dung sprite minh hoa moi khi tai xong; neu tai loi hoac dang tai, game tu dung lai chan dung pixel-art cu.
- Khong thay the renderer the gioi pixel-art, khong doi schema save, khong sua lich NPC.

KIEM THU
- test-art-audio-fx.cjs: PASS
- test-character-sprites.cjs: PASS
- test-character-action-atlas.cjs: PASS (16 frame, runtime, idle, walk-a/walk-b, portrait action)
- Kiem tra alpha: PASS tren ca 16 PNG.
- Node --check cac module JS va script inline: PASS.
- Kiem tra Chromium headless: khong hoan tat do tien trinh trinh duyet bi treo/timeout trong moi truong nay; chua xac nhan E2E bang trinh duyet.

GIOI HAN
- Sprite moi moi duoc gan vao chan dung hoi thoai/the NPC cua Co Lan.
- Cac nhan vat tren ban do van dung renderer pixel-art hien tai. Runtime da ho tro walk-a/walk-b nhung chua gan cac khung nay vao chuyen dong NPC tren ban do.
- Ly do: can can chinh kich thuoc, phong cach va danh tinh tung NPC truoc khi thay sprite tren ban do, tranh pha giao dien hien tai.

CAI DAT
- Sao luu ban game hien tai.
- Giai nen goi nay va giu nguyen cau truc thu muc index.html + assets/.
- Mo index.html qua local web server hoac host hien tai.
