# BOOKVERSE – THƯ VIỆN KHÔNG GIAN SỐ

Ứng dụng quản lý thư viện sách được xây dựng bằng Node.js và Express.js. BOOKVERSE hỗ trợ quản lý thông tin sách, tìm kiếm, xem chi tiết và cập nhật dữ liệu thông qua giao diện web.

Giao diện được thiết kế theo phong cách Retro Futuristic kết hợp Glassmorphism, sử dụng tông màu tối và hiệu ứng Neon Cyan nhằm tạo cảm giác như một không gian thư viện kỹ thuật số.

## Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Xây dựng máy chủ và xử lý các yêu cầu HTTP.
- **EJS:** Tạo giao diện động và hiển thị dữ liệu từ máy chủ.
- **HTML, CSS, JavaScript:** Xây dựng giao diện và xử lý tương tác phía trình duyệt.
- **JSON:** Lưu trữ dữ liệu sách.
- **Render:** Hosting miễn phí để triển khai ứng dụng trực tuyến.
- **GitHub:** Quản lý và lưu trữ mã nguồn.
- Đường dẫn trực tuyến BOOKVERSE:

**https://bookverse-3hyx.onrender.com/sach**

---

# PHẦN 1. CÀI ĐẶT VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN

## 1.1. Chuẩn bị môi trường

Trước khi thực hiện, cần cài đặt các công cụ sau:

- Node.js và npm.
- Visual Studio Code.
- Trình duyệt web.
- Git (nếu muốn quản lý mã nguồn bằng GitHub).

Kiểm tra phiên bản Node.js và npm bằng hai lệnh:

```bash
node -v
npm -v
```

Hai lệnh trên giúp kiểm tra Node.js và npm đã được cài đặt và có thể sử dụng trên máy tính hay chưa.

**Ảnh minh họa:**

### Ảnh 01 – Kiểm tra Node.js và npm
![Kiểm tra Node.js và npm](screenshots/01-node-npm.png)

## 1.2. Khởi tạo dự án

Tạo thư mục dự án BOOKVERSE và mở thư mục bằng Visual Studio Code.

Mở Terminal tại thư mục dự án, thực hiện:

```bash
npm init -y
```

Lệnh này tạo tập tin `package.json`, dùng để lưu thông tin dự án, các thư viện phụ thuộc và những lệnh thường sử dụng để chạy ứng dụng.

Tiếp theo, cài đặt Express và EJS:

```bash
npm install express ejs
```

- `express`: Hỗ trợ xây dựng máy chủ, định tuyến và xử lý yêu cầu từ trình duyệt.
- `ejs`: Cho phép kết hợp HTML với JavaScript để hiển thị dữ liệu động.

Cài đặt Nodemon để hỗ trợ quá trình phát triển:

```bash
npm install -D nodemon
```

Nodemon tự động khởi động lại máy chủ khi mã nguồn được thay đổi, giúp tiết kiệm thời gian trong quá trình lập trình.

**Ảnh minh họa:**

### Ảnh 02 – Cài đặt thư viện
![Cài đặt thư viện](screenshots/02-install-packages.png)

## 1.3. Tổ chức cấu trúc mã nguồn

Dự án được tổ chức theo mô hình MVC, kết hợp với Middleware và Service để phân chia nhiệm vụ rõ ràng.

```text
Bt05/
│
├── config/
│   └── cauHinh.js
│
├── controllers/
│   └── sachController.js
│
├── models/
│   └── sachModel.js
│
├── routes/
│   └── sachRoutes.js
│
├── middlewares/
│   ├── ghiNhatKy.js
│   ├── kiemTraSach.js
│   └── xuLyLoi.js
│
├── services/
│   └── sachService.js
│
├── data/
│   └── sach.json
│
├── views/
│   ├── layouts/
│   ├── partials/
│   ├── sach/
│   └── loi.ejs
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── screenshots/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

### Chức năng của các thư mục và tập tin

| Thành phần | Nhiệm vụ |
|---|---|
| `config` | Chứa các thiết lập cấu hình của ứng dụng. |
| `models` | Đọc, thêm, sửa, xóa và truy xuất dữ liệu sách trong tập tin JSON. |
| `views` | Chứa các giao diện EJS hiển thị cho người dùng. |
| `controllers` | Tiếp nhận yêu cầu, gọi Service và lựa chọn giao diện để trả kết quả. |
| `routes` | Khai báo các đường dẫn và kết nối chúng với Controller. |
| `middlewares` | Ghi nhật ký hoạt động, kiểm tra dữ liệu và xử lý lỗi. |
| `services` | Xử lý các nghiệp vụ như chuẩn hóa dữ liệu, tìm kiếm và sắp xếp sách. |
| `data` | Lưu trữ dữ liệu sách dưới định dạng JSON. |
| `public` | Chứa CSS, JavaScript và hình ảnh được sử dụng trên giao diện. |
| `screenshots` | Lưu ảnh chụp các bước thực hiện và kết quả kiểm thử. |

### Luồng xử lý của ứng dụng

Khi người dùng truy cập một chức năng, yêu cầu được xử lý theo trình tự:

1. **Routes:** Tiếp nhận đường dẫn và xác định Controller tương ứng.
2. **Middleware:** Kiểm tra yêu cầu, ghi nhật ký hoặc xử lý các bước trung gian.
3. **Controller:** Tiếp nhận dữ liệu từ người dùng và gọi Service.
4. **Service:** Thực hiện nghiệp vụ, xử lý và chuẩn hóa dữ liệu.
5. **Model:** Đọc hoặc ghi dữ liệu vào tập tin `sach.json`.
6. **View:** Nhận dữ liệu và hiển thị kết quả bằng EJS.

Việc phân chia này giúp mã nguồn dễ quản lý, dễ kiểm tra và thuận tiện khi cần bổ sung chức năng.

### Ảnh 03 – Cấu trúc thư mục dự án
![Cấu trúc thư mục BOOKVERSE](screenshots/03-project-structure.png)

## 1.4. Xây dựng các chức năng chính

### a. Quản lý dữ liệu sách – Model

Tập tin `sachModel.js` chịu trách nhiệm làm việc trực tiếp với dữ liệu được lưu trong `data/sach.json`.

Các thao tác chính gồm:

- Lấy toàn bộ danh sách sách.
- Tìm sách theo mã sách.
- Thêm sách mới vào dữ liệu.
- Cập nhật thông tin sách.
- Xóa sách khỏi danh sách.

Dữ liệu được đọc và ghi bằng thư viện `fs` của Node.js. Khi có thay đổi, dữ liệu được chuyển thành JSON và lưu lại vào tập tin.

### b. Xử lý nghiệp vụ – Service

Tập tin `sachService.js` đảm nhiệm việc xử lý nghiệp vụ trước khi dữ liệu được chuyển đến Model hoặc trả về Controller.

Một số công việc chính:

- Chuẩn hóa mã sách thành chữ in hoa.
- Loại bỏ khoảng trắng thừa trong thông tin nhập vào.
- Chuyển năm xuất bản và số lượng về dạng số.
- Sắp xếp danh sách sách theo mã.
- Tìm kiếm theo mã sách, tên sách, tác giả hoặc thể loại.
- Chuẩn bị dữ liệu trước khi thêm hoặc cập nhật.

Tách nghiệp vụ ra khỏi Controller giúp mã nguồn gọn hơn và tránh việc lặp lại các thao tác xử lý dữ liệu.

### c. Điều khiển chức năng – Controller

Tập tin `sachController.js` tiếp nhận yêu cầu từ Routes và gọi các hàm tương ứng trong Service.

Các chức năng được xử lý gồm:

- Hiển thị danh sách sách.
- Hiển thị thông tin chi tiết.
- Hiển thị biểu mẫu thêm sách.
- Tiếp nhận thông tin sách mới.
- Hiển thị biểu mẫu chỉnh sửa.
- Cập nhật thông tin sách.
- Xóa sách.
- Tìm kiếm sách.

Sau khi xử lý, Controller gửi dữ liệu đến giao diện EJS hoặc chuyển lỗi đến Middleware xử lý lỗi.

### d. Định tuyến – Routes

Tập tin `sachRoutes.js` khai báo các đường dẫn chức năng của ứng dụng.

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/sach` | Hiển thị danh sách sách. |
| GET | `/sach/them` | Hiển thị biểu mẫu thêm sách. |
| POST | `/sach/them` | Tiếp nhận và thêm sách mới. |
| GET | `/sach/tim-kiem` | Tìm kiếm sách. |
| GET | `/sach/:maSach` | Xem thông tin chi tiết. |
| GET | `/sach/:maSach/sua` | Hiển thị biểu mẫu chỉnh sửa. |
| POST | `/sach/:maSach/sua` | Cập nhật thông tin sách. |
| POST | `/sach/:maSach/xoa` | Xóa sách. |

Các đường dẫn cụ thể được khai báo trước đường dẫn động để tránh xung đột khi Express xử lý yêu cầu.

### e. Middleware

Dự án sử dụng các Middleware để hỗ trợ kiểm soát hoạt động:

- `ghiNhatKy.js`: Ghi lại thời gian, phương thức HTTP, đường dẫn, mã trạng thái và thời gian xử lý yêu cầu.
- `kiemTraSach.js`: Kiểm tra tính hợp lệ của thông tin sách trước khi thêm hoặc cập nhật.
- `xuLyLoi.js`: Tiếp nhận lỗi phát sinh trong quá trình xử lý và hiển thị giao diện thông báo lỗi.

Ngoài ra, ứng dụng có xử lý đường dẫn không tồn tại bằng mã trạng thái HTTP 404.

### f. Giao diện người dùng – View

Giao diện được xây dựng bằng EJS kết hợp HTML, CSS và JavaScript.

Các trang chính:

- Trang danh sách sách.
- Trang chi tiết sách.
- Trang thêm sách.
- Trang chỉnh sửa sách.
- Trang thông báo lỗi.

Giao diện sử dụng các thành phần dùng chung như phần đầu trang, thanh điều hướng và phần cuối trang để hạn chế việc lặp lại mã HTML.

## 1.5. Khởi chạy ứng dụng trên localhost

Sau khi hoàn thành mã nguồn, mở Terminal tại thư mục dự án và chạy:

```bash
npm run dev
```

Lệnh này sử dụng Nodemon để khởi chạy tập tin `app.js`.

Nếu chạy ứng dụng theo chế độ thông thường, sử dụng:

```bash
npm start
```

Khi máy chủ khởi động thành công, truy cập địa chỉ:

http://localhost:3000

Ứng dụng sẽ tự động chuyển đến trang quản lý sách tại:

http://localhost:3000/sach

**Ảnh minh họa:**

### Ảnh 04 – Khởi chạy máy chủ
![Máy chủ đang hoạt động](screenshots/04-server-running.png)

### Ảnh 05 – Giao diện trang chủ
![Giao diện BOOKVERSE](screenshots/05-localhost-home.png)

## 1.6. Dữ liệu và kết quả thực hiện

Ứng dụng được khởi tạo với ít nhất 10 quyển sách mẫu, mỗi quyển có các thông tin:

- Mã sách.
- Tên sách.
- Tác giả.
- Thể loại.
- Năm xuất bản.
- Số lượng.
- Ảnh bìa và mô tả.

Trong quá trình kiểm thử, đã bổ sung thêm sách BV011 – Người Đua Diều.

Các chức năng được xây dựng và kiểm tra gồm:

| STT | Chức năng | Kết quả |
|---|---|---|
| 1 | Hiển thị danh sách sách | Đã thực hiện |
| 2 | Xem chi tiết sách | Đã thực hiện |
| 3 | Thêm sách mới | Đã thực hiện |
| 4 | Chỉnh sửa thông tin sách | [Cập nhật kết quả] |
| 5 | Xóa sách | [Cập nhật kết quả] |
| 6 | Tìm kiếm sách | [Cập nhật kết quả] |
| 7 | Kiểm tra dữ liệu đầu vào | Đã thực hiện |
| 8 | Ghi nhật ký hoạt động | Đã thực hiện |
| 9 | Xử lý lỗi và đường dẫn không tồn tại | [Cập nhật kết quả] |

**Ảnh minh họa kết quả:**

### Ảnh 06 – Danh sách sách
![Danh sách sách](screenshots/06-book-list.png)

### Ảnh 07 – Chi tiết sách
![Chi tiết sách](screenshots/07-book-detail.png)

### Ảnh 08 – Thêm sách
![Thêm sách mới](screenshots/08-add-book.png)

### Ảnh 09 – Chỉnh sửa sách
![Chỉnh sửa sách](screenshots/09-edit-book.png)

### Ảnh 10 – Tìm kiếm sách
![Tìm kiếm sách](screenshots/10-search.png)

### Ảnh 11 – Nhật ký hoạt động
![Nhật ký hoạt động](screenshots/11-logging.png)

### Ảnh 12 – Xử lý lỗi
![Xử lý lỗi](screenshots/12-error-handling.png)

---

# PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN HOSTING MIỄN PHÍ

## 2.1. Giới thiệu nền tảng triển khai

BOOKVERSE sử dụng nền tảng Render để triển khai ứng dụng Node.js lên Internet.

Render hỗ trợ kết nối trực tiếp với GitHub, tự động tải mã nguồn và thực hiện quá trình cài đặt, khởi chạy ứng dụng.

Trang chủ Render:

https://render.com/

## 2.2. Chuẩn bị mã nguồn trước khi triển khai

Trước khi đưa ứng dụng lên hosting, cần kiểm tra:

- Tập tin `package.json` có đầy đủ thông tin và lệnh chạy ứng dụng.
- Tập tin `app.js` sử dụng cổng từ biến môi trường.
- Các thư mục `views`, `public`, `routes`, `models`, `controllers` và `data` được đưa lên GitHub.
- Các thư viện cần thiết đã được khai báo trong `package.json`.
- Không đưa những tập tin không cần thiết lên GitHub.

Trong `app.js`, cổng máy chủ được khai báo:

```js
const PORT = process.env.PORT || 3000;
```

Giải thích:

- `process.env.PORT`: Nhận cổng do hosting cung cấp.
- `3000`: Cổng mặc định khi chạy trên máy tính cá nhân.
- Cách khai báo này giúp ứng dụng hoạt động được trên cả localhost và hosting.

## 2.3. Đưa mã nguồn lên GitHub

Sử dụng Terminal tại thư mục dự án:

```bash
git init
git add .
git commit -m "Hoan thanh du an BOOKVERSE"
```

Tiếp theo, kết nối với Repository trên GitHub:

```bash
git branch -M main
git remote add origin https://github.com/datvokh79/NodeJS.git
git push -u origin main
```

Giải thích các lệnh:

- `git init`: Khởi tạo Git trong thư mục dự án.
- `git add .`: Đưa các tập tin thay đổi vào khu vực chuẩn bị commit.
- `git commit`: Lưu lại phiên bản mã nguồn.
- `git branch -M main`: Đặt tên nhánh chính là main.
- `git remote add origin`: Kết nối dự án với Repository trên GitHub.
- `git push`: Đẩy mã nguồn lên GitHub.

Lưu ý: Nếu Repository đã được khởi tạo Git hoặc đã có remote, cần kiểm tra trạng thái trước khi thực hiện lại các lệnh tương ứng.

**Ảnh minh họa:**

### Ảnh 13 – Mã nguồn trên GitHub
![Repository BOOKVERSE trên GitHub](screenshots/13-github.png)

## 2.4. Tạo Web Service trên Render

Các bước triển khai:

**Bước 1:** Truy cập trang chủ Render và đăng nhập tài khoản.

**Bước 2:** Chọn tạo Web Service mới.

**Bước 3:** Kết nối tài khoản GitHub và chọn Repository chứa mã nguồn BOOKVERSE.

**Bước 4:** Cấu hình thông tin ứng dụng:

| Thuộc tính | Giá trị |
|---|---|
| Name | bookverse |
| Runtime | Node |
| Branch | main |
| Build Command | `npm install` |
| Start Command | `npm start` |

**Bước 5:** Chọn gói dịch vụ miễn phí nếu được cung cấp trong thời điểm triển khai.

**Bước 6:** Nhấn Deploy Web Service để bắt đầu quá trình triển khai.

Render sẽ tự động tải mã nguồn từ GitHub, cài đặt các thư viện và chạy ứng dụng theo cấu hình đã thiết lập.

**Ảnh minh họa:**

### Ảnh 14 – Cấu hình Render
![Cấu hình Web Service](screenshots/14-render-config.png)

### Ảnh 15 – Triển khai thành công
![Deploy BOOKVERSE trên Render](screenshots/15-render-deploy.png)

### Ảnh 16 – Ứng dụng trực tuyến
![BOOKVERSE trên hosting](screenshots/16-online-app.png)
## 2.5. Kiểm tra ứng dụng sau khi triển khai

Sau khi Render thông báo triển khai thành công, hệ thống sẽ cung cấp một đường dẫn truy cập ứng dụng.

Đường dẫn ứng dụng BOOKVERSE:

**https://bookverse-3hyx.onrender.com/sach**

Truy cập đường dẫn trên trình duyệt để kiểm tra:

- Trang chủ có hiển thị đầy đủ hay không.
- Danh sách sách có được tải hay không.
- Có thể xem chi tiết sách hay không.
- Các chức năng thêm, sửa, xóa và tìm kiếm có hoạt động hay không.
- Các tài nguyên CSS, JavaScript và hình ảnh có tải đầy đủ hay không.

## 2.6. Kết luận

Qua quá trình thực hiện, ứng dụng BOOKVERSE đã được xây dựng theo mô hình MVC, kết hợp Middleware và Service để phân chia chức năng xử lý.

Ứng dụng đáp ứng các chức năng quản lý sách cơ bản, bao gồm hiển thị danh sách, xem chi tiết, thêm, chỉnh sửa, xóa và tìm kiếm. Dữ liệu được lưu trữ bằng tập tin JSON, giao diện được xây dựng bằng EJS kết hợp HTML, CSS và JavaScript.

Bên cạnh việc chạy thử trên máy tính cá nhân thông qua localhost, ứng dụng còn được chuẩn bị để triển khai trên nền tảng hosting miễn phí Render, giúp người dùng có thể truy cập thông qua Internet.

**Thông tin dự án:**

- Tên ứng dụng: BOOKVERSE – THƯ VIỆN KHÔNG GIAN SỐ.
- Công nghệ: Node.js, Express.js, EJS, HTML, CSS, JavaScript.
- Lưu trữ dữ liệu: JSON.
- Mã nguồn: https://github.com/datvokh79/NodeJS
- Đường dẫn localhost: http://localhost:3000
- Đường dẫn trực tuyến: https://bookverse-3hyx.onrender.com/sach.
