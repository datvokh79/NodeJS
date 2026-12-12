# GRADE NOTE — Ứng dụng tính điểm học tập

GRADE NOTE là ứng dụng web tính điểm trung bình học tập, được xây dựng bằng Node.js, Express và Handlebars. Người dùng nhập họ tên, nhiều điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Ứng dụng kiểm tra dữ liệu, tính điểm theo trọng số và hiển thị kết quả cùng xếp loại.

## 1. Yêu cầu chức năng

Ứng dụng thực hiện các yêu cầu chính của bài tập:

- Sử dụng Express để xây dựng máy chủ web.
- Sử dụng Handlebars để hiển thị giao diện.
- Nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
- Gửi dữ liệu từ biểu mẫu bằng phương thức `POST`.
- Cho phép thêm nhiều điểm thường xuyên và tính trung bình các điểm này.
- Tính điểm trung bình theo trọng số.
- Hiển thị điểm trung bình và xếp loại.
- Kiểm tra dữ liệu đầu vào và xử lý lỗi.
- Có thể chạy ứng dụng trên máy cá nhân qua `localhost`.

## 2. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express | Tạo máy chủ, định nghĩa URL và xử lý yêu cầu HTTP |
| Express Handlebars | Kết xuất giao diện từ các tệp mẫu `.handlebars` |
| HTML | Xây dựng biểu mẫu và nội dung trang |
| CSS | Định dạng màu sắc, bố cục và kiểu chữ |
| JavaScript | Kiểm tra biểu mẫu phía trình duyệt và thêm hoặc xóa ô điểm |
| npm | Cài đặt và quản lý thư viện |

## 3. Cấu trúc thư mục

```text
Bt04/
├── app.js
├── package.json
├── package-lock.json
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── layouts/
│   │   └── main.handlebars
│   └── index.handlebars
├── Screenshots/
│   ├── 01-package-json.png
│   ├── 02-tao-Express-va-Handlebars.png
│   ├── 03-localhost.png
│   ├── 04-nhap-diem.png
│   ├── 05-ket-qua.png
│   ├── 06-loi.png
│   └── 07-loi-duong-dan.png
└── README.md
```

`node_modules` được tạo khi cài thư viện bằng npm. Thư mục này không cần đưa lên GitHub; các thư viện có thể được cài lại từ `package.json`.

## 4. Luồng hoạt động của chương trình

1. Người dùng truy cập trang chủ `/`.
2. Express gọi hàm kết xuất Handlebars và gửi trang nhập điểm về trình duyệt.
3. Người dùng nhập thông tin và gửi biểu mẫu bằng phương thức `POST` đến `/tinh-diem`.
4. Express đọc dữ liệu biểu mẫu, kiểm tra họ tên và các điểm có nằm trong khoảng từ 0 đến 10 hay không.
5. Máy chủ tính điểm thường xuyên trung bình, sau đó tính điểm trung bình có trọng số.
6. Express gửi kết quả trở lại mẫu Handlebars để hiển thị trên trang.
7. Nếu dữ liệu không hợp lệ, ứng dụng hiển thị thông báo để người dùng sửa lại.
8. Nếu truy cập đường dẫn không tồn tại, ứng dụng trả về trang báo lỗi 404.

## 5. Công thức tính điểm

Ứng dụng lấy trung bình cộng các điểm thường xuyên trước:

```text
Điểm TX trung bình = Tổng điểm thường xuyên / Số điểm thường xuyên
```

Sau đó tính điểm trung bình theo trọng số:

```text
Điểm trung bình =
    Điểm TX trung bình × 0,2
  + Điểm giữa kỳ × 0,3
  + Điểm cuối kỳ × 0,5
```

Ví dụ:

| Thành phần | Điểm | Trọng số | Điểm đóng góp |
|---|---:|---:|---:|
| Thường xuyên trung bình | 8,0 | 20% | 1,60 |
| Giữa kỳ | 7,0 | 30% | 2,10 |
| Cuối kỳ | 9,0 | 50% | 4,50 |
| **Điểm trung bình** |  | **100%** | **8,20** |

Điểm trung bình được làm tròn và hiển thị với hai chữ số thập phân.

Ứng dụng đang dùng quy ước xếp loại sau:

| Điểm trung bình | Xếp loại |
|---:|---|
| Từ 8,0 trở lên | Giỏi |
| Từ 6,5 đến dưới 8,0 | Khá |
| Từ 5,0 đến dưới 6,5 | Trung bình |
| Dưới 5,0 | Yếu |

Đề bài không quy định ngưỡng xếp loại cụ thể; các ngưỡng trên là quy ước được chọn để ứng dụng có thể minh họa chức năng xếp loại.

## 6. Giải thích các tệp mã nguồn

### `app.js`

Đây là tệp khởi động máy chủ và xử lý yêu cầu từ trình duyệt. Các phần chính gồm:

- Khởi tạo Express và cấu hình Handlebars.
- Dùng `express.urlencoded()` để đọc dữ liệu gửi từ biểu mẫu.
- Dùng `express.static()` để phục vụ tệp CSS trong thư mục `public`.
- Định nghĩa route `GET /` để hiển thị biểu mẫu.
- Định nghĩa route `POST /tinh-diem` để nhận dữ liệu, kiểm tra và tính kết quả.
- Tính trung bình các điểm thường xuyên rồi áp dụng trọng số 20%, 30% và 50%.
- Định nghĩa middleware báo lỗi 404 cho đường dẫn không tồn tại.
- Định nghĩa middleware lỗi chung để trả về thông báo khi máy chủ gặp lỗi.

Các bước xử lý được đặt trong thứ tự rõ ràng: cấu hình ứng dụng, middleware đọc dữ liệu, route, middleware 404, middleware lỗi chung và cuối cùng là lệnh khởi động máy chủ.

### `views/layouts/main.handlebars`

Đây là bố cục dùng chung của trang web. Tệp này khai báo cấu trúc HTML tổng thể, thiết lập ngôn ngữ tiếng Việt, thông tin hiển thị trên trình duyệt và liên kết đến CSS.

Dòng `{{{body}}}` là vị trí Handlebars chèn nội dung của trang hiện tại.

### `views/index.handlebars`

Đây là mẫu giao diện trang nhập điểm và trang kết quả. Tệp này chứa:

- Trường nhập họ tên.
- Các trường nhập điểm thường xuyên.
- Trường nhập điểm giữa kỳ và cuối kỳ.
- Nút gửi biểu mẫu đến route `/tinh-diem`.
- Khu vực hiển thị lỗi dữ liệu.
- Khu vực trình bày điểm trung bình, điểm thành phần và xếp loại.
- JavaScript phía trình duyệt để thêm hoặc xóa ô điểm thường xuyên.

Các giá trị tính toán được truyền từ `app.js` sang mẫu bằng dữ liệu Handlebars, ví dụ `{{ketQua.diemTrungBinh}}`.

### `public/css/style.css`

Tệp này chịu trách nhiệm cho giao diện của ứng dụng. Phong cách GRADE NOTE sử dụng nền giấy màu kem, xanh lá đậm làm màu chính và màu cam đất làm điểm nhấn. CSS cũng định dạng biểu mẫu, nút bấm, thông báo lỗi, phiếu kết quả và bố cục trên màn hình nhỏ.

### `package.json`

Tệp này lưu thông tin dự án, các thư viện cần thiết và lệnh chạy ứng dụng. Script `start` dùng để khởi động máy chủ bằng lệnh `npm start`.

## 7. Cài đặt và chạy trên máy cá nhân

Mở PowerShell tại thư mục `Bt04`, sau đó cài các thư viện:

```powershell
npm.cmd install
```

Khởi động ứng dụng:

```powershell
npm.cmd start
```

Khi Terminal thông báo máy chủ đang chạy, mở trình duyệt tại:

```text
http://localhost:3000
```

Để dừng máy chủ, quay lại Terminal và nhấn `Ctrl + C`.

## 8. Kiểm tra kết quả

Có thể nhập dữ liệu mẫu sau để kiểm tra công thức:

```text
Họ tên: Võ Tiến Đạt
Điểm thường xuyên: 8 và 8
Điểm giữa kỳ: 7
Điểm cuối kỳ: 9
```

Kết quả mong đợi:

```text
Điểm TX trung bình: 8,00
Điểm trung bình: 8,20
Xếp loại: Giỏi
```

Cũng có thể thử nhập điểm nhỏ hơn 0, lớn hơn 10 hoặc để trống trường bắt buộc để kiểm tra thông báo lỗi.

## 9. Ảnh minh chứng chạy trên máy cá nhân

Các ảnh minh chứng được lưu trong thư mục `Screenshots`.

### Khởi tạo và chạy ứng dụng

![Tạo package.json](screenshots/01-package-json.png)

![Tạo ứng dụng Express và cài Handlebars](screenshots/02-tao-Express-va-Handlebars.png)

![Ứng dụng chạy trên localhost](screenshots/03-localhost.png)

### Nhập điểm và xem kết quả

![Biểu mẫu nhập điểm](screenshots/04-nhap-diem.png)

![Kết quả tính điểm và xếp loại](screenshots/05-ket-qua.png)

### Kiểm tra xử lý lỗi

![Thông báo khi dữ liệu không hợp lệ](screenshots/06-loi.png)

![Thông báo khi truy cập đường dẫn không tồn tại](screenshots/07-loi-duong-dan.png)

## 10. Triển khai trên hosting miễn phí

Ứng dụng có thể triển khai trên Render hoặc một dịch vụ hosting Node.js tương đương. Khi tạo dịch vụ, chọn repository chứa mã nguồn và cấu hình thư mục dự án đúng với vị trí `Bt04`.

Cấu hình lệnh triển khai:

```text
Build Command: npm install
Start Command: npm start
```

Sau khi triển khai thành công, cập nhật đường dẫn ứng dụng tại đây:

```text
Link ứng dụng: https://grade-note.onrender.com/
(screenshots/08.png)
(screenshots/09.png)
(screenshots/10.png)
```

Sau mỗi lần cập nhật mã nguồn trên GitHub, dịch vụ hosting có thể được triển khai lại từ phiên bản mới của repository. Chỉ điền URL sau khi đã mở thử đường dẫn và xác nhận ứng dụng hoạt động.
