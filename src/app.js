import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import mentorRoutes from "./routes/mentor.routes.js"
import sessionRoutes from "./routes/session.routes.js";
import lessonRoutes from "./routes/lesson.routes.js"
import studentRoutes from "./routes/student.routes.js"
import bookingRoutes from "./routes/booking.routes.js";
import llmRoutes from "./routes/llm.routes.js";




const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/mentors", mentorRoutes)
app.use("/sessions", sessionRoutes);
app.use("/lessons", lessonRoutes)
app.use("/students", studentRoutes)
app.use("/bookings", bookingRoutes);
app.use("/llm", llmRoutes);


app.get("/", (req, res) => {
  res.json({ message: "Mentora Backend Running" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});