import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import prisma from "../utils/prisma.js";

const router = express.Router();

router.post("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "PARENT") {
      return res.status(403).json({ error: "Only parents allowed" });
    }

    const { studentId, lessonId } = req.body;

    if (!studentId || !lessonId) {
      return res.status(400).json({ error: "studentId and lessonId required" });
    }

    const student = await prisma.student.findUnique({
      where: { id: studentId }
    });

    if (!student || student.parentId !== req.user.id) {
      return res.status(403).json({ error: "Student does not belong to this parent" });
    }

    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId }
    });

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    const existingBooking = await prisma.booking.findFirst({
      where: { studentId, lessonId }
    });

    if (existingBooking) {
      return res.status(400).json({
        error: "Student already booked for this lesson"
      });
    }

    const booking = await prisma.booking.create({
      data: {
        studentId,
        lessonId
      }
    });

    res.json(booking);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET BOOKINGS
router.get("/", authenticate, async (req, res) => {
  try {

    if (req.user.role !== "PARENT") {
      return res.status(403).json({ error: "Only parents allowed" });
    }

    const bookings = await prisma.booking.findMany({
      where: {
        student: {
          parentId: req.user.id
        }
      },
      include: {
        student: true,
        lesson: true
      }
    });

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;