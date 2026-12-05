
const {
    recordRequest,
    updateRequestStatus
} = require("../services/monitorService");

function requestMonitor(req, res, next) {
    // Ghi nhận yêu cầu khi người dùng truy cập
    const log = recordRequest({
        method: req.method,
        path: req.originalUrl
    });

    // Theo dõi kết quả xử lý của máy chủ
    res.on("finish", () => {
        updateRequestStatus(log.id, res.statusCode);

        console.log(
            `[PULSE] ${log.time} | ${req.method} | ${req.originalUrl} | HTTP ${res.statusCode}`
        );
    });

    next();
}

module.exports = requestMonitor;
