VỈA HÈ KÝ – ART / AUDIO / FX PACK v1

art/pho-stall-morning.png
  Background concept: quán phở Anh Hai và phố ven sông buổi sáng.
art/vhk-art-direction-board.png
  Bảng định hướng hình ảnh tổng thể: nhân vật, khu vực, món ăn, VFX, UI, thời tiết.
audio/ambience-street.wav
  Âm nền phố nhẹ, vòng lặp 22 giây; có thể dùng làm ambience.
audio/ambience-kitchen.wav
  Âm nền bếp nhẹ, vòng lặp 12 giây.
audio/sfx-bell.wav, sfx-coin.wav, sfx-click.wav, sfx-sizzle.wav, sfx-rain.wav
  Hiệu ứng âm thanh thủ công dạng WAV.
fx/vhk-fx.js
  Helper Canvas FX + WebAudio độc lập: VHKFX.create(canvas), setWeather('rain'|'storm'|'wind'|'sun'|'cloud'), steam(x,y), reward(x,y); VHKAudio.create(), play('click'|'coin'|'bell'|'success'|'error').

Tích hợp:
  1) Copy thư mục assets vào thư mục gốc ứng dụng.
  2) Nạp <script src="./assets/fx/vhk-fx.js"></script> trước mã game.
  3) Tạo một canvas phủ cảnh game, gọi VHKFX.create(canvas).start().
  4) Gọi audio.unlock() sau thao tác chạm/click đầu tiên của người chơi.

Lưu ý:
- Ảnh PNG hiện là concept/background minh họa, chưa được chia thành sprite atlas hoặc tilemap.
- WAV là âm thanh tổng hợp procedural, không phải bản thu hiện trường.
- FX helper là module độc lập, chưa được gắn vào vòng lặp render của game chính trong bản này.
- Không dùng thư viện hoặc dịch vụ trả phí.


BƯỚC 27 – CHARACTER ACTION SPRITES
- assets/art/characters/: 16 PNG frame files with original RGBA transparency (4 characters x 4 action states).
- assets/art/characters/manifest.json: character/action mapping and frame dimensions.
- assets/fx/vhk-character-actions.js: lazy-loads the frames and draws idle, walk-a, walk-b, or action poses.
- index.html uses the new portrait art for Cô Lan in dialogue and NPC cards when assets are ready; other portraits and the world-map pixel renderer keep their previous fallback/rendering.
