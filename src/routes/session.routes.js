import express from "express"
import { authenticate } from "../middleware/auth.middleware.js"
import prisma from "../utils/prisma.js"


const router = express.Router()


router.get("/:id/sessions", authenticate, async (req, res) => {
  const sessions = await prisma.session.findMany({
    where: { lessonId: req.params.id }
  });

  res.json(sessions);
});


router.post("/book", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "PARENT") {
      return res.status(403).json({ error: "Only parents can book sessions" })
    }

    const { mentorId, lessonId, topic, date } = req.body

    if (!mentorId || !lessonId || !topic || !date) {
      return res.status(400).json({ error: "mentorId, lessonId, topic, date required" })
    }

    const sessionDate = new Date(date)

    // 🔎 Check conflict
    const existingSession = await prisma.session.findFirst({
      where: {
        mentorId,
        date: sessionDate,
        status: {
          in: ["PENDING", "CONFIRMED"]
        }
      }
    })

    if (existingSession) {
      return res.status(400).json({
        error: "Mentor already booked at this time"
      })
    }

    const session = await prisma.session.create({
      data: {
        parentId: req.user.id,
        mentorId,
        lessonId,
        topic,
        date: sessionDate
      }
    })

    res.json(session)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get("/my", authenticate, async (req, res) => {
  try {
    const sessions = await prisma.session.findMany({
      where: {
        OR: [
          { parentId: req.user.id },
          { mentorId: req.user.id }
        ]
      },
      include: {
        lesson: true
      }
    })

    res.json(sessions)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.patch("/:id/confirm", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "MENTOR") {
      return res.status(403).json({ error: "Only mentors can confirm sessions" })
    }

    const session = await prisma.session.update({
      where: { id: req.params.id },
      data: { status: "CONFIRMED" }
    })

    res.json(session)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

})

router.get("/", authenticate, async (req, res) => {
  try {
    const { status } = req.query

    const sessions = await prisma.session.findMany({
      where: {
        OR: [
          { parentId: req.user.id },
          { mentorId: req.user.id }
        ],
        ...(status ? { status } : {})
      },
      include: {
        lesson: true
      }
    })

    res.json(sessions)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "MENTOR") {
      return res.status(403).json({ error: "Only mentors allowed" });
    }

    const { lessonId, date, topic, summary } = req.body;

    if (!lessonId || !date || !topic) {
      return res.status(400).json({
        error: "lessonId, date and topic required"
      });
    }

    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId }
    });

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    if (lesson.mentorId !== req.user.id) {
      return res.status(403).json({
        error: "You can only create sessions for your lessons"
      });
    }

    const session = await prisma.session.create({
      data: {
        lessonId,
        date: new Date(date),
        topic,
        summary
      }
    });

    res.json(session);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router