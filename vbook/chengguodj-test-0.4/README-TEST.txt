CHENGGUODJ VBOOK HYBRID TEST 0.4

Cai dat:
- Import plugin.json vao VBook (hoac nen thu muc plugin thanh ZIP theo dinh dang VBook dang dung).
- Mo danh sach phim, thu tim kiem, vao chi tiet va mo danh sach tap.
- Thu mo mot tap va kiem tra VBook co tach duoc media de chuyen sang native player hay khong.

Thay doi so voi test 0.3:
- Bo type:"short" khoi item danh sach de tranh ep VBook vao short-feed va bo qua luong chi tiet/tap.
- Chuan hoa URL anh //cdn thanh https va giu fallback cover.
- Loai tap trung so tap va bo so tap khong hop le.
- Dung Qt.translate cho chu do extension hien thi (ten, mo ta, nhan tap/the loai) neu VBook tra ve ban dich.

Gioi han can biet:
- Qt.translate chi dich noi dung extension dua ra; no khong phai API chen JS de dich DOM truc tiep cua website ChengGuoDJ.
- Chua co hook DOM injection duoc tai lieu hoa trong VBook API. Dich toan bo giao dien website can tinh nang dich trang cua app/WebView/browser.
- track.js dung hybrid webview: VBook thu trich xuat media truoc. Neu thanh cong, native player va CC goc co the dung; neu that bai, WebView hien trang ChengGuo va native CC/menu khong duoc dam bao.
- referrerpolicy=no-referrer van la gia thuyet cho CDN; can kiem tra tren may.

Phan hoi can gui:
1) Anh bia trong danh sach va trang chi tiet co hien khong?
2) Bam phim co vao dung trang chi tiet khong?
3) Danh sach tap co bi trung/loi ten khong?
4) Khi phat, VBook dung native player hay hien trang web?
5) Neu native, menu ... va CC tu dong co hoat dong khong?
6) Chu tren giao dien ChengGuoDJ co duoc dich boi tinh nang dich trang cua VBook khong?
