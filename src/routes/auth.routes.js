import express from "express";
import { signup, login } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import prisma from "../utils/prisma.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.get("/me", authenticate, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      email: true,
      role: true
    }
  });

  res.json({ user });
});

export default router;