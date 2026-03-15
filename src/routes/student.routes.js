import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import prisma from "../utils/prisma.js";

const router = express.Router();

// Create student (Parent only)
router.post("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "PARENT") {
      return res.status(403).json({ error: "Only parents allowed" });
    }

    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name required" });
    }

    // 🔎 check duplicate student for same parent
    const existingStudent = await prisma.student.findFirst({
      where: {
        name,
        parentId: req.user.id
      }
    });

    if (existingStudent) {
      return res.status(400).json({
        error: "Student already exists"
      });
    }

    const student = await prisma.student.create({
      data: {
        name,
        parentId: req.user.id
      }
    });

    res.json(student);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get students
router.get("/", authenticate, async (req, res) => {
  if (req.user.role !== "PARENT") {
    return res.status(403).json({ error: "Only parents allowed" });
  }

  const students = await prisma.student.findMany({
    where: { parentId: req.user.id }
  });

  res.json(students);
});

export default router;