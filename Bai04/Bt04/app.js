const express = require("express");
const { engine } = require("express-handlebars");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

function taoFormMacDinh() {
    return {
        hoTen: "",
        diemThuongXuyen: ["", ""],
        diemGiuaKy: "",
        diemCuoiKy: ""
    };
}

function renderTrang(res, duLieu = {}) {
    res.render("index", {
        form: duLieu.form || taoFormMacDinh(),
        error: duLieu.error || null,
        ketQua: duLieu.ketQua || null
    });
}

function docDanhSachDiemTX(duLieu) {
    const giaTri = duLieu.diemThuongXuyen;

    if (giaTri === undefined) {
        return [];
    }

    return (Array.isArray(giaTri) ? giaTri : [giaTri])
        .map(diem => String(diem).trim());
}

function kiemTraDiem(diem) {
    return diem !== "" && Number.isFinite(Number(diem)) &&
        Number(diem) >= 0 && Number(diem) <= 10;
}

app.get("/", (req, res) => {
    renderTrang(res);
});

app.post("/tinh-diem", (req, res, next) => {
    try {
        const form = {
            hoTen: String(req.body.hoTen || "").trim(),
            diemThuongXuyen: docDanhSachDiemTX(req.body),
            diemGiuaKy: String(req.body.diemGiuaKy || "").trim(),
            diemCuoiKy: String(req.body.diemCuoiKy || "").trim()
        };

        if (!form.hoTen) {
            return renderTrang(res, {
                form,
                error: "Vui lòng nhập họ tên."
            });
        }

        if (
            form.diemThuongXuyen.length === 0 ||
            form.diemThuongXuyen.some(diem => !kiemTraDiem(diem)) ||
            !kiemTraDiem(form.diemGiuaKy) ||
            !kiemTraDiem(form.diemCuoiKy)
        ) {
            return renderTrang(res, {
                form,
                error: "Vui lòng nhập tất cả điểm trong khoảng từ 0 đến 10."
            });
        }

        const cacDiemTX = form.diemThuongXuyen.map(Number);
        const diemTXTrungBinh =
            cacDiemTX.reduce((tong, diem) => tong + diem, 0) / cacDiemTX.length;

        const diemGK = Number(form.diemGiuaKy);
        const diemCK = Number(form.diemCuoiKy);

        const diemTrungBinh =
            diemTXTrungBinh * 0.2 +
            diemGK * 0.3 +
            diemCK * 0.5;

        const xepLoai = diemTrungBinh >= 8
            ? "Giỏi"
            : diemTrungBinh >= 6.5
                ? "Khá"
                : diemTrungBinh >= 5
                    ? "Trung bình"
                    : "Yếu";

        renderTrang(res, {
            form,
            ketQua: {
                hoTen: form.hoTen,
                diemTXTrungBinh: diemTXTrungBinh.toFixed(2),
                diemGK: diemGK.toFixed(2),
                diemCK: diemCK.toFixed(2),
                diemTrungBinh: diemTrungBinh.toFixed(2),
                xepLoai
            }
        });
    } catch (error) {
        next(error);
    }
});

// Middleware xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send("Không tìm thấy trang bạn yêu cầu.");
});

// Middleware xử lý lỗi chung
app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).send("Đã xảy ra lỗi máy chủ. Vui lòng thử lại.");
});

app.listen(PORT, () => {
    console.log(`GRADE NOTE đang chạy tại http://localhost:${PORT}`);
});