
const products = [
  // GAMING CONSOLES
  {
    id: "CON001",
    name: "PlayStation 5 Slim",
    price: 11990000,
    category: "Gaming Consoles",
    brand: "Sony",
    description: "Console chơi game thế hệ mới với thiết kế nhỏ gọn.",
    image: "/images/ps5-slim.jpg",
    featured: true,
    tags: ["ps5", "playstation", "sony", "console"]
  },
  {
    id: "CON002",
    name: "PlayStation 5 Pro",
    price: 19990000,
    category: "Gaming Consoles",
    brand: "Sony",
    description: "Phiên bản console cao cấp dành cho trải nghiệm gaming nâng cao.",
    image: "/images/ps5-pro.jpg",
    featured: true,
    tags: ["ps5 pro", "playstation", "sony"]
  },
  {
    id: "CON003",
    name: "Xbox Series X",
    price: 13990000,
    category: "Gaming Consoles",
    brand: "Microsoft",
    description: "Console chơi game hiệu năng cao của Microsoft.",
    image: "/images/xbox-series-x.jpg",
    featured: false,
    tags: ["xbox", "series x", "microsoft"]
  },
  {
    id: "CON004",
    name: "Steam Deck OLED",
    price: 15990000,
    category: "Gaming Consoles",
    brand: "Valve",
    description: "Thiết bị chơi game PC cầm tay với màn hình OLED.",
    image: "/images/steam-deck-oled.jpg",
    featured: false,
    tags: ["steam deck", "valve", "handheld"]
  },

  // CONTROLLERS & ACCESSORIES
  {
    id: "ACC001",
    name: "DualSense Edge",
    price: 4990000,
    category: "Controllers & Accessories",
    brand: "Sony",
    description: "Tay cầm PS5 cao cấp có khả năng tùy chỉnh nút bấm.",
    image: "/images/dualsense-edge.jpg",
    featured: true,
    tags: ["controller", "ps5", "sony"]
  },
  {
    id: "ACC002",
    name: "Xbox Elite Wireless Controller Series 2",
    price: 3990000,
    category: "Controllers & Accessories",
    brand: "Microsoft",
    description: "Tay cầm Xbox không dây với nhiều tùy chỉnh.",
    image: "/images/xbox-elite-2.jpg",
    featured: false,
    tags: ["controller", "xbox", "wireless"]
  },
  {
    id: "ACC003",
    name: "Logitech G Pro X Superlight 2",
    price: 2990000,
    category: "Controllers & Accessories",
    brand: "Logitech",
    description: "Chuột gaming không dây hướng đến thi đấu chuyên nghiệp.",
    image: "/images/logitech-superlight-2.jpg",
    featured: false,
    tags: ["mouse", "logitech", "gaming"]
  },
  {
    id: "ACC004",
    name: "Razer BlackWidow V4",
    price: 4290000,
    category: "Controllers & Accessories",
    brand: "Razer",
    description: "Bàn phím cơ gaming với hệ thống đèn RGB.",
    image: "/images/razer-blackwidow-v4.jpg",
    featured: false,
    tags: ["keyboard", "razer", "rgb"]
  },

  // GAMING SETUP
  {
    id: "SET001",
    name: "Samsung Odyssey G9",
    price: 24990000,
    category: "Gaming Setup",
    brand: "Samsung",
    description: "Màn hình gaming cong siêu rộng.",
    image: "/images/samsung-odyssey-g9.jpg",
    featured: true,
    tags: ["monitor", "samsung", "odyssey"]
  },
  {
    id: "SET002",
    name: "HyperX Cloud III",
    price: 2490000,
    category: "Gaming Setup",
    brand: "HyperX",
    description: "Tai nghe gaming có dây với micro tích hợp.",
    image: "/images/hyperx-cloud-3.jpg",
    featured: false,
    tags: ["headset", "hyperx", "audio"]
  },
  {
    id: "SET003",
    name: "Logitech G29",
    price: 6990000,
    category: "Gaming Setup",
    brand: "Logitech",
    description: "Vô lăng mô phỏng lái xe với phản hồi lực.",
    image: "/images/logitech-g29.jpg",
    featured: false,
    tags: ["racing wheel", "logitech", "simulator"]
  },
  {
    id: "SET004",
    name: "Secretlab TITAN Evo",
    price: 12990000,
    category: "Gaming Setup",
    brand: "Secretlab",
    description: "Ghế gaming cao cấp với thiết kế công thái học.",
    image: "/images/secretlab-titan-evo.jpg",
    featured: false,
    tags: ["gaming chair", "secretlab", "setup"]
  },

  // GTA VI COLLECTION
  {
    id: "GTA001",
    name: "Grand Theft Auto VI - PS5",
    price: 1790000,
    category: "GTA VI Collection",
    brand: "Rockstar Games",
    description: "Phiên bản GTA VI dành cho hệ máy PlayStation 5.",
    image: "/images/gta-vi-ps5.jpg",
    featured: true,
    tags: ["gta 6", "gta vi", "rockstar", "ps5"]
  },
  {
    id: "GTA002",
    name: "Grand Theft Auto VI - Xbox",
    price: 1790000,
    category: "GTA VI Collection",
    brand: "Rockstar Games",
    description: "Phiên bản GTA VI dành cho Xbox Series X|S.",
    image: "/images/gta-vi-xbox.jpg",
    featured: true,
    tags: ["gta 6", "gta vi", "rockstar", "xbox"]
  },
  {
    id: "GTA003",
    name: "GTA VI Vice City Poster",
    price: 350000,
    category: "GTA VI Collection",
    brand: "TECHVAULT Edition",
    description: "Poster trang trí lấy cảm hứng từ phong cách Vice City.",
    image: "/images/gta-vi-poster.jpg",
    featured: false,
    tags: ["gta 6", "poster", "vice city"]
  },
  {
    id: "GTA004",
    name: "GTA VI Logo T-Shirt",
    price: 450000,
    category: "GTA VI Collection",
    brand: "TECHVAULT Edition",
    description: "Áo thun thiết kế theo chủ đề GTA VI.",
    image: "/images/gta-vi-shirt.jpg",
    featured: false,
    tags: ["gta 6", "t-shirt", "vice city"]
  }
];

module.exports = products;
