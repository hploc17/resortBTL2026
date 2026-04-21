import express from "express";
import {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.route("/").get(getRooms).post(authMiddleware, roleMiddleware("admin"), createRoom);
router
  .route("/:id")
  .get(getRoomById)
  .put(authMiddleware, roleMiddleware("admin"), updateRoom)
  .delete(authMiddleware, roleMiddleware("admin"), deleteRoom);

export default router;
