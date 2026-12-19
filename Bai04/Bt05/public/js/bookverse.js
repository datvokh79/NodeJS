document.addEventListener('DOMContentLoaded', function () {

    const cacSach = Array.from(
        document.querySelectorAll('.sach-3d')
    );

    const nutTruoc = document.getElementById('sachTruoc');
    const nutSau = document.getElementById('sachSau');

    const tenSach = document.getElementById('tenSachDangChon');
    const tacGia = document.getElementById('tacGiaDangChon');

    const theLoai = document.getElementById('theLoaiDangChon');
    const namXuatBan = document.getElementById('namDangChon');
    const soLuong = document.getElementById('soLuongDangChon');

    const nutChiTiet = document.getElementById('nutXemChiTiet');

    const viTriSach = document.getElementById('viTriSach');
    const tienTrinh = document.getElementById('tienTrinh');

    // Không thực hiện nếu trang không có sách
    if (cacSach.length === 0) {
        return;
    }

    // Vị trí sách đang được chọn
    let viTriHienTai = 0;

    // Tổng số sách đang trưng bày
    const tongSach = cacSach.length;


    // =====================================
    // LẤY DỮ LIỆU CỦA MỘT CUỐN SÁCH
    // =====================================

    function layDuLieuSach(sach) {

        const tieuDe = sach.querySelector('h3');
        const tacGiaSach = sach.querySelector('p');

        return {
            ma: sach.dataset.ma || '',
            ten: tieuDe ? tieuDe.textContent.trim() : 'Chưa có tên sách',
            tacGia: tacGiaSach ? tacGiaSach.textContent.trim() : 'Chưa cập nhật',
            theLoai: sach.dataset.theLoai || 'Chưa phân loại',
            nam: sach.dataset.nam || 'Chưa cập nhật',
            soLuong: sach.dataset.soLuong || '0'
        };

    }


    // =====================================
    // CẬP NHẬT VỊ TRÍ SÁCH TRONG KHÔNG GIAN 3D
    // =====================================

    function capNhatViTri() {

        cacSach.forEach(function (sach, index) {

            let khoangCach = index - viTriHienTai;

            // Tính khoảng cách theo vòng lặp
            if (khoangCach > tongSach / 2) {
                khoangCach -= tongSach;
            }

            if (khoangCach < -tongSach / 2) {
                khoangCach += tongSach;
            }

            // Tính vị trí trong không gian 3D
            const viTriX = khoangCach * 125;
            const viTriZ = -Math.abs(khoangCach) * 100;

            const gocXoay = khoangCach * -12;

            const tiLe = khoangCach === 0 ? 1 : 0.78;

            // Ẩn những cuốn sách quá xa trung tâm
            const doMo = Math.abs(khoangCach) > 3 ? 0 : 1;

            // Hiệu ứng chuyển động
            sach.style.transform = `
                translate(-50%, -50%)
                translateX(${viTriX}px)
                translateZ(${viTriZ}px)
                rotateY(${gocXoay}deg)
                scale(${tiLe})
            `;

            // Phân lớp hiển thị
            sach.style.zIndex = 10 - Math.abs(khoangCach);

            sach.style.opacity = doMo;

            // Điều chỉnh độ sáng
            sach.style.filter = khoangCach === 0
                ? 'brightness(1.2)'
                : 'brightness(0.65)';

            // Đánh dấu sách đang được chọn
            sach.classList.toggle(
                'sach-dang-chon',
                khoangCach === 0
            );

            // Chỉ cho phép tương tác với sách đang nhìn thấy
            sach.style.pointerEvents = doMo === 0
                ? 'none'
                : 'auto';

        });

    }


    // =====================================
    // CẬP NHẬT THÔNG TIN CUỐN SÁCH
    // =====================================

    function capNhatThongTin() {

        const sach = cacSach[viTriHienTai];

        if (!sach) {
            return;
        }

        const duLieu = layDuLieuSach(sach);

        // Thông tin cơ bản
        if (tenSach) {
            tenSach.textContent = duLieu.ten;
        }

        if (tacGia) {
            tacGia.textContent = duLieu.tacGia;
        }

        // Thông tin chi tiết
        if (theLoai) {
            theLoai.textContent = duLieu.theLoai;
        }

        if (namXuatBan) {
            namXuatBan.textContent = duLieu.nam;
        }

        if (soLuong) {
            soLuong.textContent = duLieu.soLuong + ' quyển';
        }

        // Đường dẫn đến trang chi tiết
        if (nutChiTiet && duLieu.ma) {
            nutChiTiet.href =
                '/sach/' + encodeURIComponent(duLieu.ma);
        }

        // Vị trí hiện tại
        if (viTriSach) {
            viTriSach.textContent =
                String(viTriHienTai + 1).padStart(2, '0') +
                ' / ' +
                String(tongSach).padStart(2, '0');
        }

        // Thanh tiến trình
        if (tienTrinh) {
            tienTrinh.style.width =
                ((viTriHienTai + 1) / tongSach * 100) + '%';
        }

    }


    // =====================================
    // CHUYỂN SANG CUỐN SÁCH TIẾP THEO
    // =====================================

    function sachTiepTheo() {

        viTriHienTai = (viTriHienTai + 1) % tongSach;

        capNhatViTri();
        capNhatThongTin();

    }


    // =====================================
    // QUAY LẠI CUỐN SÁCH TRƯỚC
    // =====================================

    function sachTruocDo() {

        viTriHienTai = (viTriHienTai - 1 + tongSach) % tongSach;

        capNhatViTri();
        capNhatThongTin();

    }


    // =====================================
    // SỰ KIỆN NÚT ĐIỀU KHIỂN
    // =====================================

    if (nutSau) {
        nutSau.addEventListener('click', sachTiepTheo);
    }

    if (nutTruoc) {
        nutTruoc.addEventListener('click', sachTruocDo);
    }


    // =====================================
    // NHẤN TRỰC TIẾP VÀO BÌA SÁCH
    // =====================================

    cacSach.forEach(function (sach, index) {

        sach.addEventListener('click', function () {

            viTriHienTai = index;

            capNhatViTri();
            capNhatThongTin();

        });

    });


    // =====================================
    // HỖ TRỢ ĐIỀU KHIỂN BẰNG BÀN PHÍM
    // =====================================

    document.addEventListener('keydown', function (event) {

        // Không điều khiển khi đang nhập nội dung
        const dangNhapLieu = ['INPUT', 'TEXTAREA', 'SELECT']
            .includes(document.activeElement.tagName);

        if (dangNhapLieu) {
            return;
        }

        if (event.key === 'ArrowRight') {
            sachTiepTheo();
        }

        if (event.key === 'ArrowLeft') {
            sachTruocDo();
        }

    });


    // =====================================
    // KHỞI TẠO KỆ SÁCH
    // =====================================

    capNhatViTri();
    capNhatThongTin();

});