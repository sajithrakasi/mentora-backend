import express from "express"
import prisma from "../utils/prisma.js"
import { authenticate } from "../middleware/auth.middleware.js"

const router = express.Router()

router.post("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "MENTOR") {
      return res.status(403).json({ error: "Only mentors can create lessons" })
    }

    const { title } = req.body

    const lesson = await prisma.lesson.create({
      data: {
        title,
        mentorId: req.user.id
      }
    })

    res.json(lesson)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get("/:id/sessions", async (req, res) => {
  try {
    const sessions = await prisma.session.findMany({
      where: {
        lessonId: req.params.id
      }
    });

    res.json(sessions);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {

    const lessons = await prisma.lesson.findMany({
      include: {
        mentor: {
          select: {
            id: true,
            email: true
          }
        },
        sessions: true
      }
    });

    res.json(lessons);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router