
const express = require("express");
const router = express.Router();

// Trang tổng quan PULSE
router.get("/", (req, res) => {
    res.status(200).render("home", {
        title: "PULSE - Tổng quan",
        pageHeading: "Tổng quan hệ thống",
        activePage: "home"
    });
});

// Trang tin tức
router.get("/news", (req, res) => {
    res.status(200).render("news", {
        title: "PULSE - Trung tâm tin tức",
        pageHeading: "Trung tâm tin tức",
        activePage: "news"
    });
});

module.exports = router;
