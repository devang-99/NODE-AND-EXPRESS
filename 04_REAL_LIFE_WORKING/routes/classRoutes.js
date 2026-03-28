const express = require("express");
const router = express.Router();
const controller = require("../controllers/classController");

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.patch("/:id", controller.patch);
router.delete("/:id", controller.remove);

module.exports = router;
