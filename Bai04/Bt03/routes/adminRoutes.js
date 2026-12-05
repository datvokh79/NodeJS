
const express = require("express");
const router = express.Router();

const adminAuth = require("../middlewares/adminAuth");
const { accessCode } = require("../config/adminConfig");

// Trang đăng nhập quản trị
router.get("/", (req, res) => {
    if (req.session.isAdmin === true) {
        return res.redirect("/admin/dashboard");
    }

    res.status(200).render("admin", {
        title: "PULSE - Quản trị",
        pageHeading: "Kiểm soát truy cập",
        activePage: "admin"
    });
});

// Xử lý mã truy cập
router.post("/login", (req, res) => {
    const submittedCode = req.body.accessCode;

        if (submittedCode !== accessCode) {
        return res.status(403).render("403", {
            title: "PULSE - Access Denied",
            pageHeading: "Từ chối truy cập",
            activePage: "admin"
        });
    }

    req.session.isAdmin = true;

    res.redirect("/admin/dashboard");
});

// Trang quản trị dành cho người đã xác thực
router.get("/dashboard", adminAuth, (req, res) => {
    res.status(200).render("adminDashboard", {
        title: "PULSE - Admin Dashboard",
        pageHeading: "Khu vực quản trị",
        activePage: "admin"
    });
});

// Đăng xuất
router.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/admin");
    });
});

module.exports = router;
