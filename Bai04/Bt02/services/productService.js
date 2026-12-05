
const products = require("../data/products");

// Lấy toàn bộ sản phẩm
function getAllProducts() {
    return products;
}

// Tìm sản phẩm theo mã
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Tìm kiếm sản phẩm theo tên
function searchProductsByName(name) {
    const keyword = name.trim().toLowerCase();

    return products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );
}

// Lọc sản phẩm theo giá tối đa
function filterProductsByPrice(maxPrice) {
    return products.filter(product =>
        product.price <= maxPrice
    );
}

// Lọc sản phẩm theo danh mục
function getProductsByCategory(category) {
    return products.filter(product =>
        product.category === category
    );
}

// Xuất các chức năng
module.exports = {
    getAllProducts,
    getProductById,
    searchProductsByName,
    filterProductsByPrice,
    getProductsByCategory
};
