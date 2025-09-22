const express = require("express");
const { createEvent, getAllEvent, getEventById, updateEvent, deleteEvent } = require("../controllers/event.controller");
const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", authMiddleware, upload.single("image"), createEvent)
router.get("/", authMiddleware, getAllEvent)
router.get("/:id", authMiddleware, getEventById)
router.put("/:id", authMiddleware, updateEvent)
router.delete("/:id", authMiddleware, deleteEvent)

module.exports = router