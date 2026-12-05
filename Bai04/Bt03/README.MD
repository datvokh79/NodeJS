# BÀI 03 – PULSE SERVER ACTIVITY MONITOR

**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  
**Môn học:** Lập trình Node.js  
**Công nghệ sử dụng:** Node.js, Express.js, EJS, HTML, CSS, JavaScript

---

# PHẦN 1. MÔ TẢ QUÁ TRÌNH THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1.1. Giới thiệu bài thực hành

PULSE Server Activity Monitor là ứng dụng theo dõi hoạt động truy cập của máy chủ được xây dựng bằng Node.js và Express.js.

Ứng dụng cho phép ghi nhận các yêu cầu HTTP gửi đến máy chủ, theo dõi phương thức truy cập, đường dẫn, thời gian và mã trạng thái phản hồi. Ngoài ra, hệ thống còn có khu vực quản trị được bảo vệ bằng mã truy cập và trang thống kê trực quan.

**Các chức năng chính:**

- Trang tổng quan: Hiển thị giao diện giới thiệu và thông tin hoạt động của hệ thống.
- Trang tin tức: Tạo thêm các lượt truy cập để kiểm tra hoạt động ghi nhận yêu cầu.
- Khu vực quản trị: Kiểm soát quyền truy cập bằng mã bảo vệ.
- Trang thống kê: Hiển thị tổng lượt truy cập, trạng thái HTTP, phương thức truy cập và biểu đồ lưu lượng.
- Middleware giám sát: Tự động ghi nhận thời gian, phương thức HTTP, đường dẫn và trạng thái phản hồi.
- Xử lý lỗi: Phân biệt các trường hợp HTTP 403 và HTTP 404.

## 1.2. Công cụ và môi trường thực hiện

| Thành phần | Công nghệ |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Template Engine | EJS |
| Giao diện | HTML, CSS, JavaScript |
| Quản lý thư viện | npm |
| Biểu đồ | Chart.js |
| Trình soạn thảo | Visual Studio Code |
| Kiểm tra ứng dụng | Trình duyệt web |

## 1.3. Các lệnh cài đặt và thực hiện

**Bước 1: Khởi tạo dự án**

Mở Terminal tại thư mục bài thực hành và thực hiện:

```bash
npm init -y
```

Lệnh này tạo tập tin `package.json` để quản lý thông tin và các thư viện của dự án.

**Bước 2: Cài đặt các thư viện cần thiết**

```bash
npm install express ejs express-session
```

Các thư viện được sử dụng:

- `express`: Xây dựng máy chủ và định tuyến HTTP.
- `ejs`: Hiển thị giao diện bằng các tập tin mẫu EJS.
- `express-session`: Quản lý phiên đăng nhập quản trị.

**Bước 3: Khởi chạy ứng dụng**

```bash
npm run dev
```

Hoặc chạy bằng lệnh:

```bash
npm start
```

Sau khi máy chủ khởi động thành công, mở trình duyệt và truy cập:

```text
http://localhost:3000
```

**Bước 4: Kiểm tra các chức năng**

Truy cập lần lượt các địa chỉ:

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang tổng quan |
| `/news` | Trung tâm tin tức |
| `/admin` | Đăng nhập quản trị |
| `/admin/dashboard` | Khu vực quản trị sau đăng nhập |
| `/stats` | Trang thống kê hoạt động |
| `/duong-dan-khong-ton-tai` | Kiểm tra lỗi HTTP 404 |

**Bước 5: Kiểm tra chức năng bảo vệ quản trị**

- Truy cập `/admin`.
- Nhập mã truy cập hợp lệ để đăng nhập.
- Thử nhập mã không chính xác để kiểm tra phản hồi HTTP 403.
- Kiểm tra khả năng đăng xuất khỏi khu vực quản trị.

**Bước 6: Kiểm tra Middleware giám sát**

Thực hiện truy cập nhiều trang khác nhau trên trình duyệt.

Middleware sẽ ghi nhận thông tin yêu cầu HTTP, bao gồm:

- Thời gian truy cập.
- Phương thức HTTP.
- Đường dẫn được yêu cầu.
- Mã trạng thái phản hồi.

Thông tin được hiển thị trong trang thống kê và ghi ra Terminal của máy chủ.

## 1.4. Cấu trúc thư mục dự án

```text
Bt03/
│
├── config/
│   └── adminConfig.js
│
├── controllers/
│
├── middlewares/
│   ├── adminAuth.js
│   └── requestMonitor.js
│
├── routes/
│   ├── adminRoutes.js
│   ├── pageRoutes.js
│   └── statsRoutes.js
│
├── services/
│   └── monitorService.js
│
├── public/
│   └── css/
│       └── pulse.css
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── 403.ejs
│   ├── 404.ejs
│   ├── admin.ejs
│   ├── adminDashboard.ejs
│   ├── home.ejs
│   ├── news.ejs
│   └── stats.ejs
│
├── screenshots/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 1.5. Hình ảnh quá trình thực hiện và kết quả trên localhost

Các hình ảnh dưới đây được sử dụng để minh chứng quá trình xây dựng, chạy thử và kiểm tra ứng dụng.

**Hình 1. Cài đặt thư viện và khởi chạy máy chủ**

![Hình 1 - Terminal](screenshots/01-terminal.png)

![Hình 1 - Terminal](screenshots/01-khoi-tao-server.png)

![Hình 1 - Terminal](screenshots/01.png)

**Hình 2. Giao diện trang tổng quan PULSE**

![Hình 2 - Trang chủ](screenshots/02-home.png)

**Hình 3. Giao diện trung tâm tin tức**

![Hình 3 - Trang tin tức](screenshots/03-news.png)

**Hình 4. Giao diện đăng nhập quản trị: PULSE2026**

![Hình 4 - Đăng nhập quản trị](screenshots/04-PULSE2026.png)

![Hình 4 - Đăng nhập quản trị](screenshots/04-admin.png)

**Hình 5. Kiểm tra từ chối truy cập HTTP 403**

![Hình 5 - HTTP 403](screenshots/05-403.png)

**Hình 6. Kiểm tra trang không tồn tại HTTP 404**

![Hình 6 - HTTP 404](screenshots/06-404.png)

**Hình 7. Trang thống kê và biểu đồ hoạt động**

![Hình 7 - Thống kê](screenshots/07-stats.png)

![Hình 7 - Thống kê](screenshots/07-stats-1.png)

**Hình 8. Nhật ký truy cập trên Terminal**

![Hình 8 - Server Logs](screenshots/08-server-logs.png)

## 1.6. Kết quả thực hiện trên máy cá nhân

Sau khi hoàn thành, ứng dụng PULSE có thể chạy trên môi trường localhost và thực hiện các chức năng theo yêu cầu.

Kết quả kiểm tra:

- Máy chủ Node.js khởi động và tiếp nhận yêu cầu HTTP.
- Các trang được phân chia theo từng đường dẫn.
- Middleware ghi nhận hoạt động truy cập.
- Khu vực quản trị kiểm tra mã truy cập.
- Hệ thống xử lý các trạng thái HTTP 200, 403 và 404.
- Trang thống kê hiển thị dữ liệu truy cập và các biểu đồ trực quan.

**Địa chỉ kiểm tra:** `http://localhost:3000`

---

# PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST

## 2.1. Giới thiệu nền tảng triển khai

Ứng dụng được lựa chọn triển khai trên nền tảng Render – dịch vụ hỗ trợ triển khai ứng dụng web từ mã nguồn lưu trữ trên GitHub.

Trang chủ Render: https://render.com/

## 2.2. Chuẩn bị trước khi triển khai

Trước khi triển khai, thực hiện các công việc:

1. Đưa mã nguồn dự án lên GitHub.
2. Kiểm tra tập tin `package.json`.
3. Đảm bảo dự án có lệnh khởi chạy `npm start`.
4. Không đưa thư mục `node_modules` lên GitHub.
5. Kiểm tra ứng dụng hoạt động bình thường trên localhost.

## 2.3. Các bước triển khai trên Render

**Bước 1: Truy cập Render**

Mở trang:

https://dashboard.render.com/

Đăng nhập hoặc đăng ký tài khoản Render.

**Bước 2: Kết nối GitHub**

- Chọn tạo một dịch vụ Web Service mới.
- Kết nối tài khoản GitHub.
- Chọn repository chứa mã nguồn `NodeJS`.
- Chọn nhánh `main`.

**Bước 3: Cấu hình Web Service**

Thiết lập các thông số:

| Thông số | Giá trị |
|---|---|
| Name | pulse-server-monitor |
| Runtime | Node |
| Branch | main |
| Root Directory | Bai04/Bt03 |
| Build Command | `npm install` |
| Start Command | `npm start` |

**Bước 4: Triển khai ứng dụng**

Sau khi hoàn tất cấu hình, chọn Deploy Web Service.

Render sẽ tự động cài đặt thư viện và khởi chạy ứng dụng từ mã nguồn trên GitHub.

Theo dõi quá trình triển khai tại mục Logs. Khi dịch vụ khởi động thành công, Render sẽ cung cấp địa chỉ truy cập ứng dụng.

**Bước 5: Kiểm tra ứng dụng sau triển khai**

Mở địa chỉ website do Render cung cấp và kiểm tra:

- Trang tổng quan.
- Trang tin tức.
- Đăng nhập quản trị.
- Chức năng từ chối truy cập.
- Trang thống kê và nhật ký truy cập.
- Các đường dẫn không tồn tại.

## 2.4. Hình ảnh triển khai trên Render

**Hình 9. Cấu hình Web Service trên Render**

![Hình 9 - Render Configuration](screenshots/09-render-config.png)

**Hình 10. Quá trình triển khai và Logs**

![Hình 10 - Render Logs](screenshots/10-render-logs.png)

**Hình 11. Giao diện ứng dụng sau khi triển khai thành công**

![Hình 11 - Website Online](screenshots/11-render-home.png)

**Hình 12. Trang thống kê sau khi triển khai**

![Hình 12 - Render Stats](screenshots/12-render-stats.png)

## 2.5. Đường link ứng dụng đã triển khai

- **Nền tảng:** Render
- **Repository GitHub:** https://github.com/datvokh79/NodeJS
- **Đường dẫn ứng dụng:** [Cập nhật URL Render sau khi triển khai thành công]

## 2.6. Kết quả triển khai

Sau khi triển khai thành công trên Render, ứng dụng có thể được truy cập thông qua đường dẫn Internet mà không cần chạy trực tiếp trên máy tính cá nhân.

Các chức năng của hệ thống được kiểm tra lại trên môi trường hosting để đánh giá khả năng hoạt động thực tế.

---

**KẾT THÚC BÀI THỰC HÀNH**

**Sinh viên thực hiện: Võ Tiến Đạt**  
**Lớp: CĐ-CNTT18B**
