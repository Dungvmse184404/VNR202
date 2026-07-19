# VNR202 - Thách thức trong tiến trình xây dựng CNXH (1975–2018)

Trang thuyết trình dạng React SPA (single-page app), cùng kiến trúc với dự án MLN131/ThomasPicasso: sidebar điều hướng theo "module", nội dung chuyển ngay không tải lại trang.

## Chạy thử trên máy

```bash
npm install
npm start
```

Mở http://localhost:3000

## Build bản tĩnh để nộp bài / deploy

```bash
npm run build
```

Kết quả nằm trong thư mục `build/`.

## Cấu trúc

- `src/data/courseData.js` - toàn bộ nội dung (định nghĩa, bối cảnh, timeline, nguyên nhân, tác hại, kết luận, AI & nguồn tham khảo)
- `src/components/` - các component giao diện (Sidebar, Timeline, HarmTabs, ...)
- `public/documents/` - 3 tài liệu PDF gốc dùng làm nguồn tham khảo
- Minigame: chưa tích hợp, có khung chờ trong phần "Tác hại" - sẽ bổ sung sau
