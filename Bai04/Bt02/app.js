
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Cấu hình EJS
app.set("view engine", "ejs");
app.set("views", "./views");

// Cho phép truy cập tài nguyên tĩnh
app.use(express.static("public"));

// Kết nối hệ thống đường dẫn sản phẩm
const productRoutes = require("./routes/productRoutes");
app.use("/", productRoutes);

// Trang chủ
app.get("/", (req, res) => {
    res.render("home");
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Không tìm thấy trang</h1>
        <p>Đường dẫn bạn truy cập không tồn tại.</p>
        <a href="/">Quay về trang chủ</a>
    `);
});

// Khởi động server
app.listen(PORT, () => {
    console.log("================================");
    console.log("       TECHVAULT SERVER");
    console.log("================================");
    console.log(`Server running at: http://localhost:${PORT}`);
    console.log("Status: READY");
});
