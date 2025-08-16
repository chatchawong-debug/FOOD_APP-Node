// controllers/menuController.js
const menu = require("../models/menuModel");

// แสดงหน้าแรก
exports.getHome = (req, res) => {
  res.render("pages/index", { title: "สารสนเทศอาหารไทย" });
};

// แสดงเมนูทั้งหมด
exports.getMenu = (req, res) => {
  res.render("pages/menu", { title: "เมนูอาหาร", menu });
};

// แสดงเมนูตามid
exports.getMenuDetail = (req, res) => {
  const id = parseInt(req.params.id);
  const item = menu.find((m) => m.id === id);
  if (item) {
    res.render("pages/menuDetail", { title: item.name, item });
  } else {
    res.status(404).send("Not found :(");
  }
};

// แสดงผู้พัฒนา
exports.getDev = (req, res) => {
  res.render("pages/dev", { title: 'ผู้พัฒนา', dev: 'ข้อความสำหรับหน้า dev' });
};