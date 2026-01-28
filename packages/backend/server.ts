import express from 'express'
import cors from 'cors'
import { API_VERSION, HealthResponse } from 'shared'

const app = express()
const PORT = 4001

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  const response: HealthResponse = { status: 'ok', message: `Backend is running! API v${API_VERSION}` }
  res.json(response)
})

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`)
})
