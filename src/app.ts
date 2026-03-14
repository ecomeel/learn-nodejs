import express from 'express'
import notesRoutes from "./routes/notes.routes.ts"

const app = express()

app.use(express.json())

app.use("/notes", notesRoutes)

export default app