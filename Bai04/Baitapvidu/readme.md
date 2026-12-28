# BÀI TẬP VÍ DỤ – EXPRESS FRAMEWORK

**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Môn học:** Xây dựng web với nền tảng Express  
**Bài thực hành:** Bài 4 – Express Framework

---

## 1. Giới thiệu

Trong bài thực hành này, em tìm hiểu và làm quen với Express.js – framework được xây dựng trên nền tảng Node.js, hỗ trợ xây dựng ứng dụng web phía máy chủ.

Các nội dung đã thực hiện:

- Khởi tạo ứng dụng Express đầu tiên.
- Tìm hiểu cách sử dụng Route để xử lý các đường dẫn.
- Sử dụng Middleware để ghi nhận yêu cầu truy cập.
- Làm quen với Template Engine Pug.
- Thực hành xử lý lỗi trong ứng dụng Express.
- Xây dựng ứng dụng máy tính đơn giản theo mô hình MVC.

## 2. Công cụ và thư viện sử dụng

**Công cụ:**
- Visual Studio Code
- Node.js
- npm
- Trình duyệt Google Chrome

**Thư viện:**
- Express.js
- Pug
- Body-parser

## 3. Các bước thực hiện

### 3.1. Khởi tạo ứng dụng Express

Tạo thư mục `EXPRESS` trong thư mục `MyNodeJS`, sau đó mở Terminal tại thư mục vừa tạo.

Khởi tạo dự án Node.js:

```bash
npm init -y
```

Cài đặt Express:

```bash
npm install express
```

Tạo file `app.js`, cấu hình ứng dụng Express và định nghĩa route `/` để hiển thị thông báo `Hello, Express!`.

Chạy ứng dụng:

```bash
node app.js
```

Mở trình duyệt và truy cập:

`http://localhost:3000`

### 3.2. Thực hành Route

Tìm hiểu cách định nghĩa Route thông qua các phương thức HTTP và đường dẫn tương ứng.

Các đường dẫn đã thực hành:

- `/`: Hiển thị trang chủ.
- `/about`: Hiển thị trang giới thiệu.
- `/users?name=Minh`: Nhận tham số query và hiển thị lời chào theo tên.
- Đường dẫn không tồn tại: Trả về thông báo không tìm thấy trang với mã trạng thái 404.

Chạy chương trình:

```bash
node express_route.js
```

Truy cập các đường dẫn trên trình duyệt để kiểm tra kết quả.

### 3.3. Thực hành Middleware

Tạo Middleware bằng `app.use()` để ghi lại đường dẫn của mỗi yêu cầu gửi đến máy chủ.

Sử dụng các tham số `req`, `res`, `next` để xử lý yêu cầu và chuyển tiếp đến Route tiếp theo.

Chạy chương trình:

```bash
node express_middleware.js
```

Truy cập:

`http://localhost:3000`

Kiểm tra Terminal để xem thông tin đường dẫn được ghi lại khi có yêu cầu truy cập.

### 3.4. Thực hành Template Engine Pug

Tìm hiểu cách sử dụng Pug để tạo nội dung HTML động từ dữ liệu phía máy chủ.

Cài đặt Pug:

```bash
npm install pug
```

Tạo file `express_pug.js` và thư mục `views` chứa file giao diện `index.pug`.

Chạy chương trình:

```bash
node express_pug.js
```

Truy cập:

`http://localhost:3000`

Kiểm tra nội dung hiển thị trên trình duyệt.

### 3.5. Thực hành Error Handling

Tìm hiểu cách kiểm tra dữ liệu đầu vào và xử lý lỗi trong ứng dụng Express.

Cài đặt Body-parser:

```bash
npm install body-parser
```

Tạo file `express_errorhandling.js` với chức năng nhận hai số từ biểu mẫu và thực hiện phép chia.

Chạy chương trình:

```bash
node express_errorhandling.js
```

Truy cập:

`http://localhost:3000`

Thử nhập dữ liệu hợp lệ và dữ liệu không hợp lệ, đặc biệt là trường hợp số chia bằng 0 để kiểm tra kết quả xử lý lỗi.

### 3.6. Xây dựng ứng dụng Calculator theo mô hình MVC

Sau khi thực hành các kiến thức cơ bản, tiến hành xây dựng ứng dụng máy tính đơn giản theo mô hình MVC.

Cấu trúc dự án:

```text
my-express-app/
├── controllers/
│   └── calculatorController.js
├── models/
│   └── calculatorModel.js
├── public/
│   └── styles.css
├── views/
│   └── calculator.pug
└── app.js
```
![Cấu trúc dự án](images/09-cau-truc.png)

Chức năng của từng thành phần:

- **app.js:** Khởi tạo và cấu hình ứng dụng Express, đăng ký Middleware và kết nối Controller.
- **controllers:** Tiếp nhận yêu cầu, xử lý dữ liệu và trả kết quả.
- **models:** Chứa logic thực hiện các phép tính.
- **views:** Chứa giao diện được xây dựng bằng Pug.
- **public:** Chứa file CSS dùng để định dạng giao diện.

Di chuyển vào thư mục dự án:

```bash
cd my-express-app
```

Khởi chạy ứng dụng:

```bash
node app.js
```

Truy cập địa chỉ:

`http://localhost:3000/calculator`

Ứng dụng hỗ trợ các phép tính:

- Cộng hai số.
- Trừ hai số.
- Nhân hai số.
- Chia hai số.
- Kiểm tra trường hợp chia cho 0.

## 4. Hình ảnh quá trình thực hiện

Các hình ảnh minh họa được lưu trong thư mục `images`.

### 4.1. Khởi tạo ứng dụng Express

![Khởi tạo ứng dụng Express](images/01-khoi-tao-express.png)

### 4.2. Thực hành Route

**Truy cập đường dẫn giới thiệu:**

![Route giới thiệu](images/02.1-route.png)

**Truy cập đường dẫn người dùng:**

![Route người dùng](images/02.2-route.png)

**Truy cập trang chủ:**

![Route trang chủ](images/02-route.png)

### 4.3. Thực hành Middleware

![Thực hành Middleware](images/03-middleware.png)

### 4.4. Thực hành Template Engine Pug

![Kết quả Template Engine Pug](images/04-pug.png)

### 4.5. Thực hành Error Handling

**Giao diện nhập dữ liệu:**

![Form nhập dữ liệu](images/05-error-handling.png)

**Kết quả khi dữ liệu không hợp lệ:**

![Thông báo lỗi Invalid input](images/05.1-error-handling.png)

### 4.6. Giao diện ứng dụng Calculator

![Giao diện Calculator](images/06-calculator.png)

### 4.7. Kiểm tra chức năng tính toán

![Kết quả thực hiện phép tính](images/07-ket-qua-tinh-toan.png)

### 4.8. Kiểm tra xử lý lỗi chia cho 0

![Minh họa xử lý lỗi chia cho 0](images/08-loi-chia-cho-0.png)

## 5. Kết luận

Qua bài thực hành, em đã làm quen với cách xây dựng ứng dụng web bằng Express.js trên nền tảng Node.js.

Em đã thực hành được các nội dung cơ bản như tạo Route, sử dụng Middleware, tích hợp Template Engine Pug và xử lý lỗi trong ứng dụng.

Bên cạnh đó, em đã vận dụng mô hình MVC để xây dựng ứng dụng Calculator, qua đó hiểu rõ hơn cách tổ chức mã nguồn và phân chia nhiệm vụ giữa Model, View và Controller.
