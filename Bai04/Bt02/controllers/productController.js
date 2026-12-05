
const productService = require("../services/productService");

// Định dạng tiền Việt Nam
function formatPrice(price) {
    return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

// Hiển thị danh sách sản phẩm
function showProducts(req, res) {
    const category = req.query.category || "";

    let products = productService.getAllProducts();

    if (category) {
        products = productService.getProductsByCategory(category);
    }

    res.render("products", {
        title: "Danh sách sản phẩm | TECHVAULT",
        products,
        searchTerm: "",
        maxPrice: "",
        selectedCategory: category,
        message: products.length === 0
            ? "Không tìm thấy sản phẩm trong danh mục này."
            : ""
    });
}

// Hiển thị chi tiết sản phẩm
function showProductDetail(req, res) {
    const product = productService.getProductById(req.params.id);

    if (!product) {
        return res.status(404).render("error", {
            title: "Không tìm thấy sản phẩm",
            message: "Sản phẩm bạn đang tìm kiếm không tồn tại."
        });
    }

    res.render("product-detail", {
        title: product.name + " | TECHVAULT",
        product,
        formatPrice
    });
}

// Tìm kiếm sản phẩm
function searchProducts(req, res) {
    const name = (req.query.name || "").trim();

    if (!name) {
        return res.status(400).render("error", {
            title: "Thiếu từ khóa tìm kiếm",
            message: "Vui lòng nhập tên sản phẩm cần tìm."
        });
    }

    const products = productService.searchProductsByName(name);

    res.render("products", {
        title: "Kết quả tìm kiếm | TECHVAULT",
        products,
        searchTerm: name,
        maxPrice: "",
        selectedCategory: "",
        message: products.length === 0
            ? "Không tìm thấy sản phẩm phù hợp với từ khóa."
            : ""
    });
}

// Lọc sản phẩm theo giá
function filterProducts(req, res) {
    const rawPrice = req.query.maxPrice;

    if (
        rawPrice === undefined ||
        rawPrice.trim() === "" ||
        !Number.isFinite(Number(rawPrice)) ||
        Number(rawPrice) < 0
    ) {
        return res.status(400).render("error", {
            title: "Giá lọc không hợp lệ",
            message: "Vui lòng nhập mức giá tối đa hợp lệ."
        });
    }

    const maxPrice = Number(rawPrice);
    const products = productService.filterProductsByPrice(maxPrice);

    res.render("products", {
        title: "Lọc sản phẩm theo giá | TECHVAULT",
        products,
        searchTerm: "",
        maxPrice: rawPrice,
        selectedCategory: "",
        message: products.length === 0
            ? "Không có sản phẩm nào trong mức giá này."
            : ""
    });
}

module.exports = {
    showProducts,
    showProductDetail,
    searchProducts,
    filterProducts
};
