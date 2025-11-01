Hướng dẫn nhanh để test API bằng Postman

1) Mô tả ngắn
- Base path khi chạy local: http://localhost:3000/api/v1
- File collection Postman đã được tạo: `postman_collection.json` (ở cùng thư mục này). Import file đó vào Postman để có sẵn các request mẫu.

2) Biến môi trường cần thiết (tạo file `.env` trong thư mục `backend`):
```
MONGO_URL=mongodb://localhost:27017/personalblog
JWT_SECRET=verysecretvalue
PORT=3000
USE_CLOUD=false
```

3) Chạy server (PowerShell, tại `d:\PersonalBlog\backend`)
```
npm install
npm start
```

4) Import collection vào Postman
- Mở Postman -> Import -> chọn `postman_collection.json` (file trong `backend/`).
- Tạo environment mới trong Postman với biến:
	- `baseUrl` = http://localhost:3000/api/v1
	- `token` = (để trống ban đầu; sẽ lưu token sau khi login/register)

5) Dùng collection
- Chạy `Auth - Register` hoặc `Auth - Login` để nhận `token`.
- Gán token vào biến môi trường `token`.
- Các request bảo vệ đã include header: `Authorization: Bearer {{token}}`.

Ghi chú: nếu cần test các route chỉ admin (ví dụ: GET /users, POST /categories), bạn cần một user có `role: "admin"`. Có thể tạo user rồi chỉnh role trực tiếp trong MongoDB.