
const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");

// Danh sách sản phẩm
router.get("/products", productController.showProducts);

// Tìm kiếm sản phẩm
router.get("/search", productController.searchProducts);

// Lọc sản phẩm theo giá
router.get("/filter", productController.filterProducts);

// Chi tiết sản phẩm
router.get("/products/:id", productController.showProductDetail);

module.exports = router;
