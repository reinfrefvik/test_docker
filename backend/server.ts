import express from 'express'
import cors from 'cors'
import { API_VERSION, HealthResponse } from 'shared'
import { getAllMessages, createMessage } from './db/messages.js'

const app = express()
const PORT = 4001

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  const response: HealthResponse = { status: 'ok', message: `Backend is running! API v${API_VERSION}` }
  res.json(response)
})

app.get('/api/messages', async (_req, res) => {
  try {
    const messages = await getAllMessages()
    res.json(messages)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' })
  }
})

app.post('/api/messages', async (req, res) => {
  try {
    const { message } = req.body
    if (!message) {
      return res.status(400).json({ error: 'Message is required' })
    }
    const result = await createMessage(message)
    res.status(201).json(result)
  } catch (error) {
    res.status(500).json({ error: 'Failed to create message' })
  }
})

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`)
})
