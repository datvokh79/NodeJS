
const accessLogs = [];
let totalRequests = 0;

// Ghi nhận một lượt truy cập
function recordRequest(data) {
    totalRequests++;

    const log = {
        id: totalRequests,
        time: new Date().toLocaleString("vi-VN"),
        timestamp: new Date().toISOString(),
        method: data.method,
        path: data.path,
        status: data.status || "Đang xử lý"
    };


    accessLogs.unshift(log);

    // Chỉ giữ lại 100 nhật ký gần nhất
    if (accessLogs.length > 100) {
        accessLogs.pop();
    }

    return log;
}

// Cập nhật mã trạng thái HTTP
function updateRequestStatus(id, status) {
    const log = accessLogs.find(item => item.id === id);

    if (log) {
        log.status = status;
    }
}

// Lấy tổng số lượt truy cập
function getTotalRequests() {
    return totalRequests;
}

// Lấy danh sách nhật ký
function getAccessLogs() {
    return accessLogs;
}

module.exports = {
    recordRequest,
    updateRequestStatus,
    getTotalRequests,
    getAccessLogs
};
