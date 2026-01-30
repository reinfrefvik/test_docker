const BASE_URL = 'http://localhost:4001/api'

export interface Message {
  id: number
  message: string
  created_at: string
}

export async function getHealth() {
  const res = await fetch(`${BASE_URL}/health`)
  return res.json()
}

export async function getMessages(): Promise<Message[]> {
  const res = await fetch(`${BASE_URL}/messages`)
  return res.json()
}

export async function createMessage(message?: string): Promise<{ id: number; message: string }> {
  const res = await fetch(`${BASE_URL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: message || 'Default message' }),
  })
  return res.json()
}
