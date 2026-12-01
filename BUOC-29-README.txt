VIA HE KY - BUOC 29: HOAT ANH TUONG TAC QUAY DO AN NONG

- Khi sellTo() ghi nhan mot don hang thanh cong, tao trang thai hoat dong bep tam thoi cho quay.
- drawStall() hien thi noi/bep, hoi nuoc, mon an duoc nhac len va nhan thong bao so luong mon trong mot chu ky 2.6 giay.
- Them am thanh xeo nhe cho quay banh mi/xoi khi quay nam gan camera.
- Trang thai khach cho phuc vu, doanh thu, ton kho va he thong nhan vien hien tai duoc giu nguyen.
- Trang thai hoat anh nam trong Map runtime, khong them truong vao save schema va tu het han sau 2.6 giay.

Kiem thu:
- test-pho-interaction-animation.cjs PASS
- test-map-action-integration.cjs PASS
- test-character-action-atlas.cjs PASS
- test-character-sprites.cjs PASS
- test-art-audio-fx.cjs PASS
- Node syntax check cho inline script va assets/fx/*.js PASS

Gioi han:
- Hien tai game chua co nganh hang pho rieng trong LINES. Hoat anh bep duoc gan vao hai quay do an nong dang co: banh mi va xoi; khong tu y them nganh hang moi hay thay doi save game.
- Chua xac minh E2E bang trinh duyet trong buoc nay.
