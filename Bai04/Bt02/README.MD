# BÀI 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM

**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Môn học:** Bài 4 – Xây dựng web với nền tảng Express (Express Framework)

---

## 1. GIỚI THIỆU ĐỀ TÀI

### 1.1. Mục đích

Xây dựng website tra cứu sản phẩm sử dụng Node.js và Express Framework. Website cho phép người dùng xem danh sách sản phẩm, tìm kiếm sản phẩm theo tên, lọc sản phẩm theo mức giá và xem thông tin chi tiết của từng sản phẩm.

Dữ liệu sản phẩm được xây dựng dưới dạng mảng trong chương trình, mỗi sản phẩm bao gồm các thông tin cơ bản: mã sản phẩm, tên sản phẩm, giá bán và danh mục.

Thông qua bài thực hành, sinh viên làm quen với cách tổ chức một ứng dụng Express, xây dựng các tuyến đường (Routes), xử lý yêu cầu HTTP và hiển thị dữ liệu bằng giao diện web.

### 1.2. Các chức năng chính

| Chức năng | Đường dẫn | Mô tả |
|---|---|---|
| Danh sách sản phẩm | `/products` | Hiển thị toàn bộ sản phẩm |
| Chi tiết sản phẩm | `/products/:id` | Hiển thị thông tin của một sản phẩm theo mã |
| Tìm kiếm | `/search?name=...` | Tìm sản phẩm theo tên |
| Lọc theo giá | `/filter?maxPrice=...` | Lọc sản phẩm có giá không vượt quá mức được nhập |
| Xử lý không tìm thấy | Các đường dẫn liên quan | Thông báo khi sản phẩm hoặc kết quả tra cứu không tồn tại |

---

## 2. QUÁ TRÌNH THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 2.1. Chuẩn bị môi trường

Các công cụ sử dụng:

- Node.js: môi trường chạy JavaScript phía máy chủ.
- npm: công cụ quản lý thư viện và gói phụ thuộc.
- Express: framework hỗ trợ xây dựng máy chủ và xử lý các tuyến đường.
- EJS: công cụ tạo giao diện HTML từ dữ liệu phía máy chủ.
- Visual Studio Code: môi trường viết và chỉnh sửa mã nguồn.
- Trình duyệt web: kiểm tra kết quả hoạt động của website.

### 2.2. Cài đặt và khởi tạo dự án

**Bước 1: Mở thư mục dự án**

Mở Visual Studio Code, chọn thư mục dự án `Bt02` và mở Terminal tại thư mục này.

**Bước 2: Cài đặt các thư viện**

```bash
npm install
```

Trường hợp môi trường PowerShell không cho phép thực thi lệnh `npm`, có thể sử dụng:

```bash
npm.cmd install
```

**Bước 3: Khởi chạy chương trình**

Chạy ứng dụng bằng lệnh:

```bash
npm run dev
```

Hoặc sử dụng:

```bash
npm start
```

Sau khi máy chủ khởi động thành công, truy cập địa chỉ:

```text
http://localhost:3000
```

### 2.3. Kiểm tra các chức năng

**a. Hiển thị danh sách sản phẩm**

Truy cập:

```text
http://localhost:3000/products
```

Kết quả: Website hiển thị danh sách sản phẩm được khai báo trong mảng dữ liệu. Mỗi sản phẩm có thông tin mã, tên, giá và danh mục.

**b. Xem chi tiết sản phẩm**

Truy cập đường dẫn theo cấu trúc:

```text
http://localhost:3000/products/:id
```

Ví dụ:

```text
http://localhost:3000/products/1
```

Kết quả: Hiển thị thông tin chi tiết của sản phẩm tương ứng với mã được truyền trên URL.

**c. Tìm kiếm sản phẩm theo tên**

Truy cập:

```text
http://localhost:3000/search?name=PlayStation
```

Kết quả: Hệ thống tiếp nhận từ khóa tìm kiếm, kiểm tra tên sản phẩm và trả về những sản phẩm phù hợp.

**d. Lọc sản phẩm theo giá**

Truy cập:

```text
http://localhost:3000/filter?maxPrice=5000000
```

Kết quả: Hệ thống kiểm tra giá của từng sản phẩm và chỉ hiển thị những sản phẩm có giá nhỏ hơn hoặc bằng mức giá được cung cấp.


**e. Kiểm tra trường hợp không tìm thấy dữ liệu**

Thử tìm kiếm một tên sản phẩm không tồn tại hoặc truy cập mã sản phẩm không hợp lệ.

Kết quả: Website xử lý trường hợp không có dữ liệu phù hợp và hiển thị thông báo tương ứng, tránh để ứng dụng gặp lỗi khi người dùng tra cứu.

### 2.4. Kết quả thực hiện trên localhost

Sau khi hoàn thành, website đáp ứng các chức năng theo yêu cầu bài thực hành:

- Hiển thị danh sách sản phẩm.
- Xem thông tin chi tiết theo mã sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo mức giá.
- Xử lý trường hợp không tìm thấy sản phẩm.


---

## 3. TRIỂN KHAI WEBSITE TRÊN FREE HOST

### 3.1. Mục đích triển khai

Sau khi kiểm tra ứng dụng hoạt động ổn định trên máy cá nhân, tiến hành triển khai website lên dịch vụ lưu trữ miễn phí (Free Host).

Việc triển khai giúp ứng dụng có thể truy cập thông qua Internet mà không cần chạy trực tiếp trên máy tính cá nhân.

### 3.2. Chuẩn bị trước khi triển khai

- Kiểm tra lại toàn bộ mã nguồn.
- Đảm bảo các thư viện cần thiết được khai báo trong `package.json`.
- Đảm bảo ứng dụng sử dụng cổng được cung cấp bởi môi trường máy chủ thông qua biến môi trường `PORT`.
- Đưa mã nguồn lên GitHub để dịch vụ Free Host có thể lấy mã nguồn triển khai.

Trong ứng dụng, cấu hình cổng máy chủ:

```javascript
const PORT = process.env.PORT || 3000;
```

### 3.3. Các bước triển khai

1. Đưa mã nguồn dự án lên GitHub.
2. Đăng nhập vào nền tảng Free Host hỗ trợ Node.js.
3. Tạo một ứng dụng web mới và kết nối với repository GitHub chứa dự án.
4. Thiết lập lệnh cài đặt thư viện:

```bash
npm install
```

5. Thiết lập lệnh khởi chạy:

```bash
npm start
```

6. Tiến hành triển khai ứng dụng.
7. Sau khi máy chủ báo triển khai thành công, truy cập đường dẫn website được cấp.
8. Kiểm tra lại các chức năng danh sách, chi tiết, tìm kiếm và lọc sản phẩm trên môi trường Internet.

### 3.4. Thông tin website sau khi triển khai

Sau khi hoàn tất quá trình triển khai, ứng dụng được đưa lên nền tảng Render – dịch vụ lưu trữ và triển khai ứng dụng web. Mã nguồn được quản lý trên GitHub và kết nối với Render để triển khai.

**Thông tin triển khai:**

- **Nền tảng Free Host:** [Render Dashboard](https://dashboard.render.com/)
- **Repository GitHub:** [NodeJS – GitHub](https://github.com/datvokh79/NodeJS)
- **Đường dẫn website:** [https://nodejs-1-yhul.onrender.com/](https://nodejs-1-yhul.onrender.com/)

**Kiểm tra kết quả triển khai:**

Truy cập đường dẫn website trực tuyến để kiểm tra khả năng hoạt động của ứng dụng. Sau khi website tải thành công, tiếp tục kiểm tra các chức năng tra cứu sản phẩm trên môi trường Internet.

**Ảnh minh chứng triển khai:**

![Trạng thái triển khai ứng dụng trên Render](screenshots/08-free-host.png)

**Ảnh minh chứng website hoạt động trực tuyến:**

![Website sau khi triển khai trên Render](screenshots/09-website-online.png)
---

## 4. KẾT LUẬN

Qua bài thực hành, em đã xây dựng được website tra cứu sản phẩm bằng Node.js và Express Framework. Ứng dụng sử dụng dữ liệu dạng mảng để quản lý thông tin sản phẩm, đồng thời triển khai các chức năng xử lý yêu cầu thông qua các tuyến đường.

Bài thực hành giúp em hiểu rõ hơn về cách xây dựng máy chủ Express, tổ chức mã nguồn, xử lý tham số trên URL, tìm kiếm và lọc dữ liệu, cũng như quy trình đưa một ứng dụng web từ môi trường localhost lên máy chủ trực tuyến.

