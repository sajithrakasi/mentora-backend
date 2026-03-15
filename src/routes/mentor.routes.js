import express from "express"
import { authenticate } from "../middleware/auth.middleware.js"
import prisma from "../utils/prisma.js"

const router = express.Router()

router.post("/profile", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "MENTOR") {
      return res.status(403).json({ error: "Only mentors allowed" })
    }

    const { bio, expertise, experience, hourlyRate } = req.body

    const profile = await prisma.mentorProfile.create({
      data: {
        userId: req.user.id,
        bio,
        expertise,
        experience,
        hourlyRate
      }
    })

    res.json(profile)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get("/", async (req, res) => {
  try {
    const mentors = await prisma.mentorProfile.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        }
      }
    })

    res.json(mentors)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router