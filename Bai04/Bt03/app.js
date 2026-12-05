
const express = require("express");
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình giao diện EJS
app.set("view engine", "ejs");
app.set("views", "./views");

// Cho phép sử dụng tài nguyên tĩnh
app.use(express.static("public"));

// Xử lý dữ liệu biểu mẫu
app.use(express.urlencoded({ extended: true }));

// Quản lý phiên truy cập
app.use(session({
    secret: process.env.SESSION_SECRET || "PULSE_SESSION_SECRET_2026",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 30 * 60 * 1000,
        httpOnly: true
    }
}));

// Kích hoạt hệ thống giám sát truy cập
const requestMonitor = require("./middlewares/requestMonitor");
app.use(requestMonitor);

// Kết nối các route
const pageRoutes = require("./routes/pageRoutes");
const adminRoutes = require("./routes/adminRoutes");
const statsRoutes = require("./routes/statsRoutes");

app.use("/", pageRoutes);
app.use("/admin", adminRoutes);
app.use("/stats", statsRoutes);

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).render("404", {
        title: "PULSE - Không tìm thấy",
        pageHeading: "Lỗi truy cập",
        activePage: ""
    });
});

// Khởi động máy chủ
app.listen(PORT, () => {
    console.log("------------------------------------");
    console.log("PULSE - SERVER ACTIVITY MONITOR");
    console.log("------------------------------------");
    console.log(`Server running: http://localhost:${PORT}`);
    console.log("Status: ONLINE");
});
