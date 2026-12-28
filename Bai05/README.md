# BÀI 05 – XÂY DỰNG RESTful API QUẢN LÝ CÔNG VIỆC CÁ NHÂN

## 1. Giới thiệu đề tài

Trong bài thực hành này, em xây dựng một RESTful API dùng để quản lý các công việc cá nhân bằng Node.js, Express và MongoDB.

Ứng dụng được đặt tên là **FRAME – Daily Moments**. Ý tưởng của project lấy cảm hứng từ phong cách lưu trữ hình ảnh và nhật ký cá nhân. Mỗi công việc được xem như một Frame ghi lại một việc cần thực hiện trong ngày.

Các chức năng chính của ứng dụng:

- Xem danh sách công việc.
- Xem thông tin chi tiết của một công việc.
- Thêm công việc mới.
- Cập nhật thông tin công việc.
- Xóa công việc.
- Lọc công việc theo trạng thái.
- Lọc công việc theo mức độ ưu tiên.
- Kiểm tra dữ liệu đầu vào và xử lý lỗi.

### Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express.js | Xây dựng RESTful API |
| MongoDB | Lưu trữ dữ liệu |
| Mongoose | Kết nối và thao tác với MongoDB |
| dotenv | Quản lý biến môi trường |
| Postman | Gửi yêu cầu và kiểm thử API |
| MongoDB Atlas | Lưu trữ cơ sở dữ liệu trực tuyến |
| Render | Triển khai ứng dụng lên hosting |

---

## 2. Cấu trúc thư mục dự án

Sau khi hoàn thành, project có cấu trúc như sau:

```text
QuanlyCV/
│
├── config/
│   └── database.js
│
├── controllers/
│   └── taskController.js
│
├── middlewares/
│   ├── errorHandler.js
│   └── validateTask.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── services/
│   └── taskService.js
│
├── utils/
│   └── generateFrameCode.js
│
├── app.js
├── package.json
├── package-lock.json
├── .env
├── .env.example
├── .gitignore
└── Readme.md
```

### 2.1. Giải thích các thư mục và tập tin

**1. config/database.js**

Tập tin này chịu trách nhiệm kết nối ứng dụng với cơ sở dữ liệu MongoDB.

- Sử dụng thư viện Mongoose để tạo kết nối.
- Đọc địa chỉ MongoDB từ biến môi trường `MONGODB_URI`.
- Hiển thị thông báo khi kết nối thành công.
- Nếu kết nối thất bại, chương trình thông báo lỗi và dừng khởi động.

**2. models/taskModel.js**

Đây là nơi định nghĩa cấu trúc dữ liệu của một công việc trong MongoDB.

Mỗi công việc gồm các trường:

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| frameCode | String | Mã nhận diện Frame |
| title | String | Tên công việc |
| description | String | Mô tả công việc |
| dueDate | Date | Thời hạn hoàn thành |
| priority | String | Mức độ ưu tiên |
| status | String | Trạng thái công việc |
| createdAt | Date | Thời gian tạo |
| updatedAt | Date | Thời gian cập nhật |

Một số thiết lập trong Model:

- `required`: yêu cầu trường dữ liệu bắt buộc phải có.
- `trim`: loại bỏ khoảng trắng thừa ở đầu và cuối chuỗi.
- `maxlength`: giới hạn độ dài tiêu đề.
- `enum`: giới hạn các giá trị được phép nhập.
- `timestamps: true`: tự động tạo thời gian tạo và cập nhật dữ liệu.
- `versionKey: false`: loại bỏ trường `__v` mặc định của Mongoose.

Các giá trị được quy định:

- `priority`: `low`, `medium`, `high`.
- `status`: `pending`, `in_progress`, `completed`.

**3. controllers/taskController.js**

Controller tiếp nhận yêu cầu từ người dùng, xử lý dữ liệu đầu vào và trả kết quả về dưới dạng JSON.

Tập tin gồm năm hàm chính:

- `getAllTasks`: lấy danh sách công việc và xử lý bộ lọc.
- `getTaskById`: tìm công việc theo ID.
- `createTask`: tiếp nhận dữ liệu và tạo công việc mới.
- `updateTask`: cập nhật thông tin công việc.
- `deleteTask`: xóa công việc khỏi cơ sở dữ liệu.

Controller sử dụng `try...catch` để bắt lỗi trong quá trình xử lý. Nếu có lỗi, chương trình chuyển lỗi đến middleware xử lý chung thông qua `next(error)`.

Ngoài ra, `mongoose.Types.ObjectId.isValid()` được dùng để kiểm tra định dạng ID trước khi truy vấn dữ liệu.

**4. routes/taskRoutes.js**

Tập tin này khai báo các đường dẫn API và liên kết chúng với các hàm xử lý trong Controller.

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Lấy chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |

Middleware `validateTask` được sử dụng trước khi thực hiện POST và PUT nhằm kiểm tra dữ liệu trước khi lưu vào MongoDB.

**5. services/taskService.js**

Đây là phần trung gian giữa Controller và Model, chịu trách nhiệm thực hiện các thao tác với cơ sở dữ liệu.

Các hàm trong tập tin:

- `getAllTasks()` sử dụng `Task.find()` để tìm danh sách công việc.
- `getTaskById()` sử dụng `Task.findById()` để tìm theo ID.
- `createTask()` tạo một đối tượng Task mới rồi lưu bằng `save()`.
- `updateTask()` sử dụng `findByIdAndUpdate()` để cập nhật.
- `deleteTask()` sử dụng `findByIdAndDelete()` để xóa.

Việc tách Service giúp phần truy vấn MongoDB không phải viết trực tiếp trong Controller, giúp code dễ theo dõi và chỉnh sửa hơn.

**6. middlewares/validateTask.js**

Tập tin kiểm tra dữ liệu được gửi lên từ Postman trước khi thực hiện thao tác thêm hoặc cập nhật.

Các nội dung kiểm tra gồm:

- Tiêu đề phải là chuỗi và không được để trống.
- Tiêu đề không vượt quá 150 ký tự.
- Thời hạn phải có định dạng ngày hợp lệ.
- Mức ưu tiên chỉ nhận `low`, `medium`, `high`.
- Trạng thái chỉ nhận `pending`, `in_progress`, `completed`.

Nếu dữ liệu không hợp lệ, API trả về mã HTTP `400 Bad Request` cùng thông báo lỗi.

**7. middlewares/errorHandler.js**

Middleware này chịu trách nhiệm xử lý lỗi chung trong ứng dụng.

Một số lỗi được xử lý:

- `ValidationError`: dữ liệu không đáp ứng yêu cầu của Model.
- `CastError`: dữ liệu không đúng định dạng.
- `11000`: dữ liệu bị trùng khóa duy nhất.
- Các lỗi khác được trả về mã HTTP `500 Internal Server Error`.

**8. utils/generateFrameCode.js**

Tập tin tạo mã nhận diện riêng cho từng công việc theo định dạng:

```text
FRAME-xxxxxxxxxxxxx
```

Mã được tạo dựa trên thời gian hiện tại, giúp dễ nhận diện các công việc thuộc dự án FRAME.

**9. File .env và .env.example**

File `.env` lưu các thông tin cấu hình riêng của ứng dụng.

Ví dụ cấu hình khi chạy trên máy cá nhân:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/frame_archive
NODE_ENV=development
```

Trong quá trình triển khai lên Render, địa chỉ MongoDB được thay bằng connection string của MongoDB Atlas.

File `.env.example` dùng để cung cấp mẫu cấu hình cho người khác khi tải project về sử dụng. File `.env` thật không được đưa lên GitHub để tránh công khai thông tin kết nối và mật khẩu.

**10. app.js**

Đây là tập tin chính để khởi chạy ứng dụng.

Các phần chính:

- Nạp biến môi trường bằng `dotenv`.
- Khởi tạo ứng dụng Express.
- Sử dụng `express.json()` để đọc dữ liệu JSON gửi lên.
- Khai báo đường dẫn trang chủ `/`.
- Kết nối nhóm API tại `/api/tasks`.
- Khai báo middleware xử lý đường dẫn không tồn tại.
- Sử dụng `errorHandler` để xử lý lỗi.
- Kết nối MongoDB trước khi khởi động server.

---

## 3. Các bước thực hiện và kiểm thử trên máy cá nhân

### 3.1. Chuẩn bị môi trường

Trước khi thực hiện, máy tính đã cài đặt:

- Node.js và npm.
- Visual Studio Code.
- MongoDB.
- Postman.

Kiểm tra phiên bản Node.js bằng lệnh:

```bash
node -v
```

Kiểm tra phiên bản npm:

```bash
npm -v
```

Hai lệnh này giúp kiểm tra môi trường đã sẵn sàng để chạy project hay chưa.

### 3.2. Cài đặt thư viện và khởi chạy project

Mở Terminal tại thư mục `QuanlyCV`, sau đó cài đặt các thư viện cần sử dụng:

```bash
npm install
```

Lệnh này đọc thông tin trong `package.json` và cài đặt các package cần thiết cho project.

Các thư viện chính:

- `express`: xây dựng máy chủ và định tuyến API.
- `mongoose`: kết nối và thao tác dữ liệu MongoDB.
- `dotenv`: đọc thông tin cấu hình từ file `.env`.

Khởi chạy ứng dụng:

```bash
npm start
```

Trong quá trình phát triển có thể sử dụng:

```bash
npm run dev
```

Lệnh `npm run dev` sử dụng chế độ theo dõi thay đổi của Node.js để tự khởi động lại ứng dụng khi code được chỉnh sửa.

**Kết quả:** MongoDB kết nối thành công và server bắt đầu chạy tại cổng 3000.

![01 - Server running](../images/01-server-running.png)

### 3.3. Kiểm tra API lấy danh sách công việc

Sử dụng Postman tạo yêu cầu:

```http
GET http://localhost:3000/api/tasks
```

Đây là API dùng để lấy toàn bộ danh sách công việc đang có trong MongoDB.

Ban đầu khi chưa có dữ liệu, API trả về danh sách rỗng.

![02 - GET danh sách ban đầu](../images/02-api-get-list.png)

Sau đó, sử dụng phương thức POST để thêm công việc mới.

![03 - POST thêm công việc](../images/03-api-post.png)

Tiếp tục gọi lại API GET để kiểm tra danh sách sau khi đã thêm dữ liệu.

![04 - GET danh sách công việc](../images/04-api-get-all.png)

**Kết quả:** API trả về danh sách công việc dưới dạng JSON, đồng thời hiển thị tổng số công việc hiện có thông qua trường `total`.

### 3.4. Kiểm tra API lấy chi tiết công việc

Gửi yêu cầu:

```http
GET http://localhost:3000/api/tasks/:id
```

Trong đó `:id` được thay bằng ID thực tế của công việc đã tạo.

![05 - GET chi tiết công việc](../images/05-api-get-detail.png)

**Kết quả:** API trả về thông tin của công việc tương ứng với ID được gửi lên. Nếu không tìm thấy công việc, hệ thống trả về `404 Not Found`.

### 3.5. Kiểm tra API cập nhật công việc

Gửi yêu cầu:

```http
PUT http://localhost:3000/api/tasks/:id
```

Chọn **Body → raw → JSON** và nhập dữ liệu cần cập nhật.

Ví dụ:

```json
{
    "title": "Hoàn thành bài thực hành Node.js",
    "description": "Cập nhật nội dung công việc",
    "dueDate": "2027-01-10",
    "priority": "high",
    "status": "in_progress"
}
```

Trong đó, ID trên URL xác định công việc cần cập nhật. Các trường trong Body là thông tin mới của công việc.

![06 - PUT cập nhật công việc](../images/06-api-put.png)

**Kết quả:** API trả về thông tin công việc sau khi cập nhật thành công với mã trạng thái `200 OK`.

### 3.6. Kiểm tra chức năng lọc công việc

API hỗ trợ lọc theo trạng thái và mức độ ưu tiên thông qua Query Parameters.

**Lọc theo trạng thái:**

```http
GET http://localhost:3000/api/tasks?status=completed
```

Điều kiện `status=completed` giúp chỉ lấy những công việc đã hoàn thành.

![07 - Lọc theo trạng thái](../images/07-api-filter-status.png)

**Lọc theo mức độ ưu tiên:**

```http
GET http://localhost:3000/api/tasks?priority=high
```

Điều kiện `priority=high` giúp chỉ lấy những công việc có mức độ ưu tiên cao.

![08 - Lọc theo mức độ ưu tiên](../images/08-api-filter-priority.png)

**Kết quả:** Danh sách trả về chỉ bao gồm những công việc phù hợp với điều kiện lọc được gửi lên.

### 3.7. Kiểm tra API xóa công việc

Gửi yêu cầu:

```http
DELETE http://localhost:3000/api/tasks/:id
```

Thay `:id` bằng ID công việc cần xóa.

![09 - DELETE công việc](../images/09-api-delete.png)

**Kết quả:** API thông báo xóa công việc thành công và trả về thông tin công việc vừa được xóa.

### 3.8. Kiểm tra dữ liệu không hợp lệ

Để kiểm tra khả năng xử lý lỗi, em thử gửi dữ liệu không đúng yêu cầu, ví dụ:

- Bỏ trống tiêu đề.
- Nhập mức độ ưu tiên không nằm trong danh sách cho phép.
- Nhập trạng thái không hợp lệ.
- Nhập thời hạn không đúng định dạng.

![10 - Kiểm tra dữ liệu không hợp lệ](../images/10-api-validation.png)

**Kết quả:** API trả về `400 Bad Request` và thông báo dữ liệu không hợp lệ. Nhờ đó, những dữ liệu không đáp ứng điều kiện sẽ không được lưu vào cơ sở dữ liệu.

### 3.9. Kiểm tra đường dẫn không tồn tại

Gửi yêu cầu đến một đường dẫn API không được khai báo:

```http
GET http://localhost:3000/api/khong-ton-tai
```

![11 - Kiểm tra lỗi 404](../images/11-api-error-404.png)

**Kết quả:** Server trả về `404 Not Found` cùng thông báo không tìm thấy API yêu cầu.

---

## 4. Triển khai ứng dụng lên Free Hosting

Sau khi hoàn thành và kiểm thử trên máy cá nhân, em tiến hành đưa ứng dụng lên Internet để có thể truy cập từ bên ngoài.

Trong bài thực hành này, em sử dụng:

- **MongoDB Atlas:** lưu trữ cơ sở dữ liệu trực tuyến.
- **Render:** triển khai ứng dụng Node.js miễn phí.

### 4.1. Tạo cơ sở dữ liệu MongoDB Atlas

Truy cập:

https://www.mongodb.com/cloud/atlas

Các bước thực hiện:

1. Đăng nhập vào MongoDB Atlas.
2. Tạo Project với tên `FRAME`.
3. Tạo Database Deployment sử dụng gói miễn phí.
4. Tạo Database User để ứng dụng có thể truy cập.
5. Cấu hình Network Access cho phép Render kết nối.
6. Lấy connection string tại mục Connect → Drivers.

Tên database sử dụng trong project là:

```text
frame_archive
```

![12 - MongoDB Atlas](../images/12-mongodb-atlas.png)

### 4.2. Chuẩn bị project để triển khai

Trước khi deploy, em kiểm tra lại các nội dung:

- File `package.json` có lệnh chạy `npm start`.
- File `.gitignore` đã loại bỏ `node_modules` và `.env`.
- Ứng dụng sử dụng biến môi trường `PORT`.
- Địa chỉ kết nối MongoDB được đọc từ `MONGODB_URI`.

Đưa mã nguồn lên GitHub tại repository:

https://github.com/datvokh79/NodeJS

Đường dẫn thư mục bài thực hành:

```text
Bai05/QuanlyCV
```

### 4.3. Tạo Web Service trên Render

Truy cập:

https://render.com/

Các bước thực hiện:

1. Đăng nhập Render bằng tài khoản GitHub.
2. Chọn New → Web Service.
3. Kết nối repository `NodeJS`.
4. Chọn branch `main`.
5. Cấu hình Root Directory là `Bai05/QuanlyCV`.
6. Chọn Runtime là Node.
7. Nhập Build Command là `npm install`.
8. Nhập Start Command là `npm start`.
9. Chọn gói Free.
10. Tiến hành tạo Web Service.

### 4.4. Cấu hình Environment Variables

Trong Render, mở Web Service của project và chọn mục **Environment**.

Thêm các biến môi trường:

| Key | Value |
|---|---|
| `MONGODB_URI` | Connection string của MongoDB Atlas |
| `NODE_ENV` | `production` |

Không đưa mật khẩu MongoDB vào mã nguồn hoặc repository GitHub.

Sau khi lưu cấu hình, Render tiến hành Build và Deploy ứng dụng. Trong quá trình này, Render sử dụng các biến môi trường đã cấu hình để kết nối đến MongoDB Atlas.

![13 - Cấu hình Environment Variables trên Render](../images/13-render-environment.png)

### 4.5. Kiểm tra quá trình triển khai

Sau khi hoàn thành quá trình Build và Deploy, Render hiển thị trạng thái:

```text
Deploy succeeded | Live
```

Trong Logs, ứng dụng hiển thị các thông báo:

```text
FRAME: MongoDB connected successfully
FRAME - DAILY MOMENTS
Your service is live
```

![14 - Render deploy thành công](../images/14-render-deployed.png)

**Kết quả:** Ứng dụng đã được triển khai thành công và kết nối được với MongoDB Atlas.

### 4.6. Kiểm tra API sau khi triển khai

Địa chỉ ứng dụng sau khi triển khai:

**https://frame-daily-moments.onrender.com**

Kiểm tra trang chủ bằng trình duyệt:

```text
https://frame-daily-moments.onrender.com
```

![15 - Kiểm tra trang chủ API online](../images/15-api-online.png)

Tiếp tục sử dụng Postman để gửi yêu cầu GET:

```http
GET https://frame-daily-moments.onrender.com/api/tasks
```

![16 - Kiểm tra API online bằng Postman](../images/16-api-online-postman.png)

**Kết quả:** API trả về dữ liệu JSON với mã trạng thái HTTP `200 OK`. Như vậy, ứng dụng có thể hoạt động trên hosting và truy cập thông qua đường dẫn Internet.

---

## 5. Tổng kết

Sau khi hoàn thành bài thực hành, em đã xây dựng được RESTful API quản lý công việc cá nhân với Node.js, Express và MongoDB.

Các chức năng đã thực hiện:

- Xây dựng API theo phương thức GET, POST, PUT và DELETE.
- Tổ chức project theo mô hình Models, Controllers, Routes.
- Kết nối và lưu trữ dữ liệu bằng MongoDB.
- Kiểm tra dữ liệu đầu vào trước khi xử lý.
- Xử lý các trường hợp lỗi và trả về mã trạng thái HTTP phù hợp.
- Kiểm thử API bằng Postman.
- Triển khai ứng dụng lên Render và kết nối MongoDB Atlas.

Qua bài thực hành, em hiểu rõ hơn cách tổ chức một ứng dụng Node.js theo hướng RESTful API, cách trao đổi dữ liệu bằng JSON, cách kết nối cơ sở dữ liệu và cách đưa một ứng dụng chạy trên máy cá nhân lên môi trường Internet.

### Thông tin dự án

- Tên ứng dụng: FRAME – Daily Moments.
- Công nghệ: Node.js, Express.js, MongoDB, Mongoose.
- Công cụ kiểm thử: Postman.
- Hosting: Render.
- Repository: https://github.com/datvokh79/NodeJS
- URL triển khai: https://frame-daily-moments.onrender.com
