import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import pkg from "pg"

const { Pool } = pkg

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "1700",
  database: "postgres"
})

const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({
  adapter
})

export default prisma