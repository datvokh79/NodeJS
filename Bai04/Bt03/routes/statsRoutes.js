
const express = require("express");
const router = express.Router();

const {
    getTotalRequests,
    getAccessLogs
} = require("../services/monitorService");

router.get("/", (req, res) => {
    const logs = getAccessLogs();

    // Thống kê phương thức truy cập
    const methodStats = {
        GET: 0,
        POST: 0,
        OTHER: 0
    };

    // Thống kê mã phản hồi HTTP
    const statusStats = {
        "200": 0,
        "403": 0,
        "404": 0,
        "500": 0,
        OTHER: 0
    };

    logs.forEach(log => {
        if (methodStats[log.method] !== undefined) {
            methodStats[log.method]++;
        } else {
            methodStats.OTHER++;
        }

        const status = String(log.status);

        if (statusStats[status] !== undefined) {
            statusStats[status]++;
        } else {
            statusStats.OTHER++;
        }
    });

    // Gom request theo giờ
    const hourlyStats = {};

    logs.forEach(log => {
        if (!log.timestamp) return;

        const date = new Date(log.timestamp);

        const label = date.toLocaleString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });

        hourlyStats[label] = (hourlyStats[label] || 0) + 1;
    });

    const chartLabels = Object.keys(hourlyStats).reverse();
    const chartValues = chartLabels.map(label => hourlyStats[label]);

    res.status(200).render("stats", {
        title: "PULSE - Thống kê hệ thống",
        pageHeading: "Phân tích hệ thống",
        activePage: "stats",

        totalRequests: getTotalRequests(),
        logs,

        methodStats,
        statusStats,

        chartLabels,
        chartValues
    });
});

module.exports = router;
