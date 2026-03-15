# Mentora Backend Assessment

## Tech Stack
Node.js
Express
PostgreSQL
Prisma
JWT Authentication

## Setup

1. Clone repo
2. Install dependencies

npm install

3. Create .env file

DATABASE_URL=...
JWT_SECRET=...
HUGGINGFACE_API_KEY=...

4. Run server

npm run dev



Assumptions

- Parents create students.
- Mentors create lessons and sessions.
- Students cannot login directly.
- Bookings link students to lessons.
- Text summarization uses HuggingFace API.