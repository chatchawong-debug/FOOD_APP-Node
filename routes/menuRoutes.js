// routes/menuRoutes.js
const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menuController");

// หน้าแรก
router.get("/", menuController.getHome);

// เมนูทั้งหมด
router.get("/menu", menuController.getMenu);

// เมนูตาม id
router.get("/menu/:id", menuController.getMenuDetail);

// ผู้พัฒนา
router.get("/dev", menuController.getDev);

module.exports = router;